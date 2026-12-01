/* =====================================================================================
   THE BEACON'S TAIL, IN THREE DIMENSIONS (in place of 00_game TAILS.beacon's decals):
   - The lamps: a tall lamp up each corner of the tail, round onto the side (in two parts on a seam, as the headlamps
     are, 82): a pocket with a reflector's back and chrome dividers between its sections, a bulb in each; over it a
     fluted lens: red, an amber band, a white reversing block low down on the tail's part.
   - The plate on the hatch in a shallow recess, its two lamps under the recess's brow, the hatch's pull below it.
   ===================================================================================== */
function bcTail(out,car,o={}){
  const K=HDK,D=K.D,dy=K.dy,Y=y=>y+dy,cuts=[car.body];
  for(const s of [1,-1]){
    const seam=.73,C=bcCorner('R',s,seam,40),N=C.N,dep=.045,y0=.70,y1=.96,ya=[.79,.86],yr=[.715,.765],
      PR=[[.60,y0],[seam,y0],[seam,y1],[.60,y1]].map(([z,y])=>[s*z,Y(y)]),PS=[[3.90,y0],[4.04,y0],[4.04,y1],[3.79,y1]].map(([u,y])=>[u,Y(y)]);
    for(const c of cuts){hdCut(c,'R',PR.map(([z,y])=>[Math.abs(z)>=seam-1e-6?s*(seam+.015):z,y]));hdCutSide(c,s,PS.map(([u,y])=>[Math.min(u,K.uRear(seam,y)+.006),y]));}
    const onSeam=z=>Math.abs(z)>=seam-1e-6,E=(z,y,off)=>C.E(z,y,off),S=(u,y,off)=>C.S(u,y,off);
    const sect=(y,end)=>y>Y(ya[0])&&y<Y(ya[1])?HC.AMBERL:end&&y>Y(yr[0])&&y<Y(yr[1])?HC.LENSR:HC.REDL;
    hdPart(out,mb=>{bcWall(mb,PR,E,()=>dep,HC.GB,z=>onSeam(z));bcWall(mb,PS,S,()=>dep,HC.GB,C.past);},30);
    /* the reflector's back, stepped like a real one's: small pillows */
    hdPart(out,mb=>{const pil=(a,y)=>.0025*Math.abs(Math.sin(a*PI/.012)*Math.sin(y*PI/.012));bcGrid(mb,PR,(z,y)=>E(z,y,-dep+pil(z,y)),()=>HC.REFLC,.004,N);bcGrid(mb,PS,(u,y)=>S(u,y,-dep+pil(u,y)),()=>HC.REFLC,.004,N);},50);
    /* the dividers between the sections, round both parts; the bulbs */
    for(const yd of [ya[0],ya[1]])hdPart(out,mb=>{const p=[];for(let z=.604;z<=seam+1e-6;z+=.0105)p.push(E(s*z,Y(yd),-.02));for(let u=3.99;u>=3.8;u-=.012)if(!C.past(u,Y(yd))&&hdIn(PS,u,Y(yd)))p.push(S(u,Y(yd),-.02));
      hdSweep(mb,p,[[-.0018,-.024],[.0018,-.024],[.0018,.016],[-.0018,.016]].map(([a,b])=>[b,a]),MM.CHROME,[0,1,0],true,true);},40);
    hdPart(out,mb=>{const p=[];for(let z=.604;z<=seam+1e-6;z+=.0105)p.push(E(s*z,Y(yr[1]+.006),-.02));hdSweep(mb,p,[[-.0018,-.024],[.0018,-.024],[.0018,.016],[-.0018,.016]].map(([a,b])=>[b,a]),HC.GB,[0,1,0],true,true);},40);
    hdPart(out,mb=>{for(const y of [.74,.825,.91])ball(mb,E(s*.665,Y(y),-.03),.0075,14,HC.BULB);ball(mb,E(s*.665,Y(.91),-.03),.0075,14,HC.BULB);},50);
    /* the lens over both parts, fluted across; its seal */
    hdPart(out,mb=>{const fl=y=>.0018+.0007*Math.sin(y*TAU/.0125);bcGrid(mb,PR,(z,y)=>E(z,y,fl(y)),(z,y)=>sect(y,1),.003,N);bcGrid(mb,PS,(u,y)=>S(u,y,fl(y)),(u,y)=>sect(y,0),.003,N);},40);
    hdPart(out,mb=>{for(const r of bcEdge(PR,E,z=>onSeam(z)))hdTube(mb,r,.003,6,HC.SEAL,false,false);for(const r of bcEdge(PS,S,C.past))hdTube(mb,r,.003,6,HC.SEAL,false,false);},50);
  }
  /* ---------- the plate in its recess on the hatch, its lamps, the pull ---------- */
  {const pr=RR2(-.29,.29,Y(.735),Y(.875),.02);for(const c of cuts)hdCut(c,'R',pr);
    hdRecess(out,'R',pr,.014,.97,SV([1,1,1],MAT.PAINT),()=>SV([1,1,1],MAT.PAINT),5);
    if(!o.noPlate){hdPart(out,mb=>{const P=hdResample(RR2(-.26,.26,Y(.75),Y(.86),.008),.01),M=P.map(p=>hdS('R',p[0],p[1],-.009));
      hdGrid(mb,'R',RR2(-.26,.26,Y(.75),Y(.86),.008),()=>-.009,()=>SV([1,1,1],MAT.PLATE),.02);hdLoft(mb,[M,P.map(p=>hdS('R',p[0],p[1],-.013))],SV([1,1,1],MAT.PLATE),true);},20);
      hdTrim(out,'R',hdResample(RR2(-.253,.253,Y(.757),Y(.853),.006),.01),.004,.0015,SV([.04,.04,.045],MAT.COL),true,50,-.009);}
    for(const z of [-.1,.1])hdPart(out,mb=>{hdRBox(mb,hdS('R',z,Y(.868),-.008),[.008,.004,.022],.003,HC.LENS,2);},40);
    hdPart(out,mb=>{hdRBox(mb,hdS('R',0,Y(.715),.006),[.008,.011,.07],.005,HC.PLASTIC,3);},40);}
}
