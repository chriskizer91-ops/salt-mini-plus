/* =====================================================================================
   THE BEACON'S STUDIO 2 (KIT.setAlt('2') picks HD_CARS.beacon2 for the build 'beacon'): its Studio car (80 to 87 here)
   with the rest of it built again, on its own Studio 2 kit (90 to 94):
   - the underside, whole, as its reference sheet draws it (91): the pressed pan and the legs, the subframe with its
     arms, struts, rack and anti-roll bar, the drive shafts, the sump and the gearbox from below, the exhaust down the
     right through the catalyst and a middle box to the silencer and the game's tip, the tank, the lines, the twist
     beam with its springs and dampers;
   - its own engine bay (92): the 1.6 four across the nose with its manifold, mounts and plumbing;
   - the road-car bits a mid-1990s hatch wears (93): plates, badges, repeaters, locks, the aerial, seals, the high
     stop lamp;
   - the cabin finished (94); deeper wheel houses; the tyres' lettering and the finer wheel cover (81, o.fine).
   bc2Build(out, o) is the build itself, for the Beacon's other builds to call with their own choices.
   ===================================================================================== */
function bc2Build(out,o={}){
  const lk=out.b.look;
  const W=bcWheel(lk.tyre,Object.assign({fine:1},o.wheel||{}));out.wheel=out.wheelR=W.spin;out.brake=out.brakeR=W.fixed;
  {const ar=new MB();hdArches(ar,out,{zi:[.5,.5]});out.hd.arches=ar;}
  {const f=new MB();bcFace(f,out,Object.assign({fine:1},o.face||{}));out.hd.face=f;}
  {const t=new MB();bcTail(t,out,o.tail||{});out.hd.tail=t;}
  {const h=new MB();bcHoodBits(h,out);out.hd.hood=h;}
  {const c=new MB();bcCabin2(c,out,o.cabin||{});out.hd.cabin=c;}
  {const t=new MB();bcMirrors(t,out);hdHandles(t,out);hdWipers(t,out,{rear:1,blades:[[-.6,.04,-.47],[.0,.6,.1]]});hdFuel(t,out);bcStrip(t,out);bcShuts(t,out,{hood:out.hd.hood});out.hd.trim=t;}
  {const x=new MB();bcExtras2(x,out,o.extras||{});out.hd.extras=x;}
  out.bay=bcBay2(out,o.bay||{});
  out.under=bcUnder2(out,o.under||{});
}
HD_CARS.beacon2={
  skip:HD_CARS.beacon.skip,
  noGame:{under:1,exhaust:1},
  build(out){bc2Build(out,{});},
  views:HD_CARS.beacon.views
};
