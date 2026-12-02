/* =====================================================================================
   THE BEACON'S CABIN, FINISHED (Studio 2): its Studio cabin (85 bcCabinOpt, 79_cabin hdCabinGen) laid again on the
   Studio 2 floor (the carpet up over the heel board under the rear seat, where the tank is, 90 BC_FLOOR), with what
   it leaves out, as the Hatch's is finished (cars/hatch/94):
   - the front seats' rails and their feet, the levers;
   - the seat belts finished: the adjuster and the D-ring on each B pillar, the latch plate, the buckles on their stalks
     beside the seats; the rear's from the quarters, their buckles in the cushion's back;
   - the boot: the wheel houses' carpeted humps, the dampers' towers in their carpeted covers, the tie-down hooks, the
     lamp;
   - a pull strap on each door's card;
   - and the Beacon's own (bcCabinMore): the seats' cloth panels sewn in ribs, the ribbed rubber mats in the
     footwells and the boot, the parcel shelf's speakers, the pedals' rubbers.
   ===================================================================================== */
function bcCabin2(out,car,o={}){
  const K=HDK,D=K.D,G=D.G,X=K.X,dy=D.dy,pil=G.pillars.map(p=>p[0]),RC=!!o.rally;
  const O=bcCabinOpt(),col=O.col;Object.assign(O,{toe:BC_FLOOR.toe,tunnel:BC_FLOOR.tunnel,tunnelW:BC_FLOOR.tunnelW,tunnelEnd:BC_FLOOR.tunnelEnd,rearRise:BC_FLOOR.rise});
  if(RC)Object.assign(O,{rear:'none',back:'none',noBelts:1,bolster:2,seatY:.2,col:Object.assign({},O.col,{carpet:o.floor||'#8f1d17',head:'#2a2b2d'})});
  hdCabinGen(out,car,O);
  const yF=O.floorY,cy=(u,z)=>bcCarpet(u,z,dy),zw=u=>K.sideZ(u,Math.min(D.belt(u)-.1,yF+.42))-.05,uHF=O.seatF,uHR=O.seatR,
    CHAR=SV(lin(col.dash),SM.DASH),CHARV=SV(lin(col.vinyl),SM.VINYL),CARP=SV(lin(col.carpet),SM.CARPET),SAT=HC.SATIN,BLK=SV([.012,.012,.013],SM.DASH),
    WEB=SMC('#1e1e1f',SM.CLOTH),PNT=SMC('#c9c8c2',SM.PAINTED);
  /* ---------- the front seats' rails, their feet and the levers ---------- */
  if(!RC)for(const s of [1,-1]){const zc=s*.36;
    for(const e of [-1,1]){const z=zc+e*.18;hdPart(out,mb=>{hdRBox(mb,[X(uHF-.2),yF+.13,z],[.24,.011,.015],.004,SMC('#2a2b2d',SM.ENGINE),2);hdRBox(mb,[X(uHF-.2),yF+.15,z],[.22,.009,.011],.003,SMC('#3a3b3e',SM.ENGINE),2);
      for(const du of [-.42,-.02]){const fy=cy(uHF+du,z);hdRBox(mb,[X(uHF+du),(fy+yF+.13)/2,z],[.02,Math.max(.006,(yF+.13-fy)/2),.017],.004,SMC('#2a2b2d',SM.ENGINE),2);cpHex(mb,[X(uHF+du),fy+.002,z],[0,1,0],.008,.006);}},30);}
    hdPart(out,mb=>{hdTube(mb,[[X(uHF-.46),yF+.17,zc-.11],[X(uHF-.5),yF+.16,zc-.05],[X(uHF-.5),yF+.16,zc+.05],[X(uHF-.46),yF+.17,zc+.11]],.006,8,BLK,false,true);
      const zo=s*(.36+.25);hdRBox(mb,[X(uHF-.2),yF+.3,zo],[.14,.035,.011],.009,CHAR,3);hdRBox(mb,[X(uHF-.08),yF+.32,zo+s*.013],[.028,.011,.006],.004,BLK,2);},35);}
  /* ---------- the belts finished ---------- */
  if(!RC){for(const s of [1,-1]){const u=pil[0],zt=secKeys(D,u).P[10][0]-.05,yt=K.topY(u,zt)-.12,top=[X(u)+.02,yt,s*(zt-.02)];
      /* the adjuster's track, the D-ring; the latch plate on the webbing; the buckle on its stalk by the tunnel */
      hdPart(out,mb=>{hdRBox(mb,V3.add(top,[0,.05,s*.004]),[.011,.06,.004],.003,CHAR,2);hdCyl(mb,V3.add(top,[0,0,-s*.004]),V3.add(top,[0,0,-s*.013]),.008,.008,12,SAT);
        const lp=[X(u)+.07,yF+.48,s*(zt-.11)];hdRBox(mb,lp,[.02,.028,.004],.003,SAT,2);hdRBox(mb,V3.add(lp,[0,.032,0]),[.016,.012,.005],.004,BLK,2);
        const b=[X(uHF-.08),yF+.33,s*.12],f=cy(uHF-.08,s*.12);hdTube(mb,[[b[0],f,b[2]],[b[0],(f+b[1])/2,b[2]-s*.004],b],.007,8,BLK,false,true);hdRBox(mb,V3.add(b,[0,.032,0]),[.016,.036,.011],.005,BLK,2);
        hdRBox(mb,V3.add(b,[0,.064,0]),[.011,.004,.008],.002,SMC('#b01e18',SM.PLASTIC),1);},35);}
    /* the rear belts: webbing down the quarter from its reel to the anchor; the buckles in the cushion's back */
    for(const s of [1,-1]){const u=G.rr-.02,zt=K.sideZ(u,D.belt(u)+.05)-.06,top=[X(u),D.belt(u)+.12,s*zt],bot=[X(uHR+.12),yF+.28,s*(zw(uHR)-.02)];
      hdPart(out,mb=>{hdRBox(mb,top,[.03,.012,.01],.005,BLK,2);hdSweep(mb,suvPath([V3.add(top,[0,-.01,-s*.01]),V3.lerp(top,bot,.5),bot],3,1),[[-.022,-.0012],[.022,-.0012],[.022,.0012],[-.022,.0012]],WEB,[0,0,s],true,true);
        for(const z of [.12,.2])hdRBox(mb,[X(uHR+.02),yF+.28,s*z],[.014,.025,.01],.005,BLK,2);},35);}}
  /* ---------- the boot ---------- */
  for(const s of [1,-1]){const zi=.5;
    /* the wheel house's hump over the rear wheel, carpeted, from the floor's edge out to the side */
    hdPart(out,mb=>{const rows=[],n=24;for(let k=0;k<=n;k++){const ph=-.03+(PI+.06)*k/n,[u,y]=archPt(D,D.uRa,ph,.05),zo=zw(u)-.005,row=[];
        for(let j=0;j<=6;j++){const t=j/6,z=zi+(zo-zi)*t;row.push([X(u),Math.max(cy(u,s*z),y+.01*Math.sin(t*PI)),s*z]);}rows.push(row);}
      hdLoft(mb,rows,CARP,false,s>0);const ib=rows.map(r=>r[0]),fl=ib.map(v=>[v[0],cy(D.uC-v[0],s*zi)-.004,v[2]]);hdLoft(mb,[ib,fl],CARP,false,s>0);},40);
    /* the strut's tower over it, in a carpeted cover, the damper's nut under its cap */
    {const u=D.uRa+.02,t=archY(D,u)+.03,c=[X(u),t,s*.55];hdPart(out,mb=>{hdCyl(mb,[c[0],archY(D,u)-.05,c[2]],V3.add(c,[0,.035,0]),.085,.07,28,CARP);hdCyl(mb,V3.add(c,[0,.035,0]),V3.add(c,[0,.05,0]),.028,.022,18,BLK);},35);}
    /* the tie-down hooks */
    for(const u of [D.uRa+D.archB.a+.06,G.be-.1])hdPart(out,mb=>{const z=s*(zw(u)-.03),y=cy(u,z)+.03,p=[X(u),y,z];hdRBox(mb,V3.add(p,[0,0,s*.006]),[.018,.018,.004],.004,SAT,2);
      const lp=[];for(let k=0;k<=10;k++){const a=k/10*PI;lp.push(V3.add(p,[Math.cos(a)*.014,-Math.sin(a)*.014+.004,-s*.008]));}hdTube(mb,lp,.0028,6,MM.CHROME,false,true);},40);}
  hdPart(out,mb=>{const u=G.be-.2,z=-(zw(u)-.012),y=D.belt(u)-.1;hdRBox(mb,[X(u),y,z],[.035,.013,.005],.004,SMC('#e8e6df',SM.PLASTIC),2);},35);
  /* ---------- a pull strap on each door's card ---------- */
  for(const s of [1,-1])hdPart(out,mb=>{const u=G.cowl+.62,y=D.belt(u)-.11,z=s*(K.sideZ(u,y)-.075);hdRBox(mb,[X(u),y,z],[.07,.012,.004],.004,RC?SMC('#c41e1a',SM.CLOTH):CHARV,2);for(const du of [-.06,.06])cpHex(mb,[X(u+du),y,z-s*.004],[0,0,-s],.005,.004);},35);
  bcCabinMore(out,car,{rally:RC,seatY:O.seatY});
  return {yF,cy,zw,uHF,uHR,CHAR,BLK,SAT,PNT};
}
/* the Beacon's own finish: the seats' cloth panels sewn in ribs (the front seats' cushions and backs, the bench's), the
   four rubber mats ribbed across, the parcel shelf's two speakers, the pedals' ribbed rubbers */
function bcCabinMore(out,car,c){
  const K=HDK,D=K.D,G=D.G,X=K.X,dy=D.dy,O=bcCabinOpt(),yF=O.floorY,INS=SV(lin(O.col.insert),SM.CLOTH),ACC=SV(lin(O.col.accent),SM.CLOTH),RUB=SV([.02,.02,.021],MAT.RUBBER),BLK=SV([.012,.012,.013],SM.DASH);
  const rib=(t,p)=>.0045*Math.pow(Math.abs(Math.sin(t*PI/p)),.6);
  /* a seat's two panels: on the cushion (ribs across), on the back (ribs across), a plain band in the accent between */
  const panels=(cc,w,recl,nz)=>{const M=M4T(cc[0],cc[1],cc[2]),Mb=M4.mul(M,M4RZ(recl)),hz=w/2-.1;
    hdPart(out,mb=>{const rows=[];for(let i=0;i<=56;i++){const x=.05+.4*i/56,row=[];for(let j=0;j<=nz;j++){const z=-hz+2*hz*j/nz,e=sm01(Math.min(i,56-i)/3)*sm01(Math.min(j,nz-j)/3);row.push([x,.1105+e*(.002+rib(x,.033)),z]);}rows.push(row);}
      for(let i=0;i<56;i++){const m=i>=26&&i<30?ACC:INS;for(let j=0;j<nz;j++)mb.quad(rows[i][j],rows[i][j+1],rows[i+1][j+1],rows[i+1][j],m[0],0,m[2]);}},50,null,M);
    hdPart(out,mb=>{const rows=[];for(let i=0;i<=64;i++){const y=.1+.5*i/64,row=[];for(let j=0;j<=nz;j++){const z=-hz+2*hz*j/nz,e=sm01(Math.min(i,64-i)/3)*sm01(Math.min(j,nz-j)/3);row.push([.0305+e*(.002+rib(y,.033)),y,z]);}rows.push(row);}
      for(let i=0;i<64;i++){const m=i>=44&&i<48?ACC:INS;for(let j=0;j<nz;j++)mb.quad(rows[i][j],rows[i+1][j],rows[i+1][j+1],rows[i][j+1],m[0],0,m[2]);}},50,null,Mb);};
  for(const s of [1,-1])panels([X(O.seatF),yF+(c.seatY!=null?c.seatY:O.seatY),s*O.seatZ],O.seatW,.3,36);
  if(c.rally)return;
  panels([X(O.seatR),yF+O.seatY-.03,0],O.rearW,.2,96);
  /* the mats: front and rear, each ribbed across with a raised edge, lying on the carpet */
  for(const [u0,u1,zc,hw] of [[G.cowl+.36,G.cowl+.8,.36,.2],[G.cowl+.36,G.cowl+.8,-.36,.2],[O.seatF+.14,BC_FLOOR.rise[0]-.03,.36,.2],[O.seatF+.14,BC_FLOOR.rise[0]-.03,-.36,.2]])
    hdPart(out,mb=>{const nu=64,nz=36,rows=[];for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu,row=[];for(let j=0;j<=nz;j++){const z=zc-hw+2*hw*j/nz,ed=Math.min(i,nu-i,j,nz-j),h=ed===0?0:ed<2?.006:.0035+.0022*Math.max(0,Math.sin(u*TAU/.022));row.push([X(u),bcCarpet(u,z,dy)+.001+h,z]);}rows.push(row);}
      hdLoft(mb,rows,RUB,false,true);},45);
  /* the boot's mat, ribbed along, with a raised edge */
  hdPart(out,mb=>{const u0=BC_FLOOR.rise[0]+.56,u1=G.be-.1,hw=.44,nu=56,nz=100,rows=[];for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu,row=[];for(let j=0;j<=nz;j++){const z=-hw+2*hw*j/nz,ed=Math.min(i,nu-i,j,nz-j),h=ed===0?0:ed<2?.006:.0035+.0022*Math.max(0,Math.sin(z*TAU/.02));row.push([X(u),bcCarpet(u,z,dy)+.001+h,z]);}rows.push(row);}
    hdLoft(mb,rows,RUB,false,true);},45);
  /* the parcel shelf's speakers: a ring and a domed grille of rings */
  for(const s of [1,-1])hdPart(out,mb=>{const u=O.parcel[0]+.17,y=O.parcel[2]+.001,M=M4.mul(M4T(X(u),y,s*.4),M4RX(-PI/2));mb.setM(M);
    hdRev(mb,[[.07,0],[.07,.006],[.062,.009]],40,BLK);for(let r=.008;r<.062;r+=.0075)hdRev(mb,[[r,.006+.006*(1-r/.062)],[r+.003,.0075+.006*(1-r/.062)],[r+.0045,.006+.006*(1-r/.062)]],40,HC.SATIN);mb.M=null;},40);
  /* the pedals' rubbers, ribbed */
  hdPart(out,mb=>{const u=G.cowl+.26,ys=yF+.2+O.toe*.4,dz=-.38;for(const [z,w] of [[dz-.13,.03],[dz+.02,.03]])for(let k=-2;k<=2;k++)hdRBox(mb,[X(u)-.012,ys+k*.014,z],[.003,.004,w],.002,RUB,1);},40);
}
