/* =====================================================================================
   THE BEACON'S UNDERSIDE (Studio 2), in place of the game's (the SUV's ladder frame, as it hangs under every body).
   What a mid-1990s front-drive unibody has under it, nose to tail, as its reference sheet draws it:
   - The skin's own floor kept at the nose, along the rockers and at the tail, in the floor's coating; between them the
     pan built here (90 bcPanY): the toe board, the tunnel, the pressings stamped into it, the heel board's step, the
     boot's floor and the spare's well; the sills' pinch welds and four jacking pads, the drain plugs.
   - The legs pressed into the shell: from the bumper's beam back under the bay, down under the toe board and along
     the floor, up over the rear beam to the tail; the cross members between them.
   - The front: the subframe under the engine on four bushes (two side members, a cross member ahead and one behind,
     the brace between them), the lower arms on it, the struts (the knuckle, the damper and its spring up into the
     tower), the anti-roll bar and its links, the steering rack on the subframe's back with its boots and track rods,
     the drive shafts out of the gearbox in their boots (the right one longer, on its bearing).
   - The sump with its plug and the gearbox's case and differential from below (the bay, 92, builds the engine above).
   - The exhaust on the right: the downpipe's flange behind the engine, a flex joint, the catalyst under its shield
     with the sensor ahead of it, the pipe along the right of the tunnel through a small middle box, under the rear
     beam to the silencer across the right of the tail, the tailpipe out to the game's tip; the hangers.
   - The tank under the rear seat ahead of the beam in its two straps, the filler's hose up into the right rear wheel
     house; the lines along the floor (two brake lines, the fuel's feed and return), the handbrake's cables.
   - The rear: the twist beam (two trailing arms on their pivots, the open cross beam between them, the stub axles),
     a coil spring on each arm up into the body's seat, a damper behind each wheel.
   o: the build's choices: spring and damper (their colours), exhaust 'straight' (a pipe in place of the middle box),
   pipe (the exhaust's radius), noRear (the rear beam, springs and dampers left to the build: a rear-drive conversion
   builds its own axle), noShafts (the same for the front's drive shafts), noExhaust, noEngine (the sump and gearbox
   from below: an engine turned lengthways is its build's), panel (a flat aluminium panel under the middle of the
   floor), noTank (the tank and the spare's well: a build with a fuel cell), brace (a cross brace from the subframe back to the legs), tipK (a bigger tailpipe).
   ===================================================================================== */
function bcUnder2(car,o={}){
  const K=HDK,D=K.D,X=K.X,lk=D.look,L=D.L,LY=bcLay(car,o),dy=LY.dy,yb=LY.yb,U=new MB(),G=D.G;
  const Pt=(u,y,z)=>[X(u),y,z],part=(f,deg=35,oo=null,M=null)=>hdPart(U,f,deg,oo,M);
  const COAT=SMC('#5d6064',SM.BEDLINER),COATD=SMC('#4c4f53',SM.BEDLINER),SEAM=SMC('#6a6d71',SM.ENGINE),FRAME=SMC('#2a2b2e',SM.PAINTED),
    ARM=SMC('#34363a',SM.PAINTED),ALU=SMC('#a3a6ab',SM.CAST),FORGE=SMC('#5c5f63',SM.ENGINE),STEEL=SMC('#2a2b2e',SM.ENGINE),
    EXH=SMC('#a7a8a6',SM.SATIN),EXHB=SMC('#6e5c4a',SM.CAST),SHIELD=SMC('#c6c6c1',SM.BRUSH),TANK=SMC('#1b1c1e',SM.PLASTIC),
    RB=SV([.02,.02,.021],MAT.RUBBER),LINE=SMC('#c0c2c5',SM.BOLT),FUEL=SMC('#121213',SM.HOSE),HOSE=SMC('#141415',SM.HOSE),CLIP=SMC('#121214',SM.PLASTIC),
    SPR=SMC(o.spring||'#2c2d30',SM.PAINTED),DAMP=SMC(o.damper||'#2a2b2e',SM.PAINTED),BOLT=HC.BOLT,BLK=SMC('#141516',SM.PAINTED),CV=SMC('#7d8086',SM.ENGINE);
  const pan=(u,z)=>bcPanY(u,z,dy),flat=(u,z)=>bcCarpet(u,z,dy)-.035,tw=LY.tw,hubZ=LY.hubZ,hubZR=LY.hubZR,R=LY.R,uFa=D.uFa,uRa=D.uRa,uT=G.cowl+.06,uB=L-.1;
  /* (the floor's edge: the rockers' inner face, the wheel houses' inner walls at the rear) */
  const zE=u=>Math.min(secKeys(D,clamp(u,0,L)).P[0][0]-.012,Math.abs(u-uRa)<D.archB.a+.04?.5:.72);

  /* ================= the skin's underside ================= */
  {const sk=hdUnder(car);
    hdDrop(sk,c=>{const u=D.uC-c[0];return u>.2&&u<uB&&Math.abs(c[2])<D.plan(clamp(u,0,L))*.82;});
    for(let t=0;t<sk.m.length/3;t++)for(let k=0;k<3;k++){const i=t*12+k*4;sk.c[i]=COAT[0][0];sk.c[i+1]=COAT[0][1];sk.c[i+2]=COAT[0][2];sk.m[t*3+k]=COAT[2];}
    hdPut(U,sk);Object.assign(car.hide,{p:[],n:[],c:[],m:[]});}

  /* ================= the floor ================= */
  {const nz=o.coarse?40:132,du=o.coarse?.03:.0105,zs=[];for(let k=0;k<=nz;k++)zs.push(-1+2*k/nz);
    part(mb=>{const rows=[];for(let u=uT;u<=uB+1e-6;u+=du){const ze=zE(u);rows.push(zs.map(t=>{const z=t*ze;return Pt(u,pan(u,z),z);}));}hdLoft(mb,rows,COAT,false,true);},40);
    /* its walls up to the rockers where the pan stands above them, and in the rear wheel houses */
    for(const s of [1,-1])part(mb=>{const rows=[];for(let u=uT;u<=uB+1e-6;u+=.03){const ze=zE(u),y0=pan(u,s*ze),P0=secKeys(D,clamp(u,0,L)).P[0],yl=Math.min(y0,Math.max(P0[1],yb(.2)));rows.push([Pt(u,y0,s*ze),Pt(u,yl,s*(ze+.006)),Pt(u,yl-.002,s*(P0[0]+.004))]);}
      hdLoft(mb,rows,COATD,false,s>0);},30);}
  /* the sills: the pinch weld along the bottom, the jacking pads */
  for(const s of [1,-1]){part(mb=>{const pts=[];for(let u=uFa+D.arch.a+.04;u<=uRa-D.archB.a-.04;u+=.04){const P1=secKeys(D,u).P[1];pts.push(Pt(u,P1[1]+.004,s*(P1[0]-.012)));}
      hdSweep(mb,pts,[[-.002,-.016],[.002,-.016],[.002,.006],[-.002,.006]],SEAM,[0,1,0],true,true);},30);
    for(const u of [uFa+D.arch.a+.12,uRa-D.archB.a-.12]){const P1=secKeys(D,u).P[1],c=Pt(u,P1[1]-.01,s*(P1[0]-.012));
      part(mb=>{hdRBox(mb,V3.add(c,[0,.005,-s*.008]),[.05,.004,.026],.004,STEEL,2);hdCyl(mb,V3.add(c,[0,.004,-s*.01]),V3.add(c,[0,-.008,-s*.01]),.028,.026,24,RB);},30);}}
  /* the drain plugs, and the seam sealer's beads where the pan's panels join */
  part(mb=>{for(const [u,z] of [[1.46,.56],[1.8,.1],[2.1,.42],[2.68,.56],[3.2,.3],[3.58,.2]])for(const s of [1,-1]){const c=Pt(u,pan(u,s*z)-.001,s*z);hdCyl(mb,c,V3.add(c,[0,-.005,0]),.02,.018,18,RB);}},30);
  part(mb=>{for(const u of [2.1,2.69,3.28]){const pts=[];for(let k=0;k<=40;k++){const z=-.66+1.32*k/40;if(Math.abs(z)<zE(u)-.02)pts.push(Pt(u,pan(u,z)-.002,z));}hdTube(mb,pts,.005,5,SMC('#9a9589',SM.BEDLINER),false,true);}},40);
  /* the spare's well in the boot's floor, left of the silencer, its plug */
  if(!o.noTank)part(mb=>{hdRev(mb,[[.27,0],[.262,.02],[.24,.05],[.2,.062],[.05,.066],[0,.066]],48,COAT);},35,null,M4.mul(M4T(X(3.66),pan(3.66,-.14)-.002,-.14),M4RX(PI/2)));
  if(!o.noTank)part(mb=>{const c=Pt(3.66,pan(3.66,-.14)-.07,-.14);hdCyl(mb,c,V3.add(c,[0,-.005,0]),.03,.028,20,RB);},30);

  /* ================= the legs and the cross members ================= */
  const RZ=.48,RW=.032,legY=u=>u<1.05?yb(.37):u<1.42?lerp(yb(.37),flat(1.42,RZ)-.026,sm01((u-1.05)/.37)):u<2.92?flat(u,RZ)-.026:u<3.14?lerp(flat(2.92,RZ)-.026,yb(.42),sm01((u-2.92)/.22)):yb(.42),
    legH=u=>u<1.05?.042:.026;
  for(const s of [1,-1]){const us=[];for(let u=.1;u<=uB+1e-6;u+=.03)us.push(u);
    part(mb=>{suvSweepVar(mb,us.map(u=>Pt(u,legY(u),s*RZ)),i=>hdRRect(RW,legH(us[i]),.008,3),COATD,[0,1,0],true);},40);
    part(mb=>{for(const u of [.3,.6,1.6,2.0,2.4,3.4,3.8]){const c=Pt(u,legY(u)-legH(u)-.0005,s*RZ);hdCyl(mb,c,V3.add(c,[0,-.002,0]),.012,.012,14,SMC('#060607',SM.PAINTED));}},20);}
  /* the cross members pressed onto the floor: under the front seats, at the heel board */
  for(const u of [1.98,2.7])part(mb=>{const pts=[];for(let k=0;k<=24;k++){const z=-.64+1.28*k/24;pts.push(Pt(u,flat(u,z)-.02,z));}hdSweep(mb,pts,hdRRect(.035,.02,.008,3),COATD,[0,1,0],true,true);},40);
  /* the bumper's beam across the legs' ends, the front tow eye; the rear beam and its tow eye */
  {const y=yb(.36);part(mb=>{const pts=[];for(let z=-.6;z<=.601;z+=.05)pts.push(Pt(.1+.05*Math.pow(Math.abs(z)/.6,2),y,z));hdSweep(mb,pts,hdRRect(.022,.04,.006,3),FRAME,[0,1,0],true,true);},40);
    part(mb=>{const c=Pt(.07,y-.03,.4);hdCyl(mb,c,V3.add(c,[.03,0,0]),.016,.016,16,STEEL);const r=[];for(let k=0;k<=20;k++){const a=k/20*TAU;r.push(V3.add(c,[.045+Math.cos(a)*.022,Math.sin(a)*.022,0]));}hdTube(mb,r,.006,8,STEEL,true,false);},30);
    const yr=yb(.38);part(mb=>{const pts=[];for(let z=-.6;z<=.601;z+=.05)pts.push(Pt(L-.11,yr,z));hdSweep(mb,pts,hdRRect(.02,.035,.006,3),FRAME,[0,1,0],true,true);
      const c=Pt(L-.1,yr-.035,-.36),r=[];for(let k=0;k<=20;k++){const a=k/20*TAU;r.push(V3.add(c,[-.02+Math.cos(a)*.02,-.022+Math.sin(a)*.02,0]));}hdTube(mb,r,.006,8,STEEL,true,false);},40);}

  /* ================= the front ================= */
  /* the subframe: two side members, the cross members ahead of and behind the engine, a brace across; four bushes */
  const sfy=yb(.2),sfz=.34,sf0=uFa-.3,sf1=uFa+.24;
  for(const s of [1,-1]){cpBar(U,[Pt(sf0,sfy+.01,s*sfz),Pt(sf0+.15,sfy,s*sfz),Pt(sf1-.1,sfy,s*(sfz+.02)),Pt(sf1,sfy+.01,s*(sfz+.04))],.028,.022,.008,FRAME,[0,1,0],38);
    for(const u of [sf0+.02,sf1-.02]){part(mb=>{hdSweep(mb,[Pt(u,sfy+.005,s*sfz),Pt(u,sfy+.015,s*.42),Pt(u,sfy+.03,s*(RZ-.02))],[[-.03,-.02],[.03,-.02],[.03,.02],[-.03,.02]],FRAME,[0,1,0],true,true);},30);
      cpBush(U,Pt(u,(sfy+.05+legY(u)-legH(u))/2,s*(RZ-.005)),[0,1,0],.03,Math.max(.02,legY(u)-legH(u)-sfy-.05));}}
  for(const u of [sf0,sf1])part(mb=>{const pts=[];for(let k=0;k<=14;k++)pts.push(Pt(u,sfy+.004,-sfz-.02+2*(sfz+.02)*k/14));hdSweep(mb,pts,hdRRect(.028,.022,.008,3),FRAME,[0,1,0],true,true);},40);
  part(mb=>{for(const s of [1,-1])hdSweep(mb,[Pt(sf1,sfy-.012,s*.3),Pt((sf0+sf1)/2,sfy-.014,0),Pt(sf0,sfy-.012,-s*.3)],[[-.022,-.004],[.022,-.004],[.022,.004],[-.022,.004]],FRAME,[0,1,0],true,true);
    for(const [u,z] of [[sf1,.3],[sf1,-.3],[sf0,.3],[sf0,-.3],[(sf0+sf1)/2,0]])cpHex(mb,Pt(u,sfy-.017,z),[0,-1,0],.011,.007);},30);
  /* each side: the lower arm (its two bushes on the subframe, the ball joint), the knuckle and its steering arm, the
     strut up into the tower, the drive shaft */
  for(const s of [1,-1]){const Q=([u,y,z])=>Pt(u,y,s*z),bj=Q([uFa,.185+(R-.305),hubZ-.02]),fp=Q([uFa-.03,sfy+.012,sfz+.03]),rp=Q([uFa+.21,sfy+.012,sfz+.05]);
    cpBar(U,[fp,Q([uFa-.015,sfy+.006,(sfz+hubZ)/2]),bj],.024,.012,.006,ARM,[0,1,0],40);cpBar(U,[rp,Q([uFa+.12,sfy+.005,(sfz+hubZ)/2+.01]),bj],.02,.011,.006,ARM,[0,1,0],40);
    part(mb=>{hdSweep(mb,[V3.lerp(fp,bj,.3),V3.lerp(rp,bj,.38)],[[-.016,-.005],[.016,-.005],[.016,.005],[-.016,.005]],ARM,[0,1,0],true,true);},30);
    cpBush(U,fp,[1,0,0],.022,.05);cpBush(U,rp,[0,1,0],.03,.03);
    part(mb=>{ball(mb,bj,.022,14,FORGE);hdCyl(mb,bj,V3.add(bj,[0,.045,0]),.012,.01,12,FORGE);cpHex(mb,V3.add(bj,[0,-.02,0]),[0,-1,0],.01,.006);},30);
    const kn=Q([uFa,R,hubZ-.035]);part(mb=>{hdRBox(mb,V3.add(kn,[0,-.04,0]),[.05,.09,.025],.015,CV,3);hdTube(mb,[V3.add(kn,[-.03,-.03,0]),Q([uFa+.12,.31+(R-.305),tw-.13])],.012,10,CV,false,true);},30);
    const sb=V3.add(kn,[0,.06,0]),top=Q([uFa+.03,archY(D,uFa+.03)+.035,.56]),sl=V3.len(V3.sub(top,sb));
    cpCoilover(U,sb,top,{bodyL:sl*.55,s0:sl*.5,s1:sl*.92,rs:.055,turns:5,wire:.0105,spring:SPR,body:DAMP});
    /* the brake's hose from the body to the caliper */
    part(mb=>{hdTube(mb,suvPath([Q([uFa+.14,yb(.42),RZ+.02]),Q([uFa+.1,R+.1,hubZ-.1]),Q([uFa+.03,R+.06,hubZ-.05])],4,1),.0045,6,HOSE,false,true);},35);
    if(!o.noShafts){const ji=s<0?Pt(LY.diff[0],LY.diff[1],LY.diff[2]-.1):Pt(LY.diff[0],LY.diff[1],.34),jo=Q([uFa,R,hubZ-.07]);
      cpBoot(U,ji,V3.lerp(ji,jo,.22),.042,.022,5,HOSE);cpBoot(U,jo,V3.lerp(jo,ji,.2),.045,.022,6,HOSE);
      part(mb=>{hdCyl(mb,V3.lerp(ji,jo,.2),V3.lerp(ji,jo,.82),.0125,.0125,12,CV);hdCyl(mb,ji,V3.add(ji,V3.mul(V3.norm(V3.sub(ji,jo)),.03)),.045,.045,20,CV);},30);
      /* (the right one's inner half: a plain shaft out of the gearbox to a bearing on the block) */
      if(s>0)part(mb=>{const a=Pt(LY.diff[0],LY.diff[1],LY.diff[2]+.1),b=Pt(LY.diff[0],LY.diff[1],.3);hdCyl(mb,a,b,.014,.014,12,CV);hdRBox(mb,Pt(LY.diff[0],LY.diff[1]+.02,.27),[.03,.045,.014],.008,ALU,2);hdCyl(mb,Pt(LY.diff[0],LY.diff[1],.255),Pt(LY.diff[0],LY.diff[1],.285),.032,.032,18,STEEL);},30);}}
  /* the anti-roll bar across the subframe's back in its clamps, its links to the arms */
  {const y=sfy-.028,u=sf1+.03;part(mb=>{const P2=[Pt(uFa+.04,y+.012,-.57),Pt(u,y,-.46),Pt(u,y,0),Pt(u,y,.46),Pt(uFa+.04,y+.012,.57)];hdTube(mb,suvPath(P2,4,2),.0105,10,BLK,false,true);
      for(const s of [1,-1]){hdRBox(mb,Pt(u,y,s*.3),[.022,.016,.018],.004,RB,2);hdRBox(mb,Pt(u,y-.014,s*.3),[.026,.003,.03],.002,STEEL,1);hdCyl(mb,Pt(uFa+.04,y+.012,s*.57),Pt(uFa+.03,sfy+.02,s*.565),.006,.006,8,STEEL);}},35);}
  /* the steering rack behind the engine on the subframe, its boots and track rods; the column's joint up to the cabin */
  {const u=uFa+.16,y=yb(.33);part(mb=>{hdCyl(mb,Pt(u,y,-.3),Pt(u,y,.3),.025,.025,16,ALU);hdCyl(mb,Pt(u,y,-.2),Pt(u,y,-.06),.034,.034,18,ALU);
      for(const z of [-.24,.22])hdRBox(mb,Pt(u,y-.03,z),[.022,.035,.016],.006,STEEL,2);
      hdTube(mb,[Pt(u,y+.02,-.14),Pt(u+.1,y+.12,-.2),Pt(G.cowl+.02,yb(.5),-.3)],.011,8,STEEL,false,true);},35);
    for(const s of [1,-1]){const a=Pt(u,y,s*.3),b=Pt(u-.02,y-.01,s*.44),c=Pt(uFa+.12,.31+(R-.305),s*(tw-.13));cpBoot(U,a,b,.03,.016,7,HOSE);part(mb=>{hdCyl(mb,b,c,.008,.008,10,STEEL);ball(mb,c,.017,10,FORGE);cpHex(mb,V3.lerp(b,c,.75),V3.sub(c,b),.011,.014);},30);}}

  /* ================= the engine and the gearbox from below ================= */
  if(!o.noEngine){const yC=LY.yC,uc=LY.uc,z0=LY.zc-LY.hx,z1=LY.zc+LY.hx,ys=yC-.2;
    /* the sump: a pressed pan with a deeper well at the back, its flange and bolts, the drain plug */
    part(mb=>{const c=Pt(uc,yC-.165,(z0+z1)/2+.03);hdRBox(mb,c,[.158,.04,LY.hx-.04],.02,ALU,4);hdRBox(mb,V3.add(c,[-.03,-.04,.05]),[.075,.03,LY.hx-.13],.022,ALU,4);for(let k=-3;k<=3;k++)hdRBox(mb,V3.add(c,[-.03,-.071,.05+k*.03]),[.07,.003,.004],.002,ALU,1);
      hdRBox(mb,V3.add(c,[0,.039,0]),[.168,.004,LY.hx-.03],.003,SMC('#3c3d40',SM.ENGINE),1);for(let k=0;k<7;k++)for(const e of [-1,1])cpHex(mb,V3.add(c,[e*.162,.035,-(LY.hx-.06)+k*(2*LY.hx-.12)/6]),[0,-1,0],.006,.004);
      cpHex(mb,V3.add(c,[-.107,-.045,.05]),[-1,0,0],.011,.008);},35);
    /* the gearbox on the engine's left end: the bell housing, the ribbed case, the differential's bulge behind it, the
       drain and filler plugs, the gear linkage's two rods back to the tunnel */
    part(mb=>{const rings=[];for(const [t,r] of [[0,.15],[.05,.155],[.12,.14],[.3,.115],[.62,.105],[.9,.085],[1,.05]]){const z=z0-t*.33,ring=[];for(let k=0;k<28;k++){const a=k/28*TAU;ring.push(Pt(uc-Math.cos(a)*r*.95+.01*t,yC-.03+Math.sin(a)*r,z));}rings.push(ring);}
      hdLoft(mb,rings,ALU,true);hdCap(mb,rings[rings.length-1],ALU,false);
      for(let k=1;k<=6;k++){const z=z0-.03-k*.04,r=.118-.004*k;hdRBox(mb,Pt(uc,yC-.03-r*.72,z),[r*.7,.006,.004],.003,ALU,1);hdRBox(mb,Pt(uc-r*.7,yC-.03,z),[.006,r*.6,.004],.003,ALU,1);}
      const dc=Pt(LY.diff[0],LY.diff[1],LY.diff[2]);ball(mb,dc,.095,20,ALU);hdCyl(mb,V3.add(dc,[0,0,-.1]),V3.add(dc,[0,0,.1]),.06,.06,22,ALU);
      for(let k=0;k<8;k++){const a=k/8*TAU;cpHex(mb,V3.add(dc,[Math.cos(a)*.085,Math.sin(a)*.085,.03]),[0,0,1],.006,.01);}
      cpHex(mb,V3.add(dc,[.02,-.092,0]),[0,-1,0],.011,.008);cpHex(mb,Pt(uc-.12,yC-.04,z0-.2),[-1,0,0],.011,.008);
      for(const dz of [-.02,.025])hdTube(mb,suvPath([Pt(uc+.1,yC+.06,z0-.16+dz),Pt(uc+.32,yb(.3),-.08+dz),Pt(1.5,flat(1.5,dz)-.02,dz*.6),Pt(1.9,flat(1.9,dz)-.015,dz*.6)],4,1),.007,8,STEEL,false,true);},35);
    /* the engine's lower mounts: the torque rod back to the subframe */
    part(mb=>{const a=Pt(uc+.12,ys+.04,.05),b=Pt(sf1-.01,sfy+.03,.05);hdTube(mb,[a,b],.014,10,FRAME,false,true);for(const p of [a,b])hdCyl(mb,V3.add(p,[0,0,-.02]),V3.add(p,[0,0,.02]),.028,.028,16,RB);},30);}

  /* ================= the exhaust ================= */
  if(!o.noExhaust){const r=o.pipe||.022,TUBE=(pts,rr=r,m=EXH)=>part(mb=>{hdTube(mb,suvPath(pts,5,2),rr,14,m,false,true);},40);D.tips=[];
    const ys=yb(.2),fl=Pt(LY.uc+.26,yb(.3),.14),zc=.2;
    /* the downpipe's flange (the bay's manifold comes down to it), the flex joint, the oxygen sensor */
    part(mb=>{obox(mb,V3.add(fl,[.004,0,0]),[1,0,0],[0,1,0],[0,0,1],[.004,.034,.034],EXHB);for(const dd of [-.025,.025])cpHex(mb,V3.add(fl,[.008,dd,0]),[1,0,0],.007,.006);},30);
    TUBE([fl,Pt(LY.uc+.34,yb(.25),.16),Pt(1.3,ys+.01,.18)],.026);
    part(mb=>{for(let k=0;k<=8;k++){const c=Pt(1.31+k*.012,ys+.009-k*.001,.18+k*.002);hdCyl(mb,V3.add(c,[.005,0,0]),V3.add(c,[-.005,0,0]),.031,.031,18,SMC('#b8b6b0',SM.SATIN));}},30);
    part(mb=>{const c=Pt(1.45,ys+.03,zc);cpHex(mb,c,[0,1,0],.01,.007);hdCyl(mb,V3.add(c,[0,.01,0]),V3.add(c,[0,.034,0]),.007,.006,12,STEEL);hdTube(mb,[V3.add(c,[0,.034,0]),Pt(1.4,flat(1.4,.3)-.01,.3)],.003,6,HOSE,false,true);},35);
    /* the catalyst: an oval can under its shield */
    {const u0=1.52,u1=1.84,yc=ys+.004;TUBE([Pt(1.41,ys,.2),Pt(u0,yc,zc)],.026);
      part(mb=>{const rings=[];for(const [t,k] of [[0,.45],[.06,.92],[.1,1],[.9,1],[.94,.92],[1,.45]]){const u=u0+(u1-u0)*t;rings.push(hdRRect(.078*k,.044*k,.034*k,8).map(([z,y])=>Pt(u,yc+y,zc+z)));}hdLoft(mb,rings,EXH,true);hdCap(mb,rings[0],EXH,true);hdCap(mb,rings[5],EXH,false);
        for(const t of [.1,.9]){const u=u0+(u1-u0)*t,ring=hdRRect(.08,.046,.036,8).map(([z,y])=>Pt(u,yc+y,zc+z));ring.push(ring[0]);hdTube(mb,ring,.003,5,EXHB,false,false);}},40);
      part(mb=>{const rows=[];for(let u=u0-.03;u<=u1+.03;u+=.006){const row=[];for(let k=0;k<=36;k++){const a=PI*.05+PI*.9*k/36,rr=1+.022*Math.abs(Math.sin(u*PI/.024)*Math.sin(a*PI/.26));row.push(Pt(u,yc-Math.sin(a)*.056*rr,zc+Math.cos(a)*.092*rr));}rows.push(row);}hdLoft(mb,rows,SHIELD,false,true);},30);
      /* the pipe along the right of the tunnel, the middle box (o.exhaust 'straight': a pipe), on to the rear beam */
      const ub0=2.16,ub1=2.5,zb=.22;TUBE([Pt(u1,yc,zc),Pt(1.95,ys,zb),Pt(ub0,ys,zb)]);
      if(o.exhaust!=='straight')cpRev(U,Pt(ub0,ys,zb),Pt(ub1,ys,zb),[[0,0],[r,0],[.045,.028],[.05,.045],[.05,.295],[.045,.312],[r,.34],[0,.34]],EXH,28,35);else TUBE([Pt(ub0,ys,zb),Pt(ub1,ys,zb)],r+.004);
      const st=LY.tip,my=yb(.275),mu0=3.56,mu1=3.9,mz0=.24,mz1=.56;
      TUBE([Pt(ub1,ys,zb),Pt(2.7,ys-.004,.24),Pt(LY.uBeam-.1,yb(.19),.28),Pt(LY.uBeam+.12,yb(.19),.3),Pt(uRa+.02,yb(.22),.33),Pt(mu0+.01,my,.36)]);
      /* the heat shield on the floor over the pipe and the middle box */
      /* (pressed all over in small dimples, as these shields are) */
      part(mb=>{const rows=[];for(let u=1.9;u<=2.66;u+=.006){const row=[];for(let k=0;k<=40;k++){const z=.1+.24*k/40;row.push(Pt(u,flat(u,z)-.009-.0022*Math.abs(Math.sin(u*PI/.024)*Math.sin(z*PI/.024)),z));}rows.push(row);}hdLoft(mb,rows,SHIELD,false,true);},30);
      /* the silencer across the right of the tail: an oval box with rolled seams, the tailpipe out to the game's tip */
      part(mb=>{const rings=[];for(const [t,k] of [[0,.7],[.04,.97],[.08,1],[.92,1],[.96,.97],[1,.7]]){const u=mu0+(mu1-mu0)*t;rings.push(hdRRect((mz1-mz0)/2*k,.058*k,.05*k,8).map(([z,y])=>Pt(u,my+y,(mz0+mz1)/2+z)));}hdLoft(mb,rings,EXH,true);hdCap(mb,rings[0],EXH,true);hdCap(mb,rings[5],EXH,false);
        for(const t of [.06,.94]){const u=mu0+(mu1-mu0)*t,ring=hdRRect((mz1-mz0)/2+.003,.061,.052,8).map(([z,y])=>Pt(u,my+y,(mz0+mz1)/2+z));ring.push(ring[0]);hdTube(mb,ring,.0035,5,EXHB,false,false);}},40);
      /* the dimpled shield on the boot's floor over it */
      part(mb=>{const rows=[];for(let u=mu0-.04;u<=mu1+.04;u+=.006){const row=[];for(let k=0;k<=56;k++){const z=mz0-.03+(mz1-mz0+.06)*k/56;row.push(Pt(u,Math.min(pan(u,z)-.008,yb(.4))-.0022*Math.abs(Math.sin(u*PI/.024)*Math.sin(z*PI/.024)),z));}rows.push(row);}hdLoft(mb,rows,SHIELD,false,true);},30);
      const a=Pt(st[0],st[1],st[2]),bw=V3.add(a,[-.12,0,0]);TUBE([Pt(mu1-.01,my-.01,mz1-.07),Pt(mu1+.03,st[1]-.004,st[2]-.03),[a[0]+.02,a[1],a[2]]],.02);
      {const k=o.tipK||1;cpRev(U,V3.add(a,[.03,0,0]),bw,[[.018,0],[.026*k,.012],[.03*k,.02],[.03*k,.146],[.0275*k,.15],[.025*k,.146],[.025*k,.03]],MM.CHROME,32,40);
      cpRev(U,V3.add(bw,[.05,0,0]),V3.add(bw,[.004,0,0]),[[0,0],[.023*k,0],[.023*k,.046]],SMC('#151515',SM.CAST),20,40);D.tips.push({p:bw,d:[-1,0,0],r:.03*k});}
      /* the hangers */
      for(const [u,z,y] of [[1.95,.22,ys],[2.62,.24,ys],[uRa+.04,.34,yb(.23)],[mu0+.04,mz0+.02,my+.05],[mu1-.04,mz1-.02,my+.05]])part(mb=>{const c=Pt(u,y,z),t=V3.add(c,[0,.045,0]);hdCyl(mb,c,t,.005,.005,8,STEEL);
        hdCyl(mb,V3.add(t,[-.014,0,0]),V3.add(t,[.014,0,0]),.017,.017,14,RB);hdRBox(mb,V3.add(t,[0,.02,0]),[.02,.004,.02],.003,STEEL,1);},30);}}

  /* ================= a build's own: the flat panel under the floor, the brace behind the subframe ================= */
  if(o.panel)part(mb=>{const AL=SMC('#b4b7bb',SM.BRUSH),u0=1.96,u1=2.7,y=yb(.2),rows=[];for(let u=u0;u<=u1+1e-6;u+=.01){const row=[];for(let k=0;k<=60;k++){const z=-.3+.36*k/60;const e=sm01((u-u0)/.03)*sm01((u1-u)/.03)*sm01((z+.3)/.03)*sm01((.06-z)/.03);row.push(Pt(u,y+.012*(1-e)-.004*e*Math.max(0,Math.sin(z*TAU/.09)),z));}rows.push(row);}hdLoft(mb,rows,AL,false,true);
    for(const u of [u0+.03,(u0+u1)/2,u1-.03])for(const z of [-.28,.04])cpHex(mb,Pt(u,y-.001,z),[0,-1,0],.008,.005);},35);
  if(o.brace)part(mb=>{for(const s of [1,-1]){const a=Pt(sf1,sfy-.012,s*.3),b=Pt(1.66,flat(1.66,-s*.44)-.03,-s*.44);hdSweep(mb,[a,V3.lerp(a,b,.5),b],[[-.022,-.005],[.022,-.005],[.022,.005],[-.022,.005]],SMC(o.braceCol||'#2a2b2e',SM.PAINTED),[0,1,0],true,true);cpHex(mb,V3.add(b,[0,-.006,0]),[0,-1,0],.011,.007);}
    cpHex(mb,Pt((sf1+1.66)/2,sfy-.03,0),[0,-1,0],.013,.008);},35);

  /* ================= the tank ================= */
  if(!o.noTank){const t0=2.76,t1=3.04,zl=-.47,zr=.08,top=flat(2.9,-.2)-.008,bot=yb(.185);
    part(mb=>{hdRBox(mb,Pt((t0+t1)/2,(top+bot)/2,(zl+zr)/2),[(t1-t0)/2,(top-bot)/2,(zr-zl)/2],.035,TANK,5);
      for(let k=-5;k<=5;k++)hdRBox(mb,Pt((t0+t1)/2,bot-.002,(zl+zr)/2+k*.045),[.1,.003,.007],.002,TANK,1);
      hdCyl(mb,Pt(t0+.09,bot+.004,-.1),Pt(t0+.09,bot-.006,-.1),.05,.048,28,TANK);for(let k=0;k<6;k++){const a=k/6*TAU;cpHex(mb,Pt(t0+.09+Math.cos(a)*.04,bot-.006,-.1+Math.sin(a)*.04),[0,-1,0],.005,.003);}},35);
    part(mb=>{for(const z of [-.34,-.05]){const pts=[Pt(t0-.03,top,z),Pt(t0-.012,bot-.004,z),Pt(t1+.012,bot-.004,z),Pt(t1+.03,top,z)];hdSweep(mb,suvPath(pts,4,1),[[-.016,-.002],[.016,-.002],[.016,.002],[-.016,.002]],STEEL,[0,0,1],true,true);
        cpHex(mb,Pt(t0-.03,top-.004,z),[0,-1,0],.008,.006);cpHex(mb,Pt(t1+.03,top-.004,z),[0,-1,0],.008,.006);}},30);
    /* the filler's hose and its breather up into the right rear wheel house */
    part(mb=>{hdTube(mb,suvPath([Pt(t1-.04,top-.03,zr-.02),Pt(t1+.08,yb(.36),.3),Pt(uRa-.2,yb(.5),.46),Pt(uRa+.06,yb(.66),.52)],4,2),.022,14,FUEL,false,true);
      hdTube(mb,suvPath([Pt(t1-.07,top-.02,zr-.06),Pt(t1+.07,yb(.39),.27),Pt(uRa-.2,yb(.54),.44),Pt(uRa+.05,yb(.69),.5)],4,2),.007,8,FUEL,false,true);},35);}

  /* ================= the lines ================= */
  part(mb=>{for(const [dz,m,rr] of [[0,LINE,.003],[.012,LINE,.003],[.03,FUEL,.004],[.045,FUEL,.004]]){const p=[Pt(1.2,yb(.4),-.3-dz)];for(let u=1.45;u<=2.65;u+=.2)p.push(Pt(u,flat(u,-.33-dz)-.008,-.33-dz));p.push(Pt(2.72,flat(2.72,-.5)-.01,-.5-dz*.3),Pt(2.9,yb(.36),-.5-dz*.3));
      hdTube(mb,suvPath(p,3,1),rr,6,m,false,true);}
    for(let u=1.5;u<2.65;u+=.28)hdRBox(mb,Pt(u,flat(u,-.35)-.01,-.352),[.008,.006,.04],.003,CLIP,2);},35);
  /* the handbrake's cables from the tunnel back to the rear brakes, the rear brake lines along the arms */
  if(!o.noRear)part(mb=>{for(const s of [1,-1]){hdTube(mb,suvPath([Pt(2.3,flat(2.3,s*.04)-.012,s*.04),Pt(2.74,yb(.3),s*.14),Pt(LY.uPiv,yb(.3),s*.4),Pt(uRa-.06,R+.02,s*(hubZR-.07))],4,1),.0038,6,STEEL,false,true);
      hdTube(mb,suvPath([Pt(2.95,yb(.37),s*.5),Pt(LY.uPiv+.05,yb(.33),s*.47),Pt(uRa-.05,R+.06,s*(hubZR-.06))],4,1),.003,6,LINE,false,true);}},30);

  /* ================= the rear: the twist beam ================= */
  if(!o.noRear){const uP=LY.uPiv,uBm=LY.uBeam,yP=yb(.3),za=.47;
    for(const s of [1,-1]){const Q=([u,y,z])=>Pt(u,y,s*z),piv=Q([uP,yP,za+.03]),hub=Q([uRa,R,hubZR-.04]);
      /* the trailing arm: a pressed box from its pivot's eye back and out to the stub axle's plate */
      part(mb=>{const path=suvPath([piv,Q([uP+.12,yP-.03,za+.01]),Q([uBm+.04,yb(.245),za]),Q([uRa-.09,R-.035,hubZR-.07]),Q([uRa+.02,R-.01,hubZR-.06])],4,1);suvSweepVar(mb,path,i=>hdRRect(.024+.008*Math.sin(i/(path.length-1)*PI),.03,.01,3),ARM,[0,1,0],true);},40);
      cpBush(U,piv,[0,0,1],.03,.06);part(mb=>{for(const e of [-1,1])hdRBox(mb,V3.add(piv,[0,.04,e*.04]),[.04,.05,.004],.004,COATD,1);},30);
      part(mb=>{hdCyl(mb,V3.add(hub,[0,0,-s*.02]),V3.add(hub,[0,0,s*.03]),.06,.06,24,ARM);hdCyl(mb,hub,V3.add(hub,[0,0,s*.07]),.028,.024,16,CV);for(let k=0;k<4;k++){const a=k/4*TAU+.6;cpHex(mb,V3.add(hub,[Math.cos(a)*.044,Math.sin(a)*.044,-s*.02]),[0,0,-s],.007,.006);}},30);
      /* the spring on the arm ahead of the axle, its seats; the damper behind the wheel's centre */
      {const a=Q([uRa-.1,yb(.245),za-.02]),b=Q([uRa-.1,yb(.47),za-.02]);
        part(mb=>{hdCyl(mb,V3.add(a,[0,-.012,0]),a,.062,.058,24,ARM);hdCyl(mb,b,V3.add(b,[0,.012,0]),.06,.064,24,COATD);hdTube(mb,cpHelix(V3.add(a,[0,.006,0]),V3.add(b,[0,-.006,0]),.05,5,22),.0065,8,SPR,false,true);
          hdCyl(mb,V3.add(b,[0,-.05,0]),b,.024,.03,14,SV([.03,.03,.032],MAT.RUBBER));},40);}
      {const a=Q([uRa+.06,R-.045,hubZR-.1]),b=Q([uRa+.11,archY(D,uRa+.11)+.02,.53]),d=V3.norm(V3.sub(b,a)),sl=V3.len(V3.sub(b,a)),at=t=>V3.add(a,V3.mul(d,t));
        cpRev(U,at(-.015),at(sl*.58),[[0,0],[.014,0],[.019,.01],[.023,.026],[.023,sl*.58-.006],[.012,sl*.58+.01],[0,sl*.58+.012]],DAMP,22,35);
        cpRev(U,at(sl*.58),at(sl),[[.0075,0],[.0075,sl*.42]],MM.CHROME,12,40);cpRev(U,at(sl*.7),at(sl*.97),[[.02,0],[.021,.004],[.021,sl*.27]],SMC('#151516',SM.PLASTIC),18,40);
        part(mb=>{const e=[0,0,1];hdCyl(mb,V3.add(at(-.015),V3.mul(e,-.02)),V3.add(at(-.015),V3.mul(e,.02)),.016,.016,14,DAMP);hdCyl(mb,at(sl-.006),at(sl+.008),.03,.03,18,RB);},35);}}
    /* the cross beam between the arms: an open section, its mouth forward, the anti-roll rod inside it */
    part(mb=>{const pts=[];for(let k=0;k<=28;k++)pts.push(Pt(uBm,yb(.25),-za+2*za*k/28));hdSweep(mb,pts,[[-.03,.024],[-.03,.03],[.022,.012],[.03,0],[.022,-.012],[-.03,-.03],[-.03,-.024],[.018,-.008],[.024,0],[.018,.008]].map(([a,b])=>[a,b]),ARM,[0,1,0],true,true);
      hdCyl(mb,Pt(uBm-.01,yb(.25),-za+.03),Pt(uBm-.01,yb(.25),za-.03),.009,.009,10,BLK);
      for(const s of [1,-1])hdRBox(mb,Pt(uBm+.01,yb(.25),s*(za-.035)),[.045,.03,.004],.004,ARM,1);},35);}
  return U;
}
