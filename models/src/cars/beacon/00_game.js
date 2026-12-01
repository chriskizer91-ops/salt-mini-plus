/* =====================================================================================
   THE BEACON 1.6 — an original mid-1990s three-door economy hatchback, from its reference sheets (models/beacon/ref).
   Everything the game needs for it, in one file that loads after the game's own builders (after 37_newbuilds): it only
   adds entries to the game's tables (BODIES, FACES, TAILS, EXTRAS, BUILDS, CARS, the engine tables) and calls the
   game's own builders; nothing of the game's is defined again.

   4.05 m long on a 2.54 m wheelbase, 1.70 m wide, 1.42 m tall. A long soft nose with the lamps let into its corners
   behind clear covers, a slim grille slot, a fast windshield, a long roof falling a little to an upright hatch between
   tall lamps. Grey-black bumpers and sills moulded into the shape, a rub strip along each side, small steel wheels
   under silver covers. A 1.6 four across the nose drives the front wheels; one small tailpipe on the right.

   The same body carries two more builds later (the Sleeper and the Drift car): each is another entry in BUILDS on
   body 'beacon' with its own look (ride height, wheels, flares, the bolt-ons), as the Hatch's Group B is.

   PROPOSED RUNNING NUMBERS (not wired here: the physics tables SUSP, HCG and RUNNING are left alone; ENGINE_OF and
   DE_ENGINES below carry only what the bay builder and the engine's spec read):
     mass              1,010 kg at the kerb (ENGINE_OF.beacon.mass)
     weight            62 % on the front wheels (RUNNING wf .62), centre of gravity .52 m up (HCG)
     track             1.47 m front, 1.46 m rear; wheelbase 2.54 m
     tyres             185/70R14 all-season on 14 x 5.5 steel wheels, rolling radius .305 m
     engine            1.6 twin-cam four, 125 hp at 6,600 rpm, 146 N·m at 5,200 rpm, idle 850, redline 7,200
     gearbox           five-speed manual: 3.25, 1.90, 1.25, .91, .75; final drive 4.25; front-wheel drive, open differential
     top speed         about 195 km/h in fifth; 0-100 km/h in about 9 s
     drag              cdA .62 (Cd .33 on 1.88 m²)
     springs           soft: k 1.0, anti-roll 16 kN·m front, 9 kN·m rear, 8 cm of travel each way; brakes: discs front, drums rear
   ===================================================================================== */
BODIES.beacon={
  L:4.05,ovF:.91,wb:2.54,R0:.305,
  /* side silhouette: bumper face, its rounded top, the nose's edge, the bonnet, windshield, roof, hatch glass, hatch, bumper */
  top:[[0,.25],[0,.655,.03],[.1,.688,.05],[.6,.795,1.2],[1.26,.925,.07],[2.04,1.385,.32],[2.65,1.42,1.6],[3.62,1.392,.17],[3.87,1.02,.1],[3.985,.69,.04],[4.05,.67,.025],[4.05,.28]],
  /* the shoulder: the fender tops, then the belt under the glass rising gently to the tail */
  belt:[[0,.655],[.1,.674,.05],[.6,.768,.5],[1.26,.905,.4],[2.2,.935,1.0],[3.3,.962,.8],[3.89,.975,.25],[4.0,.72,.05],[4.05,.68]],
  sill:[[0,.28],[0,.25,.04],[.3,.21,.15],[1.0,.20,.2],[3.2,.20,.2],[3.75,.235,.15],[4.05,.29,.04],[4.05,.33]],
  /* plan view: a round nose, parallel sides, the tail drawn in a little */
  plan:[[0,0],[0,.52,.42],[.3,.78,.5],[.91,.84,.6],[2.5,.84,1.2],[3.65,.828,.5],[4.05,.77,.13],[4.05,0]],
  /* the top of the grey-black moulding: the front bumper back to the front arch, the sills, the rear bumper from the rear arch */
  clad:[[0,.53],[.78,.53],[.82,.285],[3.53,.285],[3.57,.55],[4.05,.55]],capClad:1,
  G:{cowl:1.26,rf:2.04,rr:3.62,be:3.87,base:.012,inset:.03,tum:.76,crown:.035,cB:3.60,cT:3.33,pillars:[[2.79,0,.032]]},
  dome:[.25,1.1,.007],bumperF:.07,bumperR:9,hood0:.13,lipW:.6,
  Hr:1.42,sh:.972,hip:[.012,.014],oy:.72,doors:2,doorR:2.81,handles:[2.58],fuel:3.52,lift:{z:.6,u:3.87},rails:null,wiperR:3.82,underSpare:0,markers:false,seams:false,
  chY:-.13,fit:{fdy:-.13,rdy:-.11,exU:2.8,sideZ:.86}
};
/* the face: a long lamp round each corner of the nose (two round lamps behind a clear cover at the front, the cover
   running back along the fender to the indicator in its tip), a slim slot between them, a wide slatted intake in the
   bumper. The lamp is drawn twice, from the front and from the side, the two meeting on the corner. */
FACES.beacon=K=>{
  const {decal,ring2,pair,dy}=K,Y=y=>y+dy;
  pair(s=>{
    decal('F',[[s*.395,Y(.60)],[s*.44,Y(.568)],[s*.56,Y(.558)],[s*.66,Y(.56)],[s*.66,Y(.672)],[s*.56,Y(.676)],[s*.45,Y(.668)],[s*.40,Y(.645)]],MM.ALU,.005);
    for(const [z,r] of [[.47,.036],[.575,.043]]){ring2('F',s*z,Y(.617),r,r+.007,MM.CHROME,.008,16);decal('F',EL2(s*z,Y(.617),r,r,16),MM.HEAD,.009);}
  });
  for(const v of ['SR','SL']){
    decal(v,[[.15,Y(.562)],[.30,Y(.575)],[.40,Y(.61)],[.475,Y(.675)],[.455,Y(.705)],[.40,Y(.708)],[.28,Y(.69)],[.15,Y(.668)]],MM.ALU,.005);
    decal(v,[[.37,Y(.607)],[.40,Y(.617)],[.466,Y(.676)],[.45,Y(.698)],[.40,Y(.70)],[.37,Y(.69)]],MM.AMBER,.008);}
  decal('F',RR2(-.30,.30,Y(.563),Y(.618),.02),MM.TRIM,.004);
  for(let k=0;k<2;k++){const y=.573+k*.019;decal('F',RR2(-.28,.28,Y(y),Y(y+.01),.003),MM.MESH,.007);}
  decal('F',RR2(-.56,.56,Y(.285),Y(.395),.025),MM.TRIM,.004);
  for(let k=0;k<3;k++){const y=.30+k*.03;decal('F',RR2(-.54,.54,Y(y),Y(y+.016),.004),MM.MESH,.007);}
};
/* the tail: a tall lamp up each corner, wrapping onto the side (red, an amber band, a white reversing block low
   down), the plate on the hatch between them */
TAILS.beacon=K=>{
  const {decal,pair,dy}=K,Y=y=>y+dy;
  pair(s=>{
    decal('R',[[s*.60,Y(.70)],[s*.73,Y(.70)],[s*.73,Y(.96)],[s*.60,Y(.96)]],MM.TAIL,.005);
    decal('R',RR2(s*.612,s*.72,Y(.79),Y(.86),.006),MM.AMBER,.008);
    decal('R',RR2(s*.612,s*.72,Y(.715),Y(.765),.006),MM.REV,.008);
  });
  for(const v of ['SR','SL']){
    decal(v,[[3.90,Y(.70)],[3.972,Y(.70)],[3.945,Y(.75)],[3.915,Y(.85)],[3.86,Y(.94)],[3.84,Y(.96)],[3.79,Y(.96)]],MM.TAIL,.005);
    decal(v,[[3.872,Y(.79)],[3.928,Y(.79)],[3.908,Y(.86)],[3.848,Y(.86)]],MM.AMBER,.008);}
  decal('R',RR2(-.29,.29,Y(.735),Y(.875),.02),MM.SHUT,.004);
  decal('R',RR2(-.26,.26,Y(.75),Y(.86),.008),MM.PLATE,.007);
};
/* the rub strip along each side at the bumpers' height, from arch to arch */
EXTRAS.beaconStrip=K=>{const {D,line}=K,a=D.arch.a,Y=y=>y+D.dy;
  line('S',[[D.uFa+a+.05,Y(.53)],[D.uRa-a-.05,Y(.54)]],.036,MM.CLAD,.008);};
/* the rear quarter's pillar made good: the body's own black behind the side glass ends in steps where the glass's
   back edge leans, so a black strip is laid under the glass along that edge and a painted one behind it */
EXTRAS.beaconPillar=K=>{const {D,G,decal,secKeys}=K;
  const yb=secKeys(G.cB).yG,yt=D.Hr,at=y=>G.cB+(G.cT-G.cB)*(y-yb)/(yt-yb),y1=secKeys(G.cT+.04).P[10][1]-.014,n=6;
  for(let k=0;k<n;k++){const ya=yb+.004+(y1-yb-.004)*k/n,yc=yb+.004+(y1-yb-.004)*(k+1)/n;
    decal('S',[[at(ya)-.075,ya],[at(ya)+.001,ya],[at(yc)+.001,yc],[at(yc)-.075,yc]],MM.TRIM,.003,.12);
    decal('S',[[at(ya)+.001,ya],[at(ya)+.085,ya],[at(yc)+.085,yc],[at(yc)+.001,yc]],MM.PAINT,.0046,.12);}};
/* (with the game's cars, after the hatch) */
{const at=CARS.findIndex(c=>c[0]==='hatch');CARS.splice(at<0?CARS.length:at+1,0,['beacon','Beacon']);}
BUILDS.push(
  {id:'beacon',car:'beacon',name:'Stock',tag:'Gets you there, every morning',
    blurb:'A mid-1990s three-door economy hatch: teal paint, grey bumpers and rub strips, silver covers on 14-inch steel wheels, twin round lamps behind clear covers. A 1.6 twin-cam four across the nose, a five-speed and front-wheel drive.',
    paint:'#1f7d76',paint2:'#d8d4c6',rim:'#c3c6cb',cal:'#3a3a3e',clad:'#2b2c2f',dirt:0,liv:0,
    look:{body:'beacon',lift:0,track:1.47,trackR:1.46,archR:.36,archN:2.2,tyre:{R:.305,W:.185,rim:14,tyre:'hwy',style:'cap',brake:'stock'},
      face:'beacon',tail:'beacon',roof:'none',exhaust:'single',susp:'ifs',extras:['beaconStrip','beaconPillar'],mirrorCap:MM.TRIM,handles:MM.TRIM,tintR:MM.GLL},
    specs:[['Ride','Factory'],['Tyres','185/70R14 all-season'],['Wheels','14 in steel, silver covers'],['Engine','1.6 twin-cam four, FWD']]}
);
/* ---------- the engine: what the bay builder and the engine's spec read ---------- */
DE_ENGINES.i16={layout:'I4',disp:1.6,redline:7200,idle:850,tq:146,cP:.68,cW:.46,cA:.5,Ie:.09,crackle:.1,limiter:'soft'};
BAYLOOK.i16={block:'#85888d',cover:'#1b1c1e'};
DE_GEARS.man5b=[3.25,1.90,1.25,.91,.75];DE_SHIFT.man5b=.3;
ENGINE_OF.beacon={desc:'The factory 1.6 twin-cam four, mounted across the nose, a five-speed manual and 4.25 gears, driving the front wheels.',
  engine:'i16',mount:'trans',power:'none',intake:0,exhaust:'stock',cam:0,tune:0,nos:0,trans:'man5b',axle:4.25,mass:1010,cdA:.62,mu:1.0,drv:'FWD'};
