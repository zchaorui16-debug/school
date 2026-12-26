import { setupLight } from './light.mjs';
import {
  InstancedMesh, Box3, Color, BoxGeometry, Mesh, MeshStandardMaterial, PerspectiveCamera, OrthographicCamera,
  NeutralToneMapping, PCFShadowMap, Raycaster, Scene, SRGBColorSpace, Vector2, Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const byId = (name) => document.getElementById(name);
const canvas = byId('viewport');
const map = byId('map');
const status = byId('status');
const controlsPanel = byId('views');
if(navigator.maxTouchPoints){
  const css=document.createElement('style');
  css.textContent=`@media (orientation:landscape) and (max-height:540px) {
    header{padding:5px 10px;min-height:48px;gap:4px;flex-wrap:nowrap}
    .brand{width:auto}.brand p{display:none}header h1{font-size:16px}
    .band{padding:2px;gap:0}.band button{font-size:12px;padding:6px}
    main{grid-template-columns:minmax(0,1fr) min(34vw,290px)}
    #map,aside{min-height:0;height:calc(100dvh - 50px);max-height:calc(100dvh - 50px)}
    aside{overflow-y:auto;padding:8px 10px 84px}
    .map-note{bottom:8px;left:8px;padding:4px;font-size:11px}
  }`;
  document.head.append(css);
  const hint=document.querySelector('.map-note');
  if(hint)hint.textContent='拖动旋转 · 双指缩放和平移';
}

async function openModel() {
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, navigator.maxTouchPoints?1.6:1.75));
  renderer.shadowMap.enabled = !navigator.maxTouchPoints;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new Scene();
  const atlas = new OrthographicCamera(-800, 800, 600, -600, 1, 6000);
  const lens = new PerspectiveCamera(52, 1, .4, 6000);
  let camera = atlas;
  const controls = new OrbitControls(atlas, canvas);
  controls.minZoom = 0.58;
  controls.maxZoom = 24;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.listenToKeyEvents(canvas);
  let light;
  const draw = () => {
    light?.beforeFrame(camera);
    renderer.render(scene, camera);
  };
  controls.addEventListener('change', draw);

  async function loadLayer(id) {
    if(id==='glb-bytes')return (await new GLTFLoader().parseAsync(new Uint8Array(window.campusBuffer).slice().buffer,'')).scene;
    const raw = atob(byId(id).textContent.trim());
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; ++i) bytes[i] = raw.charCodeAt(i);
    return (await new GLTFLoader().parseAsync(bytes.buffer, '')).scene;
  }
  const [model,baseline,prior] = await Promise.all([loadLayer('glb-bytes'),loadLayer('compare-bytes'),loadLayer('before-bytes')]);
  const before = byId('before');
  const pairs = new Map();
  scene.add(model, baseline);
  // The editable GLB keeps each tree independently placed. Batch shared meshes for web rendering.
  const vegetation=new Map();
  model.updateMatrixWorld(true);
  const trees=model.children.filter(node=>node.userData.canopy_style);
  for(const tree of trees){
    tree.traverse(o=>{
      if(!o.isMesh)return;
      const key=tree.userData.role+o.geometry.uuid+o.material.uuid;
      if(!vegetation.has(key))vegetation.set(key,{entries:[],geo:o.geometry,material:o.material,role:tree.userData.role});
      vegetation.get(key).entries.push(o.matrixWorld.clone());
    });
    model.remove(tree);
  }
  for(const {entries,geo,material,role} of vegetation.values()){
    const batch=new InstancedMesh(geo,material,entries.length);
    entries.forEach((m,i)=>batch.setMatrixAt(i,m));
    batch.userData.role=role;batch.userData.plant=true;
    batch.computeBoundingSphere();
    model.add(batch);
  }
  document.body.dataset.treeCount=trees.length;
  const additions=[], pitchFence=[];
  const supplied = new Map();
  const scenery = [];
  const toggle = byId('attachment');
  baseline.visible = false;
  const roofs = [];
  const overlays = [];
  const roofDetails = [];
  const campusRoutes = [];
  const perimeterTrees = [];
  const fenceReferences = [];
  const videoDetails = [];
  const rearParts = [];
  const markers = {};
  scene.traverse((object) => {
    if (object.userData.role === 'gate_landmark') markers.gateLandmark = object;
    if (object.userData.role === 'video_nw_anchor') markers.northwest = object;
    if (object.userData.role === 'video_se_anchor') markers.southeast = object;
    if (object.userData.role === 'stand_rear_anchor') markers.standRear = object;
    if (!object.isMesh) return;
    // Multi-material glTF nodes keep their layer metadata on the containing group.
    const role = object.userData.role ?? object.parent?.userData.role;
    if (role === 'supplied_building') {
      object.userData.gis_id = object.userData.owner_gis_id;
      supplied.set(object.userData.gis_id, object);
    }
    if (role === 'garden_detail') scenery.push(object);
    if (role === 'photo18') additions.push(object);
    if (role === 'pitch_fence') pitchFence.push(object);
    object.castShadow = ['building', 'stadium_roof', 'stadium_base', 'gate_detail', 'perimeter_tree',
      'stand_upper', 'stand_rear_photo', 'stand_posts', 'supplied_building'].includes(role)
      || object.userData.plant || (role==='photo18'&&!['plaza','gravel'].includes(object.material.name)) || /树冠|树干|bark/.test(object.material.name);
    if (role === 'stand_rear_photo') {
      rearParts.push(object);
      if(object.material.name.includes('石铺地'))object.castShadow=false;
    }
    object.receiveShadow = true;
    if (role === 'building' || role === 'roof_outline') roofs.push(object);
    if (role === 'roof_detail' || role === 'courtyard_detail') roofDetails.push(object);
    if (role === 'campus_route') campusRoutes.push(object);
    if (role === 'perimeter_tree') perimeterTrees.push(object);
    if (role === 'perimeter_fence_reference') fenceReferences.push(object);
    if (role === 'video_site_detail') videoDetails.push(object);
    if (['road', 'path', 'boundary', 'gate', 'sport', 'library', 'map_road'].includes(role)) {
      overlays.push(object);
    }
    if (['gate', 'sport', 'library'].includes(role)) markers[role] = object;
    if (role === 'sport' || role === 'library') object.visible = false;
    if (role === 'stadium_base') markers.stadium = object;
    if (role === 'gate_detail') markers.gateModel = object;
  });
  if (!roofs.length || (!markers.gate && !markers.gateModel) || !markers.sport || !markers.library) {
    throw new Error('缺少模型要素');
  }
  renderer.shadowMap.needsUpdate = true;
  const centre = new Box3().setFromObject(model).getCenter(new Vector3());
  byId('count').textContent = String(roofs.length);
  const roofById = new Map(roofs.map((obj) => [obj.userData.gis_id, obj]));
  if (roofs.length !== 38 || supplied.size !== 41) throw new Error('楼栋数据不完整');
  const lookup = (id) => (toggle.checked && supplied.get(id)) || roofById.get(id);
  const readable = (id) => supplied.get(id)?.userData.reference_label || '';
  const lib = supplied.get('LIB-01');
  prior.traverse(o=>{
    if(!o.isMesh)return;
    const current=supplied.get(o.userData.owner_gis_id);
    pairs.set(current,[current.geometry,o.geometry]);
  });
  if(pairs.size!==8) throw new Error('对照楼栋缺失');
  const westStand=markers.stadium.parent;
  const oldRear=new Mesh(new BoxGeometry(5.84544459,6.7,88),
     new MeshStandardMaterial({color:new Color().setRGB(.62,.575,.48)}));
  oldRear.position.set(-14.4677223,3.35,0);
  oldRear.castShadow=oldRear.receiveShadow=true;
  oldRear.visible=false;
  westStand.add(oldRear);
  function updateRear(){
    const active=byId('stand-attachment').checked;
    for(const o of rearParts)o.visible=active&&!before.checked;
    oldRear.visible=active&&before.checked;
  }
  function fieldVisibility(){
    for(const o of additions)o.visible=byId('field').checked && !before.checked && toggle.checked;
    renderer.shadowMap.needsUpdate=true;
  }
  byId('field').onchange=()=>{fieldVisibility();draw()};
  function compare(){
    fieldVisibility();
    updateRear();
    select(undefined);
    for(const [o,geo] of pairs)o.geometry=geo[Number(before.checked)];
    for(const key of ['BATH-F01','BATH-M01','TRAIN-01'])supplied.get(key).visible=toggle.checked&&!before.checked;
    populate();
    renderer.shadowMap.needsUpdate=true;
    draw();
  }
  before.onchange=compare;
  before.disabled=false;
  const groupViews = {
    training: [['TRAIN-01'],[105,49,-103],18],
    lecture10: [['FDM-37'],[-202,63,47],12.5],
    canteen: [['FDM-38'],[134,82,105],14],
    review7: [['FDM-14'],[-168,94,160],7],
    southwest: [['FDM-36','FDM-37','FDM-38'],[68,435,140],4.1],
    baths: [['BATH-M01','BATH-F01'],[70,100,160],10],
    teaching: [['FDM-19','FDM-20','FDM-17','FDM-18'],[130,175,265],4.9],
    housing: [['FDM-02','FDM-05','FDM-06','FDM-08'],[-120,125,240],5.5],
    axis: [['FDM-21','LIB-01'],[44,120,260],5.2],
  };
  const search = byId('building-search');
  const list = byId('building-list');
  function populate() {
    const query = search.value.trim().toUpperCase();
    list.replaceChildren();
    const options = toggle.checked ? [...roofs,lib,...(before.checked ? [] : ['BATH-M01','BATH-F01','TRAIN-01'].map(id=>supplied.get(id)))] : [...roofs];
    for (const roof of options.sort((a,b) => a.userData.gis_id.localeCompare(b.userData.gis_id))) {
      const data = roof.userData;
      const name = readable(data.gis_id);
      const tokens = [data.gis_id, name, name.replace('澡堂','浴室'),name.replace('公寓','宿舍楼'), name.replace('教学楼','楼'),name.replace('公寓','宿舍')];
      if (!tokens.some(token => token.toUpperCase().includes(query))) continue;
      const option = document.createElement('option');
      option.value = data.gis_id;
      const conflict = String(data.height_method || '').includes('分歧');
      option.textContent = data.gis_id + (name ? ' · '+name : ' · 待定位') + (conflict ? ' · 来源分歧' : '');
      list.append(option);
    }
    list.selectedIndex = -1;
    byId('filter-status').textContent = '匹配 ' + list.options.length + ' 处';
  }
  search.addEventListener('input', populate);
  list.addEventListener('change', () => select(lookup(list.value)));
  toggle.disabled = false;
  toggle.addEventListener('change', () => {
    select(undefined);
    for (const obj of [...supplied.values(), ...scenery]) obj.visible = toggle.checked;
    baseline.visible = !toggle.checked;
    fieldVisibility();
    before.disabled=!toggle.checked;
    if(before.checked){before.checked=false;compare();}
    markers.sport.visible = markers.library.visible = !toggle.checked && byId('overlay').checked;
    byId('roof-layer').disabled = toggle.checked;
    populate();
    renderer.shadowMap.needsUpdate = true;
    draw();
  });
  populate();
  byId('roof-layer').addEventListener('change', (event) => {
      for (const object of roofDetails) {
        object.visible = event.target.checked && object.userData.owner_gis_id !== selected?.userData.gis_id;
      }
    draw();
  });
  const routeLayer = byId('route-layer');
  if (routeLayer && campusRoutes.length) {
    routeLayer.disabled = false;
    routeLayer.addEventListener('change', (event) => {
      for (const object of campusRoutes) object.visible = event.target.checked;
      draw();
    });
  }
  for (const [id, objects] of [['pitch-layer',pitchFence],['tree-layer', perimeterTrees], ['fence-layer', fenceReferences],
                              ['video-detail-layer', videoDetails], ['stand-attachment', rearParts]]) {
    const toggle = byId(id);
    if (!toggle || !objects.length) continue;
    toggle.disabled = false;
    toggle.addEventListener('change', () => {
      if(id==='stand-attachment')updateRear();
      else for (const object of objects) object.visible = toggle.checked;
      renderer.shadowMap.needsUpdate = true;
      draw();
    });
  }

  function resize() {
    const { width, height } = map.getBoundingClientRect();
    const aspect = width / Math.max(1, height);
    const halfHeight = 610 / Math.min(aspect, 1);
    lens.aspect = aspect;
    lens.updateProjectionMatrix();
    atlas.top = halfHeight;
    atlas.bottom = -halfHeight;
    atlas.right = halfHeight * aspect;
    atlas.left = -atlas.right;
    atlas.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }

  function projection(perspective) {
    lens.fov=52;
    lens.updateProjectionMatrix();
    camera = perspective ? lens : atlas;
    controls.object = camera;
    controls.minDistance = perspective ? 8 : 0;
    controls.maxDistance = perspective ? 1450 : Infinity;
    controls.maxPolarAngle = Math.PI / 2 - (perspective ? .012 : .04);
    byId('lens').setAttribute('aria-pressed',String(perspective));
    byId('lens').textContent = perspective ? '返回地图' : '透视取景';
  }
  function frameSun(faceSun) {
    const target = controls.target;
    const facing = camera.position.clone().sub(target).normalize();
    if (!faceSun && camera === lens) {
      const distance = lens.position.distanceTo(target);
      projection(false);
      atlas.position.copy(target).addScaledVector(facing,1450);
      atlas.zoom = Math.min(24, Math.max(.58, atlas.top / (.488 * distance)));
    } else {
      const radius = Math.min(970,atlas.top / (.488 * atlas.zoom));
      projection(true);
      if (faceSun) {
        const d = light.direction();
        const bearing = new Vector3(d.x,0,d.z).normalize();
        if (Math.abs(d.y)>.999) bearing.set(0,0,1);
        const range = Math.max(128,Math.min(260,radius*.64));
        lens.position.copy(target).addScaledVector(bearing,-range);
        lens.position.y = target.y + range * .201;
      } else lens.position.copy(target).addScaledVector(facing, radius);
    }
    camera.updateProjectionMatrix();
    controls.update();
    draw();
  }
  byId('lens').onclick = () => frameSun(false);
  byId('sunward').onclick = () => frameSun(true);
  byId('save-frame').onclick = () => {
    draw();
    const link = document.createElement('a');
    link.download = '汾东校区-'+byId('date').textContent+'-'+byId('hour').textContent.replace(':','')+'.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  function setView(key) {
    projection(false);
    const gateClose = key === 'gate' && markers.gateLandmark;
    const landmark = key === 'gate' ? markers.gateLandmark || markers.gateModel || markers.gate : markers[key];
    const target = landmark ? landmark.getWorldPosition(new Vector3()) : centre;
    const area = groupViews[key];
    if (area) {
      target.set(0,0,0);
      for (const id of area[0]) target.add(supplied.get(id).getWorldPosition(new Vector3()));
      target.divideScalar(area[0].length);
      target.y += 8;
    }
    if (gateClose) new Box3().setFromObject(landmark).getCenter(target);
    const localDetailOffset = { northwest: [-118,70,91], southeast: [-116,92,-148], standRear: [-110,42,85] }[key];
    const offset = localDetailOffset || (key === 'top' ? [0, 1400, 0.15]
      : key === 'stadium' ? [600, 400, 530]
        : gateClose ? [-265, 124, 730]
          : key === 'gate' && markers.gateModel ? [300, 225, 730] : [750, 850, 1000]);
    controls.minPolarAngle = key === 'top' ? 0 : 0.03;
    camera.position.copy(target).add(new Vector3(...(area?.[1] || offset)));
    controls.target.copy(target);
    camera.zoom = area ? area[2] : localDetailOffset ? 8.5 : gateClose ? 16 : key === 'stadium' ? 4.9 : key === 'gate' && markers.gateModel ? 6.4
      : landmark ? 2.8 : 0.94;
    const visits={
      libSteps:[[224,-215,4.6],[237,-191,4],31,"图书馆南门 · 按用户确认补台阶，级数、尺寸推定。"],
      officeSteps:[[147,-169,4.5],[124,-185,4],34,"行政楼 · P40 及用户确认，台阶、门廊与侧向扶手。"],
      garden19:[[171,-166,24],[160,-79,3],91,'按 2024 年 6 月照片补植。树种、株距及景墙位置为估计。'],
      shrubs19:[[132,-126,3.9],[142,-91,1.7],38,'中轴西侧 · 红黄绿篱与白色景墙。'],
      pitchAll:[[90,-206,91],[-26,-96,2],195,'整圈按南侧同款围网，网门位置和高度暂估。'],
      dormFront:[[-278,117,12],[-270,155,8],60,'P21 · 四号公寓靠操场一侧，浅色阳台和底层商铺。'],
      ping:[[-304,96,12],[-279,119,1.7],48,'P22、P23 · 乒乓球台、座椅和自行车停放区。数量与排布示意。'],
      food:[[-302,65,6],[-290,65,4.6],31,'P24、P25 · 旧食堂西侧店面按相机位置暂配至飨园。'],
      shops:[[-214,-77,4],[-221,-52,4],31,'P26、P27 · 星海广场南侧商铺，具体坐标、后部和尺寸暂估。'],
      track:[[-91,240,18],[-200,270,5],182,'P01–07、P10 · 中央短棚和分色座席，跑道沿用旧版。'],
      badminton:[[-221,194,4],[-211,223,3],34,'P08、P09 · 后墙、台阶和羽毛球场，网位与数量估算。'],
      seven:[[-58,309,5],[-2,309,9],73,'P11、P12、P14 · 七号楼弧形砖厅、分层连廊、右门厅及采光棚。西侧位置与尺寸待核。'],
      arcade:[[88,283,7],[54,309,9],60,'P17–20 · 东侧门架与百叶。楼号及朝向仍待核。'],
      avenue:[[157,-135,5],[160,-61,3],78,'P31–39 · 中轴树阵、白色树干、院落和自行车。系牌所在楼号暂配。'],
      admin:[[154,-226,12],[104,-201,8],90,'P40 · 行政楼门廊、深砖墙、浅色横带和空调外机。'],
      hall:[[172,-265,12],[223,-205,7],116,'P41 · 图书馆窗塔、玻璃楼梯间和报告厅，部分遮挡位置为推定。'],
      arch:[[49,-295,3],[74,-268,2.9],35,'P46、P47 · 地下入口绿拱、路口标线与灯柱。'],
      glasshouse:[[397,-260,14],[332,-330,4],110,'P43–45 · 灰色二层楼与玻璃棚相邻，具体用途待核。'],
      femaleBath:[[-236,-285.6,3.6],[-235,-294,2],24,'女生浴室 · 20号与22号公寓之间，外形按男生浴室，门向暂定。'],
      bathDoor:[[-206,-326,3.1],[-207,-342,2],25,'P54 · 男生浴室入口和敞廊。两处浴室同型。']
    };
    byId('fieldnote').textContent=visits[key]?.[3]||'细部参考 P01–54，未测量的尺寸和树位为估计。';
    const position=visits[key]||{
      standRear:[[-96,-3,2.3],[-14,0,9.2],121],
      standSide:[[-9,-108,3.6],[-4,-46,9.7],60],
      standEntry:[[-66,-9,3.5],[-15,0,7.1],68],
      standFence:[[15,-61,2.3],[32,-51.5,2.5],31],
      standOblique:[[-132,-35,37],[-13,0,9.2],135]
    }[key];
    if(position){
      projection(true);
      const world=([x,y,z])=>visits[key]?new Vector3(x,z,-y):westStand.localToWorld(new Vector3(x,z,-y));
      camera.position.copy(world(position[0]));
      controls.target.copy(world(position[1]));
      controls.maxPolarAngle=Math.PI/2+.18;
      const distance=camera.position.distanceTo(controls.target);
      lens.fov=2*Math.atan(position[2]/(2*distance*Math.max(.77,lens.aspect)))*180/Math.PI;
    }
    camera.updateProjectionMatrix();
    controls.update();
    for (const button of controlsPanel.querySelectorAll('[data-view]')) {
      button.setAttribute('aria-pressed', String(button.dataset.view === key));
    }
    document.body.dataset.view = key;
    draw();
  }
  controlsPanel.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (button) setView(button.dataset.view);
  });
  byId('overlay').addEventListener('change', (event) => {
    for (const object of overlays) {
      const marker = object === markers.sport || object === markers.library;
      object.visible = event.target.checked && !(marker && toggle.checked);
    }
    draw();
  });

  const ray = new Raycaster();
  const pointer = new Vector2();
  let selected;
  let originalMaterial;
  let down;
  function select(object) {
    if (object === selected) return;
    if (selected) {
      selected.material.dispose();
      selected.material = originalMaterial;
    }
    selected = object;
    if (object) {
      originalMaterial = object.material;
      object.material = originalMaterial.clone();
      object.material.color.set('#f0a768');
      const id = object.userData.owner_gis_id || object.userData.gis_id;
      const data = roofById.get(id)?.userData || object.userData;
      const extra = supplied.get(id)?.userData;
      if (object.material.vertexColors) object.material.emissive.set('#995010');
      byId('building-id').textContent = id + (extra ? ' · '+extra.reference_label : '');
      byId('building-area').textContent = Number.isFinite(data.footprint_area_m2) ? Math.round(data.footprint_area_m2) + ' m²' : '图标遮挡';
      byId('detail-height').textContent = extra ? (extra.geometry_kind==='ground_location_marker' ? '高度待核' : extra.model_top_m.toFixed(1)+' m（示意）') : '—';
      byId('building-height').textContent = Number.isFinite(data.height_m_estimated)
        ? data.height_m_estimated.toFixed(1) + ' m'
        : '待核';
      byId('height-confidence').textContent = String(data.height_method || '').includes('分歧')
        ? '低 · 来源分歧' : data.height_confidence || '未核';
      byId('building-source').textContent = before.checked ? 'V0.13 · 发图前' : extra?.photos?.length ? extra.photos.join('、')+' · 用户实拍与指认' : data.height_source_id
        ? data.source + ' · 高度 ' + data.height_source_id
        : data.source;
      byId('building-note').textContent = before.checked ? '正在显示发图前的原模型，已确认楼名用于定位。' : extra ? extra.review || ('附件对应置信度'+extra.identity_confidence+'。外观和顶部高度待核。') : data.evidence_note;
      list.value = id;
      const sourceLink = byId('source-link');
      const hasHeight = Number.isFinite(data.height_m_estimated);
      sourceLink.hidden = !hasHeight;
      sourceLink.href = String(data.height_source_id).includes('S37')
        ? 'https://zenodo.org/records/7824061' : 'https://zenodo.org/records/15487006';
      for (const detail of roofDetails) {
        detail.visible = byId('roof-layer').checked && detail.userData.owner_gis_id !== data.gis_id;
      }
    } else {
      for (const detail of roofDetails) detail.visible = byId('roof-layer').checked;
    }
    byId('selection').hidden = !object;
    byId('empty').hidden = Boolean(object);
    document.body.dataset.selection = object?.userData.gis_id || '';
    draw();
  }
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button === 0) down = [event.clientX, event.clientY];
  });
  canvas.addEventListener('pointerup', (event) => {
    const start = down;
    down = undefined;
    if (!start || event.button || Math.hypot(event.clientX - start[0], event.clientY - start[1]) > 5) return;
    const bounds = canvas.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1,
      -(event.clientY - bounds.top) / bounds.height * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const candidates = toggle.checked
      ? [...roofs.filter(r => !supplied.has(r.userData.gis_id)), ...supplied.values()].filter(r => r.visible && !r.userData.owner_gis_id?.startsWith('TRK'))
      : [...roofs, ...roofDetails.filter(r=>r.visible)];
    const hit = ray.intersectObjects(candidates, false)[0]?.object;
    select(hit?.userData.owner_gis_id ? lookup(hit.userData.owner_gis_id) : hit);
  });
  byId('focus-building').addEventListener('click', () => {
    if (!selected) return;
    projection(false);
    const bounds = new Box3().setFromObject(selected);
    const target = bounds.getCenter(new Vector3());
    const size = bounds.getSize(new Vector3());
    controls.target.copy(target);
    camera.position.copy(target).add(new Vector3(90,85,110));
    camera.zoom = Math.min(8, 800 / Math.max(size.x,size.z,60));
    camera.updateProjectionMatrix();
    controls.update();
    document.body.dataset.view = 'building';
    draw();
  });
  byId('clear').addEventListener('click', () => select(undefined));
  canvas.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') select(undefined);
  });

  light = await setupLight(scene,renderer,draw);
  new ResizeObserver(resize).observe(map);
  resize();
  setView(document.body.dataset.initialView || 'overview');
  controlsPanel.disabled = false;
  byId('overlay').disabled = false;
  byId('roof-layer').disabled = toggle.checked;
  search.disabled = list.disabled = false;
  status.hidden = true;
  document.body.dataset.ready = 'true';
}

openModel().catch((error) => {
  console.error(error);
  status.textContent = '当前浏览器无法显示 WebGL 模型。可打开随包的 GLB 或 Blender 工程。';
  status.setAttribute('role', 'alert');
  document.body.dataset.ready = 'error';
});
