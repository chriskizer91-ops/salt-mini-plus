/* =====================================================================================
   THE BEACON IN THE STUDIO: the mid-1990s three-door economy hatch (00_game here: its body, face, tail and build),
   built finer, with each part modelled again in this folder, one file a part: 81 the wheel, 82 the face (the lamps
   round the nose's corners, the grille slot, the bumper's intake), 83 the tail (the lamps up its corners, the plate),
   84 the mirrors and the rub strips, 85 the cabin, 87 the engine bay. What the game paints on as decals and this
   folder builds again is left off the game's body (skip).
   The Sleeper and the Drift car will be two more entries here on the same body (as the Hatch's Group B is): each
   calls these same pieces with its own choices (o) and adds its bolt-ons.
   ===================================================================================== */
/* the Studio build itself, for the Beacon's other builds to call with their own choices (o.wheel, o.face, o.tail,
   o.engine: 81, 82, 83, 87) */
function bc1Build(out,o={}){
  const lk=out.b.look;
  const W=bcWheel(lk.tyre,o.wheel||{});out.wheel=out.wheelR=W.spin;out.brake=out.brakeR=W.fixed;
  {const ar=new MB();hdArches(ar,out);out.hd.arches=ar;}
  {const f=new MB();bcFace(f,out,o.face||{});out.hd.face=f;}
  {const t=new MB();bcTail(t,out,o.tail||{});out.hd.tail=t;}
  {const c=new MB();bcCabin(c,out);out.hd.cabin=c;}
  {const t=new MB();bcMirrors(t,out);hdHandles(t,out);hdWipers(t,out,{rear:1,blades:[[-.6,.04,-.47],[.0,.6,.1]]});hdFuel(t,out);bcStrip(t,out);bcShuts(t,out);out.hd.trim=t;}
  out.bay=bcBay(out,o.engine);
  out.under=hdUnder(out);
}
HD_CARS.beacon={
  skip:{FACES:['beacon'],TAILS:['beacon'],EXTRAS:['beaconStrip']},
  build(out){bc1Build(out,{});},
  views:{cabin:D=>{const G=D.G,u=G.pillars[0][0]-.15;return {p:[D.X(u),D.belt(u)+.5,1.6],t:[D.X(G.cowl+.4),D.belt(u)-.2,-.3]};}}
};
