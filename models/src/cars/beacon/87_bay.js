/* =====================================================================================
   THE BEACON'S ENGINE BAY (79_bay hdBayGen): the 1.6 twin-cam four (00_game DE_ENGINES.i16) across the nose
   (ENGINE_OF.beacon mount 'trans'), in the game's colours for it (a grey block, a black cam cover), breathing through
   an airbox; two electric fans on the radiator.
   ===================================================================================== */
function bcBay(car,e){const B=hdBayGen(car,{engine:Object.assign({layout:'I4',cyl:4,trans:1,efans:1,block:'#85888d',head:'#9a9da2',cover:'#1b1c1e',leads:'#2a2a2c'},e||{}),tubeR:.04});bcUnderBonnet(B);return B;}
/* the Beacon's bonnet is low over the engine: whatever in the bay would stand through it (the plug leads' loops) is
   pressed down to lie a centimetre and a half under the skin */
function bcUnderBonnet(B){const D=HDK.D,H=D.hood;for(const mb of [B.bay,B.engine]){const p=mb.p;for(let i=0;i<p.length;i+=3){const u=D.uC-p[i],z=Math.abs(p[i+2]);if(u<H.u0||u>H.u1||z>H.hz(u))continue;const t=D.topY(u,z)-.015;if(p[i+1]>t)p[i+1]=t;}}}
