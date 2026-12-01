/* =====================================================================================
   THE BEACON'S CABIN (79_cabin hdCabinGen, the SUV Studio's way): a mid-1990s economy hatch in two greys. A plain
   moulded dash with a low hood over two dials and two small ones, four vents, the radio and three heater knobs in the
   stack; a two-spoke wheel; the five-speed's lever in its gaiter with the handbrake beside it, a small tray; two cloth
   front seats with patterned inserts, a bench behind; door cards with pockets, speakers and window winders; the
   parcel shelf under the hatch's glass.
   bcCabinOpt: the cabin's choices, for the Studio and for the Studio 2 cabin (94), which lays the same on its floor.
   ===================================================================================== */
function bcCabinOpt(){
  const D=HDK.D,G=D.G,pil=G.pillars.map(p=>p[0]);
  return {floorY:.29+D.dy,uEnd:G.be-.06,headEnd:G.rr+.06,doors:2,armY:.31,dashDepth:.5,dashTop:D.belt(G.cowl+.5)-.04,hoodH:.045,
    dials:[[-.075,.052,0],[.075,.052,0],[-.165,.024,-.012],[.165,.024,-.012]],clusterW:.2,vents:[-.6,-.12,.12,.6],stackW:.17,needle:'#ff6a1f',
    wheelU:.17,wheelDrop:.09,wheelR:.185,rimT:.016,spokes:[PI*.06,PI*.94],spokeT:.022,hub:[.075,.06,.035],
    shifter:'manual',knob:SMC('#151517',SM.DASH),console:'small',consoleBack:.12,winders:1,cloth:1,seatStripe:0,
    seatF:pil[0]-.32,seatY:.3,seatZ:.36,seatW:.5,bolster:1,rear:'bench',seatR:G.rr-.2,rearW:1.2,rearHead:2,back:'parcel',parcel:[G.rr+.02,G.be-.06,D.belt(G.rr+.2)+.02],
    tunnel:.09,tunnelW:.12,toe:.2,tunnelEnd:pil[0]+.3,rearRise:[G.rr-.42,.08],
    col:{dash:'#2b2c2e',dashTop:'#232426',vinyl:'#3a3b3d',insert:'#5a5f66',head:'#a9a8a2',carpet:'#2c2d2f',seat:'#4a4f57',seatSide:'#3c4046',accent:'#3f6e6a'}};
}
function bcCabin(out,car){hdCabinGen(out,car,bcCabinOpt());}
