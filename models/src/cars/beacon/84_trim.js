/* =====================================================================================
   THE BEACON'S TRIM:
   - bcMirrors: the game's door mirrors (the big ones every car gets) taken off and its own built: a black sail on the
     door at the window's front corner, a short neck, a small black housing rounded at the front, the glass in it.
   - bcStrip: the rub strip along each side in place of the game's painted line: a moulding with rounded ends, in the
     bumpers' grey, from arch to arch.
   - bcShuts: the door's and the bonnet's shut lines given depth where the game paints them: a thin dark channel.
   ===================================================================================== */
function bcMirrors(out,car,o={}){
  const K=HDK,D=K.D,G=D.G,X=K.X,PLm=o.painted?SV([1,1,1],MAT.PAINT):HC.PLASTIC;let u0=G.cowl;while(u0<G.cB){const k=secKeys(D,u0);if(k.P[10][1]-k.yG>.07)break;u0+=.01;}
  const k=secKeys(D,u0+.1),ub=u0+.1,yb=k.yG,zb=k.P[8][0];
  /* the game's mirror: everything standing off the side round where it sits (as 76_trim hdMirrors) */
  hdDrop(car.body,(c,m,cl,V)=>{const u=D.uC-c[0];if(u<ub-.16||u>ub+.14||c[1]<yb-.03||c[1]>yb+.24||Math.abs(c[2])<zb-.04)return false;return Math.max(...V.map(hdOff))>.009;});
  for(const s of [1,-1]){
    const sail=[[ub-.1,yb-.005],[ub+.07,yb-.005],[ub+.06,yb+.06],[ub-.03,yb+.085],[ub-.1,yb+.025]];
    hdPart(out,mb=>{hdExtrude(mb,sail,zb-.006,zb+.016,HC.GB,.005,3);},40,null,M4.mul(M4T(X(0),0,0),M4S(-1,1,s)));
    hdPart(out,mb=>{hdRBox(mb,[X(ub+.005),yb+.045,s*(zb+.04)],[.03,.018,.035],.014,HC.PLASTIC,3);},40);
    /* the housing: rounded sections lofted outward, fuller at the front, flat at the back where the glass sits */
    const c=[X(ub+.02),yb+.065,s*(zb+.13)],ax=V3.norm([1,0,-.14*s]),az=V3.norm([.14*s,0,1]),Mh=M4.basis(c,ax,[0,1,0],az);
    const sec=t=>{const w=.04-.004*t*t,h=.052*(1-.08*t*t),pts=[];for(const [x,y,q,r] of [[w,h,0,.034],[-w,h,1,.01],[-w,-h,2,.01],[w,-h,3,.034]])for(let i=0;i<=6;i++){const a=(q+i/6)*PI/2;pts.push([x-Math.sign(x)*r+Math.cos(a)*r,y-Math.sign(y)*r+Math.sin(a)*r]);}return pts;};
    hdPart(out,mb=>{const zs=[-.085,-.08,-.066,-.03,0,.03,.066,.08,.085],rings=zs.map((z,i)=>{const t=Math.abs(z)/.085,sc=i===0||i===zs.length-1?.8:1;return sec(t).map(([x,y])=>[x*sc,y*sc,z*s]);});
      hdLoft(mb,rings,PLm,true,s<0);hdCap(mb,rings[0],PLm,s>0);hdCap(mb,rings[rings.length-1],PLm,s<0);},38,null,Mh);
    hdPart(out,mb=>{const pts=[];for(const [x,y,q] of [[.06,.034,0],[-.06,.034,1],[-.06,-.034,2],[.06,-.034,3]])for(let i=0;i<=4;i++){const a=(q+i/4)*PI/2;pts.push([x+Math.cos(a)*.012,y+Math.sin(a)*.012]);}
      const ring=(d,kk)=>pts.map(([z,y])=>[-.0395-d,y*kk,z*kk*s]);hdLoft(mb,[ring(0,1.0),ring(.004,.97)],HC.GB,true,s<0);hdCap(mb,ring(.0035,.965),HC.MIRROR,s>0);},20,null,Mh);
  }
}
function bcStrip(out,car){
  const K=HDK,D=K.D,dy=K.dy,a=D.arch.a,u0=D.uFa+a+.05,u1=D.uRa-a-.05,CL=SV([1,1,1],MAT.CLAD),n=80;
  for(const s of [1,-1])hdPart(out,mb=>{const rings=[];
    for(let i=0;i<=n;i++){const t=i/n,u=u0+(u1-u0)*t,y=.53+dy+.01*t,e=Math.min(1,Math.min(t,1-t)*n/3),h=.019*(.55+.45*e),w=.011*e+.001;
      const sec=[[-h,0],[-h*.9,w*.7],[-h*.5,w],[h*.5,w],[h*.9,w*.7],[h,0]];rings.push(sec.map(([b,c])=>{const p=hdSS(s,u,y+b,0);return [p[0],p[1],p[2]+s*(c-.001)];}));}
    hdLoft(mb,rings,CL,false,s>0);},40);
}
/* the shut lines round the door and along the bonnet's sides: a narrow dark channel a few millimetres deep, on the
   lines the game paints (21_suv bodyCommon) */
function bcShuts(out,car,o={}){
  const K=HDK,D=K.D,G=D.G,B=D.B,X=K.X,yb=u=>D.sill(u)+.075,yt=u=>D.belt(u)-.02,fd=G.cowl+.06,rd=B.doorR,DK=SV([.004,.004,.005],MAT.COL);
  const lines=[[[fd,yb(fd)+.04],[fd-.012,yt(fd)-.02],[fd+.03,yt(fd)+.012]],[[rd,yt(rd)+.012],[rd-.015,yb(rd)]],[[fd+.04,yb(fd)+.02],[rd-.02,yb(rd)]]];
  for(const s of [1,-1])for(const L of lines)hdPart(out,mb=>{const pts=[];for(let i=0;i<L.length-1;i++){const [ua,ya]=L[i],[ub,yb2]=L[i+1],m=Math.max(2,Math.ceil(Math.hypot(ub-ua,yb2-ya)/.02));for(let k=i?1:0;k<=m;k++)pts.push([ua+(ub-ua)*k/m,ya+(yb2-ya)*k/m]);}
    const P3=pts.map(([u,y])=>hdSS(s,u,y,.0034));hdTube(mb,P3,.0026,6,DK,false,true);},50);
  /* the bonnet's sides (these lift with it: 99 puts them on the hood) and the hatch's outline between the lamps */
  if(o.hood){const hz=u=>Math.max(.2,D.plan(u)*D.sh-.07),u1=G.cowl-.05;for(const s of [1,-1])hdPart(o.hood,mb=>{const pts=[];for(let u=.2;u<=u1+1e-6;u+=.03)pts.push(hdTS(u,s*hz(u),.0032));hdTube(mb,pts,.0026,6,DK,false,true);},50);}
  if(B.lift){const zl=B.lift.z,yl=D.cladY(D.L)+.04,ytp=D.belt(B.lift.u)-.04;hdPart(out,mb=>{const pts=[];for(let y=ytp;y>=yl;y-=.02)pts.push(hdS('R',-zl,y,.0032));for(let z=-zl;z<=zl+1e-6;z+=.03)pts.push(hdS('R',z,yl,.0032));for(let y=yl;y<=ytp+1e-6;y+=.02)pts.push(hdS('R',zl,y,.0032));hdTube(mb,pts,.0026,6,DK,false,true);},50);}
}
