/* =====================================================================================
   THE BEACON DRIFT'S CABIN (Studio 2): the Stock's laid bare (cars/beacon/94 bcCabin2, o.rally: no bench, belts or
   carpet, the floor painted, two deep buckets) with the drift car's own:
   - the cage: the main hoop behind the seats with its diagonal and the harness bar, a bar up each A pillar and along
     the roof to the hoop, the header across the windshield's top, two stays back to the rear towers with a cross
     between them, a pair of door bars each side; a plate under every foot;
   - a harness on each bucket: two shoulder straps from the harness bar over the seat's back, the lap straps, the
     buckle;
   - the hydraulic handbrake: a tall lever by the driver's hand, its master cylinder and the line down to the floor;
   - sheet aluminium: a dimpled card on each door, ribbed plates under the feet, the bulkhead behind the hoop, the
     boot's floor over the fuel cell;
   - an extinguisher bottle in front of the passenger's seat, the cut-off's pull on the tunnel.
   ===================================================================================== */
function bdCabin(out,car,c){
  const K=HDK,D=K.D,G=D.G,X=K.X,dy=D.dy,O=bcCabinOpt(),yF=O.floorY,pil=G.pillars[0][0],CAGE=SMC('#e9dfc6',SM.PAINTED),RED=SMC('#c41e1a',SM.CLOTH),BLK=SV([.012,.012,.013],SM.DASH),r=.021;
  const fl=(u,z)=>bcCarpet(u,z,dy)+.004,zt=u=>secKeys(D,u).P[10][0]-.075,yt=(u,z)=>K.topY(u,Math.abs(z))-.07,zs=(u,y)=>K.sideZ(u,y)-.09;
  const tube=(pts,rr=r,sm=1)=>hdPart(out,mb=>{hdTube(mb,sm?suvPath(pts,5,2):pts,rr,14,CAGE,false,true);},40),foot=p=>hdPart(out,mb=>{hdRBox(mb,[p[0],p[1]-.002,p[2]],[.06,.004,.05],.003,CAGE,1);for(const [a,b] of [[-.045,-.035],[.045,-.035],[-.045,.035],[.045,.035]])cpHex(mb,[p[0]+a,p[1]+.002,p[2]+b],[0,1,0],.007,.005);},30);
  const uH=pil+.07,uA=G.cowl+.3,uF=G.rf+.08,uS=D.uRa+.06,T={},A={},Fh={},Sf={},Sm={};
  for(const s of [1,-1]){const zH=zt(uH),top=[X(uH),yt(uH,zH),s*zH],mid=[X(uH),D.belt(uH)+.02,s*zs(uH,D.belt(uH)-.05)],ft=[X(uH),fl(uH,s*.6),s*.6];T[s]=top;Sm[s]=mid;Sf[s]=ft;foot(ft);
    const zf=zt(uF),hd=[X(uF),yt(uF,zf),s*zf],af=[X(uA),fl(uA,s*.62),s*.62],am=[X(G.cowl+.34),D.belt(G.cowl+.34)-.02,s*zs(G.cowl+.34,D.belt(G.cowl+.34)-.1)];A[s]=af;Fh[s]=hd;foot(af);
    /* the A pillar's bar up to the header and back along the roof to the hoop */
    tube([af,am,[X(G.cowl+.5),D.belt(G.cowl+.5)+.12,s*(zs(G.cowl+.5,D.belt(G.cowl+.5))+.0)],hd,[X((uF+uH)/2),yt((uF+uH)/2,zt((uF+uH)/2))+.004,s*zt((uF+uH)/2)],top]);
    /* the stay back to the rear tower, the door bars */
    const st=[X(uS),archY(D,uS)+.07,s*.52];tube([top,st],r*.9,0);foot([st[0],st[1]-.02,st[2]]);
    tube([[af[0],af[1]+.12,af[2]],[mid[0],mid[1]-.22,mid[2]+s*.01]],r*.9,0);tube([[af[0]-.02,af[1]+.38,af[2]+s*.0],[ft[0],ft[1]+.2,ft[2]+s*.02]],r*.9,0);}
  /* the main hoop, its diagonal, the harness bar; the header; the cross between the stays */
  tube([Sf[-1],Sm[-1],T[-1],[T[1][0],(T[1][1]+yt(uH,0))/2+.004,0],T[1],Sm[1],Sf[1]]);tube([T[-1],[Sf[1][0],Sf[1][1]+.06,Sf[1][2]]],r*.9,0);
  const hb=[X(uH),yF+.74,0];tube([[hb[0],hb[1],-zs(uH,hb[1])+.03],[hb[0],hb[1],zs(uH,hb[1])-.03]],r*.9,0);
  tube([Fh[-1],[Fh[1][0],yt(uF,0),0],Fh[1]]);tube([[X(uS),archY(D,uS)+.07,-.52],[X(uS),archY(D,uS)+.07,.52]],r*.85,0);
  /* gussets where the roof bars meet the hoop */
  for(const s of [1,-1])hdPart(out,mb=>{const t=T[s];mb.tri(t,[t[0]+.1,t[1]+.002,t[2]],[t[0],t[1]-.1,t[2]+s*.01],CAGE[0],0,CAGE[2]);mb.tri(t,[t[0],t[1]-.1,t[2]+s*.01],[t[0]+.1,t[1]+.002,t[2]],CAGE[0],0,CAGE[2]);},20);
  /* ---------- the harnesses ---------- */
  for(const s of [1,-1]){const sc=[X(O.seatF),yF+.2,s*O.seatZ],web=(pts)=>hdPart(out,mb=>{hdSweep(mb,suvPath(pts,5,1),[[-.024,-.0015],[.024,-.0015],[.024,.0015],[-.024,.0015]],RED,[0,0,1],true,true);},40);
    for(const e of [-1,1]){const z=sc[2]+e*.085;web([[hb[0],hb[1],z],[sc[0]-.2,sc[1]+.7,z],[sc[0]-.08,sc[1]+.5,z],[sc[0]+.03,sc[1]+.2,sc[2]+e*.03]]);
      web([[sc[0]+.05,sc[1]+.09,sc[2]+e*.26],[sc[0]+.1,sc[1]+.17,sc[2]+e*.14],[sc[0]+.1,sc[1]+.175,sc[2]+e*.03]]);}
    hdPart(out,mb=>{hdCyl(mb,[sc[0]+.1,sc[1]+.17,sc[2]],[sc[0]+.1,sc[1]+.19,sc[2]],.03,.028,20,BLK);hdCyl(mb,[sc[0]+.1,sc[1]+.19,sc[2]],[sc[0]+.1,sc[1]+.196,sc[2]],.016,.016,16,SMC('#c41e1a',SM.PLASTIC));},40);}
  /* ---------- the sheet aluminium: a dimpled card on each door, a ribbed plate under each pair of feet, the
     bulkhead closing the boot off behind the hoop ---------- */
  {const AL=SMC('#b4b7bb',SM.BRUSH),dim=(a,b)=>.004*Math.pow(Math.abs(Math.sin(a*PI/.075)*Math.sin(b*PI/.075)),3);
    for(const s of [1,-1])hdPart(out,mb=>{const u0=G.cowl+.2,u1=(D.B.doorR||pil)-.06,rows=[];for(let i=0;i<=96;i++){const u=u0+(u1-u0)*i/96,y0=yF+.14,y1=D.belt(u)-.06,row=[];for(let j=0;j<=56;j++){const y=y0+(y1-y0)*j/56,e=Math.min(i,96-i,j,56-j)<2?0:1;row.push([X(u),y,s*(K.sideZ(u,Math.min(y,D.belt(u)-.04))-.078-e*dim(u,y))]);}rows.push(row);}hdLoft(mb,rows,AL,false,s<0);},45);
    for(const s of [1,-1])hdPart(out,mb=>{const u0=G.cowl+.3,u1=G.cowl+.78,rows=[];for(let i=0;i<=60;i++){const u=u0+(u1-u0)*i/60,row=[];for(let j=0;j<=44;j++){const z=s*(.16+.4*j/44);row.push([X(u),bcCarpet(u,z,dy)+.004+.003*Math.max(0,Math.sin(u*TAU/.03)),z]);}rows.push(row);}hdLoft(mb,rows,AL,false,s>0);},45);
    hdPart(out,mb=>{const u=uS-.2,rows=[];for(let i=0;i<=80;i++){const z=-.62+1.24*i/80,row=[];for(let j=0;j<=40;j++){const y=yF+.1+(D.belt(u)-.02-yF-.1)*j/40,zz=Math.sign(z)*Math.min(Math.abs(z),K.sideZ(u,y)-.07);row.push([X(u)+.006*Math.pow(Math.abs(Math.sin(z*PI/.155)),8)*sm01((y-yF-.14)/.04)*sm01((D.belt(u)-.06-y)/.04),y,zz]);}rows.push(row);}hdLoft(mb,rows,AL,false,false);},45);}
  /* the boot's floor: a ribbed aluminium sheet over the fuel cell, screwed down round its edge */
  hdPart(out,mb=>{const AL=SMC('#b4b7bb',SM.BRUSH),u0=uS-.14,u1=G.be-.1,hw=.44,nu=84,nz=110,rows=[];for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu,row=[];for(let j=0;j<=nz;j++){const z=-hw+2*hw*j/nz,ed=Math.min(i,nu-i,j,nz-j);row.push([X(u),bcCarpet(u,z,dy)+.004+(ed<2?0:.0035*Math.max(0,Math.sin(z*TAU/.04))),z]);}rows.push(row);}hdLoft(mb,rows,AL,false,true);
    for(const u of [u0+.02,(u0+u1)/2,u1-.02])for(const z of [-hw+.02,0,hw-.02])cpHex(mb,[X(u),bcCarpet(u,z,dy)+.005,z],[0,1,0],.006,.004);},45);
  /* ---------- the hydraulic handbrake, the extinguisher, the cut-off ---------- */
  hdPart(out,mb=>{const u=O.seatF-.3,z=-.14,y0=fl(u,z),b=[X(u),y0,z],t=[X(u)-.05,y0+.42,z];hdRBox(mb,[b[0],b[1]+.02,b[2]],[.05,.02,.03],.006,BLK,2);hdCyl(mb,[b[0],b[1]+.04,b[2]],t,.011,.009,12,SMC('#b4b7bb',SM.BRUSH));
    hdCyl(mb,t,[t[0]-.012,t[1]+.09,t[2]],.016,.016,16,SMC('#c41e1a',SM.PLASTIC));hdCyl(mb,[b[0]+.05,b[1]+.05,b[2]],[b[0]+.16,b[1]+.06,b[2]],.016,.016,14,SMC('#a3a6ab',SM.CAST));hdCyl(mb,[b[0]+.1,b[1]+.066,b[2]],[b[0]+.1,b[1]+.1,b[2]],.014,.014,12,SMC('#d8d4c6',SM.PLASTIC));
    hdTube(mb,suvPath([[b[0]+.16,b[1]+.06,b[2]],[b[0]+.24,b[1]+.02,b[2]+.04],[b[0]+.3,fl(u-.3,z+.06),z+.06]],4,1),.004,6,SMC('#2456a8',SM.HOSE),false,true);},40);
  hdPart(out,mb=>{const u=O.seatF-.55,z=.36,y=fl(u,z)+.06,a=[X(u),y,z-.16],b=[X(u),y,z+.14];hdCyl(mb,a,b,.05,.05,24,SMC('#c41e1a',SM.PAINTED));ball(mb,b,.05,16,SMC('#c41e1a',SM.PAINTED));hdCyl(mb,a,[a[0],a[1],a[2]-.04],.02,.016,14,BLK);
    for(const t of [.25,.75]){const p=V3.lerp(a,b,t);hdCyl(mb,[p[0],p[1],p[2]-.008],[p[0],p[1],p[2]+.008],.053,.053,24,SMC('#b4b7bb',SM.BRUSH),false);}
    const k=[X(O.seatF-.18),fl(O.seatF-.18,.0)+.02,.0];hdCyl(mb,k,[k[0],k[1]+.03,k[2]],.014,.014,14,BLK);hdRBox(mb,[k[0],k[1]+.045,k[2]],[.004,.016,.012],.003,SMC('#c41e1a',SM.PLASTIC),2);},40);
}
