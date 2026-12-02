/* =====================================================================================
   THE BEACON SLEEPER IN THE STUDIO (the game's build 'beaconSleeper', cars/beacon/00_game: "Looks like the school
   run"): the Stock's body and every piece of it (cars/beacon, 80 to 99), with its own choices:
   - the wheels without their covers: dark red steel wheels with a small chrome cap, the nuts showing (81, o.steel);
   - the right inner lamp an intake, the intercooler behind the bumper's slats (82, o.intake, o.ic);
   - the 1.6 with its turbo and the pipes to the intercooler (87, o.engine);
   - Studio 2: under the floor a flat aluminium panel and a cross brace from the subframe back to the legs, a bigger
     pipe and tailpipe (91, o.panel, o.brace, o.pipe, o.tipK); a strut brace across the towers and a boost gauge on the
     dash's top, the only things inside that give it away.
   ===================================================================================== */
HD_CARS.beaconSleeper={
  skip:{FACES:['beaconSleeper'],TAILS:['beacon'],EXTRAS:['beaconStrip']},
  build(out){bc1Build(out,{wheel:{steel:1},face:{intake:1,ic:1},engine:{turbo:1}});},
  get views(){return HD_CARS.beacon.views;}
};
HD_CARS.beaconSleeper2={
  skip:HD_CARS.beaconSleeper.skip,
  noGame:{under:1,exhaust:1},
  build(out){
    bc2Build(out,{wheel:{steel:1},face:{intake:1,ic:1},bay:{engine:{turbo:1},noManifold:1},under:{panel:1,brace:1,pipe:.026,tipK:1.25,spring:'#8a1c1c'}});
    bsMore(out);
  },
  get views(){return HD_CARS.beacon.views;}
};
/* the Sleeper's own few parts: the strut brace across the towers (in the bay), the boost gauge in its pod on the dash's
   top by the driver's pillar, the intake's duct from the lamp back to the airbox */
function bsMore(car){
  const K=HDK,D=K.D,X=K.X,G=D.G,H=D.hood,edge=u=>D.topY(u,H.hz(u)),RED=SMC('#8a1c1c',SM.PAINTED);
  hdPart(car.bay.bay,mb=>{const u=D.uFa+.03,y=archY(D,u)+.075,a=[X(u),y,-.56],c=[X(u),y,.56],m=[X(u+.2),Math.min(edge(u+.2)-.07,y+.05),0];
    hdTube(mb,suvPath([a,V3.lerp(a,m,.7),m,V3.lerp(c,m,.7),c],4,2),.014,14,RED,false,true);for(const e of [a,c]){hdCyl(mb,V3.add(e,[0,-.014,0]),V3.add(e,[0,-.006,0]),.062,.062,28,RED);for(let q=0;q<3;q++){const an=q/3*TAU+.4;cpHex(mb,V3.add(e,[Math.cos(an)*.046,-.006,Math.sin(an)*.046]),[0,1,0],.008,.007);}}},35);
  hdPart(car.bay.bay,mb=>{const y=D.dy+.617,z=.47;hdTube(mb,suvPath([[hdS('F',z,y,-.11)[0],y,z],[X(.42),y+.03,.52],[X(.62),y+.1,.5]],4,2),.034,16,SMC('#141414',SM.HOSE),false,true);},40);
  bcUnderBonnet(car.bay);
  hdPart(car.hd.cabin,mb=>{const u=G.cowl+.33,z=-.62,y=D.belt(G.cowl+.5)-.02,M=M4.mul(M4T(X(u),y+.03,z),M4RY(-PI/2+.5));mb.setM(M);
    hdRev(mb,[[.03,-.05],[.031,-.004],[.029,0],[.026,.001]],32,SV([.012,.012,.013],SM.DASH));hdRev(mb,[[0,0],[.026,0]],32,HC.GAUGE);hdRev(mb,[[.026,0],[.0275,.003],[.029,.001]],32,MM.CHROME);
    for(let k=0;k<=8;k++){const a=PI*1.25-k/8*PI*1.5,c=Math.cos(a),s=Math.sin(a);mb.quad([c*.019,s*.019-.0008,.0006],[c*.024,s*.024-.0008,.0006],[c*.024,s*.024+.0008,.0006],[c*.019,s*.019+.0008,.0006],lin('#e8e4dc'),.6,MAT.COL);}
    mb.quad([0,-.001,.0012],[-.016,.012,.0012],[-.0165,.0135,.0012],[0,.001,.0012],lin('#ff5a1a'),.8,MAT.COL);mb.M=null;hdCyl(mb,[X(u),y-.01,z],[X(u),y+.012,z],.012,.014,12,SV([.012,.012,.013],SM.DASH));},40);
}
