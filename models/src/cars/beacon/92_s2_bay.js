/* =====================================================================================
   THE BEACON'S ENGINE BAY (Studio 2): its Studio bay (87 bcBay, 79_bay hdBayGen: the aprons and tubs, the towers, the
   firewall, the radiator and its fans, the battery and bottles, the 1.6 four across the nose with its airbox), drawn
   all the time, with what that leaves out built here; whatever reaches down out of it meets the underside (91), which
   builds the sump, the gearbox and the downpipe's flange:
   - the exhaust's manifold gathered under a pressed heat shield behind the head, the downpipe down to the flange;
   - the timing belt's cover on the engine's right end, the fuel rail and four injectors over the intake's runners,
     the throttle's cable and its drum, the breather's hose from the cam cover to the airbox's duct;
   - the engine's mounts: the right one on its bracket to the leg, the gearbox's on the left, each a rubber block in
     a steel cup;
   - the gearbox's top: the clutch's cable and its arm, the speedometer's drive, the reversing lamp's switch, the
     earth strap; the starter motor behind the block;
   - the brake's pipes from the master cylinder down the firewall, the heater's two hoses into it, the relay box;
   - under the hood: the bonnet's stay clip and the maker's plate on the slam panel.
   o.engine: block, head, cover, leads (colours, as 87); o.noManifold: a build that brings its own exhaust.
   ===================================================================================== */
function bcBay2(car,o={}){
  const K=HDK,D=K.D,X=K.X,H=D.hood,hz=H.hz,topY=D.topY,E0=Object.assign({layout:'I4',cyl:4,trans:1,efans:1,block:'#85888d',head:'#9a9da2',cover:'#1b1c1e',leads:'#2a2a2c'},o.engine||{});
  const B=hdBayGen(car,{engine:E0,tubeR:.04});car.bay=B;
  const LY=bcLay(car,o),dy=LY.dy,yb=LY.yb,uc=LY.uc,yC=LY.yC,zc=LY.zc,hx=LY.hx,st=B.bay,en=B.engine,uF=H.u0+.09,uR=H.u1-.02,edge=u=>topY(u,hz(u)),Pt=(u,y,z)=>[X(u),y,z];
  const EM=M4.basis([X(uc),yC,zc],[0,0,1],[0,1,0],[-1,0,0]),Ew=p=>M4.xform(EM,p),Q=(f,deg=32)=>hdPart(en,f,deg,null,EM),P=(f,deg=32)=>hdPart(st,f,deg),Eo=(f,deg=32)=>hdPart(en,f,deg);
  const DARK=SMC('#161618',SM.ENGINE),ALU=SMC('#8a8d92',SM.ENGINE),CASTA=SMC('#a3a6ab',SM.CAST),IRON=SMC('#4a433c',SM.CAST),HOSE=SMC('#141414',SM.HOSE),BLKP=SMC('#0f0f10',SM.PLASTIC),
    LINE=SMC('#c0c2c5',SM.BOLT),BOLT=HC.BOLT,SHIELD=SMC('#c4c4c0',SM.BRUSH),FRAME=SMC('#222326',SM.PAINTED),RB=SV([.02,.02,.021],MAT.RUBBER),np=4,xs=k=>-hx+.07+(k+.5)*(2*hx-.14)/np;
  /* ---------- the exhaust's manifold under its shield, the downpipe ---------- */
  if(!o.noManifold){const col=[-hx*.15,.16,.27],fl=Pt(uc+.26,yb(.3),.14);
    Q(mb=>{ball(mb,col,.034,14,IRON);const rows=[];for(let k=0;k<=18;k++){const x=-hx+.05+(2*hx-.1)*k/18,row=[];for(let j=0;j<=8;j++){const a=-.2+1.9*j/8;row.push([x,.2+Math.sin(a)*.085+.003*Math.sin(k*1.9),.19+Math.cos(a)*.075+.003*Math.sin(k*1.9+j)]);}rows.push(row);}hdLoft(mb,rows,SHIELD,false);
      for(const k of [2,9,16])cpHex(mb,[-hx+.05+(2*hx-.1)*k/18,.286,.2],[0,1,0],.007,.005);},30);
    Eo(mb=>{hdTube(mb,suvPath([Ew(col),Ew([col[0],.02,.3]),V3.add(fl,[.06,.02,0]),V3.add(fl,[.008,0,0])],5,2),.026,14,IRON,false,true);},35);}
  /* ---------- the timing belt's cover on the right end: a ribbed plastic shell in two halves ---------- */
  Q(mb=>{hdRBox(mb,[hx+.035,.26,.0],[.03,.2,.12],.03,BLKP,4);hdRBox(mb,[hx+.04,.02,.0],[.026,.075,.1],.03,BLKP,4);for(let k=0;k<5;k++)hdRBox(mb,[hx+.066,.14+k*.06,0],[.003,.004,.09],.002,BLKP,1);
    for(const [y,z] of [[.44,.09],[.44,-.09],[.1,.11],[.1,-.11],[.27,.115],[.27,-.115]])cpHex(mb,[hx+.064,y,z],[1,0,0],.006,.005);});
  /* ---------- the fuel rail and the injectors, the throttle's drum and cable, the breather ---------- */
  Q(mb=>{hdCyl(mb,[-hx+.06,.4,-.2],[hx-.06,.4,-.2],.011,.011,12,LINE);for(let k=0;k<np;k++){const x=xs(k);hdCyl(mb,[x,.4,-.2],[x,.345,-.17],.011,.009,12,SMC('#2a2a2c',SM.PLASTIC));hdRBox(mb,[x,.385,-.19],[.012,.01,.014],.004,SMC('#8a6a3a',SM.PLASTIC),2);}
    hdCyl(mb,[hx-.06,.4,-.2],[hx-.03,.42,-.2],.014,.012,12,BOLT);hdTube(mb,[[-hx+.06,.4,-.2],[-hx-.02,.38,-.16],[-hx-.08,.3,-.06]],.006,8,HOSE,false,true);});
  Q(mb=>{const c=[hx+.02,.36,-.33];hdCyl(mb,[c[0],c[1],c[2]-.012],[c[0],c[1],c[2]+.012],.03,.03,20,ALU);hdCyl(mb,[c[0],c[1],c[2]-.02],[c[0],c[1],c[2]+.02],.006,.006,8,BOLT);});
  Eo(mb=>{const a=Ew([hx+.02,.39,-.33]);hdTube(mb,suvPath([a,V3.add(a,[-.2,.05,-.1]),Pt(uR-.1,edge(uR)-.13,-.1),Pt(uR+.005,edge(uR)-.15,-.3)],4,1),.004,6,HOSE,false,true);
    const b=Ew([0,.44,.06]);hdTube(mb,suvPath([b,V3.add(b,[.04,.004,-.06]),Ew([hx+.12,.38,-.3])],4,1),.008,8,HOSE,false,true);},35);
  /* ---------- the mounts ---------- */
  Eo(mb=>{const m=Pt(uc,yC+.2,zc+hx+.13),leg=Pt(uc,yb(.47),.5);hdRBox(mb,V3.lerp(Ew([hx+.06,.2,0]),m,.5),[.035,.03,.05],.01,CASTA,3);hdCyl(mb,V3.add(m,[0,-.03,0]),V3.add(m,[0,.03,0]),.045,.045,24,FRAME);hdCyl(mb,V3.add(m,[0,-.02,0]),V3.add(m,[0,.034,0]),.034,.034,20,RB);
    cpHex(mb,V3.add(m,[0,.034,0]),[0,1,0],.012,.01);hdRBox(mb,V3.lerp(m,leg,.6),[.05,Math.max(.02,(m[1]-leg[1])*.45),.03],.008,FRAME,2);
    const g=Pt(uc+.02,yC+.14,zc-hx-.2),lg=Pt(uc+.02,yb(.47),-.5);hdRBox(mb,g,[.05,.02,.05],.01,CASTA,3);hdCyl(mb,V3.add(g,[0,.0,-.05]),V3.add(g,[0,0,-.12]),.04,.04,22,FRAME);hdCyl(mb,V3.add(g,[0,0,-.055]),V3.add(g,[0,0,-.115]),.03,.03,18,RB);
    hdRBox(mb,V3.lerp(V3.add(g,[0,0,-.1]),lg,.6),[.045,Math.max(.02,(g[1]-lg[1])*.4),.03],.008,FRAME,2);},35);
  /* ---------- on the gearbox: the clutch's cable and arm, the speedometer's drive, the switch, the earth strap; the starter ---------- */
  Eo(mb=>{const top=Pt(uc,yC+.09,zc-hx-.16);hdRBox(mb,V3.add(top,[.03,.03,0]),[.008,.04,.012],.004,FRAME,2);hdTube(mb,suvPath([V3.add(top,[.03,.07,0]),V3.add(top,[-.1,.16,-.05]),Pt(uR-.08,edge(uR)-.16,-.42),Pt(uR+.005,edge(uR)-.2,-.4)],4,1),.006,8,HOSE,false,true);
    hdCyl(mb,V3.add(top,[-.06,.0,-.06]),V3.add(top,[-.06,.05,-.06]),.014,.012,12,BLKP);hdTube(mb,suvPath([V3.add(top,[-.06,.05,-.06]),V3.add(top,[-.2,.2,-.1]),Pt(uR+.005,edge(uR)-.24,-.2)],4,1),.005,6,HOSE,false,true);
    cpHex(mb,V3.add(top,[.05,.015,-.1]),[0,1,0],.01,.016,SMC('#8a6a3a',SM.PLASTIC));
    hdSweep(mb,suvPath([V3.add(top,[.07,.0,.03]),V3.add(top,[.1,.06,-.12]),Pt(uc+.1,yb(.52),-.47)],4,1),[[-.009,-.0012],[.009,-.0012],[.009,.0012],[-.009,.0012]],SMC('#9a8a60',SM.CAST),[0,1,0],true,true);
    const s0=Ew([-hx+.02,.0,.2]);hdCyl(mb,s0,V3.add(s0,[0,0,.15]),.04,.04,22,DARK);hdCyl(mb,V3.add(s0,[.0,.045,.02]),V3.add(s0,[0,.045,.1]),.022,.022,16,ALU);hdCyl(mb,V3.add(s0,[0,0,-.03]),s0,.045,.04,22,CASTA);},35);
  /* ---------- on the firewall: the brake's pipes, the heater's hoses, the relay box ---------- */
  P(mb=>{const x=X(uR)+.02,ye=edge(uR);for(const [dz,k] of [[0,0],[.014,1]])hdTube(mb,suvPath([[X(uR)+.2,ye-.24,-.36+dz],[x+.03,ye-.27,-.4+dz],[x,ye-.4,-.46+dz],[x+.02,yb(.42),-.5+dz*.5]],4,1),.003,6,LINE,false,true);
    for(const z of [.12,.18]){hdCyl(mb,[x-.018,ye-.2,z],[x+.03,ye-.2,z],.012,.012,12,ALU);hdTube(mb,suvPath([[x+.03,ye-.2,z],[x+.1,ye-.2,z+.02],Ew([hx-.05,.27,.12])],4,1),.011,10,HOSE,false,true);}
    hdRBox(mb,[x+.03,ye-.1,.42],[.03,.04,.06],.008,BLKP,3);for(let k=0;k<3;k++)hdRBox(mb,[x+.062,ye-.1,.38+k*.04],[.003,.03,.014],.002,SMC('#2a2a2c',SM.PLASTIC),1);});
  /* ---------- the slam panel's plate and the stay's clip ---------- */
  P(mb=>{const u=uF-.05,y=edge(u)-.022;hdRBox(mb,[X(u),y,-.22],[.018,.0012,.035],.001,SMC('#c9c6ba',SM.BRUSH),1);for(const dz of [-.03,.03])hdCyl(mb,[X(u),y,-.22+dz],[X(u),y+.003,-.22+dz],.003,.003,6,BOLT);
    hdRBox(mb,[X(u),y+.004,.3],[.008,.006,.012],.003,SMC('#d6b21a',SM.PLASTIC),2);});
  bcUnderBonnet(B);
  return B;
}
