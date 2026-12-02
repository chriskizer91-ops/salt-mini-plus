/* =====================================================================================
   THE BEACON DRIFT IN THE STUDIO (the game's build 'beaconDrift', cars/beacon/00_game: "Sideways is the short way
   round"): the Stock's body and its pieces (cars/beacon, 80 to 99) with the drift car's own, here:
   - 80 (this file): the two entries; bdWheel, its 15-inch deep-dish five-spoke (a polished lip, five thick spokes set
     well back, the big brake and its red caliper behind them) on a 225/45 semi-slick; bdBay, the turbo straight-six
     swapped in lengthways (79_bay hdBayGen: six in a row, the turbo on its right) with a strut brace, a catch can and
     an oil cooler behind the bumper.
   - 91: the underside turned round for rear-wheel drive: the gearbox in a taller tunnel, the propshaft, the live axle
     on four links and a Panhard rod with coil-overs, a straight exhaust, a fuel cell under the boot.
   - 94: the cabin stripped: a roll cage, harnesses on the two buckets, the hydraulic handbrake, an extinguisher.
   The bolted arches, the splitter, the wing over the hatch, the diffuser, the bonnet's vents and pins, the skirts and
   the cream slash are the game's own parts (00_game, 23_parts), kept; the arches are turned finer (73_arch hdFlares).
   ===================================================================================== */
function bdWheel(w,o={}){
  const spin=new MB(),fixed=new MB(),T=hdTyre(spin,w,o.fine?{kind:'perf',steps:288}:{kind:'perf'});if(o.fine)bcTyreMarks(spin,T,['OXO  XOX  OXO','IIII 8 A 8 IIII']);
  const rimR=w.rim*.0254/2,hw=w.W/2,zo=hw*.77,fz=zo-.07,RM=SV([1,1,1],MAT.RIM),POL=HC.BRUSH,r1=rimR-.014;
  hdRimParts(spin,w,{lugs:4,pcd:.1,face:fz+.004,lip:POL,barrel:HC.CAST,lugR:.0105,lugH:.024,lugA:PI/4,valveA:PI/5});
  /* the deep lip: a polished wall from the rim's edge back to the spokes' ring, a row of small bolts round its foot */
  hdPart(spin,mb=>{hdRev(mb,[[rimR-.012,zo+.004],[rimR-.013,zo-.02],[r1,fz+.016],[r1-.004,fz+.006],[r1-.016,fz+.004]],128,POL,0,TAU,true);},40);
  hdPart(spin,mb=>{for(let k=0;k<30;k++){const a=k/30*TAU,c=[Math.cos(a)*(r1-.009),Math.sin(a)*(r1-.009),fz+.005];cpHex(mb,c,[0,0,1],.0032,.003);}},25);
  /* five thick spokes from the hub out to the ring, each a rounded bar swelling toward the rim, and the hub's disc */
  for(let k=0;k<5;k++){const a=k/5*TAU+PI/2,c=Math.cos(a),s=Math.sin(a),n=o.fine?14:8,path=[];for(let i=0;i<=n;i++){const t=i/n,r=.04+(r1-.012-.04)*t;path.push([c*r,s*r,fz-.004+.012*Math.sin(t*PI)*(1-t*.4)]);}
    hdPart(spin,mb=>{suvSweepVar(mb,path,i=>{const t=i/n;return hdRRect(.012,.02+.012*t*t+.008*(1-t)*(1-t),.008,o.fine?5:3);},RM,[0,0,1],true);},40);}
  hdPart(spin,mb=>{hdRev(mb,[[.066,fz-.012],[.066,fz+.004],[.06,fz+.008],[.05,fz+.008]],64,RM,0,TAU,true);hdRev(mb,[[.03,fz+.008],[.029,fz+.02],[.022,fz+.026],[0,fz+.027]],48,RM,0,TAU,true);},40);
  hdBrake(spin,fixed,w,{ro:.14,ri:.086,zc:-.03,pistons:2});
  return {spin,fixed,tris:(spin.p.length+fixed.p.length)/9};
}
function bdBay(car,o={}){
  const K=HDK,D=K.D,X=K.X,H=D.hood,edge=u=>D.topY(u,H.hz(u));
  const B=hdBayGen(car,{engine:{layout:'I4',cyl:6,turbo:1,efans:1,block:'#2b2c2f',head:'#9a9da2',cover:'#b0201c',coverPaint:1,leads:'#b0201c'},tubeR:.04});
  if(o.more){const RED=SMC('#c8241c',SM.PAINTED),ALU=SMC('#a3a6ab',SM.CAST),HOSE=SMC('#141414',SM.HOSE);
    /* the strut brace across the towers, bowed forward over the engine's front */
    hdPart(B.bay,mb=>{const u=D.uFa+.03,y=archY(D,u)+.075,a=[X(u),y,-.56],c=[X(u),y,.56],m=[X(u-.34),Math.min(edge(u-.34)-.06,y+.03),0];
      hdTube(mb,suvPath([a,V3.lerp(a,m,.75),m,V3.lerp(c,m,.75),c],4,2),.016,14,RED,false,true);for(const e of [a,c]){hdCyl(mb,V3.add(e,[0,-.014,0]),V3.add(e,[0,-.006,0]),.064,.064,28,RED);for(let q=0;q<3;q++){const an=q/3*TAU+.4;cpHex(mb,V3.add(e,[Math.cos(an)*.046,-.006,Math.sin(an)*.046]),[0,1,0],.008,.007);}}},35);
    /* the catch can on the firewall's right with its two hoses, the oil cooler low behind the bumper on the left */
    hdPart(B.bay,mb=>{const u=H.u1-.1,c=[X(u),edge(u)-.2,.5];hdCyl(mb,V3.add(c,[0,-.06,0]),V3.add(c,[0,.05,0]),.035,.035,24,ALU);hdCyl(mb,V3.add(c,[0,.05,0]),V3.add(c,[0,.06,0]),.03,.026,24,RED);
      for(const dz of [-.015,.015])hdTube(mb,suvPath([V3.add(c,[0,.06,dz]),V3.add(c,[.08,.09,dz-.1]),[X(D.uFa),edge(D.uFa)-.16,.14+dz]],4,1),.007,8,HOSE,false,true);
      const oc=[X(.3),D.dy+.5,-.4];hdRBox(mb,oc,[.02,.06,.11],.004,ALU,2);for(let k=-6;k<=6;k++)hdRBox(mb,V3.add(oc,[.021,k*.0085,0]),[.002,.002,.1],.001,SMC('#5d6064',SM.ENGINE),1);
      for(const e of [-1,1])hdTube(mb,suvPath([V3.add(oc,[-.02,.04*e,.09]),V3.add(oc,[-.12,.02*e,.16]),[X(.62),D.dy+.42,-.16]],4,1),.008,8,SMC('#2456a8',SM.HOSE),false,true);},35);}
  bcUnderBonnet(B);return B;
}
/* the bonnet's two vents let into it (in place of the game's painted ones): slats across a dark pocket; the pins at
   its front corners: a plate, the pin through it, its clip */
function bdHood(out,car){const K=HDK,D=K.D,X=K.X;
  for(const s of [1,-1]){hdVentTop(out,[car.hood],[[.5,s*.22],[1.05,s*.24],[1.05,s*.58],[.5,s*.52]],{deep:.028,pitch:.034});
    const u=.255,z=s*.6,c=[X(u),K.topY(u,.6),z];hdPart(out,mb=>{hdCyl(mb,c,V3.add(c,[0,.003,0]),.022,.021,24,SMC('#b4b7bb',SM.BRUSH));hdCyl(mb,c,V3.add(c,[0,.02,0]),.005,.005,10,MM.CHROME);
      hdTube(mb,[V3.add(c,[-.02,.012,0]),V3.add(c,[.012,.012,0]),V3.add(c,[.02,.012,s*.012])],.0018,6,MM.CHROME,false,true);},40);}}
/* the wing over the hatch's top edge (in place of the game's, 00_game EXTRAS.beaconWing, on its lines): an aerofoil
   lofted across, cambered and a little bowed, a lip standing along its trailing edge; an endplate each end with a
   swept top; two raked stays up from the roof, each on a foot with its bolts */
function bdWing(out,car){const K=HDK,D=K.D,G=D.G,X=K.X,BK=SV([.022,.022,.024],MAT.METAL),uw=G.rr+.05,x=X(uw),yw=K.topY(G.rr-.1,0)+.15,hw=.66,c=.23,th=.024,aoa=.16;
  const af=[];for(let i=0;i<40;i++){const a=i/40*TAU,q=.5+.5*Math.cos(a),t=Math.sin(a);af.push([q,(t<0?t*1.0:t*.38)*Math.pow(Math.sin(Math.acos(2*q-1)),.9)]);}
  hdPart(out,mb=>{const rings=[];for(let k=0;k<=48;k++){const z=-hw+2*hw*k/48,bow=.012*(1-Math.pow(z/hw,2));rings.push(af.map(([q,t])=>[x-q*c,yw+bow+t*th+q*c*Math.sin(aoa)*1.1,z]));}hdLoft(mb,rings,BK,true);hdCap(mb,rings[0],BK,true);hdCap(mb,rings[48],BK,false);
    hdRBox(mb,[x-c+.002,yw+c*Math.sin(aoa)*1.1+.018,0],[.0025,.016,hw],.001,BK,1);},40);
  for(const s of [1,-1]){hdPart(out,mb=>{hdExtrude(mb,[[x+.035,yw-.075],[x+.03,yw+.04],[x-.06,yw+.075],[x-c-.03,yw+.105],[x-c-.055,yw+.06],[x-c-.05,yw-.075]],s*(hw+.001)-.004,s*(hw+.001)+.004,BK,.002,2,true);},35);
    const z=s*.38,f0=[X(G.rr-.16),K.topY(G.rr-.16,.38)],f1=[X(G.rr-.02),K.topY(G.rr-.02,.38)];
    hdPart(out,mb=>{hdExtrude(mb,[[f0[0],f0[1]-.004],[f1[0],f1[1]-.004],[x-c*.72,yw-.012],[x-c*.3,yw-.012]],z-.006,z+.006,BK,.003,2,true);
      hdRBox(mb,[(f0[0]+f1[0])/2,(f0[1]+f1[1])/2+.002,z],[.085,.004,.03],.003,BK,2);for(const e of [-1,1])for(const d of [-.06,.06])cpHex(mb,[(f0[0]+f1[0])/2+d,(f0[1]+f1[1])/2+.006,z+e*.02],[0,1,0],.006,.004);},35);}}
HD_CARS.beaconDrift={
  skip:{FACES:['beaconDrift'],TAILS:['beacon'],FRONTS:['lip'],EXTRAS:['beaconStrip','beaconWing']},
  build(out){
    const lk=out.b.look;
    const W=bdWheel(lk.tyre);out.wheel=out.wheelR=W.spin;out.brake=out.brakeR=W.fixed;
    {const ar=new MB();hdArches(ar,out);cgDropFlare(out);out.hd.arches=ar;}
    {const fl=new MB();hdFlares(fl);cgFlareBolts(fl,out);out.hd.flares=fl;}
    {const f=new MB();bcFace(f,out,{ic:2});out.hd.face=f;}
    {const t=new MB();bcTail(t,out,{});out.hd.tail=t;}
    {const c=new MB();bcCabin(c,out);out.hd.cabin=c;}
    {const t=new MB();bcMirrors(t,out);hdHandles(t,out);hdWipers(t,out,{rear:1,blades:[[-.6,.04,-.47],[.0,.6,.1]]});bcStrip(t,out);bcShuts(t,out);hdLip(t,out);bdWing(t,out);out.hd.trim=t;}
    out.bay=bdBay(out);
    out.under=hdUnder(out);
  },
  get views(){return HD_CARS.beacon.views;}
};
HD_CARS.beaconDrift2={
  skip:Object.assign({},HD_CARS.beaconDrift.skip,{HOODS:['vents']}),
  noGame:{under:1,exhaust:1},
  build(out){
    const lk=out.b.look,keep=Object.assign({},BC_FLOOR);
    /* (the floor's tunnel is taller and runs back to the axle: the gearbox and the propshaft live in it) */
    Object.assign(BC_FLOOR,{tunnel:.2,tunnelW:.15,tunnelEnd:3.3});
    try{
      const W=bdWheel(lk.tyre,{fine:1});out.wheel=out.wheelR=W.spin;out.brake=out.brakeR=W.fixed;
      {const ar=new MB();hdArches(ar,out,{zi:[.5,.5]});cgDropFlare(out);out.hd.arches=ar;}
      {const fl=new MB();hdFlares(fl);cgFlareBolts(fl,out);out.hd.flares=fl;}
      {const f=new MB();bcFace(f,out,{fine:1,ic:2});out.hd.face=f;}
      {const t=new MB();bcTail(t,out,{});out.hd.tail=t;}
      {const h=new MB();bcHoodBits(h,out);bdHood(h,out);out.hd.hood=h;}
      {const c=new MB();const ctx=bcCabin2(c,out,{rally:1});bdCabin(c,out,ctx);out.hd.cabin=c;}
      {const t=new MB();bcMirrors(t,out);hdHandles(t,out);hdWipers(t,out,{rear:1,blades:[[-.6,.04,-.47],[.0,.6,.1]]});bcStrip(t,out);bcShuts(t,out,{hood:out.hd.hood});hdLip(t,out);bdWing(t,out);out.hd.trim=t;}
      {const x=new MB();bcExtras2(x,out,{noPlate:1,noFlaps:1});out.hd.extras=x;}
      out.bay=bdBay(out,{more:1});
      out.under=bcUnder2(out,{noRear:1,noShafts:1,noExhaust:1,noEngine:1,noTank:1,spring:'#c8241c',damper:'#d8d4c6'});
      bdUnder(out.under,out);
    }finally{Object.assign(BC_FLOOR,keep);}
  },
  get views(){return HD_CARS.beacon.views;}
};
