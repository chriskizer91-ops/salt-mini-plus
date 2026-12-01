/* =====================================================================================
   THE BEACON'S ROAD-CAR BITS (Studio 2), beyond what its Studio face and tail have (the rear plate in its recess is
   83's):
   - The front plate on the bumper's face, on its backing, its screws.
   - The badges: a small chrome lozenge on the nose over the grille, another on the hatch.
   - The indicators' side repeaters: a small amber lens on each front fender behind the arch.
   - The door locks: a chrome barrel under each handle; the hatch's lock under its pull.
   - (o.aerial: a mast aerial at the right A pillar's foot, leaning back; the Stock's is in the hatch's glass.)
   - Rubber seals round the side glass; the drip moulding's black strip over each door.
   - The high stop lamp inside the top of the hatch's glass; the rear fog lamp and a reflector in the bumper.
   - The heater's lines across the inside of the hatch's glass.
   - Mud guards' lips: a short black flap behind each wheel.
   - (On the hood, so they lift with it: the washer jets at its back edge, bcHoodBits.)
   o.noPlate, o.noBadges, o.noFlaps: a build that doesn't wear them.
   ===================================================================================== */
function bcExtras2(out,car,o={}){
  const K=HDK,D=K.D,G=D.G,X=K.X,dy=K.dy,Y=y=>y+dy,L=D.L;
  /* ---------- the front plate ---------- */
  if(!o.noPlate){const y=Y(.465),x=hdS('F',0,y)[0]+.006,M=M4.basis([x,y,0],[0,0,-1],[0,1,0],[1,0,0]);
    hdPart(out,mb=>{hdRBox(mb,[0,0,-.002],[.27,.06,.002],.004,HC.GB,1);},30,null,M);
    hdPart(out,mb=>{hdRBox(mb,[0,0,.0015],[.26,.055,.0015],.006,SV([1,1,1],MAT.PLATE),2);for(const [a,c] of [[-.22,.04],[.22,.04],[-.22,-.04],[.22,-.04]])cpHex(mb,[a,c,.003],[0,0,1],.005,.002);},30,null,M);
    hdPart(out,mb=>{const r=hdRRect(.252,.047,.005,3).map(([a,b])=>[a,b,.0032]);r.push(r[0]);hdTube(mb,r,.0014,5,SV([.04,.04,.045],MAT.COL),false,false);},40,null,M);}
  /* ---------- the badges ---------- */
  if(!o.noBadges){const f=cpOn('F',0,Y(.64),.001);cpBadge(out,f.p,f.n,.036,.014);const r=cpOn('R',.42,Y(.9),.001);cpBadge(out,r.p,r.n,.05,.012);}
  /* ---------- the side repeaters ---------- */
  for(const s of [1,-1]){const u=D.uFa+D.arch.a+.1,y=D.belt(u)-.13,{p,n}=cpOn(s>0?'SR':'SL',u,y,.001),M=cpFrame(p,n),R=hdRRect(.022,.009,.007,4);
    hdPart(out,mb=>{hdExtrude(mb,R.map(([a,b])=>[a*1.15,b*1.3]),0,.002,HC.GB,0,1,false);},30,null,M);hdPart(out,mb=>{hdExtrude(mb,R,.002,.005,HC.AMBERL,.0015,2,false);},40,null,M);}
  /* ---------- the locks ---------- */
  for(const s of [1,-1]){const u=(D.B.handles||[2.6])[0]+.02,y=D.belt(u)-.15,{p,n}=cpOn(s>0?'SR':'SL',u,y,.0005),M=cpFrame(p,n);
    hdPart(out,mb=>{hdRev(mb,[[.012,0],[.012,.002],[.0105,.004],[.004,.0045],[.004,.0035],[0,.0035]],24,MM.CHROME);hdRBox(mb,[0,0,.004],[.0008,.005,.0006],.0003,HC.GB,1);},40,null,M);}
  {const {p,n}=cpOn('R',0,Y(.69),.0005),M=cpFrame(p,n);hdPart(out,mb=>{hdRev(mb,[[.011,0],[.011,.002],[.0095,.004],[0,.0045]],24,MM.CHROME);},40,null,M);}
  /* ---------- the mast aerial ---------- */
  if(o.aerial){const u=G.cowl+.04,y=D.belt(u)-.003,z=K.sideZ(u,y-.01)-.012,c=[X(u),y,z];
    hdPart(out,mb=>{hdCyl(mb,V3.add(c,[0,-.004,0]),V3.add(c,[0,.012,0]),.014,.01,18,HC.GB);hdCyl(mb,V3.add(c,[0,.012,0]),V3.add(c,[0,.026,0]),.005,.004,12,MM.CHROME);},40);
    hdPart(out,mb=>{const d=V3.norm([-.42,1,.03]),t=V3.add(V3.add(c,[0,.026,0]),V3.mul(d,.8));hdCyl(mb,V3.add(c,[0,.026,0]),t,.0025,.0012,8,MM.CHROME);ball(mb,t,.0028,8,MM.CHROME);},40);}
  /* ---------- the seals round the side glass, the drip moulding ---------- */
  for(const P0 of hdSideGlass())for(const s of [1,-1]){const P=hdResample(P0,.012);if(P.length<4)continue;const pts=P.map(([u,y])=>hdSS(s,u,y,.0045));pts.push(pts[0]);
    hdPart(out,mb=>{hdSweep(mb,pts,[[-.0045,-.002],[.0045,-.002],[.0035,.0012],[-.0035,.0012]],HC.SEAL,[0,0,s],true,false);},50);}
  for(const s of [1,-1])hdPart(out,mb=>{const pts=[];for(let u=G.cowl+.32;u<=G.cT+.02;u+=.03){const k=secKeys(D,u),q=k.P[10];pts.push([X(u),q[1]+.004,s*(q[0]+.004)]);}hdTube(mb,pts,.0042,6,HC.SEAL,false,true);},50);
  /* ---------- the high stop lamp, the rear fog lamp and the reflector ---------- */
  {const u=G.rr+.035,y=K.topY(u,0)-.03;hdPart(out,mb=>{hdRBox(mb,[X(u),y,0],[.014,.011,.11],.005,HC.GB,3);hdRBox(mb,[X(u)-.0145,y,0],[.002,.008,.1],.002,HC.REDL,1);},40);}
  for(const [z,m] of [[-.52,HC.REDL],[.52,HC.REFR]]){const y=Y(.37),P=RR2(z-.07,z+.07,y-.022,y+.022,.008);hdCut(car.body,'R',P);hdRecess(out,'R',P,.012,.93,HC.GB,()=>HC.REFLC,3);
    hdPart(out,mb=>{hdGrid(mb,'R',P,()=>.0012,()=>m,.004);},40);}
  /* ---------- the heater's lines across the inside of the hatch's glass, their bus bars ---------- */
  {const y0=D.belt(G.be-.02)+.07,y1=K.topY(G.rr+.06,0)-.05,n=13,HT=SMC('#6a4a2e',SM.SATIN),zm=y=>.5-.07*(y-y0)/(y1-y0);
    hdPart(out,mb=>{for(let k=0;k<n;k++){const y=y0+(y1-y0)*k/(n-1),pts=[];for(let j=0;j<=48;j++){const z=-zm(y)+2*zm(y)*j/48;pts.push(hdS('R',z,y,-.0035));}hdTube(mb,pts,.0011,4,HT,false,false);}
      for(const s of [1,-1]){const pts=[];for(let k=0;k<=24;k++){const y=y0+(y1-y0)*k/24;pts.push(hdS('R',s*zm(y),y,-.0035));}hdSweep(mb,pts,[[-.004,-.0006],[.004,-.0006],[.004,.0006],[-.004,.0006]],HT,[1,0,0],true,true);}},40);}
  /* ---------- the mud guards' lips ---------- */
  if(!o.noFlaps)for(const ua of [D.uFa,D.uRa])for(const s of [1,-1]){const u=ua+D.arch.a-.012,z=K.sideZ(u+.03,D.arch.cy+.02)-.085;
    hdPart(out,mb=>{hdRBox(mb,[X(u),D.arch.cy-.06,s*z],[.004,.075,.08],.003,SV([.02,.02,.021],MAT.RUBBER),2);},30);}
}
/* the washer jets on the hood's back edge (built on the hood, so they lift with it) */
function bcHoodBits(out,car){const K=HDK,D=K.D,X=K.X,H=D.hood,FR=SV([1,1,1],MAT.PAINT);
  /* the bonnet's pressed inner frame: a hat section round its edge and two diagonals to the latch, under the skin */
  {const hz=u=>H.hz(u)-.06,on=(u,z)=>[X(u),K.topY(u,Math.abs(z))-.022,z],u0=H.u0+.08,u1=H.u1-.06,sec=[[-.03,.006],[-.02,-.012],[.02,-.012],[.03,.006]],runs=[];
    for(const s of [1,-1]){const p=[];for(let u=u0;u<=u1+1e-6;u+=.03)p.push(on(u,s*hz(u)));runs.push(p);const d=[];for(let k=0;k<=24;k++){const t=k/24;d.push(on(u0+(u1-u0)*t,s*hz(u1)*.9*t));}runs.push(d);}
    for(const u of [u0,u1]){const p=[];for(let k=0;k<=28;k++)p.push(on(u,-hz(u)+2*hz(u)*k/28));runs.push(p);}
    for(const p of runs)hdPart(out,mb=>{hdSweep(mb,p,sec,FR,[0,1,0],false,false);},40);}
  for(const s of [1,-1]){const u=D.hood.u1-.07,z=s*.3,y=K.topY(u,Math.abs(z)),c=[X(u),y,z];
    hdPart(out,mb=>{hdRBox(mb,V3.add(c,[0,.003,0]),[.011,.005,.008],.003,HC.GB,3);hdCyl(mb,V3.add(c,[.005,.005,0]),V3.add(c,[.011,.007,0]),.0022,.0018,10,HC.GB);},40);}}
