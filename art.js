/* Shift Manager: country pictures for the start page carousel. */
(function(){
const f1=n=>Math.round(n*10)/10;
function rnd(seed){let s=(seed*9301+49297)%233280||1;return()=>(s=(s*9301+49297)%233280)/233280}
const lg=(id,st,x2,y2)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2==null?0:x2}" y2="${y2==null?1:y2}">${st.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"${s[2]!=null?` stop-opacity="${s[2]}"`:''}/>`).join('')}</linearGradient>`;
function ridge(y,amp,seed,fill,n,op){n=n||7;const r=rnd(seed),p=[];for(let i=0;i<=n;i++)p.push([i*400/n,y-r()*amp]);let d=`M0 200L0 ${f1(p[0][1])}`;for(let i=1;i<=n;i++){const a=p[i-1],b=p[i];d+=`Q${f1(a[0])} ${f1(a[1])} ${f1((a[0]+b[0])/2)} ${f1((a[1]+b[1])/2)}`}d+=`L400 ${f1(p[n][1])}L400 200z`;return`<path d="${d}" fill="${fill}"${op?` opacity="${op}"`:''}/>`}
const cloud=(x,y,s,c,o)=>`<g fill="${c||'#fff'}" opacity="${o||.85}"><ellipse cx="${x}" cy="${y}" rx="${26*s}" ry="${6*s}"/><ellipse cx="${x-9*s}" cy="${y-4*s}" rx="${12*s}" ry="${8*s}"/><ellipse cx="${x+7*s}" cy="${y-7*s}" rx="${13*s}" ry="${10*s}"/></g>`;
const birds=(x,y,s,c)=>`<g fill="none" stroke="${c||'#3a3a3a'}" stroke-width="1" stroke-linecap="round" opacity=".7"><path d="M${x} ${y}q${3*s} ${-3*s} ${6*s} 0q${3*s} ${-3*s} ${6*s} 0"/><path d="M${x+16*s} ${y-6*s}q${2*s} ${-2*s} ${4*s} 0q${2*s} ${-2*s} ${4*s} 0"/></g>`;
function water(id,y,c1,c2,seed,sx){const r=rnd(seed||3);let l='';for(let i=0;i<16;i++){const yy=y+6+r()*(200-y-8),xx=r()*380,w=10+r()*34;l+=`M${f1(xx)} ${f1(yy)}h${f1(w)}`}let s='';if(sx!=null){for(let i=0;i<7;i++){const yy=y+4+i*6,w=26-i*3;s+=`M${sx-w/2} ${yy}h${w}`}}return{defs:lg(id,[[0,c1],[1,c2]]),svg:`<rect y="${y}" width="400" height="${200-y}" fill="url(#${id})"/><path d="${l}" stroke="#fff" stroke-opacity=".28" stroke-width="1.1" stroke-linecap="round"/>${s?`<path d="${s}" stroke="#fff3d6" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/>`:''}`}}
function city(x0,x1,base,mn,mx,seed,fill,win){const r=rnd(seed);let b='',w='',lit='',x=x0;while(x<x1){const bw=8+Math.floor(r()*12),h=mn+r()*(mx-mn);b+=`<rect x="${f1(x)}" y="${f1(base-h)}" width="${bw}" height="${f1(h+1)}"/>`;if(win){for(let yy=base-h+4;yy<base-3;yy+=5)for(let xx=x+2;xx<x+bw-2;xx+=4){w+=`<rect x="${f1(xx)}" y="${f1(yy)}" width="1.6" height="2.2"/>`;if(r()<.42)lit+=`<rect x="${f1(xx)}" y="${f1(yy)}" width="1.6" height="2.2"/>`}}x+=bw+1+Math.floor(r()*3)}return{svg:`<g fill="${fill}">${b}</g>${win?`<g fill="${win}">${w}</g>`:''}`,lit:lit?`<g fill="#ffd27a">${lit}</g>`:''}}
const pine=(x,b,h,c)=>`<path d="M${x} ${b-h}L${x-h*.28} ${b-h*.45}h${h*.12}L${x-h*.36} ${b-h*.08}h${h*.3}v${h*.08}h${h*.12}v${-h*.08}h${h*.3}L${x+h*.24} ${b-h*.45}h${h*.12}z" fill="${c}"/>`;
const tree=(x,b,r,c,t)=>`<rect x="${x-1.2}" y="${b-r*1.3}" width="2.4" height="${r*1.3}" fill="${t||'#5a4632'}"/><circle cx="${x}" cy="${b-r*1.6}" r="${r}" fill="${c}"/><circle cx="${x-r*.55}" cy="${b-r*1.25}" r="${r*.7}" fill="${c}"/><circle cx="${x+r*.6}" cy="${b-r*1.3}" r="${r*.66}" fill="${c}"/>`;
const palm=(x,b,h,c)=>`<path d="M${x} ${b}q${-3} ${-h*.5} ${2} ${-h}" stroke="#7a5b3a" stroke-width="2.2" fill="none"/><g fill="${c}"><path d="M${x+2} ${b-h}q-14 -4 -20 6q10 -6 20 -6z"/><path d="M${x+2} ${b-h}q14 -5 21 4q-11 -5 -21 -4z"/><path d="M${x+2} ${b-h}q-6 -12 -16 -12q10 4 16 12z"/><path d="M${x+2} ${b-h}q8 -11 18 -9q-11 2 -18 9z"/></g>`;

function frame(o){
 const id=o.id,sun=o.sun||{x:330,y:46,r:12,c:'#fff4d2'},r=rnd(o.seed||11),sm=o.starsMax||70;let st='';
 for(let i=0;i<30;i++){const x=r()*400,y=4+r()*sm;if(o.noStar&&o.noStar.some(z=>x>z[0]&&x<z[1]&&y>z[2]))continue;st+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(.5+r()*.8)}"/>`}
 const my=Math.min(sun.y,44),mx=o.moonX||(sun.x<220?336:sun.x);
 return`<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${o.label}"><defs>${lg(id+'s',[[0,o.sky[0]],[.6,o.sky[1]],[1,o.sky[2]]])}<radialGradient id="${id}g" cx="${sun.x}" cy="${sun.y}" r="${sun.r*6}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${sun.c}" stop-opacity=".95"/><stop offset=".22" stop-color="${sun.c}" stop-opacity=".4"/><stop offset="1" stop-color="${sun.c}" stop-opacity="0"/></radialGradient>${o.defs||''}</defs>
<rect width="400" height="200" fill="url(#${id}s)"/><g class="sun"><circle cx="${sun.x}" cy="${sun.y}" r="${sun.r*6}" fill="url(#${id}g)"/><circle cx="${sun.x}" cy="${sun.y}" r="${sun.r}" fill="${sun.c}"/></g>${o.body}<rect class="nv" width="400" height="200" fill="#0c1b40"/><g class="nl"><g fill="#fff" opacity=".9">${st}</g><circle cx="${mx}" cy="${my}" r="20" fill="#f6f2df" opacity=".12"/><circle cx="${mx}" cy="${my}" r="9" fill="#f6f2df"/>${o.lit||''}</g></svg>`;
}

/* ---- people and money ---- */
function person(x,b,s,o){
 const sk=o.skin,hr=o.hair,tp=o.top,bt=o.bottom||'#2f3e5c',sh=o.shoe||'#2a2a2a';
 let hair='';
 if(o.hs==='long')hair=`<path d="M-10.8 -84Q-12 -99 0 -99Q12 -99 10.8 -84L11 -70Q8 -69 7 -74L7 -88Q0 -92 -7 -88L-7 -74Q-8 -69 -11 -70z" fill="${hr}"/>`;
 else if(o.hs==='bun')hair=`<circle cx="0" cy="-100" r="4.6" fill="${hr}"/><path d="M-10.6 -85Q-11 -98 0 -98Q11 -98 10.6 -85Q7 -92 0 -92Q-7 -92 -10.6 -85z" fill="${hr}"/>`;
 else if(o.hs==='beanie')hair=`<path d="M-11 -86Q-11 -100 0 -100Q11 -100 11 -86z" fill="${o.hat}"/><rect x="-11.5" y="-88" width="23" height="4" rx="2" fill="${o.hat2||o.hat}"/><circle cx="0" cy="-101" r="3" fill="${o.hat2||'#fff'}"/>`;
 else if(o.hs==='cap')hair=`<path d="M-10.6 -86Q-11 -98 0 -98Q11 -98 10.6 -86z" fill="${o.hat}"/><path d="M4 -87q10 0 14 3h-14z" fill="${o.hat}"/>`;
 else hair=`<path d="M-10.6 -85Q-11 -98 0 -98Q11 -98 10.6 -85Q8 -93 0 -92.5Q-6 -92.5 -10.6 -85z" fill="${hr}"/>`;
 const apron=o.apron?`<path d="M-9 -63h18v25h-18z" fill="${o.apron}"/><path d="M-6 -63l-3 -9M6 -63l3 -9" stroke="${o.apron}" stroke-width="1.4"/>`:'';
 const bag=o.bag?`<rect x="-19" y="-70" width="9" height="20" rx="3" fill="${o.bag}"/>`:'';
 const scarf=o.scarf?`<path d="M-7 -75h14v5h-14z" fill="${o.scarf}"/><path d="M3 -71h4v12h-4z" fill="${o.scarf}"/>`:'';
 return`<g transform="translate(${x} ${b}) scale(${s})"><ellipse cx="0" cy="0" rx="16" ry="2.6" fill="#000" opacity=".16"/>${bag}<rect x="-10" y="-42" width="8.6" height="40" rx="3" fill="${bt}"/><rect x="1.4" y="-42" width="8.6" height="40" rx="3" fill="${bt}"/><ellipse cx="-6" cy="-2" rx="6.4" ry="2.8" fill="${sh}"/><ellipse cx="6" cy="-2" rx="6.4" ry="2.8" fill="${sh}"/><path d="M-15 -38L-14 -66Q-13 -74 -6 -75L6 -75Q13 -74 14 -66L15 -38z" fill="${tp}"/>${apron}<path d="M-13.5 -70Q-18 -58 -17 -44" stroke="${tp}" stroke-width="6.5" fill="none" stroke-linecap="round"/><circle cx="-17" cy="-42.5" r="3.1" fill="${sk}"/><path d="M13 -70Q21 -60 12 -56" stroke="${tp}" stroke-width="6.5" fill="none" stroke-linecap="round"/><rect x="2.5" y="-70" width="9" height="15" rx="2" fill="#1d2733"/><rect x="3.6" y="-68.4" width="6.8" height="11.8" rx="1" fill="#e9fbf2"/><path d="M5 -62l1.6 1.6 2.6 -3" stroke="#00a862" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="10" cy="-57" r="3" fill="${sk}"/>${scarf}<rect x="-2.6" y="-79" width="5.2" height="6" fill="${sk}"/><circle cx="0" cy="-87" r="10.2" fill="${sk}"/>${hair}<circle cx="-3.6" cy="-86.5" r="1" fill="#2a1d16"/><circle cx="3.6" cy="-86.5" r="1" fill="#2a1d16"/><path d="M-3.2 -81.6Q0 -79 3.2 -81.6" stroke="#6b3b2a" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`;
}
const CUR={AU:['$','#f2c14e','#e46a6a','#46b07f'],UK:['£','#8e5bb4','#d8574f','#d98b3c'],CA:['$','#3f82d8','#8e5cc2','#4aa564'],NZ:['$','#8a5fc8','#3ea35a','#2f8bd6'],IE:['€','#e08a3c','#4a7fc1','#d0574a'],DE:['€','#4a7fc1','#e08a3c','#9aa3ad'],US:['$','#8fb995','#6f9e76','#b5d3ad'],OT:['$','#46b07f','#3f88c5','#e0a43a']};
function money(cc,x,y,s){
 const c=CUR[cc]||CUR.OT,note=(dx,dy,a,col)=>`<g transform="translate(${dx} ${dy}) rotate(${a})"><rect x="-26" y="-13" width="52" height="26" rx="3" fill="${col}"/><rect x="-22" y="-9" width="44" height="18" rx="2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1"/><circle cx="8" cy="0" r="7.5" fill="#fff" opacity=".9"/><text x="8" y="3.6" font-family="Space Grotesk,Arial,sans-serif" font-size="10.5" font-weight="700" fill="${col}" text-anchor="middle">${c[0]}</text><rect x="-19" y="-5" width="12" height="10" rx="1.5" fill="#fff" opacity=".35"/></g>`;
 const coin=(cx,cy)=>`<ellipse cx="${cx}" cy="${cy+3}" rx="9" ry="3.4" fill="#b8871f"/><rect x="${cx-9}" y="${cy-2}" width="18" height="5" fill="#d9a632"/><ellipse cx="${cx}" cy="${cy-2}" rx="9" ry="3.4" fill="#f4cc5a"/>`;
 return`<g transform="translate(${x} ${y}) scale(${s})">${note(-4,6,-14,c[3])}${note(2,0,-4,c[2])}${note(8,-6,8,c[1])}${coin(34,22)}${coin(34,16)}${coin(34,10)}${coin(52,22)}</g>`;
}
const card=(x,y,s,cc)=>{const c=CUR[cc]||CUR.OT;return`<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="74" height="34" rx="8" fill="#fff" opacity=".96"/><circle cx="14" cy="17" r="8" fill="#00a862"/><path d="M10.4 17l2.6 2.6 4.6 -5" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="27" y="9" width="30" height="4" rx="2" fill="#c9d4cf"/><text x="27" y="26" font-family="Space Grotesk,Arial,sans-serif" font-size="10" font-weight="700" fill="#0d5e3c">+${c[0]}245</text></g>`};

/* ---------------- Australia ---------------- */
function auSydney(id){
 const w=water(id+'w',146,'#5a93ba','#2c5d86',5,318);
 const sky=city(30,196,130,8,30,21,'#c99582');
 let truss='',hang='';for(let x=34;x<=186;x+=8){const t=(x-26)/168,yt=126-172*t*(1-t),yb=130-136*t*(1-t);truss+=`M${x} ${f1(yb)}L${x} ${f1(yt)}`;if(x+8<=186){const t2=(x+8-26)/168;truss+=`M${x} ${f1(yb)}L${x+8} ${f1(126-172*t2*(1-t2))}`}if(yb<130)hang+=`M${x} ${f1(yb)}V131`}
 const shells=[[236,270,240,104],[256,302,262,84],[288,330,293,92],[318,352,322,106],[340,368,343,119]];
 const sh=shells.map(([a,b,tx,ty])=>`<path d="M${a} 141Q${a+2} ${ty+16} ${tx} ${ty}Q${a+(b-a)*.62} ${ty+(141-ty)*.28} ${b} 141z" fill="#fbf7ee" stroke="#d6ccb8" stroke-width=".6"/><path d="M${tx} ${ty}Q${a+(b-a)*.62} ${ty+(141-ty)*.28} ${b} 141L${f1(a+(b-a)*.52)} 141z" fill="#e9dfcc"/>`).join('');
 return frame({id,label:'Sydney Opera House and Harbour Bridge',sky:['#f08f6a','#f8c497','#fde2bd'],sun:{x:318,y:116,r:14,c:'#fff0cf'},defs:w.defs,starsMax:60,noStar:[[26,196,70]],
 body:`${ridge(128,8,4,'#d8a089')}${sky.svg}<rect x="149" y="72" width="2.4" height="58" fill="#b98577"/><path d="M144 80h12l-1 6h-10z" fill="#b98577"/>${w.svg}
 <path d="M26 126Q110 40 194 126L194 130Q110 62 26 130z" fill="#59657a"/><path d="${truss}" stroke="#4b5568" stroke-width=".9"/><path d="${hang}" stroke="#4b5568" stroke-width=".7"/><rect x="0" y="129" width="214" height="4" fill="#465063"/>
 <path d="M6 141V114h4v-4h12v4h4v27z" fill="#b6ab98"/><path d="M194 141V114h4v-4h12v4h4v27z" fill="#b6ab98"/><path d="M16 141V110h10v31z" fill="#9c917f"/><path d="M204 141V110h10v31z" fill="#9c917f"/>
 <path d="M214 148V141h160v7z" fill="#cbb08a"/><path d="M214 148h160v3H214z" fill="#a98c66"/>${sh}
 <g transform="translate(84 168)"><path d="M0 0h34l-4 6h-26z" fill="#2f6b4f"/><rect x="6" y="-6" width="20" height="6" fill="#f3e2a6"/><rect x="10" y="-10" width="10" height="4" fill="#2f6b4f"/><path d="M-6 7h46" stroke="#fff" stroke-opacity=".55" stroke-width="1"/></g>`,
 lit:`${sky.lit}<g fill="#fff3d0" opacity=".55">${shells.map(([a,b,tx,ty])=>`<path d="M${a} 141Q${a+2} ${ty+16} ${tx} ${ty}Q${a+(b-a)*.62} ${ty+(141-ty)*.28} ${b} 141z"/>`).join('')}</g><g fill="#ffd27a">${[20,46,72,98,124,150,176,202].map(x=>`<circle cx="${x}" cy="131" r="1"/>`).join('')}</g>`});
}
function auUluru(id){
 const tufts=(x,y,s)=>`<path d="M${x} ${y}l${-4*s} ${-6*s}M${x} ${y}l${-1*s} ${-8*s}M${x} ${y}l${2*s} ${-8*s}M${x} ${y}l${5*s} ${-6*s}M${x} ${y}l${-6*s} ${-3*s}M${x} ${y}l${7*s} ${-3*s}" stroke="#8d9a4c" stroke-width="1.4" stroke-linecap="round"/>`;
 let tf='';const r=rnd(8);for(let i=0;i<16;i++)tf+=tufts(f1(r()*400),f1(162+r()*34),f1(.7+r()*.8));
 return frame({id,label:'Uluru at dusk',sky:['#4f5aa0','#e5866a','#f6c28c'],sun:{x:62,y:142,r:11,c:'#ffe2a6'},seed:4,starsMax:90,noStar:[[58,346,96]],
 defs:lg(id+'u',[[0,'#eb7d3f'],[.55,'#c4552c'],[1,'#8f3922']],1,0)+lg(id+'d',[[0,'#d98447'],[1,'#a2532b']]),
 body:`<path d="M330 152q8-20 22-20q10 0 14 10q6-12 16-10q10 2 14 20z" fill="#b8694c" opacity=".75"/><rect y="150" width="400" height="50" fill="url(#${id}d)"/>
 <path d="M54 153C60 128 78 112 104 108C142 100 202 97 254 99C300 101 324 110 336 124C343 133 346 143 348 153Z" fill="url(#${id}u)"/>
 <path d="M104 108C142 100 202 97 254 99C300 101 324 110 336 124" stroke="#ffb27a" stroke-opacity=".45" stroke-width="2" fill="none"/>
 <g stroke="#7c2f1b" stroke-opacity=".35" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M120 108q6 18 2 44M152 103q8 22 4 49M188 100q6 26 2 52M224 99q8 24 4 53M262 101q6 24 2 51M298 107q6 22 4 45M320 116q4 16 4 36"/></g>
 <path d="M54 153h294l-6 3H62z" fill="#6f2d18" opacity=".45"/>${tf}
 <g fill="#3f3426"><path d="M30 166V140" stroke="#3f3426" stroke-width="2"/><path d="M22 146q8-16 16 0q-8-5-16 0z"/><path d="M18 154q12-14 24 0q-12-6-24 0z"/><path d="M372 164V136" stroke="#3f3426" stroke-width="2"/><path d="M364 142q8-16 16 0q-8-5-16 0z"/><path d="M360 151q12-14 24 0q-12-6-24 0z"/></g>`});
}
function auMelb(id){
 const far=city(0,400,118,18,58,31,'#a8c1d4');
 let win='',lw='';for(let x=56;x<372;x+=14){if(x>146&&x<206)continue;win+=`<path d="M${x} 150v-9a3.5 3.5 0 0 1 7 0v9z"/><path d="M${x} 134v-7a3.5 3.5 0 0 1 7 0v7z"/>`;lw+=`<path d="M${x} 150v-9a3.5 3.5 0 0 1 7 0v9z"/>`}
 let clocks='';for(let i=0;i<5;i++)clocks+=`<circle cx="${163+i*6.6}" cy="123" r="2.4" fill="#fbf6ea" stroke="#5a3a1f" stroke-width=".5"/>`;
 return frame({id,label:'Flinders Street Station, Melbourne',sky:['#79b8e3','#bfe0f2','#eaf5fb'],sun:{x:342,y:38,r:12,c:'#fff7d8'},seed:6,starsMax:60,noStar:[[300,350,50]],
 body:`${cloud(90,42,1,'#fff',.9)}${cloud(250,30,.8,'#fff',.8)}${far.svg}<rect x="326" y="40" width="13" height="80" fill="#8aa6bc"/><rect x="326" y="40" width="13" height="8" fill="#d9b45a"/>
 <rect x="40" y="118" width="340" height="44" fill="#e2a24b"/><rect x="40" y="114" width="340" height="5" fill="#f2dfb8"/><rect x="40" y="136" width="340" height="3" fill="#f2dfb8"/><g fill="#6b4524">${win}</g>
 <rect x="148" y="94" width="56" height="24" fill="#e2a24b"/><rect x="146" y="92" width="60" height="4" fill="#f2dfb8"/><path d="M150 92a26 24 0 0 1 52 0z" fill="#5e9d88"/><path d="M162 80a14 10 0 0 1 22-4" stroke="#8cc4b2" stroke-width="2" fill="none"/><rect x="173" y="62" width="6" height="8" fill="#5e9d88"/><path d="M176 56v6" stroke="#5e9d88" stroke-width="1.6"/>
 <path d="M156 162v-26a20 20 0 0 1 40 0v26z" fill="#6b4524"/>${clocks}
 <rect x="300" y="78" width="20" height="40" fill="#e2a24b"/><circle cx="310" cy="92" r="6" fill="#fbf6ea" stroke="#5a3a1f" stroke-width=".7"/><path d="M310 92v-4M310 92l3 1" stroke="#2a1d10" stroke-width=".8"/><path d="M298 78a12 10 0 0 1 24 0z" fill="#5e9d88"/>
 <rect y="162" width="400" height="38" fill="#8d9096"/><path d="M0 176h400M0 184h400" stroke="#6f7278" stroke-width="1.2"/><path d="M0 128H400" stroke="#4b4f55" stroke-width=".6"/>
 <g transform="translate(70 150)"><rect x="0" y="0" width="118" height="26" rx="5" fill="#2f7d4f"/><rect x="0" y="4" width="118" height="9" fill="#f1e6c3"/><g fill="#33464f">${[6,22,38,54,70,86,102].map(x=>`<rect x="${x}" y="5" width="11" height="7" rx="1"/>`).join('')}</g><rect x="4" y="16" width="110" height="2" fill="#f4c542"/><path d="M50 0l10 -14l10 14" stroke="#3b3b3b" stroke-width="1" fill="none"/><g fill="#2a2a2a"><circle cx="20" cy="27" r="3.2"/><circle cx="98" cy="27" r="3.2"/></g></g>
 ${tree(18,162,12,'#5b9b57')}${tree(392,162,13,'#4f8f4c')}`,
 lit:`${far.lit}<g fill="#ffd27a" opacity=".85">${lw}</g><g fill="#ffe7a6">${[6,22,38,54,70,86,102].map(x=>`<rect x="${70+x}" y="155" width="11" height="7" rx="1"/>`).join('')}</g>`});
}
function auPerth(id){
 const w=water(id+'w',152,'#3d8fc6','#246194',9);
 const c=city(140,400,142,30,86,44,'#7d9cb8','#a9c6dc');
 return frame({id,label:'Elizabeth Quay and the Bell Tower, Perth',sky:['#5eaee4','#a9d8f2','#e6f4fb'],sun:{x:56,y:40,r:12,c:'#fff7d8'},seed:9,starsMax:50,noStar:[[100,130,50],[230,250,20]],
 defs:w.defs+lg(id+'b',[[0,'#bfe3f3'],[1,'#5d97b8']],1,0),
 body:`${cloud(160,36,.9,'#fff',.85)}${c.svg}<rect x="236" y="30" width="12" height="112" fill="#6f8fac"/><path d="M242 30V12" stroke="#6f8fac" stroke-width="1.6"/><rect x="236" y="30" width="12" height="6" fill="#9db7cc"/>
 <rect y="140" width="400" height="12" fill="#cfd8b8"/><path d="M0 140h400" stroke="#9fae86" stroke-width="1"/>
 <g transform="translate(44 0)"><path d="M58 140L70 52L84 140z" fill="url(#${id}b)"/><path d="M70 52L84 140H72z" fill="#4c86a8" opacity=".45"/><path d="M48 140q2-30 18-48q-6 22-2 48z" fill="#c98a5c"/><path d="M94 140q-2-30 -18-48q6 22 2 48z" fill="#b97a4c"/></g>
 ${w.svg}
 <path d="M124 158Q200 150 276 158" stroke="#eef3f6" stroke-width="3" fill="none"/><path d="M134 158Q170 96 214 154" stroke="#fff" stroke-width="3.2" fill="none"/><path d="M186 156Q230 98 266 158" stroke="#fff" stroke-width="3.2" fill="none"/>
 <g stroke="#fff" stroke-width=".6" opacity=".8">${[146,156,166,176,186,196].map((x,i)=>`<path d="M${x} ${f1(158-((i+1)*7))}L${x+6} 156"/>`).join('')}${[204,214,224,234,244,254].map((x,i)=>`<path d="M${x} ${f1(150-(i<3?(i+1)*8:(6-i)*8))}L${x-6} 156"/>`).join('')}</g>
 ${palm(66,152,22,'#3e8a4d')}${palm(292,152,20,'#3e8a4d')}${palm(318,152,24,'#357a44')}
 <g transform="translate(320 176)"><path d="M0 0h28l-4 5h-21z" fill="#fff"/><path d="M12 0V-16l10 14z" fill="#f4f4f4"/></g>`,
 lit:c.lit+`<path d="M134 158Q170 96 214 154M186 156Q230 98 266 158" stroke="#ffe2a0" stroke-width="2" fill="none" opacity=".9"/>`});
}
function stAU(id){
 return frame({id,label:'Student working at a beach café in Australia',sky:['#5fbbe9','#b5e3f6','#f0f9fd'],sun:{x:186,y:34,r:12,c:'#fff8da'},seed:12,starsMax:60,
 defs:lg(id+'sea',[[0,'#2b8ac6'],[1,'#5ab7df']]),
 body:`${cloud(300,34,.8)}<rect y="112" width="400" height="34" fill="url(#${id}sea)"/><path d="M0 128q20-4 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-opacity=".5" fill="none"/><rect y="140" width="400" height="60" fill="#f0d6a4"/><path d="M0 140q100 6 200 0t200 0v6H0z" fill="#e5c58e"/>
 <path d="M40 140V70" stroke="#6b4f33" stroke-width="3"/>${[76,88,100,112,124].map((y,i)=>`<path d="M40 ${y}l${-14+i} 7h${28-2*i}z" fill="#2f7a4a"/>`).join('')}
 <rect x="262" y="92" width="130" height="70" fill="#fbf4e6"/><path d="M256 78h142v18H256z" fill="#fff"/>${[0,1,2,3,4,5,6,7,8].filter(i=>i%2==0).map(i=>`<path d="M${256+i*16} 78h16v18h-16z" fill="#1f9d63"/>`).join('')}<path d="M256 96h142l-6 6H262z" fill="#1a7e50"/><rect x="274" y="112" width="48" height="30" fill="#bfe6f5"/><rect x="334" y="110" width="44" height="52" fill="#8a6a45"/><rect x="262" y="146" width="66" height="16" fill="#e8d7b9"/>
 <g transform="translate(92 142) rotate(-12)"><rect x="-4" y="-40" width="10" height="44" rx="5" fill="#ff8a5c"/><path d="M1 -38v38" stroke="#fff" stroke-width="1.2"/></g>
 ${money('AU',120,150,.75)}${person(206,190,1,{skin:'#a8704f',hair:'#241812',top:'#ffffff',bottom:'#2f3e5c',apron:'#1f9d63',hs:'short'})}${card(236,64,.9,'AU')}`});
}
/* ---------------- United Kingdom ---------------- */
function ukLondon(id){
 const w=water(id+'w',150,'#6d8fae','#3d5f80',14,300);
 let pin='',bays='',lw='';for(let x=64;x<250;x+=6){pin+=`M${x} 112l1.5 -6l1.5 6z`;if(x%12==4){bays+=`M${x+1.5} 116v30`;lw+=`<rect x="${x-1}" y="120" width="2" height="4"/><rect x="${x-1}" y="132" width="2" height="4"/>`}}
 const eye=[];for(let i=0;i<16;i++){const a=i*Math.PI/8;eye.push(`M352 92L${f1(352+34*Math.cos(a))} ${f1(92+34*Math.sin(a))}`)}
 return frame({id,label:'Big Ben and the Houses of Parliament, London',sky:['#9db4cd','#e8cdaa','#f7e2c3'],sun:{x:318,y:108,r:13,c:'#fff0d0'},seed:21,starsMax:60,noStar:[[248,280,26]],defs:w.defs,
 body:`${cloud(120,40,1,'#fff',.6)}<g stroke="#c4b3a4" fill="none"><circle cx="352" cy="92" r="34" stroke-width="2"/><path d="${eye.join('')}" stroke-width=".5"/><path d="M340 150l12-58l12 58" stroke-width="2"/></g>
 <path d="M40 148V70h4v-6h4v6h6v-6h4v6h4v78z" fill="#c4a46a"/><path d="M60 148V70h4v78z" fill="#a88a52"/><rect x="62" y="112" width="190" height="36" fill="#cba96c"/><path d="${pin}" fill="#cba96c"/><path d="${bays}" stroke="#a88a52" stroke-width="1"/><g fill="#8b6f3f">${lw}</g>
 <rect x="252" y="62" width="18" height="86" fill="#cba96c"/><rect x="262" y="62" width="8" height="86" fill="#ae8e56"/><rect x="249" y="64" width="24" height="22" fill="#d4b47a"/><circle cx="261" cy="75" r="8" fill="#fbf4e2" stroke="#6d5630" stroke-width="1.2"/><path d="M261 75v-5M261 75l4 2" stroke="#2a2010" stroke-width="1"/><rect x="251" y="54" width="20" height="10" fill="#c4a46a"/><path d="M250 54L261 28L272 54z" fill="#5a6b6a"/><path d="M261 28V18" stroke="#5a6b6a" stroke-width="1.4"/><path d="M252 54l3-6v6M267 54l3-6v6" fill="#5a6b6a"/>
 ${w.svg}<rect x="150" y="152" width="250" height="5" fill="#3e6b57"/><g fill="#2f5848">${[160,196,232,268,304,340,376].map(x=>`<path d="M${x} 157h28v6a14 8 0 0 0 -28 0z"/>`).join('')}</g>
 <g transform="translate(286 128)"><rect x="0" y="0" width="52" height="24" rx="3" fill="#d22f2a"/><rect x="0" y="11" width="52" height="2" fill="#a3201d"/><g fill="#3a4654">${[4,13,22,31,40].map(x=>`<rect x="${x}" y="3" width="7" height="6" rx="1"/><rect x="${x}" y="14" width="7" height="5" rx="1"/>`).join('')}</g><g fill="#222"><circle cx="11" cy="24.5" r="3"/><circle cx="41" cy="24.5" r="3"/></g></g>
 ${[170,226,374].map(x=>`<path d="M${x} 152v-12" stroke="#2f3b38" stroke-width="1.2"/><circle cx="${x}" cy="139" r="1.8" fill="#2f3b38"/>`).join('')}`,
 lit:`<g fill="#ffd27a">${lw}</g><circle cx="261" cy="75" r="8" fill="#ffe9a8" opacity=".9"/><g fill="#ffe7a6">${[4,13,22,31,40].map(x=>`<rect x="${286+x}" y="131" width="7" height="6" rx="1"/>`).join('')}</g>`});
}
function ukTower(id){
 const w=water(id+'w',150,'#6a7fa6','#34496f',17,96);
 const c=city(180,400,150,16,46,24,'#8b8db0','#a9abc6');
 const tw=x=>`<rect x="${x}" y="72" width="30" height="78" fill="#d6c6a4"/><rect x="${x+20}" y="72" width="10" height="78" fill="#bba985"/><path d="M${x-2} 72L${x+15} 44L${x+32} 72z" fill="#55627a"/><path d="M${x+15} 44V34" stroke="#55627a" stroke-width="1.4"/>${[x-1,x+25].map(t=>`<rect x="${t}" y="62" width="6" height="10" fill="#d6c6a4"/><path d="M${t-1} 62l4-8l4 8z" fill="#55627a"/>`).join('')}<g fill="#7d6f55"><rect x="${x+6}" y="96" width="4" height="9"/><rect x="${x+13}" y="96" width="4" height="9"/><rect x="${x+20}" y="96" width="4" height="9"/><path d="M${x+9} 150v-14a6 6 0 0 1 12 0v14z"/></g>`;
 return frame({id,label:'Tower Bridge, London',sky:['#465c95','#d48e88','#f3c29a'],sun:{x:96,y:126,r:12,c:'#ffe7c2'},seed:22,starsMax:70,noStar:[[316,346,40],[106,150,44],[226,270,44]],defs:w.defs+lg(id+'sh',[[0,'#9eb0cc'],[1,'#6f80a2']],1,0),
 body:`${c.svg}<path d="M318 150L331 40L346 150z" fill="url(#${id}sh)"/><path d="M331 40L346 150h-8z" fill="#5d6d8f" opacity=".5"/>${w.svg}
 <path d="M0 116Q60 136 120 98M280 98Q340 136 400 116" stroke="#4f7bb0" stroke-width="3" fill="none"/><g stroke="#4f7bb0" stroke-width=".8">${[20,40,60,80,100].map(x=>`<path d="M${x} ${f1(116+0.2*x-.003*x*x*0)}V132"/>`).join('')}${[300,320,340,360,380].map(x=>`<path d="M${x} 112V132"/>`).join('')}</g>
 <rect x="0" y="130" width="400" height="5" fill="#40618c"/><rect x="138" y="82" width="124" height="5" fill="#4f7bb0"/><rect x="138" y="90" width="124" height="3" fill="#4f7bb0"/><g stroke="#4f7bb0" stroke-width=".7">${[146,156,166,176,186,196,206,216,226,236,246,256].map(x=>`<path d="M${x} 87v3"/>`).join('')}</g>
 ${tw(108)}${tw(262)}<path d="M104 150h38v-6h-38zM258 150h38v-6h-38z" fill="#8f8066"/>`,
 lit:`${c.lit}<g fill="#ffe2a0">${[138,150,162,174,186,198,210,222,234,246,258].map(x=>`<circle cx="${x}" cy="84.5" r="1.1"/>`).join('')}${[10,40,70,100,300,330,360,390].map(x=>`<circle cx="${x}" cy="131" r="1"/>`).join('')}</g>`});
}
function ukStone(id){
 const st=(x,h,w2,c,l)=>`<path d="M${x} 152L${x+1} ${152-h}h${w2-2}l1 ${h}z" fill="${c}"/><path d="M${x+w2*.55} 152L${x+w2*.55} ${152-h}h${w2*.45-1}l1 ${h}z" fill="#000" opacity=".12"/>${l?`<rect x="${x-2}" y="${152-h-6}" width="${l}" height="7" rx="1.5" fill="${c}"/>`:''}`;
 return frame({id,label:'Stonehenge at sunrise',sky:['#efa877','#f7d39c','#fbeccd'],sun:{x:208,y:124,r:15,c:'#fff1cc'},seed:23,starsMax:96,defs:'',
 body:`${birds(80,60,1.2,'#5a4a3a')}${cloud(320,46,1,'#fff',.55)}${ridge(140,8,12,'#aac07a')}<rect y="148" width="400" height="52" fill="#86a95c"/><path d="M0 160q100-6 200 0t200 0v40H0z" fill="#79a052"/>
 ${st(116,30,12,'#868b92',0)}${st(134,40,13,'#7d828a',32)}${st(152,40,13,'#7d828a',0)}${st(176,46,14,'#8a8f97',34)}${st(196,46,14,'#8a8f97',0)}${st(232,42,13,'#80858d',30)}${st(250,42,13,'#80858d',0)}${st(272,28,12,'#8b9098',0)}${st(290,22,11,'#858a92',0)}
 <path d="M96 156h30l2 4h-34z" fill="#7a7f87"/><path d="M300 158l26-3l4 4l-28 3z" fill="#7a7f87"/>
 <g fill="#3f5f2e" opacity=".25"><path d="M134 152l-30 30h18l24-30z"/><path d="M176 152l-12 40h16l10-40z"/><path d="M232 152l18 38h16l-22-38z"/></g>`});
}
function stUK(id){
 let rain='';const r=rnd(31);for(let i=0;i<46;i++){const x=r()*400,y=r()*170;rain+=`M${f1(x)} ${f1(y)}l-3 9`}
 let houses='';const cols=['#9b4a3a','#a5563f','#8f4436','#a24f3c'];for(let i=0;i<5;i++){const x=i*80-10;houses+=`<rect x="${x}" y="60" width="80" height="102" fill="${cols[i%4]}"/><path d="M${x} 60h80v6H${x}z" fill="#e9e2d6"/>${[0,1].map(k=>`<rect x="${x+12+k*34}" y="76" width="18" height="24" fill="#f3efe7"/><rect x="${x+14+k*34}" y="78" width="14" height="20" fill="#5e6b78"/>`).join('')}<rect x="${x+14}" y="114" width="20" height="48" fill="#f3efe7"/><rect x="${x+16}" y="118" width="16" height="44" fill="${['#1f3b63','#2f6b4f','#111','#7a1f2a','#1f3b63'][i]}"/><rect x="${x+46}" y="114" width="20" height="24" fill="#f3efe7"/><rect x="${x+48}" y="116" width="16" height="20" fill="#5e6b78"/>`}
 return frame({id,label:'Student on a rainy London street',sky:['#93a2b2','#c2cbd4','#e0e5ea'],sun:{x:330,y:30,r:10,c:'#f5f3ea'},seed:32,starsMax:50,
 body:`${houses}<rect y="162" width="400" height="38" fill="#7c828a"/><path d="M0 170h400" stroke="#9aa0a7" stroke-width="2"/><ellipse cx="120" cy="186" rx="30" ry="3" fill="#9fb0c0" opacity=".6"/>
 <g transform="translate(316 92)"><rect x="0" y="6" width="30" height="72" rx="2" fill="#d22f2a"/><path d="M-1 6q16-10 32 0z" fill="#d22f2a"/><rect x="2" y="12" width="26" height="5" fill="#1d1d1d"/><g fill="#e6eef3">${[0,1,2,3,4].map(k=>[0,1,2].map(j=>`<rect x="${4+j*8}" y="${22+k*9}" width="6" height="7"/>`).join('')).join('')}</g></g>
 <path d="M168 88q34-28 68 0q-6-3 -11 0q-6-3 -11 0q-6-3 -12 0q-6-3 -11 0q-6-3 -12 0q-6-3 -11 0z" fill="#1f3b63"/><path d="M202 72v-6" stroke="#1f3b63" stroke-width="1.6"/><path d="M202 88L190 148" stroke="#333" stroke-width="1.4"/>
 ${money('UK',84,150,.72)}${person(206,190,1,{skin:'#e2b48e',hair:'#5a3a22',top:'#f2b134',bottom:'#2b3445',hs:'long',scarf:'#1f3b63'})}${card(250,60,.9,'UK')}
 <path d="${rain}" stroke="#eef3f8" stroke-opacity=".55" stroke-width=".8"/>`,
 lit:`<g fill="#ffd27a" opacity=".8">${[0,1,2,3,4].map(i=>`<rect x="${i*80+4}" y="78" width="14" height="20"/><rect x="${i*80+38}" y="78" width="14" height="20"/>`).join('')}</g>`});
}

/* ---------------- Canada ---------------- */
function caToronto(id){
 const w=water(id+'w',150,'#3c5c8e','#1f3762',41,104);
 const c=city(10,400,150,18,70,43,'#3d4a74','#55628c');
 return frame({id,label:'Toronto skyline and the CN Tower',sky:['#28417c','#c47a8f','#f3b28e'],sun:{x:104,y:128,r:12,c:'#ffe1bd'},seed:42,starsMax:90,noStar:[[248,272,10]],defs:w.defs+lg(id+'t',[[0,'#e3e6ee'],[1,'#9aa2b8']],1,0),
 body:`${c.svg}<path d="M298 150a30 20 0 0 1 60 0z" fill="#cfd4de"/><path d="M304 150a24 14 0 0 1 48 0M312 150a16 10 0 0 1 32 0" stroke="#9aa2b8" fill="none"/>
 <path d="M253 150L257.5 48h5L267 150z" fill="url(#${id}t)"/><ellipse cx="260" cy="80" rx="11" ry="4.5" fill="#d9dde6"/><rect x="250" y="80" width="20" height="5" fill="#bcc3d3"/><ellipse cx="260" cy="85" rx="10" ry="3" fill="#9aa2b8"/><ellipse cx="260" cy="54" rx="4" ry="2" fill="#d9dde6"/><path d="M260 48V12" stroke="#d9dde6" stroke-width="1.6"/>
 ${w.svg}<path d="M0 158h120q10-6 24 0h40" stroke="#2c4a33" stroke-width="5" opacity=".6"/>`,
 lit:`${c.lit}<rect x="250" y="80" width="20" height="5" fill="#7fd3ff"/><circle cx="260" cy="13" r="1.6" fill="#ff5a5a"/><g fill="#ffd27a">${[310,318,326,334,342].map(x=>`<circle cx="${x}" cy="148" r=".9"/>`).join('')}</g>`});
}
function caMoraine(id){
 const peaks=(off,col,snow,base)=>{const xs=[0,30,52,78,100,126,150,176,198,226,252,280,304,332,356,380,400],ys=[96,60,82,48,74,40,70,50,78,44,72,52,80,58,84,66,92];let d=`M0 ${base}`;xs.forEach((x,i)=>{d+=`L${x} ${ys[i]+off}`});d+=`L400 ${base}z`;let sn='';xs.forEach((x,i)=>{if(i%2==1){const y=ys[i]+off;sn+=`M${x-7} ${y+9}L${x} ${y}L${x+6} ${y+10}l-3 -2l-3 4l-3 -5z`}});return`<path d="${d}" fill="${col}"/><path d="${sn}" fill="${snow}"/>`};
 let pf='',pr='';const r=rnd(55);for(let i=0;i<14;i++){pf+=pine(f1(r()*90),f1(150+r()*6),f1(26+r()*20),'#1f4a35');pr+=pine(f1(310+r()*90),f1(150+r()*6),f1(26+r()*22),'#1c4431')}
 return frame({id,label:'Moraine Lake in the Canadian Rockies',sky:['#5fa6e2','#b5d9f2','#e8f4fb'],sun:{x:330,y:30,r:11,c:'#fffae6'},seed:52,starsMax:40,defs:lg(id+'l',[[0,'#3fc1cd'],[1,'#1a8ea3']]),
 body:`${peaks(10,'#9fb0c2','#ffffff',150)}${peaks(36,'#6f7d8e','#eef3f7',150)}<rect y="142" width="400" height="58" fill="url(#${id}l)"/><g opacity=".22" transform="translate(0 284) scale(1 -1)">${peaks(36,'#6f7d8e','#eef3f7',150)}</g><path d="M40 160h80M200 172h90M120 184h60" stroke="#fff" stroke-opacity=".35"/>
 ${pf}${pr}<g fill="#7b7f86"><ellipse cx="150" cy="196" rx="40" ry="10"/><ellipse cx="200" cy="200" rx="30" ry="8" fill="#6b7077"/></g>
 <g transform="translate(206 166)"><path d="M0 0q22 7 44 0l-4 4q-18 4 -36 0z" fill="#d23b2b"/><path d="M22 -2l6 -10" stroke="#5a3b22" stroke-width="1.4"/><circle cx="22" cy="-6" r="2.6" fill="#f2c14e"/></g>`});
}
function caOttawa(id){
 let mp='';const r=rnd(61),cols=['#d9472b','#e86a28','#f0a32a','#c7352a'];for(let i=0;i<9;i++){const x=f1(i*46+r()*10);mp+=tree(x,166,12+r()*5,cols[i%4],'#5a3b22')}
 let win='';for(let x=60;x<350;x+=10){if(x>176&&x<224)continue;win+=`<path d="M${x} 140v-8a2.5 2.5 0 0 1 5 0v8z"/>`}
 return frame({id,label:'Parliament Hill and the Peace Tower, Ottawa',sky:['#6eaee2','#b9dbf2','#eaf5fb'],sun:{x:330,y:34,r:11,c:'#fff8dc'},seed:62,starsMax:50,noStar:[[180,220,20]],
 body:`${cloud(110,44,1)}<rect x="50" y="116" width="300" height="40" fill="#d6c6a2"/><path d="M50 116l8-14h284l8 14z" fill="#5f9d87"/><g fill="#a48f66">${win}</g>
 <rect x="182" y="58" width="36" height="98" fill="#dccdab"/><rect x="204" y="58" width="14" height="98" fill="#c5b48d"/><circle cx="200" cy="74" r="8" fill="#fbf4e2" stroke="#6d5630"/><path d="M200 74v-5M200 74l4 2" stroke="#2a2010"/><path d="M180 58l20-26l20 26z" fill="#5f9d87"/><path d="M200 32V12" stroke="#666" stroke-width="1.2"/><path d="M200 12h12v7h-12z" fill="#fff"/><path d="M200 12h3v7h-3zM209 12h3v7h-3z" fill="#d52b1e"/><circle cx="206" cy="15.5" r="1.3" fill="#d52b1e"/>
 ${[60,100,290,330].map(x=>`<path d="M${x} 102l6-12l6 12z" fill="#5f9d87"/>`).join('')}<rect y="156" width="400" height="44" fill="#6da05a"/><path d="M0 170q200-10 400 0v30H0z" fill="#5f9150"/>${mp}
 <path d="M150 200l40-44h20l40 44z" fill="#d9d2c4"/>`,
 lit:`<g fill="#ffd27a">${win}</g><circle cx="200" cy="74" r="8" fill="#ffe9a8"/>`});
}
function stCA(id){
 let snow='';const r=rnd(71);for(let i=0;i<60;i++)snow+=`<circle cx="${f1(r()*400)}" cy="${f1(r()*190)}" r="${f1(.6+r()*1.3)}"/>`;
 let pn='';for(let i=0;i<7;i++){const x=f1(i*62+r()*20);pn+=pine(x,160,40+r()*20,'#1f4a35')+`<path d="M${x-10} ${150}l10-6l10 6z" fill="#fff" opacity=".8"/>`}
 return frame({id,label:'Student on a snowy Canadian campus',sky:['#8fb3d6','#cfe0ee','#eef5fa'],sun:{x:330,y:32,r:10,c:'#fffbe8'},seed:72,starsMax:60,
 body:`${ridge(120,14,33,'#c9d6e2')}<rect x="270" y="90" width="110" height="70" fill="#9c5a43"/><path d="M262 90l63-26l63 26z" fill="#4e5866"/><g fill="#f3efe7">${[282,306,330,354].map(x=>`<rect x="${x}" y="104" width="14" height="18"/><rect x="${x}" y="132" width="14" height="18"/>`).join('')}</g>${pn}
 <rect y="160" width="400" height="40" fill="#f4f7fa"/><path d="M0 166q200-8 400 0" stroke="#dbe4ec" stroke-width="3" fill="none"/>
 ${money('CA',96,152,.72)}${person(206,190,1,{skin:'#c99167',hair:'#2a1d16',top:'#d23b2b',bottom:'#2b3445',hs:'beanie',hat:'#1f3b63',hat2:'#f3f6f9',scarf:'#f2c14e'})}${card(240,58,.9,'CA')}
 <g transform="translate(124 74) rotate(-14)"><path d="${MAPLE}" fill="#d52b1e"/><path d="M0 12v8" stroke="#d52b1e" stroke-width="1.6"/></g><g transform="translate(60 108) rotate(20) scale(.6)"><path d="${MAPLE}" fill="#e8742a"/></g><g transform="translate(372 120) rotate(-30) scale(.5)"><path d="${MAPLE}" fill="#e8a02a"/></g><g fill="#fff">${snow}</g>`,
 lit:`<g fill="#ffd27a" opacity=".85">${[282,306,330,354].map(x=>`<rect x="${x}" y="104" width="14" height="18"/>`).join('')}</g>`});
}

/* ---------------- New Zealand ---------------- */
function nzAuckland(id){
 const w=water(id+'w',148,'#3f97cf','#256ba0',81,340);
 const c=city(120,330,148,14,52,82,'#7e9bb6','#a7c2d8');
 let boats='';[[40,168],[90,178],[150,164],[300,172],[352,184]].forEach(([x,y],i)=>{boats+=`<path d="M${x} ${y}h18l-3 4h-12z" fill="#fff"/><path d="M${x+9} ${y}V${y-18}l8 16z" fill="${i%2?'#fff':'#f4d9a8'}"/><path d="M${x+8} ${y-1}V${y-14}l-6 13z" fill="#e9eef2"/>`});
 return frame({id,label:'Auckland, the City of Sails, and the Sky Tower',sky:['#58a8e0','#a6d6f1','#e4f3fb'],sun:{x:340,y:38,r:12,c:'#fff8dc'},seed:83,starsMax:60,noStar:[[244,264,14]],defs:w.defs,
 body:`${cloud(140,40,.9)}<path d="M340 150q30-22 60-20v20z" fill="#7aa08c" opacity=".8"/>${c.svg}
 <path d="M251 148l4-82h10l4 82z" fill="#d6dbe2"/><path d="M260 66h5l4 82h-5z" fill="#b7bfca"/><ellipse cx="260" cy="70" rx="12" ry="4" fill="#cfd5dd"/><rect x="249" y="70" width="22" height="6" fill="#7fb4d6"/><ellipse cx="260" cy="76" rx="11" ry="3" fill="#aab3c0"/><ellipse cx="260" cy="62" rx="6" ry="2.4" fill="#cfd5dd"/><path d="M260 60V20" stroke="#cfd5dd" stroke-width="1.8"/>
 ${w.svg}<path d="M0 140h120" stroke="#6b7a86" stroke-width="4"/><path d="M20 140q30-16 60 0" stroke="#6b7a86" stroke-width="2" fill="none"/><g stroke="#6b7a86" stroke-width="1">${[0,12,24,36,96,108,120].map(x=>`<path d="M${x} 140v10"/>`).join('')}</g>${boats}`,
 lit:`${c.lit}<rect x="249" y="70" width="22" height="6" fill="#ff9ad5"/><circle cx="260" cy="21" r="1.4" fill="#ff5a5a"/>`});
}
function nzMilford(id){
 const w=water(id+'w',150,'#3b6c78','#1d4452',91);
 return frame({id,label:'Mitre Peak, Milford Sound',sky:['#86aac6','#c8dbe6','#edf2f5'],sun:{x:320,y:30,r:10,c:'#fffbe8'},seed:92,starsMax:40,noStar:[[200,262,34]],defs:w.defs+lg(id+'m',[[0,'#5d7a74'],[1,'#2f4a45']],1,0),
 body:`${ridge(118,16,41,'#a4b8c4')}<path d="M0 150L0 72Q30 66 60 84Q90 96 110 150z" fill="#45615c"/><path d="M150 150L198 70L232 32L250 64L286 96L320 150z" fill="url(#${id}m)"/><path d="M232 32L250 64L286 96L320 150H262z" fill="#24393a" opacity=".5"/><path d="M226 42l6-10l6 12l-4-2l-3 5z" fill="#f2f5f7"/>
 <path d="M290 150Q330 96 400 92V150z" fill="#3d5853"/><path d="M84 84Q86 120 88 150" stroke="#f4f8fa" stroke-width="2.6" fill="none"/><path d="M80 150q8-8 16 0" stroke="#fff" stroke-width="3" opacity=".6" fill="none"/>
 <ellipse cx="200" cy="132" rx="160" ry="7" fill="#fff" opacity=".35"/><ellipse cx="90" cy="112" rx="70" ry="5" fill="#fff" opacity=".3"/>
 ${w.svg}<g opacity=".18" transform="translate(0 300) scale(1 -1)"><path d="M150 150L198 70L232 32L250 64L286 96L320 150z" fill="#24393a"/></g>
 <g transform="translate(150 168)"><path d="M0 0h40l-5 6h-32z" fill="#fff"/><rect x="8" y="-6" width="22" height="6" fill="#f2f2f2"/><rect x="12" y="-10" width="12" height="4" fill="#d9d9d9"/><path d="M-10 8h60" stroke="#fff" stroke-opacity=".5"/></g>`});
}
function nzTekapo(id){
 let lup='';const r=rnd(101),cl=['#8e5fc8','#d76aa8','#6b7fd6','#f0a8c8'];for(let i=0;i<34;i++){const x=8+r()*200,y=176+r()*24,h=22+r()*14,c=cl[i%4];lup+=`<path d="M${f1(x)} ${f1(y)}v${f1(-h)}" stroke="#4f7a3a" stroke-width="1.2"/><path d="M${f1(x)} ${f1(y-h-8)}q3 6 0 ${f1(h*.7)}q-3 -${f1(h*.35)} 0 -${f1(h*.7)}z" fill="${c}"/><ellipse cx="${f1(x)}" cy="${f1(y-h+2)}" rx="2.4" ry="${f1(h*.45)}" fill="${c}"/>`}
 return frame({id,label:'Church of the Good Shepherd, Lake Tekapo',sky:['#5b9fd8','#b0d6f0','#e6f2fa'],sun:{x:340,y:34,r:11,c:'#fffbe6'},seed:102,starsMax:70,defs:lg(id+'l',[[0,'#5fd0dc'],[1,'#2aa3b6']]),
 body:`<path d="M0 120L30 96L56 110L90 78L120 104L150 86L184 108L214 74L246 102L276 84L306 106L340 80L372 100L400 92V130H0z" fill="#c7d6e4"/><path d="M84 86l6-8l6 8l-3 -1l-3 4zM208 82l6-8l6 8l-3 -1l-3 4zM334 88l6-8l6 8l-3 -1l-3 4z" fill="#fff"/>
 <rect y="126" width="400" height="34" fill="url(#${id}l)"/><path d="M220 160q60-30 180-34v74H220z" fill="#8a9a66"/><rect y="160" width="400" height="40" fill="#9aa86e"/>
 <g transform="translate(270 122)"><path d="M0 26V8l18-12l18 12v18z" fill="#bba88b"/><path d="M-3 9l21-15l21 15l-2 2l-19-13l-19 13z" fill="#6d5a45"/><path d="M36 26V14h22v12z" fill="#b29f82"/><path d="M34 15l12-8l14 8z" fill="#6d5a45"/><path d="M14 26v-10a4 4 0 0 1 8 0v10z" fill="#5a4632"/><rect x="45" y="17" width="5" height="6" fill="#d9e6ef"/><path d="M18 -6v-8M14 -10h8" stroke="#6d5a45" stroke-width="1.6"/><g fill="#a39073">${[[4,14],[26,10],[30,20],[8,22]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.4"/>`).join('')}</g></g>${lup}`});
}
function stNZ(id){
 const sheep=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#fbfaf4"/><circle cx="-6" cy="-3" r="4" fill="#fbfaf4"/><circle cx="4" cy="-4" r="4.5" fill="#fbfaf4"/><ellipse cx="10" cy="-1" rx="3.2" ry="2.6" fill="#2b2b2b"/><path d="M-5 5v4M4 5v4" stroke="#2b2b2b" stroke-width="1.4"/></g>`;
 return frame({id,label:'Student in the green hills of New Zealand',sky:['#5fa9e2','#b3dbf4','#eaf6fc'],sun:{x:340,y:34,r:11,c:'#fffbe2'},seed:112,starsMax:60,
 body:`${cloud(140,40,.9)}${ridge(116,20,51,'#8fbf74')}${ridge(140,18,52,'#6fae56')}<path d="M0 162q200-16 400 0v38H0z" fill="#5c9c46"/>
 <g stroke="#7a5b3a" stroke-width="1.6">${[10,40,70,100,130].map(x=>`<path d="M${x} 168v-16"/>`).join('')}<path d="M10 156h120M10 162h120"/></g>
 ${sheep(300,150,1)}${sheep(340,140,.8)}${sheep(270,136,.6)}${sheep(360,160,1.1)}${sheep(60,132,.6)}
 ${money('NZ',96,150,.72)}${person(206,190,1,{skin:'#d9a27a',hair:'#3a2617',top:'#2f8f62',bottom:'#3b4252',hs:'bun',bag:'#f2c14e'})}${card(232,58,.9,'NZ')}`});
}
const MAPLE='M0 -20L3 -12L7 -14L6 -6L13 -10L11 -4L16 -3L10 2L12 6L3 4L1.5 12H-1.5L-3 4L-12 6L-10 2L-16 -3L-11 -4L-13 -10L-6 -6L-7 -14L-3 -12z';
/* ---------------- Ireland ---------------- */
function ieMoher(id){
 const w=water(id+'w',140,'#4b8aa2','#245a72',121);
 const strata=(x0,x1,y0)=>{let d='';for(let y=y0+8;y<200;y+=7)d+=`M${x0} ${y}L${x1} ${y+2}`;return d};
 return frame({id,label:"Cliffs of Moher and O'Brien's Tower",sky:['#7f95aa','#c6d1d8','#e6eae7'],sun:{x:120,y:62,r:11,c:'#fff6dc'},seed:122,starsMax:60,noStar:[[318,344,50]],defs:w.defs,
 body:`${cloud(220,46,1.2,'#fff',.7)}${cloud(80,34,.8,'#fff',.6)}${w.svg}
 <path d="M60 140L66 128L120 124L126 140z" fill="#8b8677" opacity=".7"/><path d="M60 128l60 -4l2 3l-60 3z" fill="#7fae64" opacity=".8"/>
 <path d="M150 200L158 108L250 100L262 200z" fill="#6c675a"/><path d="${strata(156,258,100)}" stroke="#56524a" stroke-width="1"/><path d="M156 110L158 102L250 96L252 104z" fill="#5d9e4c"/>
 <path d="M250 200L262 70L400 60V200z" fill="#5d594e"/><path d="${strata(262,400,62)}" stroke="#4a463e" stroke-width="1.1"/><path d="M260 76L262 66L400 56V66z" fill="#4f9743"/>
 <path d="M144 196q10-6 20 0M246 190q10-6 20 0" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/>
 <g transform="translate(330 36)"><rect x="-7" y="0" width="14" height="26" fill="#a59d8c"/><rect x="0" y="0" width="7" height="26" fill="#8c8474"/><path d="M-8 0h16v-4h-3v2h-3v-2h-4v2h-3v-2h-3z" fill="#a59d8c"/><rect x="-2" y="8" width="4" height="6" fill="#4a463e"/></g>
 ${birds(200,70,1.1,'#3a3a3a')}${birds(110,92,.8,'#3a3a3a')}`});
}
function ieDublin(id){
 const w=water(id+'w',148,'#4a6a92','#28456b',131,200);
 const cols=['#b9473a','#3f6fa8','#e0b04c','#e9dfcc','#4f8a5b','#c9693f','#7d5aa0','#d7c39c'];let bl='',win='';let x=0,i=0;while(x<400){const bw=34+(i%3)*8,h=44+(i*13)%30;bl+=`<rect x="${x}" y="${148-h}" width="${bw}" height="${h}" fill="${cols[i%8]}"/>`;for(let yy=148-h+6;yy<140;yy+=10)for(let xx=x+5;xx<x+bw-6;xx+=9)win+=`<rect x="${xx}" y="${yy}" width="4.5" height="6"/>`;x+=bw;i++}
 return frame({id,label:"Ha'penny Bridge over the River Liffey, Dublin",sky:['#40528a','#c98d92','#f2c19b'],sun:{x:200,y:112,r:11,c:'#ffe7c6'},seed:132,starsMax:60,defs:w.defs,
 body:`${bl}<g fill="#fff" opacity=".7">${win}</g><rect y="140" width="400" height="9" fill="#8d8a84"/>${w.svg}
 <path d="M100 152Q200 118 300 152" stroke="#f4f2ec" stroke-width="4" fill="none"/><path d="M106 150Q200 122 294 150" stroke="#f4f2ec" stroke-width="1.4" fill="none"/>
 <g stroke="#f4f2ec" stroke-width=".9">${[120,135,150,165,180,195,210,225,240,255,270,285].map(x=>{const t=(x-100)/200,y=152-136*t*(1-t);return`<path d="M${x} ${f1(y)}l7.5 ${f1(-1.5)}M${x+7.5} ${f1(y)}l-7.5 ${f1(-1.5)}"/>`}).join('')}</g>
 <path d="M106 150Q200 112 294 150" stroke="#f4f2ec" stroke-width="1.6" fill="none"/>
 ${[150,200,250].map(x=>{const t=(x-100)/200,y=f1(152-136*t*(1-t)-4);return`<path d="M${x-8} ${y}q8-14 16 0" stroke="#f4f2ec" stroke-width="1.4" fill="none"/><path d="M${x} ${y}v-12" stroke="#f4f2ec" stroke-width="1.2"/><rect x="${x-2}" y="${y-16}" width="4" height="5" rx="1" fill="#f6e8b8"/>`}).join('')}
 <g opacity=".25" transform="translate(0 304) scale(1 -1)"><path d="M100 152Q200 118 300 152" stroke="#f4f2ec" stroke-width="4" fill="none"/></g>`,
 lit:`<g fill="#ffd27a">${win}</g><g fill="#ffe9a0">${[150,200,250].map(x=>{const t=(x-100)/200,y=f1(152-136*t*(1-t)-4);return`<circle cx="${x}" cy="${y-13.5}" r="3.4"/>`}).join('')}</g>`});
}
function ieCashel(id){
 let walls='';for(let i=0;i<5;i++)walls+=`<path d="M0 ${168+i*7}q200 ${-8+i*2} 400 ${-2}" stroke="#8f8a7c" stroke-width="1.6" fill="none" opacity=".6"/>`;
 return frame({id,label:'Rock of Cashel, Ireland',sky:['#7aa7cf','#c3d9e8','#eaf1f5'],sun:{x:340,y:36,r:11,c:'#fff8e0'},seed:142,starsMax:56,noStar:[[148,166,40]],
 body:`${cloud(120,40,1,'#fff',.75)}${ridge(140,10,61,'#93b978')}<path d="M70 150Q120 112 200 108Q280 112 330 150z" fill="#8d8a7e"/><path d="M70 150Q120 116 200 112Q280 116 330 150z" fill="#6f9c55" opacity=".35"/>
 <rect x="150" y="56" width="11" height="58" fill="#b7b0a1"/><path d="M148 56l7.5-14l7.5 14z" fill="#8b8476"/>
 <path d="M168 112V78l22-16l22 16v34z" fill="#c2bba9"/><path d="M190 62l22 16v34h-10z" fill="#a59e8e"/><g fill="#5a564c">${[176,188,200].map(x=>`<path d="M${x} 102v-14a2.5 2.5 0 0 1 5 0v14z"/>`).join('')}</g>
 <rect x="214" y="72" width="40" height="40" fill="#bdb6a4"/><path d="M214 72h40v-5h-5v3h-5v-3h-5v3h-5v-3h-5v3h-5v-3h-5v3h-5z" fill="#bdb6a4"/><rect x="238" y="72" width="16" height="40" fill="#a39c8b"/><rect x="224" y="82" width="4" height="8" fill="#5a564c"/>
 <rect x="256" y="90" width="34" height="22" fill="#b9b2a0"/><path d="M254 90l19-12l19 12z" fill="#8b8476"/>
 <rect y="150" width="400" height="50" fill="#7cae5c"/>${walls}
 ${[[60,176],[90,184],[320,180],[350,170]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3.2" fill="#fbfaf4"/><circle cx="${x+5}" cy="${y-1}" r="1.8" fill="#333"/>`).join('')}`});
}
function stIE(id){
 const door=(x,c)=>`<rect x="${x}" y="80" width="54" height="82" fill="#f1ece2"/><path d="M${x+6} 100a21 18 0 0 1 42 0z" fill="#f1ece2"/><path d="M${x+9} 100a18 15 0 0 1 36 0z" fill="#3a4654"/><path d="M${x+27} 100v-14M${x+18} 92l9 8l9 -8" stroke="#f1ece2" stroke-width="1"/><rect x="${x+9}" y="102" width="36" height="60" fill="${c}"/><g fill="#000" opacity=".12"><rect x="${x+13}" y="106" width="12" height="22"/><rect x="${x+29}" y="106" width="12" height="22"/><rect x="${x+13}" y="134" width="12" height="22"/><rect x="${x+29}" y="134" width="12" height="22"/></g><circle cx="${x+40}" cy="132" r="1.6" fill="#d9b44a"/>`;
 let br='';for(let y=40;y<162;y+=6)br+=`M0 ${y}h400`;
 return frame({id,label:'Student by the colourful doors of Dublin',sky:['#8fb1cf','#c9dbe8','#edf2f6'],sun:{x:340,y:30,r:10,c:'#fff8e0'},seed:152,starsMax:30,
 body:`<rect y="36" width="400" height="126" fill="#a5553f"/><path d="${br}" stroke="#8f4634" stroke-width=".6"/>${door(16,'#c0392b')}${door(104,'#2e6fb0')}${door(292,'#f2c14e')}${door(370,'#2f7d4f')}
 <rect y="162" width="400" height="38" fill="#9a9a94"/><path d="M0 168h400" stroke="#b5b5ae" stroke-width="2"/>
 <g transform="translate(300 174)" stroke="#1f3b63" stroke-width="2" fill="none"><circle cx="0" cy="0" r="11"/><circle cx="36" cy="0" r="11"/><path d="M0 0l12-18h18l6 18M12 -18l8 18h16M10 -22h8M30 -18l2 -6h6"/></g>
 ${money('IE',96,150,.72)}${person(206,190,1,{skin:'#f0c8a6',hair:'#b4552c',top:'#3c6e4f',bottom:'#2b3445',hs:'long',scarf:'#f2c14e'})}${card(236,48,.9,'IE')}`});
}

/* ---------------- United States ---------------- */
function usNY(id){
 const w=water(id+'w',150,'#4e8fc0','#2a5f8c',161);
 const c=city(0,236,146,16,52,162,'#8aa3bd','#b0c4d6');
 return frame({id,label:'Statue of Liberty and Manhattan, New York',sky:['#6fb2e4','#bfe0f4','#eef7fc'],sun:{x:236,y:38,r:11,c:'#fff8dc'},seed:163,starsMax:50,noStar:[[56,140,22],[270,320,10]],defs:w.defs,
 body:`${cloud(360,44,.8)}${c.svg}<path d="M60 146V58h12v-8h4v-8h4v8h4v8h12v88z" fill="#7690ab"/><path d="M80 42V26" stroke="#7690ab" stroke-width="1.6"/><path d="M110 146L116 54h16l6 92z" fill="#9db4c9"/><path d="M124 54V32" stroke="#9db4c9" stroke-width="1.4"/>
 ${w.svg}<g transform="translate(176 0)"><path d="M70 156h100l-6-8H76z" fill="#7d8f66"/><path d="M94 148l4-26h44l4 26z" fill="#c9bd9f"/><rect x="100" y="112" width="40" height="10" fill="#d6cbb0"/>
 <g fill="#5fa58a"><path d="M108 112q-2-30 6-46l14 0q8 16 6 46z"/><circle cx="121" cy="58" r="6.5"/><path d="M113 53l-4-7l6 4l1-8l3 7l3-7l1 8l6-4l-4 7z"/><path d="M127 62l9-30l5 2l-7 30z"/><path d="M108 74l-6 14l5 2l6-12z"/></g><path d="M141 26q3-6 1-10q5 4 3 10z" fill="#f2b63b"/><rect x="99" y="86" width="9" height="12" fill="#6fb399"/></g>`,
 lit:`${c.lit}<path d="M317 26q3-6 1-10q5 4 3 10z" fill="#ffd34d"/>`});
}
function usGG(id){
 const w=water(id+'w',150,'#4a86b0','#2b5f87',171);
 const tower=x=>`<rect x="${x}" y="36" width="5" height="114" fill="#c8452c"/><rect x="${x+15}" y="36" width="5" height="114" fill="#c8452c"/>${[44,66,88,110].map(y=>`<rect x="${x}" y="${y}" width="20" height="4" fill="#b23d27"/>`).join('')}`;
 let sus='';for(let x=8;x<400;x+=7){let y;if(x<90)y=60+(90-x)*.55;else if(x<300){const t=(x-90)/210;y=40+250*(t-.5)*(t-.5)*1.4}else y=40+(x-310)*.6;if(y<120)sus+=`M${x} ${f1(y)}V121`}
 return frame({id,label:'Golden Gate Bridge, San Francisco',sky:['#86bbe0','#cde2ef','#f1f5f7'],sun:{x:340,y:36,r:11,c:'#fff8e0'},seed:172,starsMax:40,noStar:[[84,112,30],[294,322,30]],defs:w.defs,
 body:`${ridge(130,26,71,'#93a67c')}${ridge(138,14,72,'#7b9467')}${w.svg}<ellipse cx="80" cy="128" rx="130" ry="12" fill="#fff" opacity=".7"/><ellipse cx="300" cy="120" rx="120" ry="10" fill="#fff" opacity=".55"/>
 <path d="M0 98Q50 112 92 40Q200 124 308 40Q350 108 400 96" stroke="#c8452c" stroke-width="2.4" fill="none"/><path d="${sus}" stroke="#c8452c" stroke-width=".6"/>
 <rect x="0" y="120" width="400" height="5" fill="#c8452c"/><rect x="0" y="125" width="400" height="2" fill="#9c3523"/>${tower(82)}${tower(298)}<path d="M80 150h24v6H80zM296 150h24v6h-24z" fill="#8e8a82"/>
 <ellipse cx="200" cy="140" rx="170" ry="7" fill="#fff" opacity=".45"/>`,
 lit:`<g fill="#ffe2a0">${[10,30,50,70,110,130,150,170,190,210,230,250,270,290,330,350,370,390].map(x=>`<circle cx="${x}" cy="122.5" r="1"/>`).join('')}</g>`});
}
function usCanyon(id){
 const butte=(y,col,seed,steps)=>{const r=rnd(seed);let d=`M0 200V${y}`;let x=0;while(x<400){const w2=20+r()*50,h=(r()-.5)*steps;d+=`H${f1(x+w2*.7)}L${f1(x+w2*.8)} ${f1(y+h)}`;y=y+h;x+=w2}d+='H400V200z';return`<path d="${d}" fill="${col}"/>`};
 let lines='';for(let y=124;y<200;y+=6)lines+=`M0 ${y}h400`;
 return frame({id,label:'Grand Canyon at sunset',sky:['#e9895c','#f5bd7c','#fbe3b6'],sun:{x:300,y:96,r:13,c:'#fff1cc'},seed:182,starsMax:80,
 body:`${butte(104,'#c98f86',5,16)}${butte(120,'#c37462',6,20)}<path d="${lines}" stroke="#a75b48" stroke-width=".8" opacity=".5"/>${butte(140,'#b6583a',7,24)}${butte(160,'#9c4630',8,26)}
 <path d="M150 200q30-20 60-14t60 -6" stroke="#4f8f8a" stroke-width="5" fill="none"/>${butte(182,'#7d3826',9,14)}${birds(120,60,1.2,'#5a3a2a')}`});
}
function stUS(id){
 return frame({id,label:'Student on an American college campus',sky:['#6db3e6','#bde0f5','#eef7fc'],sun:{x:340,y:32,r:11,c:'#fff8dc'},seed:192,starsMax:40,noStar:[[106,130,30]],
 body:`${cloud(220,30,.8)}<rect x="20" y="84" width="200" height="78" fill="#a8523e"/><path d="M14 84l106-30l106 30z" fill="#e9e2d4"/><rect x="104" y="40" width="32" height="30" fill="#e9e2d4"/><path d="M100 40l20-16l20 16z" fill="#5b6b78"/><circle cx="120" cy="54" r="7" fill="#fbf6ea" stroke="#6d5630"/>
 <g fill="#f3efe7">${[34,58,82,146,170,194].map(x=>`<rect x="${x}" y="96" width="14" height="22"/><rect x="${x}" y="128" width="14" height="22"/>`).join('')}</g><g fill="#efe9dc">${[100,112,124,136].map(x=>`<rect x="${x}" y="92" width="6" height="70"/>`).join('')}</g>
 ${tree(250,162,16,'#4f9a4c')}${tree(380,162,18,'#3f8a42')}<rect y="162" width="400" height="38" fill="#7fb35f"/><path d="M150 200l30-38h40l30 38z" fill="#d9d2c4"/>
 <g transform="translate(276 120)"><rect x="0" y="0" width="92" height="40" rx="5" fill="#f2c14e"/><rect x="58" y="-10" width="34" height="50" rx="5" fill="#e95f4a"/><rect x="8" y="8" width="42" height="18" rx="2" fill="#3a4654"/><path d="M6 6h46" stroke="#e95f4a" stroke-width="4"/><rect x="64" y="-4" width="22" height="14" rx="2" fill="#bfe6f5"/><g fill="#222"><circle cx="18" cy="42" r="6"/><circle cx="76" cy="42" r="6"/></g></g>
 ${money('US',80,150,.72)}${person(206,190,1,{skin:'#8a5a3c',hair:'#1c1410',top:'#3a5ea8',bottom:'#2b3445',hs:'cap',hat:'#c0392b'})}${card(232,46,.9,'US')}`,
 lit:`<g fill="#ffd27a" opacity=".85">${[34,58,82,146,170,194].map(x=>`<rect x="${x}" y="96" width="14" height="22"/>`).join('')}</g>`});
}

/* ---------------- Germany ---------------- */
function deBerlin(id){
 let col='';for(let i=0;i<6;i++)col+=`<rect x="${128+i*26}" y="104" width="9" height="50" fill="#e2d5b2"/><rect x="${133+i*26}" y="104" width="4" height="50" fill="#c9ba92"/>`;
 return frame({id,label:'Brandenburg Gate, Berlin',sky:['#6eaee2','#bcdcf2','#ecf5fb'],sun:{x:340,y:34,r:11,c:'#fff8dc'},seed:202,starsMax:50,noStar:[[296,314,10],[176,226,60]],
 body:`${cloud(110,42,.9)}<path d="M303 150L305 60h4l2 90z" fill="#b9c2cc"/><circle cx="307" cy="56" r="8" fill="#c9d1da"/><rect x="304" y="62" width="6" height="4" fill="#9aa4ae"/><path d="M307 48V16" stroke="#b9c2cc" stroke-width="1.6"/><circle cx="307" cy="56" r="8" fill="none" stroke="#9aa4ae" stroke-width=".8"/>
 ${tree(40,152,16,'#5a9a52')}${tree(80,152,14,'#4f8f4a')}${tree(370,152,16,'#5a9a52')}
 <rect x="118" y="90" width="164" height="14" fill="#d9cba6"/><rect x="114" y="86" width="172" height="5" fill="#e2d5b2"/><rect x="150" y="76" width="100" height="10" fill="#d9cba6"/><rect x="146" y="73" width="108" height="4" fill="#e2d5b2"/>${col}<rect x="114" y="152" width="172" height="5" fill="#c9ba92"/>
 <g fill="#3f6b5c"><rect x="180" y="68" width="40" height="5" rx="1"/><path d="M184 68l3-12h3l2 6l3-8h3l1 8l3-8h3l2 8l3-6h3l2 12z"/><path d="M198 56v-12l3 2v10z"/><path d="M194 42q6-6 12 0l-6 4z"/></g>
 <rect y="157" width="400" height="43" fill="#d8d1c2"/><path d="M0 170h400M0 184h400" stroke="#c4bcab" stroke-width="1"/>`,
 lit:`<rect x="118" y="90" width="164" height="14" fill="#ffd68a" opacity=".35"/><g fill="#ffe2a0" opacity=".5">${[0,1,2,3,4,5].map(i=>`<rect x="${128+i*26}" y="104" width="9" height="50"/>`).join('')}</g>`});
}
function deCastle(id){
 let pf='';const r=rnd(211);for(let i=0;i<30;i++){const x=r()*400;pf+=pine(f1(x),f1(176+r()*24),f1(22+r()*18),i%2?'#1f4a35':'#285a3f')}
 const turret=(x,y,w2,h,rf)=>`<rect x="${x}" y="${y}" width="${w2}" height="${h}" fill="#f2ede3"/><rect x="${x+w2*.6}" y="${y}" width="${w2*.4}" height="${h}" fill="#dcd5c8"/><path d="M${x-1.5} ${y}L${x+w2/2} ${y-rf}L${x+w2+1.5} ${y}z" fill="#6c84a2"/>`;
 return frame({id,label:'Neuschwanstein Castle in the Bavarian Alps',sky:['#7db8e6','#c4e0f4','#eef6fb'],sun:{x:340,y:32,r:11,c:'#fff8dc'},seed:212,starsMax:40,noStar:[[150,290,20]],
 body:`<path d="M0 110L40 70L70 90L110 52L150 84L190 60L230 88L270 50L320 86L360 64L400 90V140H0z" fill="#b9c8d8"/><path d="M104 60l6-8l6 9l-3-1l-3 4zM264 58l6-8l6 9l-3-1l-3 4z" fill="#fff"/>${ridge(130,16,91,'#5d8a62')}
 <path d="M130 170Q170 120 230 118Q290 122 320 170z" fill="#8a8779"/>
 ${turret(176,86,22,44,22)}${turret(200,98,40,34,16)}${turret(238,70,18,60,26)}${turret(256,92,14,38,18)}${turret(164,104,12,26,14)}${turret(222,82,10,20,12)}
 <rect x="180" y="128" width="96" height="14" fill="#e6e0d4"/><g fill="#8b97a6">${[186,198,210,222,244,262].map(x=>`<rect x="${x}" y="104" width="3" height="6"/>`).join('')}${[188,206,224,262].map(x=>`<rect x="${x}" y="132" width="3" height="5"/>`).join('')}</g>
 ${pf}<ellipse cx="200" cy="150" rx="200" ry="8" fill="#fff" opacity=".35"/>`,
 lit:`<g fill="#ffd27a">${[186,198,210,222,244,262].map(x=>`<rect x="${x}" y="104" width="3" height="6"/>`).join('')}</g>`});
}
function deKoeln(id){
 const w=water(id+'w',152,'#4a6390','#283f66',221,120);
 const spire=x=>{let p='';for(let y=50;y<130;y+=10)p+=`M${x-1} ${y}l2-5l2 5`;return`<path d="M${x-9} 152V64l9-38l9 38V152z" fill="#5c5f68"/><path d="M${x} 26l9 38V152h-6z" fill="#4a4d55"/><path d="${p}" stroke="#7c7f88" stroke-width=".8" fill="none"/><g fill="#3d4047">${[70,86,102,118].map(y=>`<rect x="${x-4}" y="${y}" width="3" height="9" rx="1.5"/>`).join('')}</g><path d="M${x} 26V18" stroke="#5c5f68" stroke-width="1.2"/>`};
 return frame({id,label:'Cologne Cathedral and the Hohenzollern Bridge',sky:['#45609a','#cf8c80','#f2c79c'],sun:{x:90,y:118,r:12,c:'#ffe7c6'},seed:222,starsMax:70,noStar:[[230,290,20]],defs:w.defs,
 body:`${city(0,400,152,10,26,223,'#8b8ea8').svg}<rect x="222" y="96" width="76" height="56" fill="#5c5f68"/><path d="M222 96l38-14l38 14z" fill="#4a4d55"/>${spire(238)}${spire(282)}<g fill="#3d4047">${[232,250,268].map(x=>`<path d="M${x} 150v-30a5 5 0 0 1 10 0v30z"/>`).join('')}</g>
 ${w.svg}<rect x="0" y="150" width="210" height="4" fill="#6d7d86"/>${[0,70,140].map(x=>`<path d="M${x} 150Q${x+35} 124 ${x+70} 150" stroke="#7d8d96" stroke-width="2.4" fill="none"/><g stroke="#7d8d96" stroke-width=".7">${[10,20,30,40,50,60].map(d=>`<path d="M${x+d} ${f1(150-26*4*(d/70)*(1-d/70)*.95)}V150"/>`).join('')}</g>`).join('')}
 <g transform="translate(300 170)"><path d="M0 0h50l-6 6h-40z" fill="#e9e5db"/><rect x="8" y="-6" width="30" height="6" fill="#f4f1ea"/></g>`,
 lit:`<g fill="#ffd27a" opacity=".9">${[238,282].map(x=>[70,86,102,118].map(y=>`<rect x="${x-4}" y="${y}" width="3" height="9" rx="1.5"/>`).join('')).join('')}</g>`});
}
function stDE(id){
 const house=(x,w2,h,c,r)=>{const y=162-h;return`<rect x="${x}" y="${y}" width="${w2}" height="${h}" fill="${c}"/><path d="M${x-4} ${y}L${x+w2/2} ${y-26}L${x+w2+4} ${y}z" fill="${r}"/><g stroke="#4a3426" stroke-width="2.4" fill="none"><path d="M${x} ${y+2}h${w2}M${x} ${y+h*.5}h${w2}M${x+2} ${y}v${h}M${x+w2-2} ${y}v${h}M${x+w2/2} ${y}v${h}M${x+2} ${y+2}l${w2/2-2} ${h*.5-2}M${x+w2-2} ${y+2}l${-(w2/2-2)} ${h*.5-2}"/></g><g fill="#5e6b78"><rect x="${x+8}" y="${y+h*.6}" width="9" height="11"/><rect x="${x+w2-17}" y="${y+h*.6}" width="9" height="11"/></g>`};
 let cob='';const r=rnd(231);for(let i=0;i<70;i++)cob+=`<ellipse cx="${f1(r()*400)}" cy="${f1(166+r()*34)}" rx="4" ry="2" />`;
 return frame({id,label:'Student cycling past half-timbered houses in Germany',sky:['#76b3e4','#c1def3','#eef6fb'],sun:{x:340,y:30,r:11,c:'#fff8dc'},seed:232,starsMax:30,
 body:`${house(0,70,74,'#f3ead8','#b4472f')}${house(74,60,90,'#f2d7a6','#9c3c28')}${house(138,64,70,'#eef0f2','#b4472f')}${house(266,62,84,'#e9d3c0','#9c3c28')}${house(332,72,72,'#f3ead8','#b4472f')}
 <rect y="162" width="400" height="38" fill="#b8b0a2"/><g fill="#a59d8f">${cob}</g>
 <g transform="translate(296 176)" stroke="#2f7d4f" stroke-width="2" fill="none"><circle cx="0" cy="0" r="11"/><circle cx="36" cy="0" r="11"/><path d="M0 0l12-18h18l6 18M12 -18l8 18h16M10 -22h8M30 -18l2 -6h6"/><path d="M-6 -6h10" stroke="#5a3b22"/></g>
 ${money('DE',86,150,.72)}${person(206,190,1,{skin:'#f1cba9',hair:'#d9b36a',top:'#e9a23b',bottom:'#2b3445',hs:'short'})}${card(228,44,.9,'DE')}`,
 lit:`<g fill="#ffd27a" opacity=".85">${[[0,70,74],[74,60,90],[138,64,70],[266,62,84],[332,72,72]].map(([x,w2,h])=>`<rect x="${x+8}" y="${162-h+h*.6}" width="9" height="11"/><rect x="${x+w2-17}" y="${162-h+h*.6}" width="9" height="11"/>`).join('')}</g>`});
}

/* ---------------- Anywhere else ---------------- */
function otGlobe(id){
 return frame({id,label:'A globe with flight paths',sky:['#4f8fd6','#9cc8ee','#e3f1fb'],sun:{x:340,y:34,r:11,c:'#fff8dc'},seed:242,starsMax:70,noStar:[[130,270,40]],defs:`<radialGradient id="${id}e" cx="180" cy="100" r="70" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5fb1ea"/><stop offset="1" stop-color="#2b6fb5"/></radialGradient>`,
 body:`${cloud(60,150,1.4,'#fff',.8)}${cloud(350,160,1.2,'#fff',.8)}<circle cx="200" cy="120" r="66" fill="url(#${id}e)"/><g fill="#7fcf8a"><path d="M150 84q20-14 38-2q10 10-4 18q-14 4-12 18q-6 10-16 4q-12-14-6-38z"/><path d="M208 104q20-6 30 8q6 18-8 30q-12 4-16-10q-10-14-6-28z"/><path d="M226 70q16 4 22 16q-10 4-22-4z"/><path d="M176 150q12-2 18 8q-8 10-18 4z"/></g><circle cx="200" cy="120" r="66" fill="none" stroke="#fff" stroke-opacity=".35"/>
 <path d="M90 150Q140 20 300 70" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 5" fill="none"/><path d="M110 60Q240 10 330 130" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 5" fill="none"/>
 <g transform="translate(300 70) rotate(18)" fill="#fff"><path d="M-12 0l20-2l6-2l2 2l-2 2l-6 0l-20 0z"/><path d="M-2 -1l-6-9h4l10 9z"/><path d="M-2 1l-6 9h4l10-9z"/></g><g transform="translate(330 130) rotate(60)" fill="#fff"><path d="M-12 0l20-2l6-2l2 2l-2 2l-6 0l-20 0z"/><path d="M-2 -1l-6-9h4l10 9z"/><path d="M-2 1l-6 9h4l10-9z"/></g>`});
}
function otGrad(id){
 const cap=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-12 0l12-6l12 6l-12 6z" fill="#1d2733"/><path d="M-6 3v5q6 4 12 0v-5" fill="#1d2733"/><path d="M0 0l9 3v7" stroke="#f2c14e" stroke-width="1.2" fill="none"/></g>`;
 return frame({id,label:'Graduation day on campus',sky:['#5ea6e2','#aed6f2','#e8f4fb'],sun:{x:340,y:34,r:11,c:'#fff8dc'},seed:252,starsMax:50,noStar:[[160,240,30]],
 body:`${cloud(90,40,.9)}<rect x="90" y="86" width="220" height="74" fill="#e9e1d0"/><path d="M80 86l120-34l120 34z" fill="#d7ccb6"/><path d="M164 52a36 30 0 0 1 72 0z" fill="#8fb3c9"/><rect x="196" y="18" width="8" height="8" fill="#8fb3c9"/>
 <g fill="#f5efe3">${[104,128,152,176,216,240,264,288].map(x=>`<rect x="${x}" y="94" width="8" height="66"/>`).join('')}</g><path d="M186 160v-34a14 14 0 0 1 28 0v34z" fill="#6b5a45"/>
 ${tree(40,162,18,'#4f9a4c')}${tree(360,162,18,'#3f8a42')}<rect y="160" width="400" height="40" fill="#7fb35f"/><path d="M160 200l24-40h32l24 40z" fill="#d9d2c4"/>
 ${cap(120,50,-20)}${cap(260,40,15)}${cap(300,70,-35)}${cap(150,80,30)}${cap(230,66,-8)}`});
}
function stOT(id){
 return frame({id,label:'Student at the airport, starting a new life abroad',sky:['#6aaee4','#b6dbf4','#eaf5fc'],sun:{x:330,y:40,r:11,c:'#fff8dc'},seed:262,starsMax:60,
 body:`${cloud(120,50,1)}<g transform="translate(250 60) rotate(-12)" fill="#fff"><path d="M-40 0l70-4l14-6l6 4l-6 6l-14 2l-70 4z"/><path d="M-4 -2l-20-26h10l30 26z"/><path d="M-4 4l-14 20h10l22-20z"/><path d="M-38 -2l-8-12h6l10 12z"/></g>
 <rect y="140" width="400" height="60" fill="#dfe5ea"/><path d="M0 140h400" stroke="#c3ccd4" stroke-width="2"/><rect x="0" y="34" width="12" height="106" fill="#c3ccd4"/><rect x="388" y="34" width="12" height="106" fill="#c3ccd4"/><rect x="0" y="34" width="400" height="8" fill="#c3ccd4"/><rect x="132" y="34" width="6" height="106" fill="#c3ccd4"/><rect x="262" y="34" width="6" height="106" fill="#c3ccd4"/>
 <g transform="translate(286 150)"><rect x="0" y="0" width="34" height="40" rx="5" fill="#00a862"/><rect x="8" y="-10" width="18" height="12" rx="3" fill="none" stroke="#1d2733" stroke-width="2.4"/><path d="M8 6v28M26 6v28" stroke="#008a50" stroke-width="2"/><circle cx="6" cy="42" r="2.4" fill="#333"/><circle cx="28" cy="42" r="2.4" fill="#333"/></g>
 ${money('OT',86,152,.72)}${person(206,190,1,{skin:'#b97a52',hair:'#20160f',top:'#7a5aa8',bottom:'#2b3445',hs:'long',bag:'#f2c14e'})}${card(236,90,.9,'OT')}`});
}

window.SM_ART={frame,ridge,cloud,birds,water,city,pine,tree,palm,person,money,card,lg,rnd,f1,
 sets:{AU:[auSydney,stAU,auUluru,auMelb,auPerth],UK:[ukLondon,stUK,ukTower,ukStone],CA:[caToronto,stCA,caMoraine,caOttawa],NZ:[nzAuckland,stNZ,nzMilford,nzTekapo],IE:[ieMoher,stIE,ieDublin,ieCashel],US:[usNY,stUS,usGG,usCanyon],DE:[deBerlin,stDE,deCastle,deKoeln],OT:[otGlobe,stOT,otGrad]}};
})();
