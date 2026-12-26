// NOAA fractional-year approximation, local standard time UTC+8.
// Campus local frame after GLB export: east +X, up +Y, north -Z.
const rad = Math.PI / 180;
export const days = [100,172,283,355];
export const dates = ['4 月 10 日','6 月 21 日','10 月 10 日','12 月 21 日'];
export function solar(season, minutes) {
  const g = 2*Math.PI/365 * (days[season]-1 + minutes/1440 - .5);
  const {sin,cos,asin,atan2} = Math;
  const eq = 229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g));
  const dec = .006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g);
  const lat = 37.69*rad;
  const h = ((minutes + eq + 4*112.60 - 480)/4 - 180)*rad;
  const up = sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(h);
  const east = -cos(dec)*sin(h);
  const north = cos(lat)*sin(dec)-sin(lat)*cos(dec)*cos(h);
  return {alt:asin(up)/rad,az:(atan2(east,north)/rad+360)%360};
}
export function crossing(season, afternoon, altitude=6) {
  let lo=afternoon?780:0, hi=afternoon?1439:720;
  while(hi-lo>1) {
    const mid=(lo+hi)>>1;
    if ((solar(season,mid).alt<altitude)!==afternoon) lo=mid;
    else hi=mid;
  }
  return hi;
}
