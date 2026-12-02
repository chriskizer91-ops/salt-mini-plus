/* =====================================================================================
   THE BEACON'S WHEEL: its 185/70R14 all-season tyre on a 14-inch steel wheel under a silver plastic cover, as the
   game gives it (30_wheels 'cap'), modelled for a close look. Same axes and size as the game's wheel.
   - The tyre (78_run hdTyre 'hwy'): the all-season's ribs, grooves and sipes, sized to the Beacon; o.fine (Studio 2)
     turns it in more steps, lays its tread at a real tyre's pitch (66 round) and raises the sidewall's lettering on both walls: a name and a row of marks, each a word
     that reads the same in a mirror, because the left wheels are the right ones mirrored.
   - The cover: a shallow silver dish from the rim's lip in to a raised centre cap, eight round holes cut right through
     it, their edges rolled in; its rolled back edge on the rim.
   - The steel wheel behind it: black, its face pressed in a step, eight windows behind the cover's holes, four lug
     nuts on a 100 mm circle; the barrel and lip (78_run hdRimParts).
   - o.steel (the Sleeper's): no cover: the steel wheel painted the build's colour, a small chrome cap, the nuts showing.
   - The brake (78_run hdBrake): a small vented rotor, a single-piston caliper and the shield.
   ===================================================================================== */
/* the marks raised on a tyre's two walls (T: what hdTyre hands back): two words in turn, four times round, each one
   that reads the same in a mirror (the left wheels are the right ones mirrored), and a band of fine ribs above the
   rim's protector */
function bcTyreMarks(spin,T,words){
  hdPart(spin,mb=>{const C=T.C,WM=HC.WALL,h=.0009,f0=.4,f1=.56,rows=7,df=(f1-f0)/rows,rm=C.at((f0+f1)/2)[0],da=(f1-f0)*T.sh/rows/rm;
    for(const side of [1,-1]){const pt=(a,f,d)=>{const [r,z]=C.at(f),[nr,nz]=C.out(f);return [Math.cos(a)*(r+nr*d),Math.sin(a)*(r+nr*d),side*(z+nz*d)];};
      const q4=(a,b,c,d)=>{if(side>0)mb.quad(a,b,c,d,WM[0],0,WM[2]);else mb.quad(a,d,c,b,WM[0],0,WM[2]);};
      for(let rep=0;rep<4;rep++){const txt=words[rep%2],mid=PI/2+rep*PI/2,wd=txt.length*6-1;
        for(let ci=0;ci<txt.length;ci++){const g=G5[txt[ci]];if(!g)continue;for(let r=0;r<7;r++)for(let c=0;c<5;c++)if((g[r]>>(4-c))&1){
          const col=ci*6+c,a0=mid+(wd/2-col)*da,a1=a0-da,fa=f1-(r+1)*df,fb=f1-r*df;
          const A=[pt(a0,fa,h),pt(a1,fa,h),pt(a1,fb,h),pt(a0,fb,h)],B=[pt(a0,fa,0),pt(a1,fa,0),pt(a1,fb,0),pt(a0,fb,0)];
          q4(A[0],A[1],A[2],A[3]);for(let k=0;k<4;k++)q4(B[k],B[(k+1)%4],A[(k+1)%4],A[k]);}}}}},20);
  /* (and a band of fine ribs round each wall above the rim's protector) */
  hdPart(spin,mb=>{const C=T.C,WM=HC.WALL,n=150,h=.0008;for(const side of [1,-1]){const pt=(a,f,d)=>{const [r,z]=C.at(f),[nr,nz]=C.out(f);return [Math.cos(a)*(r+nr*d),Math.sin(a)*(r+nr*d),side*(z+nz*d)];};
      const q4=(a,b,c,d)=>{if(side>0)mb.quad(a,b,c,d,WM[0],0,WM[2]);else mb.quad(a,d,c,b,WM[0],0,WM[2]);};
      for(let k=0;k<n;k++){const a0=k/n*TAU,a1=a0+TAU/n*.45,A=[pt(a0,.2,h),pt(a1,.2,h),pt(a1,.26,h),pt(a0,.26,h)],B=[pt(a0,.2,0),pt(a1,.2,0),pt(a1,.26,0),pt(a0,.26,0)];q4(A[0],A[1],A[2],A[3]);for(let j=0;j<4;j++)q4(B[j],B[(j+1)%4],A[(j+1)%4],A[j]);}}},20);
}
function bcWheel(w,o={}){
  const spin=new MB(),fixed=new MB(),T=hdTyre(spin,w,o.fine?{kind:'hwy',steps:288,np:66}:{kind:'hwy'});
  const rimR=w.rim*.0254/2,hw=w.W/2,zo=hw*.77,STEEL=o.steel?SV([1,1,1],MAT.RIM):SMC('#1c1d1f',SM.PAINTED),COV=SMC(o.cover||'#c3c6cb',SM.PAINTED),nw=8;
  if(o.fine)bcTyreMarks(spin,T,['VITIV','IIII 8 H 8 IIII']);
  /* ---------- the steel wheel: a stepped pressed face, eight windows, the nuts ---------- */
  const sf=zo-.03,sz=r=>r<.062?sf+.012:r<.08?sf+.012-(r-.062)/.018*.012:r<rimR-.03?sf:sf-(r-(rimR-.03))/.018*.02;
  hdPart(spin,mb=>{hdDiscWin(mb,{rIn:.03,rOut:rimR-.012,zAt:sz,m:STEEL,n:nw,r0:.094,r1:.134,frac:.42,phase:.5/nw,thick:.004,na:14,nr:14});},35);
  hdRimParts(spin,w,{lugs:4,pcd:.1,face:sf+.012,lip:STEEL,barrel:STEEL,lugR:.0105,lugH:.024,lugA:PI/4,valveA:PI/8});
  /* (o.steel: no cover: the steel wheel in the build's own colour, a small chrome cap over the hub) */
  if(o.steel){hdPart(spin,mb=>{hdRev(mb,[[.036,sf+.012],[.035,sf+.03],[.028,sf+.04],[.012,sf+.045],[0,sf+.0455]],48,MM.CHROME,0,TAU,true);},40);
    hdBrake(spin,fixed,w,{ro:.125,ri:.075,zc:-.022,pistons:1});return {spin,fixed,tris:(spin.p.length+fixed.p.length)/9};}
  /* ---------- the cover ---------- */
  const cz=[[rimR+.014,zo+.004],[rimR+.006,zo+.017],[.16,zo+.026],[.118,zo+.034],[.07,zo+.040],[.052,zo+.041]],r0=.052,r1=rimR+.014,rw=.02,rc=.116;
  const zAt=r=>{if(r>=cz[0][0])return cz[0][1];for(let i=0;i<cz.length-1;i++){const [ra,za]=cz[i],[rb,zb]=cz[i+1];if(r<=ra&&r>=rb)return za+(zb-za)*(ra-r)/Math.max(1e-9,ra-rb);}return cz[cz.length-1][1];};
  hdPart(spin,mb=>{for(let k=0;k<nw;k++){const a0=(k-.5)/nw*TAU,a1=(k+.5)/nw*TAU,ac=k/nw*TAU,cx=Math.cos(ac)*rc,cy=Math.sin(ac)*rc;
      /* the sector's outline, walked round: the outer arc, a radial edge, the inner arc, the other edge */
      const B=[];const na=o.fine?16:10,nr=o.fine?12:8;for(let i=0;i<=na;i++){const a=a0+(a1-a0)*i/na;B.push([Math.cos(a)*r1,Math.sin(a)*r1]);}
      for(let i=1;i<nr;i++){const r=r1+(r0-r1)*i/nr;B.push([Math.cos(a1)*r,Math.sin(a1)*r]);}
      for(let i=0;i<=na;i++){const a=a1+(a0-a1)*i/na;B.push([Math.cos(a)*r0,Math.sin(a)*r0]);}
      for(let i=1;i<nr;i++){const r=r0+(r1-r0)*i/nr;B.push([Math.cos(a0)*r,Math.sin(a0)*r]);}
      /* the hole: a circle round the sector's middle, as many points as the outline, matched by angle; rings between */
      const W=B.map(([x,y])=>{const t=Math.atan2(y-cy,x-cx);return [cx+Math.cos(t)*rw,cy+Math.sin(t)*rw];}),ns=o.fine?5:2,Z=p=>[p[0],p[1],zAt(Math.hypot(p[0],p[1]))];
      for(let i=0;i<B.length;i++){const j=(i+1)%B.length;for(let q=0;q<ns;q++){const t0=Math.pow(q/ns,1.5),t1=Math.pow((q+1)/ns,1.5),L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
        mb.quad(Z(L(B[i],W[i],t0)),Z(L(B[j],W[j],t0)),Z(L(B[j],W[j],t1)),Z(L(B[i],W[i],t1)),COV[0],0,COV[2]);}}
      /* the hole's rolled edge, through the cover */
      const ring=(d,k2)=>{const p=[];for(let i=0;i<32;i++){const t=i/32*TAU,x=cx+Math.cos(t)*rw*k2,y=cy+Math.sin(t)*rw*k2;p.push([x,y,zAt(Math.hypot(x,y))-d]);}return p;};
      hdLoft(mb,[ring(0,1),ring(.003,.985),ring(.01,.975)],COV,true);}},40);
  /* the centre cap, and the cover's rolled back edge on the rim */
  hdPart(spin,mb=>{hdRev(mb,[[r0,zo+.041],[.05,zo+.0465],[.043,zo+.0505],[.02,zo+.053],[0,zo+.0535]],64,COV,0,TAU,true);},40);
  hdPart(spin,mb=>{hdRev(mb,[[rimR+.014,zo+.004],[rimR+.006,zo-.002],[rimR-.004,zo+.002]],96,COV);},30);
  hdBrake(spin,fixed,w,{ro:.12,ri:.072,zc:-.022,pistons:1});
  return {spin,fixed,tris:(spin.p.length+fixed.p.length)/9};
}
