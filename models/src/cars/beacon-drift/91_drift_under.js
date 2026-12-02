/* =====================================================================================
   THE BEACON DRIFT'S UNDERSIDE (Studio 2): the Stock's (cars/beacon/91 bcUnder2: the pan, the legs, the front
   subframe with its arms, struts, rack and anti-roll bar) without its front drive, its twist beam, its tank and its
   exhaust, and in their place what the rear-drive conversion puts there, nose to tail, as its reference sheet draws it:
   - the six's long sump under the bay, finned, its plug;
   - the bell housing and the gearbox back in the taller tunnel, on a cross member bolted up to the floor, the
     gear lever's rod;
   - the propshaft in two pieces: a joint behind the gearbox, the centre bearing in its hanger, a joint each side of
     it, a safety loop, the joint at the axle's pinion;
   - the live rear axle: the differential's housing with its bolted cover, the tubes out to the hubs; two lower
     trailing links and two upper ones drawn in toward the middle, a Panhard rod behind; a coil-over each side;
   - the exhaust: from the turbo's downpipe straight back down the right in one fat pipe, a small bullet box, under
     the axle and out to the game's tip; a short screamer pipe from the wastegate out under the right sill;
   - the fuel cell under the boot in its two straps, its lines forward.
   ===================================================================================== */
function bdUnder(U,car){
  const K=HDK,D=K.D,X=K.X,L=D.L,LY=bcLay(car,{}),dy=LY.dy,yb=LY.yb,R=LY.R,uRa=D.uRa,hz=LY.hubZR,Pt=(u,y,z)=>[X(u),y,z],part=(f,deg=35)=>hdPart(U,f,deg);
  const ALU=SMC('#a3a6ab',SM.CAST),STEEL=SMC('#2a2b2e',SM.ENGINE),FRAME=SMC('#2a2b2e',SM.PAINTED),FORGE=SMC('#5c5f63',SM.ENGINE),EXH=SMC('#a7a8a6',SM.SATIN),EXHB=SMC('#6e5c4a',SM.CAST),
    RB=SV([.02,.02,.021],MAT.RUBBER),LNK=SMC('#d8d4c6',SM.PAINTED),RED=SMC('#c8241c',SM.PAINTED),BLU=SMC('#2456a8',SM.HOSE);
  const pan=(u,z)=>bcCarpet(u,z,dy)-.035,yC=LY.yC,E=car.bay,uc=D.uC-E.pivot[0],hx=.355,yg=u=>u<1.5?lerp(yC-.03,pan(1.5,0)-.15,sm01((u-1.2)/.3)):pan(u,0)-.15;
  /* ---------- the sump ---------- */
  part(mb=>{const c=Pt(uc+.02,yC-.175,0);hdRBox(mb,c,[hx-.06,.04,.115],.02,ALU,4);hdRBox(mb,V3.add(c,[-.12,-.035,0]),[.14,.03,.1],.02,ALU,4);for(let k=-6;k<=6;k++)hdRBox(mb,V3.add(c,[-.12+k*.02,-.066,0]),[.004,.004,.09],.002,ALU,1);
    hdRBox(mb,V3.add(c,[0,.04,0]),[hx-.045,.004,.128],.003,SMC('#3c3d40',SM.ENGINE),1);for(let k=0;k<9;k++)for(const e of [-1,1])cpHex(mb,V3.add(c,[-(hx-.07)+k*(2*hx-.14)/8,.036,e*.122]),[0,-1,0],.006,.004);cpHex(mb,V3.add(c,[-.12,-.05,.1]),[0,0,1],.011,.008);});
  /* ---------- the bell housing and the gearbox, its cross member, the lever's rod ---------- */
  const g0=1.2,g1=1.98;
  part(mb=>{const rings=[];for(const [t,r] of [[0,.165],[.05,.17],[.16,.14],[.3,.115],[.6,.105],[.82,.085],[.94,.07],[1,.05]]){const u=g0+(g1-g0)*t,ring=[];for(let k=0;k<32;k++){const a=k/32*TAU;ring.push(Pt(u,yg(u)+Math.sin(a)*r*(u<1.4?1:.95),Math.cos(a)*r));}rings.push(ring);}
    hdLoft(mb,rings,ALU,true);hdCap(mb,rings[rings.length-1],ALU,false);
    for(let k=0;k<12;k++){const a=k/12*TAU;cpHex(mb,Pt(g0+.012,yg(g0)+Math.sin(a)*.16,Math.cos(a)*.16),[-1,0,0],.007,.008);}
    for(let k=0;k<7;k++){const u=1.5+k*.055;hdRBox(mb,Pt(u,yg(u)-.1,0),[.004,.008,.07],.003,ALU,1);for(const e of [-1,1])hdRBox(mb,Pt(u,yg(u),e*.104),[.004,.07,.006],.003,ALU,1);}
    cpHex(mb,Pt(1.62,yg(1.62)-.103,.03),[0,-1,0],.011,.008);cpHex(mb,Pt(1.7,yg(1.7),.108),[0,0,1],.011,.008);});
  part(mb=>{const u=1.74,y=yg(u)-.12;hdSweep(mb,suvPath([Pt(u,pan(u,-.36)-.02,-.36),Pt(u,y,-.16),Pt(u,y,.16),Pt(u,pan(u,.36)-.02,.36)],4,1),hdRRect(.03,.014,.006,3),FRAME,[0,1,0],true,true);
    hdCyl(mb,Pt(u,y+.014,0),Pt(u,y+.04,0),.035,.035,20,RB);for(const s of [1,-1])for(const du of [-.02,.02])cpHex(mb,Pt(u+du,pan(u,s*.36)-.036,s*.36),[0,-1,0],.009,.006);
    hdTube(mb,[Pt(1.9,yg(1.9)+.07,.02),Pt(2.12,pan(2.12,0)-.03,.02)],.008,8,STEEL,false,true);});
  /* ---------- the propshaft ---------- */
  const p0=Pt(g1+.03,yg(g1),0),pm=Pt(2.62,pan(2.62,0)-.14,0),uPin=uRa-.26,p2=Pt(uPin,R+.005,0);
  part(mb=>{hdCyl(mb,V3.lerp(p0,pm,.06),V3.lerp(p0,pm,.94),.036,.036,20,STEEL);hdCyl(mb,V3.lerp(pm,p2,.1),V3.lerp(pm,p2,.92),.036,.036,20,STEEL);
    for(const t of [.3,.7])for(const [a,b] of [[p0,pm],[pm,p2]]){const c=V3.lerp(a,b,t);hdRBox(mb,V3.add(c,[0,.037,0]),[.02,.002,.008],.001,SMC('#c9c6ba',SM.BRUSH),1);}
    /* the centre bearing in its hanger, the safety loop */
    hdCyl(mb,V3.add(pm,[.03,0,0]),V3.add(pm,[-.03,0,0]),.055,.055,24,RB);hdSweep(mb,suvPath([V3.add(pm,[0,.1,-.1]),V3.add(pm,[0,-.062,-.075]),V3.add(pm,[0,-.066,.075]),V3.add(pm,[0,.1,.1])],5,1),hdRRect(.02,.004,.002,2),FRAME,[1,0,0],true,true);
    const lp=Pt(2.2,0,0),ly=(p0[1]+pm[1])/2,ring=[];for(let k=0;k<=28;k++){const a=k/28*TAU;ring.push([lp[0],ly+.01+Math.sin(a)*.075,Math.cos(a)*.075]);}hdTube(mb,ring,.007,8,LNK,true,false);});
  for(const [p,d] of [[p0,V3.norm(V3.sub(pm,p0))],[pm,V3.norm(V3.sub(p2,pm))],[V3.lerp(pm,p2,.96),V3.norm(V3.sub(p2,pm))]])suvUJoint(U,V3.add(p,V3.mul(d,.02)),d,.03,FORGE);
  /* ---------- the live axle ---------- */
  const ax=Pt(uRa,R,0);
  part(mb=>{for(const s of [1,-1])hdCyl(mb,Pt(uRa,R,s*.1),Pt(uRa,R,s*(hz-.02)),.045,.036,24,STEEL);
    const rings=[];for(let k=0;k<=14;k++){const t=k/14,u=uPin+.02+(uRa+.13-uPin-.02)*t,e=t<.3?.35+t/.3*.65:1-Math.pow(Math.max(0,(t-.72)/.28),2)*.25,w=.15*e,h=.135*e;rings.push(hdRRect(Math.max(.03,w),Math.max(.03,h),Math.max(.02,Math.min(w,h)*.7),6).map(([z,y])=>Pt(u,R+y,z)));}
    hdLoft(mb,rings,STEEL,true);hdCap(mb,rings[0],STEEL,true);hdCap(mb,rings[14],STEEL,false);
    /* the cover, its ring of bolts and fins, the plug; the pinion's flange */
    hdCyl(mb,Pt(uRa+.13,R,0),Pt(uRa+.155,R,0),.105,.09,28,ALU);for(let k=0;k<10;k++){const a=k/10*TAU;cpHex(mb,Pt(uRa+.133,R+Math.sin(a)*.118,Math.cos(a)*.128),[-1,0,0],.007,.007);}
    for(let k=-3;k<=3;k++)hdRBox(mb,Pt(uRa+.16,R+k*.024,0),[.006,.004,.07],.003,ALU,1);cpHex(mb,Pt(uRa+.157,R-.05,.04),[-1,0,0],.01,.007);
    hdCyl(mb,p2,V3.add(p2,[-.03,0,0]),.05,.05,22,FORGE);
    for(const s of [1,-1]){hdCyl(mb,Pt(uRa,R,s*(hz-.045)),Pt(uRa,R,s*(hz-.02)),.075,.075,28,STEEL);hdRBox(mb,Pt(uRa-.03,R-.05,s*.44),[.03,.035,.02],.006,FRAME,2);hdRBox(mb,Pt(uRa,R+.07,s*.22),[.025,.03,.02],.006,FRAME,2);}});
  /* ---------- the links, the Panhard rod, the coil-overs ---------- */
  const rod=(a,b,m=LNK)=>{part(mb=>{hdCyl(mb,V3.lerp(a,b,.06),V3.lerp(a,b,.94),.014,.014,14,m);for(const t of [.09,.91])cpHex(mb,V3.lerp(a,b,t),V3.sub(b,a),.019,.016);});
    for(const p of [a,b])cpBush(U,p,[0,0,1],.024,.045);};
  for(const s of [1,-1]){rod(Pt(uRa-.56,yb(.3),s*.47),Pt(uRa-.03,R-.055,s*.44));rod(Pt(uRa-.44,yb(.4),s*.4),Pt(uRa,R+.075,s*.22));
    part(mb=>{hdRBox(mb,Pt(uRa-.56,yb(.34),s*.47),[.035,.05,.03],.006,FRAME,2);hdRBox(mb,Pt(uRa-.44,yb(.43),s*.4),[.03,.04,.03],.006,FRAME,2);});
    const a=Pt(uRa+.05,R-.02,s*(hz-.11)),b=Pt(uRa+.09,archY(D,uRa+.09)+.02,s*.53),sl=V3.len(V3.sub(b,a));
    cpCoilover(U,a,b,{bodyL:sl*.5,s0:sl*.3,s1:sl*.88,rs:.045,turns:8,wire:.0075,spring:RED,body:SMC('#d8d4c6',SM.SATIN)});}
  rod(Pt(uRa+.11,yb(.4),.48),Pt(uRa+.075,R+.01,-.42),RED);part(mb=>{hdRBox(mb,Pt(uRa+.11,yb(.43),.48),[.03,.045,.03],.006,FRAME,2);hdRBox(mb,Pt(uRa+.06,R+.01,-.42),[.02,.03,.025],.006,FRAME,2);});
  /* ---------- the exhaust, and the screamer pipe ---------- */
  {const r=.034,TUBE=(pts,rr=r,m=EXH)=>part(mb=>{hdTube(mb,suvPath(pts,5,2),rr,16,m,false,true);},40);D.tips=[];
    const e0=Pt(uc+hx*.15+.05,yC-.25,.27),ys=yb(.2),st=LY.tip,a=Pt(st[0],st[1],st[2]),bw=V3.add(a,[-.13,0,0]);
    part(mb=>{obox(mb,V3.add(e0,[0,.004,0]),[1,0,0],[0,1,0],[0,0,1],[.04,.004,.04],EXHB);for(const [dx,dz] of [[-.03,-.03],[.03,-.03],[-.03,.03],[.03,.03]])cpHex(mb,V3.add(e0,[dx,0,dz]),[0,-1,0],.007,.006);});
    TUBE([e0,Pt(uc+hx*.15+.07,ys+.02,.28),Pt(1.45,ys,.3),Pt(2.05,ys,.3)]);
    part(mb=>{for(let k=0;k<=9;k++){const c=Pt(1.5+k*.013,ys,.3);hdCyl(mb,V3.add(c,[.005,0,0]),V3.add(c,[-.005,0,0]),.041,.041,20,SMC('#b8b6b0',SM.SATIN));}},30);
    cpRev(U,Pt(2.05,ys,.3),Pt(2.4,ys,.3),[[0,0],[r,0],[.05,.03],[.055,.05],[.055,.3],[.05,.32],[r,.35],[0,.35]],EXH,32,35);
    TUBE([Pt(2.4,ys,.3),Pt(2.9,ys,.31),Pt(uRa-.12,yb(.165),.33),Pt(uRa+.14,yb(.165),.36),Pt(3.78,yb(.24),.5),[a[0]+.02,a[1],a[2]]]);
    cpRev(U,V3.add(a,[.03,0,0]),bw,[[.03,0],[.044,.014],[.05,.024],[.05,.156],[.046,.16],[.043,.156],[.043,.03]],MM.CHROME,36,40);
    cpRev(U,V3.add(bw,[.06,0,0]),V3.add(bw,[.004,0,0]),[[0,0],[.041,0],[.041,.056]],SMC('#151515',SM.CAST),24,40);D.tips.push({p:bw,d:[-1,0,0],r:.05});
    for(const [u,z,y] of [[1.9,.3,ys],[2.75,.31,ys],[3.78,.5,yb(.24)]])part(mb=>{const c=Pt(u,y,z),t=V3.add(c,[0,.06,0]);hdCyl(mb,c,t,.005,.005,8,STEEL);hdCyl(mb,V3.add(t,[-.014,0,0]),V3.add(t,[.014,0,0]),.017,.017,14,RB);hdRBox(mb,V3.add(t,[0,.02,0]),[.02,.004,.02],.003,STEEL,1);},30);
    const s0=Pt(uc+hx*.1,yC-.12,.33),u1=D.uFa+D.arch.a+.2,P1=secKeys(D,u1).P[1];
    TUBE([s0,Pt(uc+hx*.1+.1,yb(.22),.4),Pt(u1-.06,yb(.19),.6),Pt(u1,P1[1]-.012,P1[0]-.03)],.02);
    part(mb=>{const t=Pt(u1,P1[1]-.012,P1[0]-.03);hdCyl(mb,t,V3.add(t,[-.01,-.004,.03]),.024,.026,18,EXH,false);});}
  /* ---------- the dimpled heat shield on the floor over the pipe and its box ---------- */
  part(mb=>{const rows=[];for(let u=1.4;u<=2.66;u+=.007){const row=[];for(let k=0;k<=44;k++){const z=.17+.27*k/44;row.push(Pt(u,pan(u,z)-.01-.0022*Math.abs(Math.sin(u*PI/.024)*Math.sin(z*PI/.024)),z));}rows.push(row);}hdLoft(mb,rows,SMC('#c6c6c1',SM.BRUSH),false,true);},30);
  /* ---------- the fuel cell under the boot, its straps, the lines forward ---------- */
  part(mb=>{const c=Pt(3.76,yb(.335),-.1);hdRBox(mb,c,[.13,.085,.24],.012,ALU,3);for(let k=-4;k<=4;k++)hdRBox(mb,V3.add(c,[0,-.086,k*.05]),[.11,.003,.006],.002,ALU,1);
    for(const dz of [-.13,.13])hdSweep(mb,[V3.add(c,[-.14,.1,dz]),V3.add(c,[-.134,-.09,dz]),V3.add(c,[.134,-.09,dz]),V3.add(c,[.14,.1,dz])],hdRRect(.016,.002,.001,2),STEEL,[0,0,1],true,true);
    hdCyl(mb,V3.add(c,[-.13,0,.1]),V3.add(c,[-.16,0,.1]),.012,.012,12,RED);hdCyl(mb,V3.add(c,[-.13,.03,.14]),V3.add(c,[-.16,.03,.14]),.012,.012,12,BLU);
    for(const [dz,dyy] of [[.1,0],[.14,.03]])hdTube(mb,suvPath([V3.add(c,[-.16,dyy,dz]),Pt(3.3,yb(.4),-.3),Pt(2.9,pan(2.9,-.4)-.012,-.4),Pt(1.5,pan(1.5,-.36)-.012,-.36),Pt(1.25,yb(.42),-.3)],5,1),.006,8,dz<.12?SMC('#141415',SM.HOSE):BLU,false,true);});
}
