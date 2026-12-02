/* =====================================================================================
   THE BEACON'S FACE, IN THREE DIMENSIONS (in place of 00_game FACES.beacon's decals), on the decals' own outlines.
   The lamps go round the corners of the nose, so each is made in two parts that meet on a seam down the corner: the
   front part, seen from the front as the kit's lamps are (72_face), and the side part, seen from the side. The pieces
   below lay both on the body and keep them joined:
   - bcCorner: the two views of a corner: E(z, y) from the end (the front or the back), S(u, y) from the side, both
     pushed in or out along one line across the corner, so a part made in one view carries on into the other; a point
     of the side part that falls beyond the seam is brought back onto it.
   - bcGrid: a patch of small cells over an outline in either view (as 72_face hdGrid), each cell cut to the outline.
   - bcWall: the walls of a pocket round an outline, from the surface in to its back.
   The face itself:
   - The lamps: a long clear cover round each corner; behind it a grey mask with two round lamps (a chrome bezel, a
     reflector bowl, the bulb under its cap), the cover running back along the fender over a fluted reflector to the
     amber indicator in its tip.
   - The grille: a slim black slot between the lamps, three slats across it and their uprights.
   - The intake in the bumper: a wide dark pocket, three slats and their uprights, the radiator's dark face behind;
     o.fine (Studio 2): a honeycomb mesh behind the slats of both openings.
   ===================================================================================== */
function bcCorner(view,s,seam,deg){const K=HDK,sx=view==='F'?1:-1,a=deg*PI/180,N=[sx*Math.cos(a),0,s*Math.sin(a)];
  const add=(p,off)=>off?[p[0]+N[0]*off,p[1],p[2]+N[2]*off]:[p[0],p[1],p[2]];
  return {N,seam,s,view,
    E:(z,y,off=0)=>add(hdS(view,z,y),off),
    S:(u,y,off=0)=>{const zz=K.sideZ(u,y);return add(zz<seam?hdS(view,s*seam,y):[K.X(u),y,s*zz],off);},
    past:(u,y)=>K.sideZ(u,y)<seam};}
function bcGrid(mb,P,map,mat,cl,N){const w=hdCCW(P);let a0=1e9,a1=-1e9,y0=1e9,y1=-1e9;for(const q of P){a0=Math.min(a0,q[0]);a1=Math.max(a1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}
  const na=Math.max(1,Math.ceil((a1-a0)/cl)),ny=Math.max(1,Math.ceil((y1-y0)/cl)),da=(a1-a0)/na,dyy=(y1-y0)/ny;
  for(let i=0;i<na;i++)for(let j=0;j<ny;j++){const a=a0+i*da,b=y0+j*dyy;
    let V=[[a,b],[a+da,b],[a+da,b+dyy],[a,b+dyy]].map(q=>({q,p:[0,0,0],n:[0,0,0],c:[0,0,0,0]}));
    if(!(hdIn(P,a,b)&&hdIn(P,a+da,b)&&hdIn(P,a+da,b+dyy)&&hdIn(P,a,b+dyy)))for(let k=0;k<P.length&&V.length>=3;k++)V=hdClip(V,P[k],P[(k+1)%P.length],w);
    if(V.length<3)continue;let ca=0,cy=0;for(const v of V){ca+=v.q[0];cy+=v.q[1];}ca/=V.length;cy/=V.length;const m=mat(ca,cy);if(!m)continue;
    const S=V.map(v=>map(v.q[0],v.q[1]));
    for(let k=1;k<S.length-1;k++){const A=S[0],B=S[k],C=S[k+1],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2],nx=uy*vz-uz*vy,ny2=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      if(nx*nx+ny2*ny2+nz*nz<1e-16)continue;if(nx*N[0]+ny2*N[1]+nz*N[2]>=0)mb.tri(A,B,C,m[0],m[1],m[2]);else mb.tri(A,C,B,m[0],m[1],m[2]);}}}
/* (skip(a, y): a stretch of the outline that has no wall, the seam's) */
function bcWall(mb,P,map,dep,m,skip,st=.008){const c=hdCen(P);
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));
    for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n];if(skip&&skip(p[0],p[1])&&skip(q[0],q[1]))continue;
      const A=map(p[0],p[1],-.0008),B=map(q[0],q[1],-.0008),C=map(q[0],q[1],-dep(q[0],q[1])),Dd=map(p[0],p[1],-dep(p[0],p[1])),I=map(c[0],c[1],-.01);
      /* (facing into the pocket) */
      const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=Dd[0]-A[0],vy=Dd[1]-A[1],vz=Dd[2]-A[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      if(nx*(I[0]-A[0])+ny*(I[1]-A[1])+nz*(I[2]-A[2])>=0)mb.quad(A,B,C,Dd,m[0],m[1],m[2]);else mb.quad(A,Dd,C,B,m[0],m[1],m[2]);}}}
/* the edge of an outline as a path on the body, without the seam's stretch: for a seal round a lamp */
function bcEdge(P,map,skip,off=.001,st=.008){const runs=[];let cur=null;
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));
    for(let k=0;k<=n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n];if(skip&&skip(p[0],p[1])){cur=null;continue;}if(!cur)runs.push(cur=[]);
      const q=map(p[0],p[1],off),l=cur[cur.length-1];if(!l||Math.hypot(q[0]-l[0],q[1]-l[1],q[2]-l[2])>.002)cur.push(q);}}
  return runs.filter(r=>r.length>1);}
function bcFace(out,car,o={}){
  const K=HDK,D=K.D,dy=K.dy,Y=y=>y+dy,cuts=[car.body,car.hood];
  /* ---------- the grille slot ---------- */
  {const G0=RR2(-.30,.30,Y(.563),Y(.618),.02);for(const c of cuts)hdCut(c,'F',G0);hdRecess(out,'F',G0,.06,.96,HC.GB,()=>HC.GB);
    for(const yc of [.577,.5905,.604]){const path=[];for(let z=-.292;z<=.2921;z+=.0146)path.push(hdS('F',z,Y(yc),-.008));
      hdPart(out,mb=>{hdSweep(mb,path,[[-.004,-.0035],[.004,-.003],[.006,0],[.004,.003],[-.004,.0035],[-.012,.0025],[-.012,-.0025]],HC.PLASTIC,[1,0,0],true,true);},40);}
    hdPart(out,mb=>{for(let k=-4;k<=4;k++){const z=k*.065,a=hdS('F',z,Y(.567),-.014),b=hdS('F',z,Y(.614),-.014);hdRBox(mb,V3.lerp(a,b,.5),[.006,(b[1]-a[1])/2,.0025],.002,HC.PLASTIC,1);}},30);}
  /* ---------- the intake in the bumper ---------- */
  {const I0=RR2(-.56,.56,Y(.285),Y(.395),.025);for(const c of cuts)hdCut(c,'F',I0);hdRecess(out,'F',I0,.07,.97,HC.GB,()=>HC.GB);
    if(o.ic!==2)for(const yc of [.312,.34,.368]){const path=[];for(let z=-.548;z<=.5481;z+=.0137)path.push(hdS('F',z,Y(yc),-.01));
      hdPart(out,mb=>{hdSweep(mb,path,[[-.006,-.006],[.005,-.005],[.008,0],[.005,.005],[-.006,.006],[-.018,.004],[-.018,-.004]],SV([1,1,1],MAT.CLAD),[1,0,0],true,true);},40);}
    if(o.ic!==2)hdPart(out,mb=>{for(let k=-4;k<=4;k++){const z=k*.122,a=hdS('F',z,Y(.29),-.02),b=hdS('F',z,Y(.39),-.02);hdRBox(mb,V3.lerp(a,b,.5),[.01,(b[1]-a[1])/2,.004],.003,SV([1,1,1],MAT.CLAD),1);}},30);
    /* (o.fine, Studio 2: a mesh behind the slats, in both openings) */
    /* (o.ic: an intercooler in the opening, 1 behind the slats, 2 filling it: its bar-and-plate core, the end tanks) */
    if(o.ic){const d=o.ic===2?-.022:-.05,AL=SMC('#a3a6ab',SM.CAST);hdPart(out,mb=>{for(let y=.296;y<.385;y+=.0074){const a=hdS('F',-.47,Y(y),d),b=hdS('F',.47,Y(y),d),x=Math.min(a[0],b[0]);hdRBox(mb,[x,Y(y),0],[.012,.0022,.47],.001,AL,1);}
        for(let z=-.46;z<=.461;z+=.0115)hdRBox(mb,[hdS('F',0,Y(.34),d)[0]-.014,Y(.34),z],[.0012,.044,.0012],.0005,SMC('#7d8086',SM.ENGINE),1);
        for(const e of [-1,1])hdRBox(mb,[hdS('F',0,Y(.34),d)[0]-.014,Y(.34),e*.5],[.03,.052,.032],.016,AL,4);},30);}
    if(o.fine&&o.ic!==2)hdHoney(out,'F',RR2(-.55,.55,Y(.29),Y(.39),.02),.04,.013,.0018,.008,HC.HONEY);
    if(o.fine){hdHoney(out,'F',RR2(-.29,.29,Y(.567),Y(.614),.014),.03,.011,.0016,.007,HC.HONEY);}
    /* the radiator's face behind it: fine fins */
    if(!o.ic)hdPart(out,mb=>{for(let y=.292;y<.39;y+=.0065){const a=hdS('F',-.54,Y(y),-.064),b=hdS('F',.54,Y(y),-.064);hdCyl(mb,a,b,.0016,.0016,4,SMC('#2c2d30',SM.ENGINE),false);}},20);}
  /* ---------- the lamps ---------- */
  for(const s of [1,-1]){
    const seam=.66,C=bcCorner('F',s,seam,42),N=C.N,dF=.06,dS=u=>.022+.038*sm01((.34-u)/.16),
      PF=[[.395,.60],[.44,.568],[.56,.558],[seam,.56],[seam,.672],[.56,.676],[.45,.668],[.40,.645]].map(([z,y])=>[s*z,Y(y)]),
      PS=[[.10,.56],[.20,.56],[.30,.575],[.40,.61],[.475,.675],[.455,.705],[.40,.708],[.28,.69],[.10,.662]].map(([u,y])=>[u,Y(y)]);
    for(const c of cuts){hdCut(c,'F',PF.map(([z,y])=>[Math.abs(z)>=seam-1e-6?s*(seam+.04):z,y]));hdCutSide(c,s,PS.map(([u,y])=>[Math.max(u,K.uFront(seam,y)-.012),y]));}
    const onSeam=(z)=>Math.abs(z)>=seam-1e-6,E=(z,y,off)=>C.E(z,y,off),S=(u,y,off)=>C.S(u,y,off);
    /* the pocket: its walls and its back (the side part's a fluted reflector, shallower toward the tip) */
    hdPart(out,mb=>{bcWall(mb,PF,E,()=>dF,HC.SATIN,(z)=>onSeam(z));bcWall(mb,PS,S,(u)=>dS(u),HC.SATIN,C.past);
      bcGrid(mb,PF,(z,y)=>E(z,y,-dF),()=>HC.SATIN,.012,N);},30);
    hdPart(out,mb=>{bcGrid(mb,PS,(u,y)=>S(u,y,-dS(u)+.0022*Math.abs(Math.sin(u*PI/.014))),()=>HC.SATIN,.0035,N);},50);
    /* the grey mask round the two lamps, and each lamp: a chrome bezel, the reflector's bowl, the bulb under its cap */
    const LP=[[.47,.036],[.575,.043]],yc=Y(.617);
    /* (it comes up close under the cover toward the corner, so the lamp is closed seen from the side) */
    hdPart(out,mb=>{bcGrid(mb,PF,(z,y)=>E(z,y,-(.005+.017*sm01((seam-Math.abs(z)-.004)/.07))),(z,y)=>LP.some(([lz,r])=>Math.hypot(Math.abs(z)-lz,y-yc)<r+.004)?null:HC.SATIN,.004,N);},30);
    for(const [lz,r] of LP){const b=E(s*lz,yc,-.03);
      /* (o.intake, the Sleeper's: the inner lamp on the right is an intake: a dark trumpet running back, a mesh across it) */
      if(o.intake&&s>0&&lz<.5){hdRevAt(out,'F',b,[[r+.011,-.004],[r+.01,.009],[r+.006,.0135],[r+.001,.012],[r-.002,.004],[r*.9,-.03],[r*.82,-.09]],HC.GB,64);
        hdPart(out,mb=>{for(let k=-3;k<=3;k++){const d=k*r*.27,h=Math.sqrt(Math.max(0,r*r*.8-d*d));hdCyl(mb,[b[0]-.03,b[1]+d,b[2]-h],[b[0]-.03,b[1]+d,b[2]+h],.0012,.0012,5,HC.SATIN,false);hdCyl(mb,[b[0]-.03,b[1]-h,b[2]+d],[b[0]-.03,b[1]+h,b[2]+d],.0012,.0012,5,HC.SATIN,false);}},30);continue;}
      hdRevAt(out,'F',b,[[r+.011,-.004],[r+.01,.009],[r+.006,.0135],[r+.001,.012],[r,.008]],MM.CHROME,64);
      hdRevAt(out,'F',b,[[r,.008],[r*.93,-.004],[r*.78,-.016],[r*.55,-.026],[r*.28,-.032],[0,-.034]],HC.REFLC,64);
      /* (the bowl's facets: thin ribs fanned round it) */
      hdPart(out,mb=>{for(let k=0;k<24;k++){const a=k/24*TAU,c=Math.cos(a),sn=Math.sin(a),P3=(rr,x)=>[b[0]+x,b[1]+sn*rr,b[2]+c*rr];hdTube(mb,[P3(r*.95,.0055),P3(r*.8,-.0135),P3(r*.57,-.0235),P3(r*.3,-.0295)],.0011,4,HC.REFLC,false,false);}},40);
      hdPart(out,mb=>{ball(mb,V3.add(b,[-.014,0,0]),.0085,16,HC.LAMPH);hdCyl(mb,V3.add(b,[-.022,0,0]),V3.add(b,[-.034,0,0]),.008,.007,12,HC.SATIN);},50);
      hdRevAt(out,'F',V3.add(b,[-.004,0,0]),[[.012,-.004],[.0115,.002],[.008,.0055],[0,.0062]],MM.CHROME,24);
      hdPart(out,mb=>{for(const e of [-1,1])hdCyl(mb,V3.add(b,[-.002,0,e*.011]),V3.add(b,[-.004,0,e*(r*.93)]),.0012,.0012,6,MM.CHROME,false);},30);}
    /* the indicator in the tip: its bulb in amber under a small reflector's dish */
    {const p=S(.418,Y(.664),-.012);hdPart(out,mb=>{ball(mb,p,.0105,16,HC.AMBERL);hdCyl(mb,V3.add(p,[0,0,-s*.004]),V3.add(p,[0,0,-s*.012]),.007,.006,10,HC.SATIN);},50);
      hdPart(out,mb=>{const path=[];for(let y=.612;y<=.7041;y+=.0115)path.push(S(.372,Y(y),-.012));hdSweep(mb,path,[[-.002,-.012],[.002,-.012],[.002,.009],[-.002,.009]],MM.CHROME,[0,0,s],true,true);},40);}
    /* the clear cover over both parts, amber over the tip, and its seal */
    hdPart(out,mb=>{bcGrid(mb,PF,(z,y)=>E(z,y,.0016),(z,y)=>o.intake&&s>0&&Math.hypot(Math.abs(z)-LP[0][0],y-yc)<LP[0][1]+.006?null:HC.LENSH,.005,N);bcGrid(mb,PS,(u,y)=>S(u,y,.0016),(u)=>u>.372?HC.AMBERL:HC.LENSH,.005,N);},40);
    hdPart(out,mb=>{for(const r of bcEdge(PF,E,(z)=>onSeam(z)))hdTube(mb,r,.003,6,HC.SEAL,false,false);for(const r of bcEdge(PS,S,C.past))hdTube(mb,r,.003,6,HC.SEAL,false,false);},50);
  }
}
