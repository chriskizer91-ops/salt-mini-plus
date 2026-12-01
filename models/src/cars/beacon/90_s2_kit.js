/* =====================================================================================
   THE BEACON'S STUDIO 2 KIT (its three builds share the body; 91 to 94 here build on this):
   - bcLay: the layout: where the wheels are (the game's), the engine across the nose as the bay sets it (79_bay: its
     crank's line, the gearbox on its left end, the differential behind it), the rear beam's pivots ahead of the rear
     wheels, where the tailpipe ends (the game's tip).
   - bcCarpet, bcPanY: the cabin's carpet as the cabin lays it (79_cabin: the toe board up to the firewall, the tunnel,
     the heel board up to the floor under the rear seat and the boot) and the floor's pan 3.5 cm under it, which the
     underside builds with its pressings (bcPress: the beads and stiffening panels stamped into it).
   ===================================================================================== */
const BC_FLOOR={y:.29,toe:.2,tunnel:.09,tunnelW:.12,tunnelEnd:2.75,rise:[2.72,.08]};
function bcCarpet(u,z,dy){const G=HDK.D.G,toe=sm01((G.cowl+.34-u)/.28),rise=sm01((u-BC_FLOOR.rise[0])/.06)*BC_FLOOR.rise[1],
  tun=u<BC_FLOOR.tunnelEnd?BC_FLOOR.tunnel*Math.exp(-Math.pow(z/BC_FLOOR.tunnelW,2)):0;return BC_FLOOR.y+dy+toe*BC_FLOOR.toe+rise+tun;}
/* the pressings: each [u0, u1, z0, z1, depth (down, metres)], both sides; long beads under the footwells, panels under
   the seats, cross beads on the heel board's step and the boot floor */
const BC_PRESS=[[1.5,1.94,.19,.33,.012],[1.5,1.94,.39,.6,.012],[1.58,1.86,.44,.55,.006],[2.04,2.64,.18,.42,.012],[2.04,2.64,.48,.63,.012],[2.14,2.54,.24,.36,.006],
  [2.8,3.0,.12,.44,.01],[3.3,3.56,.06,.44,.008],[3.62,3.9,.3,.42,.01]];
function bcPress(u,z){const az=Math.abs(z);let d=0;for(const [u0,u1,z0,z1,h] of BC_PRESS){if(u<u0-.02||u>u1+.02||az<z0-.02||az>z1+.02)continue;
    d+=h*sm01((u-u0)/.02+.5)*sm01((u1-u)/.02+.5)*sm01((az-z0)/.02+.5)*sm01((z1-az)/.02+.5);}
  /* (fine cross ribs on the boot's floor) */
  if(u>3.3&&u<3.56&&az<.44&&az>.06)d+=.004*Math.max(0,Math.sin((u-3.3)*TAU/.052))*sm01((az-.06)/.03)*sm01((.44-az)/.03);
  return d;}
function bcPanY(u,z,dy){return bcCarpet(u,z,dy)-.035-bcPress(u,z);}
function bcLay(car,o={}){const K=HDK,D=K.D,lk=D.look,dy=D.dy,R=lk.tyre.R,H=D.hood,uF=H.u0+.09,uR=H.u1-.02;
  const L={D,dy,R,tw:lk.track/2,twR:(lk.trackR||lk.track)/2,W:lk.tyre.W,uFa:D.uFa,uRa:D.uRa,yb:y=>y+dy,
    /* the engine (79_bay hdBayGen's place for one across the nose): its crank at u, its timing end on the right */
    uc:clamp((uF+.5+uR-.34)/2,uF+.42,uR-.3),zc:.06,hx:.26,yC:car.bay&&car.bay.pivot?car.bay.pivot[1]:.5+dy,
    hubZ:lk.track/2-.11,hubZR:(lk.trackR||lk.track)/2-.11};
  /* the differential in the gearbox, behind the crank and a little to the left */
  L.diff=[L.uc+.2,R+.005,-.14];
  /* the rear beam: its pivots on the body, the cross beam between the arms */
  L.uPiv=D.uRa-.38;L.uBeam=D.uRa-.25;
  /* the tailpipe's end (the game's tip, 23_parts exhausts 'single') */
  L.tip=[D.L-.13,.39+dy+D.B.fit.rdy,.6];
  return L;}
