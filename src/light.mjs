import {
  TextureLoader, RepeatWrapping, Color, Vector3, DirectionalLight, HemisphereLight, Mesh, BackSide, SphereGeometry,
  ShaderMaterial, FogExp2, PlaneGeometry, MeshStandardMaterial
} from 'three';
import {solar, dates, crossing} from './solar.mjs';

const get = id=>document.getElementById(id);
const rad = Math.PI/180;
const ramp = (a,b,x)=>{
  const t = Math.min(1,Math.max(0,(x-a)/(b-a)));
  return t*t*(3-2*t);
};
const mix = (a,b,t)=>new Color(a).lerp(new Color(b),t);
const seasons = [
  ['#91be60','#ebc6ba','#bddc7a','#689d52','#9bbf68','#adc37b'],
  ['#49854a','#649740','#81a848','#346746','#7cab56','#91af60'],
  ['#cc5426','#f2b82f','#e18a28','#667639','#bd974b','#c4aa60'],
  ['#94a7ac','#f1f6fa','#d3e0e6','#526c70','#e6eef3','#f2f6fb']
];

// Palette codes are linear RGB bytes from UZIP-01. Only glass receives light.
function tintFacade(material,night,snow) {
  material.onBeforeCompile = shader=>{
    Object.assign(shader.uniforms,{night,snow});
    shader.vertexShader = 'varying vec3 campusPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ncampusPos = position;');
    shader.fragmentShader = 'varying vec3 campusPos; uniform float night, snow;\n'+shader.fragmentShader
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        vec3 code = vColor.rgb*255.;
        bool glass = distance(code,vec3(5,15,22))<0.6 || distance(code,vec3(2,7,10))<0.6 || distance(code,vec3(11,22,30))<0.6;
        vec3 worldN = inverseTransformDirection(normal,viewMatrix);
        if(glass) {
          vec3 cell = floor(campusPos / vec3(5.5,3.55,5.5)+vec3(.3,.05,.3));
          float hash = fract(sin(dot(cell,vec3(17.17,83.1,41.7)))*4375.52);
          vec3 lamp = mix(vec3(1.,.48,.15), vec3(1.,.84,.52),hash);
          totalEmissiveRadiance += lamp * night * smoothstep(.54,.63,hash)*.93;
          totalEmissiveRadiance += vec3(.018,.045,.067)*(1.-night);
        }
        if(campusPos.y>5. && worldN.y>.83 && !glass)
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.90,.98),.87*snow);
        if(distance(code,vec3(30,56,14))<.6)
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.85,.91),snow);
      `);
  };
}

function skyDome(dir) {
  const uniforms = {
    solarDir:{value:dir},horizon:{value:new Color()},zenith:{value:new Color()},
    halo:{value:new Color()},day:{value:1},gold:{value:0}
  };
  const material=new ShaderMaterial({
    side:BackSide,depthWrite:false,uniforms,toneMapped:false,
    vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform vec3 solarDir,horizon,zenith,halo;
      uniform float day,gold;
      varying vec3 ray;
      float hash(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p) {
        vec2 a=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);
        float h=clamp(d.y,0.,1.);
        float r=length(d-solarDir);
        float face=exp(-3.*r);
        vec3 c=mix(horizon,zenith,1.-exp(-5.5*h));
        vec2 p=d.xz/(h+.085)*vec2(2.,4.);
        float clouds=noise(p)*.55+noise(p*2.4)*.24+noise(p*5.)*.14+noise(p*11.)*.07;
        float w=smoothstep(.53,.8,clouds)*smoothstep(.01,.14,h);
        c=mix(c,mix(vec3(.95,.97,1.),halo,gold),w*day*.48);
        c+=halo*(face*.59+exp(-21.*r)*.88)*day*smoothstep(.0,.052,h);
        c=mix(c,vec3(1.,.955,.73),day*(1.-smoothstep(.013,.015,r)));
        vec2 star=d.xz/(.4+h)*290.;
        float pin=smoothstep(.994,1.,hash(floor(star)))*(1.-smoothstep(.06,.28,length(fract(star)-.5)));
        c+=vec3(pin*(1.-day)*smoothstep(.04,.32,h)*.8);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  });
  const mesh=new Mesh(new SphereGeometry(4100,36,20),material);
  mesh.renderOrder=-10;
  mesh.frustumCulled=false;
  return {mesh,uniforms};
}

export async function setupLight(scene,renderer,draw) {
  const texture=await new TextureLoader().loadAsync('assets/lawn.jpg');
  texture.wrapS=texture.wrapT=RepeatWrapping;
  texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const frost=get('snow');
  const sun=new DirectionalLight();
  const hemi=new HemisphereLight();
  const dir=new Vector3();
  const {mesh,uniforms:u}=skyDome(dir);
  const fog=new FogExp2('#d0d7da',.0015);
  const plain=new Mesh(new PlaneGeometry(8500,8500),new MeshStandardMaterial({roughness:1}));
  plain.rotation.x=-Math.PI/2;
  plain.position.y=-.35;
  plain.receiveShadow=true;
  const night={value:0}, snow={value:0};
  const plants=new Map(), facades=new Set(), garden=new Map();
  scene.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.material;
    if(/^(EZ19_|sunhedge|winehedge|sunleaf|wineleaf|greenhedge)/.test(m.name))garden.set(m,m.color.clone());
    if(m.name.startsWith('leaf18_'))plants.set(m,Number(m.name.slice(-1)));
    if(m.name==='grass18')plants.set(m,7);
    if(m.name==='中轴草地'){
      m.onBeforeCompile=shader=>{
        shader.uniforms.lawn={value:texture};
        shader.vertexShader='varying vec2 surfaceXY;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceXY=position.xz;');
        shader.fragmentShader='varying vec2 surfaceXY; uniform sampler2D lawn;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          vec3 turf=texture2D(lawn,surfaceXY/3.6).rgb;
          float mottling=texture2D(lawn,vec2(-surfaceXY.y,surfaceXY.x)/38.).g;
          diffuseColor.rgb*=clamp(.32+dot(turf,vec3(.36,.65,.14))+.38*mottling,.53,1.36);
        `);
      };
    }
    const crown=m.name.match(/树冠 (\d)/);
    if(crown) plants.set(m, Number(crown[1])-1);
    if(['hedge','edge'].includes(m.name))plants.set(m,3);
    if(m.name==='中轴草地')plants.set(m,4);
    if(m.name.startsWith('V0.4 grass'))plants.set(m,5);
    if(m.name==='base')plants.set(m,6);
    if(o.userData.role==='supplied_building') facades.add(m);
  });
  for(const m of facades)tintFacade(m,night,snow);
  scene.add(sun,hemi,mesh,plain);
  sun.castShadow=true;
  const size=Math.min(renderer.capabilities.maxTextureSize,window.devicePixelRatio>1.1?3072:2048);
  sun.shadow.mapSize.set(size,size);
  Object.assign(sun.shadow.camera,{left:-630,right:630,near:150,far:2250});
  sun.shadow.bias=-.00009;
  sun.shadow.normalBias=.42;
  sun.shadow.radius=1.3;
  let season=1,moment='day',manual=false,minutes=885;
  const clock=get('clock'),az=get('az'),alt=get('alt');
  const presets=document.querySelectorAll('[data-moment]');
  const palette=document.querySelectorAll('[data-season]');
  function apply(){
    const time = solar(season,minutes);
    const a = manual?+alt.value:time.alt;
    const b = manual?+az.value:time.az;
    const morning = b < 180;
    const lit = ramp(-7,3,a), high = ramp(1,29,a);
    const gold=1-high;
    dir.set(Math.sin(b*rad)*Math.cos(a*rad),Math.sin(a*rad),-Math.cos(b*rad)*Math.cos(a*rad));
    const moon=new Vector3(.55,.69,-.47).normalize();
    sun.position.copy(a>=0?dir:moon).multiplyScalar(1200);
    sun.color.copy(mix(morning?'#ffad72':'#ff823e','#fff7ed',high)).lerp(new Color('#98bffd'),1-lit);
    sun.intensity=a<0?.62*(1-lit):(3.75-.86*high)*ramp(0,4,a);
    const vertical= Math.min(640,Math.abs(sun.position.y)*.50+90);
    Object.assign(sun.shadow.camera,{top:vertical,bottom:-vertical});
    sun.shadow.camera.updateProjectionMatrix();
    hemi.color.copy(mix('#738bcb',morning?'#c6d5ff':'#efc3ce',lit)).lerp(new Color('#e1efff'),high);
    hemi.groundColor.copy(mix('#545b8e',morning?'#bd977d':'#d5835a',lit)).lerp(new Color('#c7bca1'),high);
    hemi.intensity=.51+lit*.96+high*.42;
    night.value=1-ramp(-6,4,a);
    frost.disabled=season!==3;
    snow.value=season===3 && frost.checked?1:0;
    for(const [m,orig] of garden){
      m.color.copy(orig);
      const deciduous=/^EZ19_(ash|aspen|young|plum)$/.test(m.name);
      m.visible=!(season===3&&deciduous);
      if(season===2&&deciduous)m.color.lerp(new Color('#da8829'),.7);
      if(season===3)m.color.lerp(new Color(snow.value?'#e1e8ee':'#76633a'),snow.value?.7:.42);
    }
    const colors=seasons[season];
    for(const [m,k] of plants){
      if(m.name.startsWith('leaf18_'))m.visible=season!==3;
      if(k===7)m.color.set(['#769442','#507733','#a28745',snow.value?'#dfe4e9':'#b89968'][season]);
      else if(k===6)m.color.set(snow.value?'#cfdce6':season===3?'#b9af97':'#a6b29e');
      else if(k===4)m.color.set(['#9bb675','#698e42','#aa914d',snow.value?'#eef3f7':'#bd9d6e'][season]);
      else if(k===5)m.color.set(['#6e963e','#5a883b'][m.name.endsWith('_b')?1:0]);
      else m.color.set(colors[k]);
    }
    plain.material.color.set(snow.value?'#cfdce6':'#a6b29e');
    u.horizon.value.copy(mix('#232f54',morning?'#ffcea3':'#ffa178',lit)).lerp(new Color('#cee5f5'),high);
    u.zenith.value.copy(mix('#050c24',morning?'#416dab':'#473b82',lit)).lerp(new Color('#3074ba'),high);
    u.halo.value.copy(mix(morning?'#ffa052':'#ff7321','#fff9d6',high));
    u.gold.value=gold;
    u.day.value=lit;
    scene.background=u.horizon.value;
    fog.color.copy(u.horizon.value);
    fog.density=.00125+gold*.00035;
    renderer.shadowMap.needsUpdate=true;
    const hh=n=>String(n).padStart(2,'0');
    get('date').textContent=dates[season]+' · 北京时间';
    get('hour').textContent=manual?'手动':hh(Math.floor(minutes/60))+':'+hh(minutes%60);
    clock.value=minutes;
    const rise=crossing(season,false,0)/14.4, set=crossing(season,true,0)/14.4;
    clock.style.setProperty('--light-track','linear-gradient(to right,#29345b '+(rise-6)+'%,#ffa869 '+rise+'%,#b9dfe8 '+(rise+8)+'%,#b9dfe8 '+(set-8)+'%,#ff915e '+set+'%,#29345b '+(set+6)+'%)');
    if(!manual){az.value=Math.round(b)%360;alt.value=Math.max(0,Math.round(a));}
    get('readout').textContent=a<0?'太阳在地平线下 · 夜间照明模拟':'太阳方位 '+(Math.round(b)%360)+'°　高度 '+a.toFixed(1)+'°';
    get('sunward').disabled=a<0;
    get('follow').disabled=!manual;
    for(const el of presets)el.setAttribute('aria-pressed',String(!manual && el.dataset.moment===moment));
    for(const el of palette)el.setAttribute('aria-pressed',String(+el.dataset.season===season));
    document.body.dataset.light=manual?'manual':moment;
    document.body.dataset.climate=season;
    draw();
  }
  function preset(){
    manual=false;
    minutes=({dawn:crossing(season,false),day:885,dusk:crossing(season,true),night:1230})[moment]??minutes;
    apply();
  }
  for(const el of presets)el.onclick=()=>{moment=el.dataset.moment;preset();};
  for(const el of palette)el.onclick=()=>{season=+el.dataset.season;manual?apply():preset();};
  let frame;
  function change(isManual) {
    manual=isManual;
    if(!manual){minutes=+clock.value;moment='time';}
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(apply);
  }
  frost.onchange=apply;
  clock.oninput=()=>change(false);
  alt.oninput=az.oninput=()=>change(true);
  get('follow').onclick=preset;
  get('light-panel').disabled=false;
  preset();
  return {direction:()=>dir,beforeFrame(camera){
    mesh.visible=plain.visible=!!camera.isPerspectiveCamera;
    mesh.position.copy(camera.position);
    scene.fog=mesh.visible?fog:null;
  }};
}
