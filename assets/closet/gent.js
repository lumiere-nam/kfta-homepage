// 남성복 전용: 맞춤 셔츠 · 커프스단추 · 넥타이 · 벨트 · 시계.
// fit.gent = {s:[무늬,깃,깃마무리,목높이,소매,앞여밈,주머니,단추], l:[커프스단추,금속], t:[무늬,색,매듭,타이바], b:[모양,가죽,금속], w:[모양,줄,금속]}
const gentNames={
 s:[
  ['무늬',['무지','헤링본','가는 줄','굵은 줄','체크','옥스퍼드']],
  ['깃',['세미 와이드','레귤러','와이드','컷어웨이','롱 포인트','라운드','차이나','윙']],
  ['깃 마무리',['기본','버튼다운','탭','핀','흰 깃·소매']],
  ['목높이',['단추 한 개','단추 두 개']],
  ['소매',['육각','사각','둥근','두 단추','커프스단추용','반소매']],
  ['앞여밈',['기본','봉제선 없이','단추 감추기']],
  ['주머니',['없음','오각','사각','다이아몬드']],
  ['단추',['흰 자개','갈색','검정','남색']]
 ],
 l:['원형','사각','막대','두 가지 색','매듭','시계 모양'],
 t:['없음','무지','사선 줄','물방울','잔무늬','체크','니트 타이','보타이'],
 b:['없음','기본 버클','판 버클','두 줄 고리','꼬임 가죽','스티치','멜빵','웨빙 벨트','촘촘한 꼬임','둥근 버클','사각 버클','검정 판 버클','클립 버클','막대 버클','사선 엠보','악어무늬','체크 벨트','테두리 배색','디링 벨트','웨스턴 버클'],
 w:['없음','둥근 정장 시계','사각 시계','메탈 시계','크로노그래프','다이버 시계','스마트워치','필드 워치','디지털 시계','은빛 크로노','블랙 골드 크로노','네이비 크로노','문페이즈','판다 크로노']
}
const gentButtons=['#fffaf0','#7a5236','#25232a','#27375c']
const gentMetals=[['실버','#c3c9d1'],['골드','#d0a14c'],['로즈 골드','#cf8d74'],['건메탈','#565b66']]
const gentLeathers=[['블랙','#222126'],['다크 브라운','#4b2f24'],['브라운','#7d4c2e'],['카멜','#b98246'],['버건디','#5f2331'],['네이비','#26344f'],['그레이','#84868c']]
const gentTies=[['남색','#1f2d4d'],['와인','#6b1f33'],['검정','#202026'],['은회색','#aeb4bd']]
const gentBase={s:[0,0,0,0,0,0,0,0],l:[0,0],t:[0,12,0,0],b:[0,0,0],w:[0,0,0]}
const gentOf=st=>({...gentBase,...st?.gent})
const tieHues=()=>[...types[fitTone].colors.slice(0,12),...gentTies]
function gentStart(kind,hue=13){
 if(kind==='suit')return {...structuredClone(gentBase),s:[0,0,0,0,4,0,0,0],t:[2,hue,0,1],b:[1,0,0],w:[1,0,0],j:suitBase.slice(),f:[0,0]}
 if(kind==='season0')return {...structuredClone(gentBase),b:[1,2,1],w:[7,2,0],f:[8,7]}
 return {...structuredClone(gentBase),w:[6,0,3]}
}
function validGent(g){
 const ok=(v,ns)=>Array.isArray(v)&&v.length===ns.length&&v.every((n,i)=>Number.isInteger(n)&&n>=0&&n<ns[i])
 const m=gentMetals.length,k=gentLeathers.length
 return g===undefined||!!g&&typeof g==='object'&&Object.keys(g).every(x=>'sltbwjfrp'.includes(x)&&x.length===1)&&
  validSuit(g.j)&&validShoe(g.f)&&validRing(g.r)&&validProp(g.p)&&ok(g.s,gentNames.s.map(v=>v[1].length))&&ok(g.l,[gentNames.l.length,m])&&ok(g.t,[gentNames.t.length,16,2,3])&&ok(g.b,[gentNames.b.length,k,m])&&ok(g.w,[gentNames.w.length,k,m])
}
const gp=(d,f,s='#241b2540',w=.8)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const gl=(d,s='#24182555',w=1,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${x}/>`
const gc=(x,y,r,f,s='#241b2560',w=.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`
const gm=s=>`<g transform="translate(320 0) scale(-1 1)">${s}</g>`
// 옷감 무늬. k는 무늬 크기.
function weaveDef(id,n,c,k){
 const ink='#22335a',sw=[
  [4,4,''],
  [8,8,`<path d="M0 8L4 0L8 8" fill="none" stroke="${ink}" stroke-opacity=".2" stroke-width="1.3"/>`],
  [6,6,`<path d="M3 0V6" stroke="${ink}" stroke-opacity=".5" stroke-width=".9"/>`],
  [14,14,`<path d="M0 0H6V14H0Z" fill="${ink}" fill-opacity=".34"/>`],
  [14,14,`<path d="M0 0H5V14H0ZM0 0H14V5H0Z" fill="${ink}" fill-opacity=".22"/>`],
  [4,4,`<path d="M0 0H2V2H0ZM2 2H4V4H2Z" fill="${ink}" fill-opacity=".13"/>`]
 ][n]
 return `<pattern id="${id}" width="${sw[0]}" height="${sw[1]}" patternUnits="userSpaceOnUse" patternTransform="scale(${k})"><path d="M0 0H${sw[0]}V${sw[1]}H0Z" fill="${c}"/>${sw[2]}</pattern>`
}
function tieDef(id,n,c,k){
 const pale='#fff8ea',v=[4,10,12,10,14,3][n-1]??4
 const art=['',`<path d="M0 0H3V10H0Z" fill="${pale}" fill-opacity=".8"/><path d="M4 0H5V10H4Z" fill="#14121c" fill-opacity=".35"/>`,
  `<circle cx="3" cy="3" r="1.5" fill="${pale}"/><circle cx="9" cy="9" r="1.5" fill="${pale}"/>`,
  `<path d="M5 2L7.4 5L5 8L2.6 5Z" fill="${pale}" fill-opacity=".85"/>`,
  `<path d="M0 0H4V14H0ZM0 0H14V4H0Z" fill="${pale}" fill-opacity=".32"/>`,
  `<path d="M0 0H3M0 1.5H3" stroke="#14121c" stroke-opacity=".3" stroke-width=".6"/>`][n-1]??''
 return `<pattern id="${id}" width="${v}" height="${v}" patternUnits="userSpaceOnUse" patternTransform="scale(${k})${n===2?' rotate(-38)':''}"><path d="M0 0H${v}V${v}H0Z" fill="${c}"/>${art}</pattern>`
}
// 넥타이: 매듭 윗변 가운데가 (0,0). len은 끝까지의 길이, w는 가장 넓은 폭의 반.
function tieArt(g,fill,len,w){
 const [n,,knot,clip]=g.t
 if(!n)return ''
 const u=w/12,a=(knot?8.5:6.2)*u,b=(knot?5:3.8)*u,h=(knot?13:14)*u
 if(n===7){
  const wing=`M0 ${2*u}C${-9*u} ${-7*u} ${-19*u} ${-8*u} ${-21*u} ${-4*u}V${13*u}C${-18*u} ${16*u} ${-9*u} ${13*u} 0 ${7*u}Z`
  const half=gp(wing,fill)+gl(`M${-4*u} ${3*u}L${-14*u} ${2*u}M${-4*u} ${6*u}L${-13*u} ${8*u}`,'#0b081540',.8*u)
  return half+`<g transform="scale(-1 1)">${half}</g>`+gp(`M${-4*u} 0H${4*u}V${9*u}H${-4*u}Z`,fill)
 }
 const end=n===6?`L${-w} ${len}H${w}`:`L${-w} ${len-w*1.1}L0 ${len}L${w} ${len-w*1.1}`
 let v=gp(`M${-b} ${h-1}${end}L${b} ${h-1}Z`,fill)+gp(`M${b*.1} ${h}${`L${w*.55} ${len-w*1.4}L${w*.98} ${len-w*1.15}`}L${b} ${h}Z`,'#0e0a1826','none')+
  gp(`M${-a} 0Q0 ${3*u} ${a} 0L${b} ${h}Q0 ${h+2*u} ${-b} ${h}Z`,fill)+gl(`M${-a*.5} ${3*u}Q0 ${8*u} ${b*.3} ${h-1}`,'#0b081540',.9*u)
 if(clip){const y=len*.52,m=gentMetals[clip-1][1];v+=gp(`M${-w*.62} ${y}H${w*.86}V${y+3.4*u}H${-w*.62}Z`,m,'#1b172488',.6*u)+gl(`M${-w*.5} ${y+1.1*u}H${w*.7}`,'#ffffffb0',.7*u)}
 return v
}
function linkArt(g,x,y,r){
 const [n,mi]=g.l,m=gentMetals[mi][1],k='#25232b',box=(w,h,f)=>gp(`M${x-w} ${y-h}H${x+w}V${y+h}H${x-w}Z`,f,'#1b172490',r*.09)
 return [()=>gc(x,y,r,m,'#1b172490',r*.09)+gc(x,y,r*.68,k),()=>box(r*.9,r*.9,m)+box(r*.6,r*.6,k),()=>box(r*1.35,r*.42,m)+gl(`M${x-r} ${y-r*.15}H${x+r}`,'#ffffffb0',r*.13),
  ()=>gc(x,y,r,m,'#1b172490',r*.09)+gp(`M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}Z`,k,'none'),
  ()=>[[-.45,-.4],[.45,-.4],[-.45,.4],[.45,.4],[0,0]].map(([a,b])=>gc(x+a*r,y+b*r,r*.52,m,'#1b172470',r*.09)).join(''),
  ()=>gc(x,y,r,m,'#1b172490',r*.09)+gc(x,y,r*.75,'#fffdf6')+gl(`M${x} ${y-r*.5}V${y}L${x+r*.35} ${y+r*.2}`,k,r*.13)][n]()
}
// 시계: 가운데가 (0,0), 줄은 위아래. r은 시계 알의 반지름.
function watchArt(g,r,wrap){
 const [n,li,mi]=g.w
 if(!n)return ''
 const m=gentMetals[mi][1],strap=n===3||n===5?m:gentLeathers[li][1],L=wrap??r*2.7,w=r*(n===6?.72:.6)
 if(n>8)return dressWatch(n,r,m,strap,L)
 let v=gp(`M${-w} ${-L}H${w}L${w*1.12} 0L${w} ${L}H${-w}L${-w*1.12} 0Z`,strap,'#17131f80',r*.06)
 if(n===3||n===5)for(let y=-L+r*.35;y<L;y+=r*.38)v+=gl(`M${-w} ${y}H${w}`,'#17131f66',r*.07)
 else if(n===7)v+=gl(`M0 ${-L}V${L}`,'#ffffff66',w*.5)
 else if(n!==6)v+=gl(`M${-w*.72} ${-L}V${L}M${w*.72} ${-L}V${L}`,'#ffffff66',r*.05,`stroke-dasharray="${r*.16} ${r*.14}"`)
 const hands=k=>gl(`M0 ${-r*.55}V0L${r*.38} ${r*.2}`,k,r*.1)
 const marks=(k,s=.72)=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,c=Math.cos(a),q=Math.sin(a);return gl(`M${c*r*s} ${q*r*s}L${c*r*(s-.12)} ${q*r*(s-.12)}`,k,r*.07)}).join('')
 if(n===2)return v+gp(`M${-r*.78} ${-r}H${r*.78}V${r}H${-r*.78}Z`,m,'#17131f90',r*.07)+gp(`M${-r*.56} ${-r*.76}H${r*.56}V${r*.76}H${-r*.56}Z`,'#fffaf0','none')+gl(`M0 ${-r*.66}V${-r*.5}M0 ${r*.66}V${r*.5}M${-r*.48} 0H${-r*.36}M${r*.48} 0H${r*.36}`,'#26222c',r*.08)+gl(`M0 ${-r*.42}V0L${r*.26} ${r*.16}`,'#26222c',r*.1)
 if(n===6)return v+`<rect x="${-r*.86}" y="${-r}" width="${r*1.72}" height="${r*2}" rx="${r*.42}" fill="${m}" stroke="#17131f90" stroke-width="${r*.07}"/><rect x="${-r*.7}" y="${-r*.84}" width="${r*1.4}" height="${r*1.68}" rx="${r*.3}" fill="#15161c"/>`+gc(0,-r*.1,r*.42,'none','#7ee0a0',r*.13)+gl(`M${-r*.35} ${r*.56}H${r*.35}`,'#fff',r*.12)
 if(n===8)return v+gp(`M${-r*.9} ${-r*.8}H${r*.9}V${r*.8}H${-r*.9}Z`,m,'#17131f90',r*.07)+gp(`M${-r*.68} ${-r*.46}H${r*.68}V${r*.46}H${-r*.68}Z`,'#b8c6ae','#17131f90',r*.05)+gl(`M${-r*.48} ${-r*.24}V${r*.24}M${-r*.2} ${-r*.24}H${r*.02}V${r*.24}M${r*.24} ${-r*.24}V0H${r*.46}V${r*.24}`,'#23262b',r*.1)
 const face=n===7?'#2f3a30':n===5?'#1c3557':n===4?'#22242b':'#fffdf6',ink=n===4||n===5||n===7?'#fff':'#26222c'
 v+=gp(`M${r*.94} ${-r*.14}H${r*1.16}V${r*.14}H${r*.94}Z`,m,'#17131f90',r*.05)+gc(0,0,r,m,'#17131f90',r*.07)
 if(n===5)v+=gc(0,0,r*.95,'#14233c','none',0)+marks('#fff',.93)
 v+=gc(0,0,r*(n===5?.68:.82),face,'#17131f40',r*.04)
 if(n===4)v+=[[-.36,0],[.36,0],[0,.38]].map(([a,b])=>gc(a*r,b*r,r*.2,'#f4f1ea','none',0)).join('')
 return v+(n===5?'':marks(ink))+hands(ink)
}
// 벨트: 허리 가운데가 (0,0). hw는 허리 폭의 반, h는 벨트 높이.
function beltArt(g,hw,h){
 const [n,li,mi]=g.b
 if(!n||n===6)return ''
 if(n>7)return moreBelt(n-8,g,hw,h)
 const c=gentLeathers[li][1],m=gentMetals[mi][1],q=h/2
 let v=gp(`M${-hw} ${-q}H${hw}V${q}H${-hw}Z`,c,'#17131f88',h*.05)
 if(n===4)for(let x=-hw+h*.2;x<hw;x+=h*.42)v+=gl(`M${x} ${-q}L${x+h*.4} ${q}M${x+h*.4} ${-q}L${x} ${q}`,'#ffffff3d',h*.09)
 else v+=gl(`M${-hw} ${-q*.6}H${hw}M${-hw} ${q*.6}H${hw}`,n===5?'#f2dfb9':'#ffffff38',h*(n===5?.1:.05),n===5?`stroke-dasharray="${h*.24} ${h*.18}"`:'')
 for(const x of [-.62,.62])v+=gp(`M${x*hw-h*.14} ${-q*1.25}h${h*.28}V${q*1.25}h${-h*.28}Z`,'#00000030','none')
 if(n===7)return v+gp(`M${-h*1.1} ${-q*1.15}H${h*1.1}V${q*1.15}H${-h*1.1}Z`,'#1f2024','#17131f90',h*.06)+gp(`M${-h*.2} ${-q*1.15}H${h*.2}V${q*1.15}H${-h*.2}Z`,m,'none')
 const ring=(x,w)=>`<rect x="${x-w}" y="${-q*1.3}" width="${w*2}" height="${q*2.6}" rx="${h*.16}" fill="none" stroke="#17131f70" stroke-width="${h*.3}"/><rect x="${x-w}" y="${-q*1.3}" width="${w*2}" height="${q*2.6}" rx="${h*.16}" fill="none" stroke="${m}" stroke-width="${h*.2}"/>`
 if(n===2)return v+gp(`M${-h*.95} ${-q*1.3}H${h*.95}V${q*1.3}H${-h*.95}Z`,m,'#17131f90',h*.06)+gl(`M${-h*.7} ${-q*.8}H${h*.7}`,'#ffffffa0',h*.1)
 if(n===3)return v+ring(-h*.25,h*.5)+ring(h*.3,h*.5)
 return v+ring(0,h*.68)+gl(`M${-h*.1} 0H${h*.68}`,m,h*.17)+gp(`M${h*1.15} ${-q*1.15}h${h*.36}V${q*1.15}h${-h*.36}Z`,c,'#17131f88',h*.05)
}
function braceArt(g){
 if(g.b[0]!==6)return ''
 const c=gentLeathers[g.b[1]][1],m=gentMetals[g.b[2]][1]
 const one=gp('M118 143L127 140L137 268L129 270Z',c)+gp('M126 190L134 189L135 199L127 200Z',m)+gp('M128 268H138V278H128Z',m)
 return one+gm(one)
}
// ── 인형이 입는 셔츠 ──
const dollCollar=[[142,167],[149,168],[134,162],[125,153],[150,181],[144,165],0,0]
function dollLeaves(g,col,tied){
 const [,n,fin]=g.s,white=fin===4?'#fffefa':col,btn=gentButtons[g.s[7]]
 const closed=tied||n>5||fin===2||fin===3,y=closed?146:160
 const both=v=>v+gm(v)
 if(n===6)return both(gp('M141 123Q147 139 160 143V153Q143 149 134 134Z',white))+gc(160,149,1.5,btn)
 const band=closed?both(gp('M141 123Q147 138 160 141V151Q143 147 134 133Z',white)):''
 if(n===7)return band+both(gp('M160 146L148 143L151 154Z',white))+(tied?'':gc(160,147,1.5,btn))
 const [x,q]=dollCollar[n],tip=n===5?`L${x+8} ${q-4}Q${x+1} ${q+5} ${x-7} ${q-5}`:`L${x} ${q}`
 let v=both(gp(`M142 122L160 ${y}${tip}L129 139Q133 128 142 122Z`,white)+gl(`M${x+2} ${q-4}L132 139`,'#24182530',.7))
 if(fin===1)v+=both(gc(x+.5,q-3,1.4,btn))
 if(fin===2)v+=gp('M150 156H170V160H150Z',white)
 if(fin===3)v+=gl('M148 157H172','#c79a45',2)+both(gc(148,157,1.6,'#e4bd6d'))
 return v
}
function dollCuff(g,col){
 const n=g.s[4],btn=gentButtons[g.s[7]],white=g.s[2]===4?'#fffefa':col
 if(n===5)return ''
 return gp(n===4?'M65 317L93 321L90 352L62 347Z':'M66 325L92 329L89 352L62 347Z',white)+(n===4?gl('M64 344L89 348','#24182555',.9)+linkArt(g,84,336,3.6):gc(85,338,1.5,btn)+(n===3?gc(84,344,1.5,btn):''))
}
function dollShirt(g,h){
 const {a,shirtBody,sleeved}=h,[,,,,cuff,front,pocket,bi]=g.s,btn=gentButtons[bi]
 return (sleeved?'':h.sleeve(a,cuff===5?1:0)+h.armPair(dollCuff(g,a)))+h.cloth('M100 150L143 131L160 160L177 131'+shirtBody,a)+
  h.duo(h.shade('M112 196L129 257L118 242Z'))+
  (front===1?gl('M160 160V276','#24182560',1):gl('M154 160V276M166 160V276','#24182540',.9))+(front===2?'':[172,193,214,235,256].map(y=>gc(160,y,1.9,btn)).join(''))+
  (pocket?gp(['','M178 184H203V208L190.500 214L178 208Z','M178 184H203V211H178Z','M178 184H203V206L197 212H184L178 206Z'][pocket],a,'#24182570',.9)+gl('M178 189H203','#24182550',.8):'')
}
function gentTie(st,g,id,a,b){
 const on=st.cut[0]===1
 return braceArt(g)+(on&&g.t[0]?`<g transform="translate(160 146)">${tieArt(g,`url(#${id}tie)`,g.t[0]===6?122:134,11)}</g>`:'')+(on?dollLeaves(g,a,!!g.t[0]):'')+suitVest(g,b)
}
function gentWatch(g,pose,side){
 if(!g.w[0])return ''
 const v=(p,r)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${r.toFixed(1)})">${watchArt(g,6.6,9)}</g>`
 if(pose===3)return gm(v([101,299],-50))
 if(pose===2)return v([77,354],98)
 const at=wristAt(pose,1)
 return at?gm(v(at.p,at.r)):''
}
// ── 펼쳐 놓은 셔츠: 깃과 소매를 가까이 보여 준다 ──
let gentSeq=0
function flatShirt(g,color,view='0 0 360 300',tie=true){
 const id='gx'+(++gentSeq),[weave,n,fin,high,cuff,front,pocket,bi]=g.s,f=`url(#${id}w)`,t=`url(#${id}t)`
 const edge='#1b1a2a55',stitch='stroke-dasharray="3 2.4"',white=fin===4?'#fffefa':f,btn=gentButtons[bi]
 const both=v=>v+`<g transform="translate(360 0) scale(-1 1)">${v}</g>`
 const button=(x,y,r=5)=>gc(x,y,r,btn,'#1b1a2a80',.9)+[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>gc(x+a*r*.28,y+b*r*.28,r*.13,'#1b1a2a99','none',0)).join('')
 const tied=tie&&g.t[0]>0,c=high?122:115
 let v=gp('M0 92Q70 84 126 56H234Q290 84 360 92V300H0Z',f,edge,1.2)+both(gl('M0 118Q70 108 122 78',edge,1,stitch))+gp('M0 92Q70 84 126 56L142 120L96 300H0Z','url(#'+id+'s)','none')
 v+=gp('M127 44Q180 12 233 44L224 92Q180 74 136 92Z',fin===4?'#f3f0e8':f,edge,1.2)+gp('M127 44Q180 12 233 44L224 92Q180 74 136 92Z','#1b1a2a2e','none')
 v+=front===1?gl('M180 118V300',edge,1.4):gp('M167 112H193V300H167Z',f,edge,1.1)+gl('M171 116V300M189 116V300',edge,.9,stitch)
 if(front!==2)v+=[158,206,254].map(y=>button(180,y)).join('')
 if(pocket)v+=gp(['','M226 176H284V226L255 240L226 226Z','M226 176H284V234H226Z','M226 176H284V222L270 236H240L226 222Z'][pocket],f,'#1b1a2a80',1.2)+gl('M226 187H284',edge,.9,stitch)
 const bandH=high?26:18
 v+=both(gp(`M130 50Q142 ${c-24} 181 ${c-bandH+6}V${c+8}Q140 ${c} 124 70Z`,white,edge,1.2))
 if(!tied)v+=high?button(180,c-11,3.8)+button(180,c+1,3.8):button(180,c-2,4.2)
 if(tied)v+=`<g transform="translate(180 ${c-13})">${tieArt(g,t,g.t[0]===6?168:188,19)}</g>`
 if(n===7)v+=both(gp(`M179 ${c-10}L148 ${c-17}L157 ${c+11}Z`,white,edge,1.2))
 else if(n!==6){
  const [x,y]=[[126,172],[142,176],[107,160],[88,140],[143,202],[136,168]][n]
  const tip=n===5?`L${x+18} ${y-12}Q${x+4} ${y+10} ${x-16} ${y-10}`:`L${x} ${y}`
  const leaf=`M130 38Q138 ${c-22} 178 ${c-9}${tip}Q111 92 130 38Z`
  v+=both(gp(leaf,white,'#1b1a2a88',1.3)+gp(leaf,'url(#'+id+'s)','none')+gl(n===5?`M170 ${c-3}L${x+14} ${y-15}`:`M172 ${c-3}L${x+3} ${y-8}`,edge,.9,stitch))
  if(fin===1)v+=both(button(x+4,y-10,3.6))
  if(fin===2)v+=gp(`M${x+16} ${c+14}H${344-x}V${c+22}H${x+16}Z`,white,'#1b1a2a88',1)+button(180,c+18,2.8)
  if(fin===3)v+=gl(`M${x+14} ${c+17}H${346-x}`,'#8a6425',5)+gl(`M${x+14} ${c+17}H${346-x}`,'#e0b45c',3.2)+both(gc(x+14,c+17,4,'#edca80'))
 }
 // 소매
 if(cuff===5)v+=`<g transform="translate(0 6)">`+gp('M-4 196L92 184L108 262L-4 288Z','#0d0c1840','none')+gp('M-4 190L92 178L106 254L-4 280Z',f,'#1b1a2a88',1.3)+gl('M78 181L92 257',edge,1,stitch)+'</g>'
 else{
  const corner=['V28L70 40','V40','V26Q78 40 64 40','V28L70 40','V40'][cuff],h=button
  v+=`<g transform="translate(76 204) rotate(-7)">`+gp('M-96 10L2 -6L90 0V88L2 90L-96 84Z','#0d0c1838','none')+gp('M-100 4Q-40 2 4 -5V79Q-40 74 -100 82Z',f,'#1b1a2a70',1.2)+gl('M-60 40H2M-60 40V52',edge,1.1)+(cuff===4?'':h(-28,46,4))+
   gp('M0 34H84V80H0Z',white,'#1b1a2a88',1.2)+gp(`M0 -6H82${corner}H0Z`,white,'#1b1a2a88',1.3)+gl('M5 -1H77M5 75H79',edge,.9,stitch)+
   (cuff===4?gl('M74 -6V40M77 40V80','#1b1a2a40',2)+linkArt(g,58,38,11):cuff===3?h(56,14)+h(56,56)+h(26,14)+h(26,56):h(56,16)+h(56,57))+'</g>'
 }
 return `<svg class="flatShirt" xmlns="http://www.w3.org/2000/svg" viewBox="${view}" role="img" aria-label="셔츠 자세히"><defs>${weaveDef(id+'w',weave,color,1)}${tied?tieDef(id+'t',g.t[0],tieHues()[g.t[1]][1],1.5):''}<linearGradient id="${id}s"><stop stop-color="#1b1a2a" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#1b1a2a" stop-opacity=".07"/></linearGradient></defs><path d="M0 0H360V300H0Z" fill="#17423c"/>${v}</svg>`
}
// ── 고르기 화면 ──
let gentTab=1
const gentOrder=[1,2,4,8,0,3,5,6,7]
const gentTitle=i=>i===8?'커프스단추':gentNames.s[i][0]
const gentCrop=['0 90 200 167','62 20 236 190','62 20 236 190','110 40 140 112','58 184 122 102','100 90 170 142','196 150 118 98','140 130 84 70']
function setGent(key,i,v){
 const g=structuredClone(gentOf(fit))
 g[key][i]=v
 if(key==='s'||key==='l'||key==='t'&&(i>0||v)){
  fit.cut[0]=1
  if(fit.cut[1])hideCoat=!(key==='t'&&[1,2,5,14,19,20].includes(fit.cut[1]))
 }
 if(key==='s'&&i===2&&v&&v<4&&g.s[1]>4)g.s[1]=0   // 버튼다운·탭·핀은 뾰족한 깃에만 단다
 if(key==='s'&&i===1&&v>4&&g.s[2]&&g.s[2]<4)g.s[2]=0
 if(key==='l')g.s[4]=4
 if(key==='t'&&(i>0||v)){
  if(!g.t[0])g.t[0]=1
  if(g.s[1]===6)g.s[1]=0
  if(fit.cut[4]===3)fit.cut[4]=0
  if([2,6].includes(fit.extras?.[4]?.[0]))fit.extras[4][0]=0
 }
 if('bw'.includes(key)&&i&&!g[key][0])g[key][0]=1
 fit.gent=g;refreshFit()
}
function gentShirtColor(i){
 if(fit.legacy)fit.legacy[0]=null
 fit.hues[0]=i;fit.cut[0]=1
 if(fit.cut[1])hideCoat=true
 refreshFit()
}
function gentSub(i){gentTab=i;refreshFit()}
const gentCard=(on,cmd,art,name)=>`<button aria-pressed="${on}" onclick="${cmd}">${art}<span>${name}</span></button>`
const gentDots=(list,on,key,i)=>`<div class="paletteDots">${list.map(([n,c],k)=>`<button aria-label="${n}" title="${n}" style="background:${c}" aria-pressed="${on===k}" onclick="setGent('${key}',${i},${k})"></button>`).join('')}</div>`
const gentRow=(label,list,on,key,i)=>`<div class="gentRow"><b>${label}</b><div class="pills">${list.map((n,k)=>`<button aria-pressed="${on===k}" onclick="setGent('${key}',${i},${k})">${n}</button>`).join('')}</div></div>`
const box=(v,view)=>`<svg viewBox="${view}" aria-hidden="true">${v}</svg>`
function tieIcon(g,n){
 const id='gi'+(++gentSeq),st={...g,t:[n,g.t[1],g.t[2],g.t[3]]}
 return `<svg viewBox="${n===7?'-28 -24 56 56':'-26 -6 52 122'}" aria-hidden="true"><defs>${tieDef(id,n,tieHues()[g.t[1]][1],1)}</defs>${tieArt(st,`url(#${id})`,110,13)}</svg>`
}
const beltIcon=(g,n)=>n===6?box(braceArt({...g,b:[6,g.b[1],g.b[2]]}),'92 134 136 150'):box(beltArt({...g,b:[n,g.b[1],g.b[2]]},46,17),'-46 -24 92 48')
const watchIcon=(g,n)=>box(watchArt({...g,w:[n,g.w[1],g.w[2]]},15,36),'-34 -38 68 76')
function gentIcon(i){
 const g=gentOf(fit)
 if(i===12)return flatShirt({...gentBase,s:[0,0,0,0,0,0,0,0]},'#a9c6ee','62 14 236 200',false)
 if(i===16)return uniqueArt({...fit,pose:0,deco:undefined,cut:[1,1,17,12,0,fit.cut[5]],gent:gentStart('suit')},'84 108 152 150',-1,'menu16')
 if(i===18)return box(propArt(2,'#c33'),'-28 -16 56 34')
 if(i===17)return shoeSvg(g.f??[0,1])
 if(i===13)return tieIcon({...g,t:[2,g.t[0]?g.t[1]:12,0,0]},2)
 return i===14?beltIcon(g.b[0]?g:gentBase,g.b[0]||1):watchIcon(g.w[0]?g:gentBase,g.w[0]||1)
}
function gentPanel(){
 if(category===16)return suitPanel()
 if(category===17)return shoePanel()
 if(category===18)return propPanel()
 const g=gentOf(fit),none=icon('cross')
 if(category===12){
  const color=types[fitTone].colors[fit.hues[0]][1],i=gentTab
  const items=i===8?gentNames.l.map((n,k)=>gentCard(g.s[4]===4&&g.l[0]===k,`setGent('l',0,${k})`,box(linkArt({...g,l:[k,g.l[1]]},0,0,13),'-20 -18 40 36'),n))
   :gentNames.s[i][1].map((n,k)=>{const s=g.s.slice();s[i]=k;if(i===2&&s[1]>4)s[1]=0;return gentCard(g.s[i]===k,`setGent('s',${i},${k})`,flatShirt({...g,s},color,gentCrop[i],false),n)})
  return `<div class="flatBox">${flatShirt(g,color)}</div>${fit.cut[0]===1?'':'<p class="gentHint">아래에서 고르면 이 셔츠로 갈아입어요.</p>'}
  <div class="fcolors">${types[fitTone].colors.map(([n,v],k)=>`<button aria-label="셔츠 색 ${n}" title="${n}" aria-pressed="${fit.hues[0]===k}" style="background:${v}" onclick="gentShirtColor(${k})"></button>`).join('')}</div>
  <div class="gentSubs">${gentOrder.map(k=>`<button aria-pressed="${k===i}" onclick="gentSub(${k})">${gentTitle(k)}</button>`).join('')}</div>
  ${i===8?gentDots(gentMetals,g.l[1],'l',1):''}<div class="dcuts details shirtParts">${items.join('')}</div>`
 }
 if(category===13)return gentDots(tieHues(),g.t[1],'t',1)+`<div class="dcuts details tall">${gentNames.t.map((n,k)=>gentCard(g.t[0]===k,`setGent('t',0,${k})`,k?tieIcon(g,k):none,n)).join('')}</div>`+
  (g.t[0]&&g.t[0]<7?gentRow('매듭',['기본','넓게 (윈저)'],g.t[2],'t',2)+gentRow('타이바',['없음','실버','골드'],g.t[3],'t',3):'')
 const b=category===14,key=b?'b':'w'
 return `<div class="gentRow"><b>${b?'가죽 색':'시곗줄 색'}</b></div>`+gentDots(gentLeathers,g[key][1],key,1)+`<div class="gentRow"><b>${b?'버클 색':'시계 금속 색'}</b></div>`+gentDots(gentMetals,g[key][2],key,2)+
  `<div class="dcuts details">${(b?beltOrder:[0,1,9,10,11,13,12,2,3,4,5,7,6,8]).map(k=>gentCard(g[key][0]===k,b?`setGent('b',0,${k})`:`pickWatch(${k})`,k?b?beltIcon(g,k):watchIcon(dressWatches[k]&&g.w[0]!==k?{...g,w:[k,dressWatches[k][3],dressWatches[k][4]]}:g,k):none,gentNames[key][k])).join('')}</div>`+(b?'':ringRow())
}
// 고른 것을 말로 적는다(자료 모으기·스타일북용).
function gentWords(st){
 if(!st.gent)return []
 const g=gentOf(st),out=[]
 if(st.cut[0]===1)out.push('셔츠 '+[g.s[1],g.s[2],g.s[4],g.s[0]].map((v,i)=>gentNames.s[[1,2,4,0][i]][1][v]).join('/'))
 if(st.cut[0]===1&&g.s[4]===4)out.push('커프스단추 '+gentNames.l[g.l[0]])
 if(st.cut[0]===1&&g.t[0])out.push('넥타이 '+gentNames.t[g.t[0]])
 if(g.j&&(st.cut[1]===1||st.cut[2]===17))out.push('정장 '+[suitHues()[g.j[0]][0],...[1,2,3,6].map(i=>suitNames[i][1][g.j[i]])].join('/')+(g.j[5]?'/조끼':''))
 if(g.b[0])out.push('벨트 '+gentNames.b[g.b[0]])
 if(g.f&&st.cut[3]===12)out.push('구두 '+shoeNames[g.f[0]]+'/'+gentLeathers[g.f[1]][0])
 if(g.p?.[0])out.push('운동 소품 '+propNames[g.p[0]])
 if(g.r?.[0])out.push(ringNames[g.r[0]])
 if(g.w[0])out.push('시계 '+gentNames.w[g.w[0]])
 return out
}

// ══ 맞춤정장 ══ fit.gent.j = 아래 순서의 번호
const suitNames=[
 ['원단 색',[]],['무늬',['무지','핀 스트라이프','글렌 체크','윈도페인','헤링본']],['라펠',['노치','피크','숄']],
 ['앞여밈',['단추 두 개','단추 세 개','더블']],['주머니',['덮개','덮개 없이','겉주머니','티켓 포켓']],['조끼',['없음','있음']],
 ['바지통',['일자','넓게','좁게']],['바지 주름',['없음','한 줄','두 줄']],['바지 밑단',['기본','접어 올림']],
 ['포켓치프',['없음','흰색 반듯하게','넥타이 색','흰색 자연스럽게']],['단추',['같은 색','금장']],['바지 색',['한 벌로','따로']]
]
const suitCloths=[['네이비','#232f4b'],['차콜','#3b3e45'],['그레이','#7d828a'],['브라운','#5b4435'],['블랙','#1f2024'],['베이지','#b9a483']]
const suitHues=()=>[...types[fitTone].colors.slice(0,12),...suitCloths]
const suitBase=[12,0,0,0,0,0,0,1,0,1,0,0]
const validSuit=j=>j===undefined||Array.isArray(j)&&j.length===12&&j.every((v,i)=>Number.isInteger(v)&&v>=0&&v<(i?suitNames[i][1].length:18))
// 내 팔레트에서 바라는 색과 가장 가까운 색을 찾는다.
function nearHue(hex){
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),t=rgb(hex)
 let best=0,far=1e9
 types[fitTone].colors.slice(0,12).forEach(([,c],i)=>{const q=rgb(c),d=q.reduce((n,v,k)=>n+(v-t[k])**2,0)+3*((q[0]-q[1]-t[0]+t[1])**2+(q[1]-q[2]-t[1]+t[2])**2);if(d<far){far=d;best=i}})
 return best
}
function suitDef(id,n,c){
 const light=[1,3,5].reduce((s,i)=>s+parseInt(c.slice(i,i+2),16),0)>400,ink=light?'#1b1a2a':'#ffffff'
 const v=[[4,''],[7,`<path d="M3 0V7" stroke="${ink}" stroke-opacity=".36" stroke-width=".7"/>`],
  [16,`<path d="M0 1H16M0 4H16M0 7H16M1 0V16M4 0V16M7 0V16" stroke="${ink}" stroke-opacity=".2" stroke-width="1"/><path d="M11.500 0V16M0 11.500H16" stroke="${ink}" stroke-opacity=".12" stroke-width=".8"/>`],
  [20,`<path d="M0 .6H20M.6 0V20" stroke="${ink}" stroke-opacity=".4" stroke-width=".9"/>`],
  [6,`<path d="M0 6L3 0L6 6" fill="none" stroke="${ink}" stroke-opacity=".17" stroke-width="1"/>`]][n]
 return `<pattern id="${id}" width="${v[0]}" height="${v[0]}" patternUnits="userSpaceOnUse"><path d="M0 0H${v[0]}V${v[0]}H0Z" fill="${c}"/>${v[1]}</pattern>`
}
function suitCoat(g,h){
 const j=g.j,f=h.b,[,,lapel,close,pocket,,,,,square,button]=j,S=[236,212,232][close],line='#0c0b1466'
 const btn=(x,y)=>gc(x,y,2.7,button?'#cf9f4a':suitHues()[j[0]][1],'#0c0b14aa',.8)+gc(x,y,1.1,'#00000040','none',0)
 const half=h.cloth(`M140 127L93 146L105 218L101 262L91 350Q128 361 ${close===2?'161 355':'150 351Q162 338 161 '+(S+30)}L160 ${S}Z`,f)+gl('M121 176Q117 250 112 348','#0c0b142e',1)
 const collar=gp('M141 123L119 146L125 158L131 160L148 146Z',f,line,.9)
 const lap=[`M148 146L131 160L111 164L160 ${S}L156 172Z`,`M148 146L130 158L103 148L113 171L160 ${S}L156 172Z`,`M141 123Q110 150 121 184L160 ${S}L156 172L148 146Z`][lapel]
 const lapels=gp(lap,f,line,1)+gp(lap,'#ffffff12','none')
 let v=h.sleeve(f,0)+h.duo(half+(lapel===2?'':collar)+lapels)
 if(close===2)v+=h.cloth(`M160 ${S}L186 ${S+4}L188 354Q172 358 159 356Z`,f)+[[133,206],[187,206],[138,240],[182,240],[138,268],[182,268]].map(([x,y])=>btn(x,y)).join('')
 else v+=gl(`M160 ${S}V${S+30}`,line,1.1)+Array.from({length:close?3:2},(_,i)=>btn(159,S+3+i*24)).join('')
 const y=close===2?288:280,flap=(x,y,w=30)=>gp(`M${x} ${y}h${w}l1 10h${-w-1}Z`,f,line,1)
 v+=pocket===2?h.duo(gp(`M104 ${y-6}H138V${y+38}H103Z`,f,line,1)+gl(`M104 ${y}H138`,line,.9)):pocket===1?h.duo(gl(`M105 ${y}H138`,'#0c0b1499',1.8)):h.duo(flap(106,y))+(pocket===3?flap(108,y-18,25):'')
 if(square){
  const c=square===2?tieHues()[g.t[1]][1]:'#fffdf7'
  v+=gp(square===1?'M187 193L206 189V197L187 201Z':'M186 200Q185 188 192 191Q195 182 199 189Q207 184 207 196L206 200Z',c,line,.8)
 }
 return v+gp('M185 199L208 194L208 200L186 205Z',f,line,1)
}
function suitVest(g,f){
 if(!g.j?.[5])return ''
 return gm(gp('M136 134L113 147Q121 180 107 200L105 284L143 296L160 283V206Z',f,'#0c0b1470',1))+gp('M136 134L113 147Q121 180 107 200L105 284L143 296L160 283V206Z',f,'#0c0b1470',1)+
  [212,228,244,260,275].map(y=>gc(160,y,2.2,suitHues()[g.j[0]][1],'#0c0b14aa',.8)).join('')+gl('M114 262H136M184 262H206','#0c0b1488',1.4)
}
function suitPants(g,h){
 const [,,,,,,wide,pleat,cuff]=g.j,f=h.c
 const leg=['M160 277H104Q94 320 100 450L103 653Q123 659 147 653L160 351Z','M160 277H104Q84 330 89 460L82 655Q118 663 153 655L160 351Z','M160 277H104Q97 320 107 460L112 652Q126 656 144 652L160 351Z'][wide]
 const [x1,x2]=[[103,147],[82,153],[112,144]][wide],mid=(x1+x2)/2
 return h.duo(h.cloth(leg,f)+gl(`M127 ${pleat?300:312}Q125 470 ${mid} 648`,'#0c0b1440',1.1)+(pleat?gl('M127 295L125 338','#0c0b1488',1.5):'')+(pleat===2?gl('M116 295L113 328','#0c0b1488',1.5):'')+gl('M107 296L101 326','#0c0b1455',1.1)+
  (cuff?gp(`M${x1-1} 637Q${mid} 643 ${x2+1} 637L${x2+1} 654Q${mid} 660 ${x1-1} 654Z`,f,'#0c0b1470',1):''))
}
// ══ 남성 이미지 여섯 가지 ══ [이름,설명,[상의,겉옷,하의,신발,소품],[바라는 색 다섯],맞춤,소품]
const menMoods=[
 ['클래식 · 테일러드','격식과 신뢰감',[1,1,17,12,0],['#ffffff','#232f4b','#232f4b','#2a1d18','#6b1f33'],{s:[0,0,0,0,4,0,0,0],l:[0,0],t:[2,13,0,1],b:[1,1,0],w:[1,1,0],f:[0,1],j:[12,0,1,0,0,0,0,1,0,1,0,0]},{5:[11,16,100]},'가죽 줄 시계 · 실크 넥타이와 타이바 · 흰 포켓치프 · 커프스단추 · 서류가방'],
 ['클린 캐주얼 · 폴로','산뜻하고 편안한',[25,0,17,12,0],['#26365c','#f2f1ec','#cdb58a','#f2f1ec','#a02533'],{...gentBase,b:[4,3,1],w:[7,2,0],f:[8,7]},{3:[1,'#26365c',100]},'폴로 셔츠와 치노 팬츠 · 볼캡 · 꼬임 벨트 · 천 줄 시계 · 흰 가죽 스니커즈'],
 ['미니멀 · 컨템포러리','덜어 낸 세련미',[2,20,17,12,0],['#f2efe9','#8d8780','#9a9ca0','#25232a','#8d8780'],{...gentBase,w:[3,0,0],r:[3,0],b:[2,0,0],f:[6,0],j:[14,0,0,0,0,0,1,1,0,0,0,1]},{2:[3,16,100],5:[1,16,100]},'숫자 없는 은색 시계 · 은 뱅글과 반지 · 사각 안경 · 장식 없는 토트백'],
 ['아메카지 · 워크웨어','편안하고 튼튼한',[1,11,18,12,0],['#e9d9b8','#66683f','#2f4a70','#6a4326','#a8743c'],{s:[4,1,1,0,0,0,1,1],l:[0,1],t:[0,12,0,0],b:[5,3,1],w:[7,2,3],f:[7,2]},{3:[5,'#8a3b2a',100],4:[7,'#a02533',100],5:[13,16,100]},'필드 워치 · 굵은 스티치 벨트 · 네커치프 · 짧은 비니 · 메신저백'],
 ['프레피 · 아이비','단정하고 경쾌한',[1,1,17,12,0],['#eaf1fb','#232f4b','#cdb58a','#5b3425','#a02533'],{s:[5,1,1,0,0,0,1,0],l:[0,1],t:[2,13,0,0],b:[4,2,1],w:[2,2,1],f:[4,2],j:[12,0,0,0,2,0,0,0,1,0,1,1]},{2:[2,'#5b3a24',100],5:[13,16,100]},'사선 줄 넥타이 · 갈색 뿔테 안경 · 금색 시계 · 꼬임 벨트 · 가죽 크로스백'],
 ['스트릿 · 고프코어','활동적이고 개성 있는',[22,21,10,8,0],['#8a8d92','#e8622c','#3a3c40','#2b2d33','#e8622c'],{...gentBase,w:[8,0,3],b:[7,0,3]},{1:[4,13,100],2:[10,16,100],3:[7,16,100],5:[12,16,100]},'디지털 시계 · 굵은 체인 목걸이 · 버킷햇 · 날렵한 선글라스 · 슬링백']
]
function menMood(i){
 const [,,cut,want,gent,extra]=moodList()[i]
 return {...fit,legacy:undefined,deco:undefined,print:0,cut:cut.concat(fit.cut[5]),hues:want.map(nearHue),gent:structuredClone(gent),
  extras:Object.fromEntries([0,1,2,3,4,5].map(k=>{const e=extra[k];return [k,e?[e[0],typeof e[1]==='string'?nearHue(e[1]):e[1],e[2]]:[0,k?16:12,100]]}))}
}
function wearMood(i){fit=menMood(i);hideCoat=false;shut=false;bust=false;refreshFit()}
const sameGent=(a,b)=>a.cut.slice(0,5).join()===b.cut.slice(0,5).join()&&a.hues.join()===b.hues.join()&&JSON.stringify(gentOf(a))===JSON.stringify(gentOf(b))
function moodCards(){
 return '<h3 class="lookKind">'+(sporty()?'종목별 스타일링':'패션 이미지별 스타일링')+'</h3><div class="sets moods">'+moodList().map(([name,note],i)=>{const f=menMood(i);return `<button aria-pressed="${sameGent(f,fit)&&!hideCoat}" onclick="wearMood(${i})">${uniqueArt(f,'20 0 280 708',-1,'mood'+i)}<b>${name}</b><span>${note}</span></button>`}).join('')+'</div>'+moodList().map((m,i)=>sameGent(menMood(i),fit)&&!hideCoat?`<p class="moodNote"><b>${m[0]}</b>${m[6]}</p>`:'').join('')
}
// 요즘 남성이 주로 입는 것만 보여 준다. 이미 입고 있는 것은 계속 보인다.
const menPicks={
 0:[1,25,26,27,18,17,19,23,2,20,22,7,21,12,0,24,16],1:[0,1,20,19,18,21,14,11,6,16,22,7],2:[17,16,18,0,1,13,10,19,3,2],3:[12,3,11,0,10,8,9,2],5:[3,6,7,8,9,10,11]
}
const menPieces=[[0,1,2,3],[0,1,4,6,9],[0,1,2,3,5,7,8,9,10,6],[0,1,5,7,11,4,2,9,10],[0,1,3,7],[0,11,1,13,12,3,7,8,10]]
let suitTab=2
const suitOrder=[0,1,2,3,4,5,9,10,6,7,8]
function setSuit(i,v){
 const g=structuredClone(gentOf(fit));g.j??=suitBase.slice()
 g.j[i]=v
 if(i>5&&i<9)fit.cut[2]=17
 else{
  if(i!==5||!fit.cut[1])fit.cut[1]=1
  hideCoat=i===5&&v===1
  if(!g.j[11])fit.cut[2]=17
  if(![1,2,18,19,23,25].includes(fit.cut[0]))fit.cut[0]=1
 }
 if(i===11)fit.cut[2]=17
 fit.gent=g;refreshFit()
}
function suitSub(i){suitTab=i;refreshFit()}
function suitPanel(){
 const g=structuredClone(gentOf(fit)),worn=!!fit.gent?.j;g.j??=suitBase.slice()
 const i=suitTab,state=(k,v)=>{const q=structuredClone(g);q.j[k]=v;return {...fit,pose:0,deco:undefined,gent:q,cut:[[1,2,18,19,23].includes(fit.cut[0])?fit.cut[0]:1,k===5&&v?0:1,17,...fit.cut.slice(3)]}}
 const crop=['60 110 200 260','96 130 128 130','84 110 152 140','84 130 152 170','90 230 140 100','84 110 152 200','60 270 200 410','84 274 152 90','66 560 188 130','168 170 56 50','124 200 72 70'][i]
 const dots=k=>`<div class="paletteDots">${suitHues().map(([n,c],v)=>`<button aria-label="${n}" title="${n}" style="background:${c}" aria-pressed="${worn&&g.j[k]===v}" onclick="setSuit(${k},${v})"></button>`).join('')}</div>`
 return (worn?'':`<button class="go suitGo" onclick="setSuit(0,12)">맞춤정장 입어 보기</button>`)+
 `<div class="gentSubs">${suitOrder.map(k=>`<button aria-pressed="${k===i}" onclick="suitSub(${k})">${suitNames[k][0]}</button>`).join('')}</div>`+
 (i===0?dots(0)+`<p class="gentHint">앞의 열두 색은 내 팔레트, 뒤의 여섯 색은 정장 기본색이에요.</p>`+`<div class="gentRow"><b>바지 색</b><div class="pills">${suitNames[11][1].map((n,k)=>`<button aria-pressed="${g.j[11]===k}" onclick="setSuit(11,${k})">${n}</button>`).join('')}</div></div>`+(g.j[11]?`<div class="fcolors">${types[fitTone].colors.map(([n,v],k)=>`<button aria-label="바지 색 ${n}" title="${n}" aria-pressed="${fit.hues[2]===k}" style="background:${v}" onclick="fit.hues[2]=${k};if(fit.legacy)fit.legacy[2]=null;refreshFit()"></button>`).join('')}</div>`:'')
 :`<div class="dcuts details shirtParts">${suitNames[i][1].map((n,k)=>gentCard(worn&&g.j[i]===k,`setSuit(${i},${k})`,uniqueArt(state(i,k),crop,-1,'suit'+i+'n'+k),n)).join('')}</div>`)
}

// ══ 구두 ══ fit.gent.f = [모양,가죽]. 코가 왼쪽인 옆모습 하나로 인형과 크게 보기를 함께 그린다.
gentLeathers.push(['화이트','#f3f0e9'],['베이지 스웨이드','#c3a37e'])
const shoeNames=['스트레이트 팁','더비','윙팁','더블 몽크 스트랩','페니 로퍼','태슬 로퍼','첼시 부츠','워크 부츠','가죽 스니커즈']
const shoeNotes=['가장 격식 있는 기본 정장 구두','정장에도 평소에도 두루 신는 구두','구멍 장식이 멋스러운 구두','끈 대신 버클로 여미는 구두','끈 없이 편하게 신는 구두','술 장식을 단 멋스러운 로퍼','발목까지 오는 매끈한 부츠','끈으로 묶는 튼튼한 부츠','정장을 편안하게 풀어 주는 운동화']
const validShoe=f=>f===undefined||Array.isArray(f)&&f.length===2&&[shoeNames.length,gentLeathers.length].every((n,i)=>Number.isInteger(f[i])&&f[i]>=0&&f[i]<n)
function shoeArt(f){
 const [n,li]=f,c=gentLeathers[li][1],m='#c9a04e',dark=li!==7,ink=dark?'#ffffff':'#241c1a',seam=(d,w=1.1,o='66')=>gl(d,ink+o,w),deep=(d,w=1.2)=>gl(d,'#0c080866',w)
 const boot=n===6||n===7,sneak=n===8
 const body=boot?'M2 35Q-1 25 14 21Q34 16 46 5Q53 -6 52 -33H94Q93 -8 98 35Z':n===4||n===5?'M2 35Q-1 25 13 22Q32 19 44 10L52 6Q66 14 78 3Q88 -3 95 0Q99 14 98 35Z':'M2 35Q-1 25 14 22Q34 18 45 8L57 -2Q67 5 77 0Q88 -4 95 -2Q99 13 98 35Z'
 let v=gp(body,c,'#0c080880',1.2)+gp('M8 28Q12 24 22 23Q34 21 44 13Q34 27 8 28Z','#ffffff'+(li===8?'14':'3a'),'none')+gp('M80 2Q90 -2 95 0Q99 14 98 35H84Q88 16 80 2Z','#0000001c','none')
 const holes=pts=>pts.map(([x,y])=>gc(x,y,.9,'#0c0808','none',0)).join('')
 const lace=(x,y,k)=>Array.from({length:k},(_,i)=>gl(`M${x+i*4.6} ${y-i*3.9}l8 4.500`,sneak||li===7?'#8d867c':'#1a1414',1.9)).join('')
 if(n===0)v+=deep('M23 21Q30 28 27 37')+seam('M25 21Q32 28 29 37',.7)+deep('M52 5Q48 22 62 36')+lace(45,9,3)
 if(n===1)v+=gp('M41 13L57 -2Q67 4 75 2Q74 20 55 27Q46 24 41 13Z',c,'#0c080890',1.2)+seam('M44 14Q48 22 55 24.500Q71 18 72 5',.8)+lace(46,10,3)
 if(n===2)v+=deep('M35 17Q34 25 24 24Q34 28 50 36')+holes([[34,20],[32,24],[28,26],[34,28],[39,30.5],[44,33]])+holes([[10,29],[13,27],[13,31],[16,29]])+deep('M54 4Q52 20 66 36')+holes([[56,12],[57,18],[60,24],[64,30]])+lace(46,9,3)
 if(n===3)v+=['M42 14L60 25L64 19L47 8Z','M52 5L70 17L74 11L57 0Z'].map((d,i)=>gp(d,c,'#0c0808a0',1.2)+`<rect x="${58+i*10}" y="${17-i*8}" width="6.500" height="7" rx="1" transform="rotate(33 ${61+i*10} ${20-i*8})" fill="none" stroke="${m}" stroke-width="1.8"/>`).join('')+deep('M23 21Q30 28 27 37')
 if(n===4||n===5)v+=deep('M11 24Q22 17 38 18Q50 17 55 7')+(n===4?gp('M36 12L47 6Q52 20 58 36H46Q44 22 36 12Z',c,'#0c0808a0',1.2)+gp('M43 16L48 14L50 19L45 21Z','#0c080899','none'):gl('M42 12Q50 15 54 8',c,2.4)+deep('M42 13Q50 16.500 55 9',.8)+['M44 13L36 24L41 26L46 15Z','M48 14L46 27L51.500 27L51 13Z'].map(d=>gp(d,c,'#0c0808a0',1)).join('')+seam('M39 18L38 25M42 19L40 26M47.500 19L47 27M50 19L50 27',.8))
 if(n===6)v+=gp('M62 -31H80Q80 -8 71 8Q62 -8 62 -31Z','#1c181c','#0c0808a0',1)+Array.from({length:5},(_,i)=>gl(`M${65+i*3} -29L${68+i*1.300} 0`,'#ffffff30',.8)).join('')+gp('M90 -33h5v-7h-5Z',c,'#0c080890',.9)
 if(n===7)v+=deep('M24 20Q32 27 29 36')+deep('M54 2Q50 20 64 36')+Array.from({length:6},(_,i)=>gl(i<2?`M${44+i*4.500} ${9-i*4}l9 4`:`M51 ${-2-(i-2)*8}l10 3`,'#d9b98a',2)).join('')+deep('M52 -26H94')
 if(sneak)v+=lace(44,10,4)+seam('M22 22Q29 28 27 36',1)+gp('M84 -1Q94 -4 95 0L97 12Q89 14 85 11Z',dark?'#ffffff40':'#26344f','none')
 v+=sneak?gp('M0 33Q50 38 99 32Q102 38 99 45H5Q-3 43 0 33Z','#f7f4ee','#0c080870',1)+gl('M2 38Q50 42 99 37','#c9c2b6',.9):gp(`M0 34Q50 38 99 34V46H74V${n===7?46:41}H6Q-2 40 0 34Z`,n===7?'#7a5a3c':'#1f1916','#0c080890',.8)+gl('M3 36.500Q50 40 97 36.500',n===7?'#e6cf9e':'#d8b98455',.8)
 return v
}
const dollShoe=f=>`<g transform="translate(67 649.5) scale(.73)">${shoeArt(f)}</g>`
const shoeSvg=(f,label='')=>`<svg viewBox="-8 -44 116 96" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${shoeArt(f)}</svg>`
function setShoe(i,v){
 const g=structuredClone(gentOf(fit));g.f??=[0,1];g.f[i]=v
 fit.cut[3]=12;fit.gent=g;refreshFit()
}
function matchBelt(){
 const g=structuredClone(gentOf(fit));g.f??=[0,1]
 g.b[1]=g.f[1];if(!g.b[0])g.b[0]=1
 fit.gent=g;refreshFit()
}
function shoePanel(){
 const g=gentOf(fit),f=g.f??[0,1],on=fit.cut[3]===12
 return `<div class="shoeBox">${shoeSvg(f,shoeNames[f[0]])}<b>${shoeNames[f[0]]}</b><span>${shoeNotes[f[0]]}</span></div>
 <div class="paletteDots">${gentLeathers.map(([n,c],k)=>`<button aria-label="${n}" title="${n}" style="background:${c}" aria-pressed="${on&&f[1]===k}" onclick="setShoe(1,${k})"></button>`).join('')}</div>
 <button class="suitGo matchBelt" onclick="matchBelt()">${g.b[0]&&g.b[1]===f[1]?'✓ 벨트와 구두 색이 같아요':'벨트도 구두와 같은 색으로'}</button>
 <div class="dcuts details shirtParts">${shoeNames.map((n,k)=>gentCard(on&&f[0]===k,`setShoe(0,${k})`,shoeSvg([k,f[1]]),n)).join('')}</div>`
}

// ══ 자동차가 있는 공간(남녀 공통) ══ fit.car = [차종,색,장소]
const carNames=['세단','SUV','스포츠카','오픈카','클래식카','소형차'],carPlaces=['도시','바닷가','숲길']
const carHues=()=>[['화이트','#f2f1ec'],['블랙','#26272d'],['실버','#b9bec6'],['네이비','#2a3c61'],['레드','#b3262e'],['크림','#e9d8b0'],...types[fitTone].colors.slice(0,12)]
const validCar=c=>c===undefined||Array.isArray(c)&&c.length===3&&[carNames.length,18,carPlaces.length].every((n,i)=>Number.isInteger(c[i])&&c[i]>=0&&c[i]<n)
// 앞이 왼쪽인 옆모습. 바닥이 y=0, 폭은 약 380.
const carGlass=[['M118 -68Q142 -97 176 -100H198V-68Z','M205 -100H230Q262 -98 286 -70L205 -68Z'],['M114 -88Q132 -122 152 -125H200V-88Z','M208 -125H266V-88H208Z','M274 -125H314Q334 -122 344 -88H274Z'],['M142 -63Q176 -84 206 -84H214V-62Z','M221 -84Q256 -82 284 -62L221 -61Z'],['M134 -61L160 -92L166 -91L152 -61Z'],['M126 -69Q140 -103 162 -106H200V-69Z','M207 -106H244Q268 -104 280 -70L207 -69Z'],['M116 -78Q138 -116 166 -119H204V-78Z','M211 -119H250Q286 -116 300 -78H211Z']]
// 앞문이 여닫히는 자리: [앞 경첩, 뒤 끝, 앞 유리창, 문 위 끝, 앉은 사람 정수리, 유리 아래 끝]
const carDoor=n=>{const [a,b,...rest]=[[118,200,-104,-94,-68],[114,201,-129,-116,-88],[140,215,-88,-80,-62],[134,213,-60,0,-60],[126,201,-110,-99,-69],[116,205,-123,-110,-78]][n];return [a,b,carGlass[n][0],...rest]}
function carArt([n,hue],id){
 const c=carHues()[hue][1],K='#1c1d24',G='#bcd3de'
 const body=['M8 -24Q6 -48 26 -54Q64 -64 108 -66Q138 -102 176 -106H232Q272 -104 300 -70Q344 -66 366 -58Q378 -50 374 -22L360 -16H20Z',
  'M10 -24Q6 -66 22 -74Q60 -84 102 -86Q124 -128 150 -132H318Q346 -130 358 -84Q374 -78 372 -24L360 -16H22Z',
  'M4 -20Q4 -38 26 -44Q84 -60 128 -62Q168 -90 206 -90Q258 -88 298 -62Q344 -62 372 -56Q382 -40 374 -20L360 -14H16Z',
  'M6 -20Q4 -42 28 -48Q84 -60 134 -60L146 -62H296Q344 -62 370 -54Q380 -40 374 -20L360 -14H18Z',
  'M8 -26Q8 -50 30 -54Q74 -64 116 -66Q132 -108 160 -112H246Q276 -110 292 -68Q340 -64 364 -54Q380 -46 374 -26Z',
  'M44 -24Q40 -56 58 -64Q84 -72 104 -76Q130 -122 164 -126H252Q298 -122 316 -74Q332 -66 330 -24L318 -16H56Z'][n]
 const glass=carGlass[n]
 const wx=[[74,300],[78,300],[74,304],[74,302],[78,298],[98,280]][n],r=[25,29,26,25,25,24][n]
 const L=(d,s='#0c0b1455',w=1.4)=>gl(d,s,w),front=n===5?48:14,back=n===5?328:370
 const wheel=x=>gc(x,-r+2,r,'#1d1d22','#0c0b14',1)+gc(x,-r+2,r*.66,n===4?'#e9e4d8':'#aab0b9','#0c0b1488',1)+Array.from({length:n===4?0:6},(_,i)=>{const a=i*Math.PI/3;return gl(`M${x} ${-r+2}L${x+Math.cos(a)*r*.56} ${-r+2+Math.sin(a)*r*.56}`,'#4a4e57',r*.12)}).join('')+gc(x,-r+2,r*.2,n===4?'#c4c9d0':'#565b66','none',0)
 const belt=[-58,-76,-52,-50,-58,-66][n]
 return `<ellipse cx="190" cy="3" rx="190" ry="9" fill="#0c0b14" opacity=".28"/>`+
  (n===3?gp('M196 -62Q194 -84 206 -84Q218 -84 218 -62ZM246 -62Q244 -84 256 -84Q268 -84 268 -62Z','#7a4a30','#0c0b1488',1):'')+
  gp(body,c,'#0c0b1499',1.6)+gp(body,`url(#${id}car)`,'none')+glass.map(d=>gp(d,G,'#0c0b1499',1.4)+gp(d,`url(#${id}pane)`,'none')).join('')+
  L(`M${front+14} ${belt+4}Q190 ${belt-3} ${back-10} ${belt+6}`,'#ffffff77',2)+L(n===2||n===3?'M214 -58V-20':'M202 -66V-20')+(n===1||n===0||n===4?L(`M${n===1?270:284} -64Q${n===1?272:286} -44 268 -34`):'')+
  L(`M218 ${belt+10}h16`,'#ffffffcc',3)+gp(`M${front} ${belt+14}q14 -8 26 -3q-4 11 -24 11Z`,'#fff6d8','#0c0b1488',1)+gp(`M${back-14} ${belt+12}h13v12h-15Z`,'#c32a2f','#0c0b1488',1)+
  gp(`M${front-6} -24H${front+26}V-14H${front}Z M${back-24} -24H${back+4}L${back-6} -14H${back-26}Z`,n===4?'#cdd1d8':K,'#0c0b1466',1)+L(`M${wx[0]+r+6} -15H${wx[1]-r-6}`,'#0c0b1499',4)+
  (n===4?L('M112 -64Q190 -50 366 -48','#e6e8ec',2.4):'')+(n===1?L('M152 -136H312','#33343b',4):'')+(n===2?gp('M330 -62L336 -78H372L366 -72H344L342 -61Z',c,'#0c0b1499',1.2):'')+
  wx.map(x=>`<path d="M${x-r-5} -14a${r+5} ${r+7} 0 0 1 ${2*r+10} 0Z" fill="#131318"/>`+wheel(x)).join('')
}
function carScene(id,part){
 const car=fit.car??[0,3,0],place=car[2]
 const sky=[['#f6d9b8','#c9d6e6'],['#8fcbe8','#e9f5f3'],['#cfe3d2','#f3f1dc']][place]
 const far=[()=>Array.from({length:11},(_,i)=>{const h=[150,210,120,240,170,130,200,260,150,190,140][i],x=i*38-6;return `<path d="M${x} 385V${385-h}H${x+34}V385Z" fill="${['#8b93ab','#75809c','#9aa0b4'][i%3]}"/>`+Array.from({length:Math.floor(h/22)-1},(_,k)=>`<path d="M${x+7} ${395-h+k*22}h7v9h-7ZM${x+20} ${395-h+k*22}h7v9h-7Z" fill="#ffe9b0" opacity="${(i*7+k*5)%4?'.75':'.25'}"/>`).join('')}).join(''),
  ()=>'<circle cx="318" cy="96" r="32" fill="#fff3c2"/><path d="M0 262H400V350H0Z" fill="#3f93b5"/><path d="M0 282q25 -7 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0M0 306q25 -7 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="#ffffffaa" stroke-width="3"/><path d="M0 346Q120 330 400 350V390H0Z" fill="#efdcae"/><path d="M36 352Q44 250 30 190" fill="none" stroke="#7d5a3c" stroke-width="9"/><path d="M30 192Q-14 168 -22 208Q8 190 30 192Q70 160 92 200Q58 184 30 192Q34 146 74 150Q42 160 30 192Q12 146 -12 158Q16 162 30 192Z" fill="#3d7d55"/>',
  ()=>Array.from({length:9},(_,i)=>{const x=i*52-8,h=[210,270,190,250,300,200,280,230,260][i];return `<path d="M${x+20} 390V340h9V390Z" fill="#6d4c35"/><path d="M${x+24} ${388-h}L${x+66} 356H${x-17}Z" fill="${['#3f7257','#58896a','#2f5d49'][i%3]}"/>`}).join('')][place]()
 const defs=`<defs><linearGradient id="${id}sky" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="${id}car" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0c0b14" stop-opacity=".34"/></linearGradient><linearGradient id="${id}pane" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1c2a36" stop-opacity=".45"/></linearGradient></defs>`
 if(part==='car')return defs+`<g transform="translate(4 482) scale(1.03 1.28)">${carArt(car,id)}</g>`
 return `${defs}
 <path d="M0 0H400V400H0Z" fill="url(#${id}sky)"/>${far}<path d="M0 384H400V550H0Z" fill="${['#6b6e78','#8d8a86','#7a7a74'][place]}"/><path d="M0 384H400V396H0Z" fill="${['#c9c6c0','#e8ddc4','#8fa777'][place]}"/><path d="M0 532H90M150 532H250M310 532H400" stroke="#f7f1df" stroke-width="6"/>
 ${part==='road'?'':`<g transform="translate(4 482) scale(1.03 1.28)">${carArt(car,id)}</g>`}<ellipse cx="200" cy="503" rx="88" ry="9" fill="#0c0b14" opacity=".3"/>`
}
function setCar(i,v){const c=(fit.car??[0,3,0]).slice();c[i]=v;fit.car=c;fit.scene=6;refreshFit()}
function carPicker(){
 const car=fit.car??[0,3,0]
 return `<h3 class="carHead">자동차</h3><div class="carList">${carNames.map((n,i)=>{const id='cp'+i;return `<button aria-pressed="${car[0]===i}" onclick="setCar(0,${i})"><svg viewBox="-4 -142 390 156" aria-hidden="true"><defs><linearGradient id="${id}car"><stop stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="${id}pane"><stop stop-color="#fff" stop-opacity=".2"/></linearGradient></defs>${carArt([i,car[1]],id)}</svg>${n}</button>`}).join('')}</div>
 <div class="paletteDots">${carHues().map(([n,c],i)=>`<button aria-label="자동차 ${n}" title="${n}" style="background:${c}" aria-pressed="${car[1]===i}" onclick="setCar(1,${i})"></button>`).join('')}</div>
 <div class="gentRow"><b>장소</b><div class="pills">${carPlaces.map((n,i)=>`<button aria-pressed="${car[2]===i}" onclick="setCar(2,${i})">${n}</button>`).join('')}</div></div>`
}
// 팔찌와 반지: 시계 반대쪽 손에 한다. fit.gent.r = [모양,금속]
const ringNames=['없음','뱅글','반지','뱅글+반지']
const validRing=r=>r===undefined||Array.isArray(r)&&r.length===2&&[4,4].every((n,i)=>Number.isInteger(r[i])&&r[i]>=0&&r[i]<n)
function gentRing(g,pose){
 if(!g.r?.[0]||pose&&poseArm(pose,0))return ''
 const m=gentMetals[g.r[1]][1]
 return (g.r[0]&1?gl('M69 360Q77 365 86 361','#17131f88',3.6)+gl('M69 360Q77 365 86 361',m,2.5):'')+(g.r[0]&2?gl('M78.500 389Q81 390.500 85 389',m,2.2):'')
}
function setRing(i,v){const g=structuredClone(gentOf(fit));g.r??=[0,0];g.r[i]=v;if(i&&!g.r[0])g.r[0]=1;fit.gent=g;refreshFit()}
function ringRow(){
 const r=fit.gent?.r??[0,0]
 return `<div class="gentRow"><b>팔찌·반지</b><div class="pills">${ringNames.map((n,k)=>`<button aria-pressed="${r[0]===k}" onclick="setRing(0,${k})">${n}</button>`).join('')}</div></div>`+(r[0]?`<div class="paletteDots">${gentMetals.map(([n,c],k)=>`<button aria-label="${n}" title="${n}" style="background:${c}" aria-pressed="${r[1]===k}" onclick="setRing(1,${k})"></button>`).join('')}</div>`:'')
}

// ══ 액티브 ══ 운동별 차림과 손에 드는 소품. fit.gent.p = [소품]
const propNames=['없음','물병','덤벨','골프채','테니스 라켓','요가 매트']
const validProp=p=>p===undefined||Array.isArray(p)&&p.length===1&&Number.isInteger(p[0])&&p[0]>=0&&p[0]<propNames.length
const sporty=()=>['active','yogamen','season3','season4'].includes(style)
const activeMoods=[
 ['러닝','가볍고 시원하게',[28,0,24,8,0],['#e8622c','#ffffff','#26365c','#f2f1ec','#ffffff'],{...gentBase,w:[6,0,3],p:[1]},{3:[1,16,100]},'기능성 티 · 러닝 쇼츠 · 스마트워치 · 물병'],
 ['헬스','움직이기 편하게',[24,0,22,8,0],['#3a3c40','#ffffff','#7d828a','#26272d','#ffffff'],{...gentBase,w:[6,0,3],p:[2]},{},'민소매 티셔츠 · 조거 팬츠 · 스마트워치 · 덤벨'],
 ['골프','단정하고 산뜻하게',[25,0,17,12,0],['#f2f1ec','#26365c','#26365c','#f2f1ec','#a02533'],{...gentBase,b:[7,7,0],w:[7,6,0],f:[8,7],p:[3]},{3:[1,16,100]},'폴로 셔츠 · 슬랙스 · 웨빙 벨트 · 볼캡 · 골프채'],
 ['테니스','흰색으로 깔끔하게',[25,0,24,8,0],['#ffffff','#ffffff','#ffffff','#2f6b52','#2f6b52'],{...gentBase,w:[8,0,0],p:[4]},{},'흰 폴로 셔츠 · 쇼츠 · 디지털 시계 · 라켓'],
 ['등산','튼튼하고 따뜻하게',[28,23,10,8,0],['#8a8d92','#2f6b52','#3a3c40','#6a4326','#e8622c'],{...gentBase,w:[8,0,3]},{3:[7,16,100],5:[10,16,100]},'트랙 재킷 · 카고 팬츠 · 버킷햇 · 백팩'],
 ['요가 · 필라테스','부드럽고 편안하게',[28,0,22,9,0],['#a9b7c6','#ffffff','#5a6270','#26272d','#855d97'],{...gentBase,p:[5]},{},'기능성 티 · 조거 팬츠 · 요가 매트']
]
const moodList=()=>sporty()?activeMoods:style==='season0'?[1,2,3,4,5,0].map(i=>menMoods[i]):menMoods
const activePicks={0:[28,25,17,24,20,22,18,26],1:[0,23,21,7,22],2:[22,23,24,19,10,17,4],3:[8,12,0,10,9],5:[3,6,7,8,9,10,11]}
function propArt(k,c){
 const b='#2a2b31'
 if(k>11)return moreProps(k-12,c)
 if(k>5)return sportProp(k-6,c)
 return ['',gp('M-6 -4Q-6 -9 0 -9Q6 -9 6 -4V26Q6 30 0 30Q-6 30 -6 26Z',c,'#17131f88')+gp('M-4 -16H4V-9H-4Z',b)+gl('M-3.500 0V22','#ffffff88',1.6),
  gp('M-15 -2H15V3H-15Z','#aab0b9','#17131f88')+[-1,1].map(s=>gp(`M${s*11} -9h${s*7}v19h${-s*7}Z`,b)+gp(`M${s*18} -6h${s*4}v13h${-s*4}Z`,b)).join(''),
  gl('M-1 -34L14 262','#17131f88',4)+gl('M-1 -34L14 262','#c3c9d1',2.6)+gl('M-1 -34L3 26',b,5)+gp('M9 254Q16 252 18 262L40 266Q44 274 34 276H12Q7 268 9 254Z','#8f959f','#17131f99',1),
  gl('M0 -14V30',b,6)+gl('M0 28L-8 48M0 28L8 48',c,3.4)+`<ellipse cx="0" cy="82" rx="25" ry="36" fill="#ffffff55" stroke="${c}" stroke-width="5"/>`+gl(Array.from({length:7},(_,i)=>`M${-18+i*6} ${54+Math.abs(i-3)*4}V${110-Math.abs(i-3)*4}`).join('')+Array.from({length:8},(_,i)=>`M${-21+Math.abs(i-3.5)*1.500} ${58+i*7}H${21-Math.abs(i-3.5)*1.500}`).join(''),'#8b8f98aa',.8),
  gl('M-3 -46Q20 -20 6 6',b,3)+`<g transform="rotate(12)">`+gp('M-12 -44H12V44H-12Z',c,'#17131f88')+gc(0,-44,12,'#ffffff40','#17131f88')+gc(0,-44,7,c,'#17131f66')+gl('M-12 -20H12M-12 22H12',b,3)+'</g>'][k]
}
function gentProp(g,st,pose){
 const k=g.p?.[0]
 if(!k)return ''
 const art=propArt(k,types[fitTone].colors[st.hues[4]][1])
 if(floorProp(k))return `<g transform="translate(${k===20?282:k===22?280:288} 682) scale(${k===20?1.4:k===23?1.12:1.3})">${art}</g>`
 const v=`<g transform="translate(${k===5?252:247} 388) scale(${propSize[k]})">${art}</g>`
 return !pose||!poseArm(pose,1)?v:!poseArm(pose,0)?gm(v):''
}
function setProp(v){const g=structuredClone(gentOf(fit));g.p=[v];fit.gent=g;if(v&&!floorProp(v)&&fit.pose&&poseArm(fit.pose,0)&&poseArm(fit.pose,1))fit.pose=0;if(v)fit.extras={...fit.extras,5:[0,16,100]};refreshFit()}
function propPanel(){
 const now=fit.gent?.p?.[0]??0,c=types[fitTone].colors[fit.hues[4]][1]
 const view=['','-20 -22 40 56','-28 -16 56 34','-60 -44 160 330','-34 -20 68 144','-26 -62 60 114','-18 -10 54 56','-18 -10 54 56','-30 -40 60 146','-34 -20 68 142','-100 -40 210 335','-24 -18 48 90','-18 -10 54 56','-26 -10 70 60','-18 -10 54 56','-24 -18 60 72','-30 -20 62 70','-26 -14 54 64','-24 -16 48 66','-24 -22 72 160','-50 -96 100 100','-34 -174 74 176','-52 -84 104 88','-56 -336 112 340']
 return `<div class="dcuts details shirtParts">${propNames.map((n,k)=>gentCard(now===k,`setProp(${k})`,k?box(propArt(k,c),view[k]):icon('cross'),n)).join('')}</div>`
}
// 들어온 스타일에 맞춰 메뉴 순서를 바꾼다.
function menMenus(){
 const suit=[16,12,13,14,15,17],basic=[8,0,1,2,3,4],body=[5,6,7,9,11]
 const five=()=>menu(body).replace('iconTabs','iconTabs five')
 const big=ids=>menu(ids).replace('iconTabs','iconTabs gentTabs')
 if(sporty())return big(basic)+menu([18,15,5,6,7,9])
 return style==='season0'?big(basic)+menu([12,16,14,15,17,13])+five():big(suit)+menu(basic)+five()
}

// ══ 포즈 ══ [이름, 화면 왼팔, 화면 오른팔, 고개 기울기]. 0은 내린 팔, 숫자는 내린 팔을 벌린 각도,
// {e:팔꿈치,h:손목,k:손 모양}은 굽힌 팔(왼팔 기준 좌표). 0~3번은 예전 그림을 그대로 쓴다.
const bend=(e,h,k='open')=>({e,h,k})
const poseBook=[
 ['정면',0,0,0],['한 손 허리에',bend([38,238],[100,300]),0,-6],['손 흔들기',0,bend([38,238],[27,160]),7],['양손 허리에',bend([38,238],[100,300]),bend([38,238],[100,300]),3],
 ['두 팔 벌리기',21,21,0],
 ['만세',bend([32,122],[42,46]),bend([32,122],[42,46]),0],
 ['안내하기',0,bend([72,250],[20,212]),5],
 ['두 손 주머니에',bend([66,250],[108,318],'pocket'),bend([66,250],[108,318],'pocket'),0],
 ['한 손 주머니에',bend([66,250],[108,318],'pocket'),0,-4],
 ['팔짱',bend([72,248],[172,234]),bend([72,250],[164,212],'tuck'),0],
 ['생각하기',bend([72,248],[184,250]),bend([86,240],[133,146],'chin'),6],
 ['두 손 모으기',bend([72,254],[136,318]),bend([72,254],[136,318]),0],
 ['가슴에 손',0,bend([60,238],[138,208]),5],
 ['브이',0,bend([48,238],[66,150],'v'),6],
 ['엄지 척',0,{...bend([52,240],[76,168],'thumb'),r:-4},4]
]
const poses=poseBook.map(v=>v[0])
const poseOrder=()=>male?[0,7,8,9,10,1,3,14,13,6,2,4,5,12,11]:[0,1,3,11,12,13,2,10,9,8,7,6,4,5,14]
const armAngle=a=>Math.atan2(a.h[1]-a.e[1],a.h[0]-a.e[0])*180/Math.PI
const poseArm=(pose,side)=>poseBook[pose??0][side+1]
function turnPoint([x,y],deg){const t=deg*Math.PI/180,X=x-104,Y=y-156;return [104+X*Math.cos(t)-Y*Math.sin(t),156+X*Math.sin(t)+Y*Math.cos(t)]}
// 두 점을 잇는 팔 한 마디
function limb(a,b,r,s){
 const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/d,y=(b[0]-a[0])/d,n=v=>v.toFixed(1)
 return `M${n(a[0]+x*r)} ${n(a[1]+y*r)}L${n(b[0]+x*s)} ${n(b[1]+y*s)}A${s} ${s} 0 0 0 ${n(b[0]-x*s)} ${n(b[1]-y*s)}L${n(a[0]-x*r)} ${n(a[1]-y*r)}A${r} ${r} 0 0 0 ${n(a[0]+x*r)} ${n(a[1]+y*r)}Z`
}
// 손은 손목에서 오른쪽으로 뻗은 모양으로 그려 팔 방향으로 돌린다.
const handShapes={
 open:'M-3 -7.500L10 -9Q15 -15 20 -12Q21 -9 17 -7L31 -6Q35 -4.500 32 -2L36 -1Q38 1.500 34 3L33 5Q32 8 27 7L10 9L-3 7.500Z',
 chin:'M-3 -7.500L9 -10Q16 -11 19 -6L20 -2Q27 -5 29 -1Q29 3 22 4L18 8Q10 11 -3 7.500Z',
 v:'M-3 -7.500L8 -10L14 -8L36 -15Q40 -13 37 -10L20 -3L39 3Q41 7 36 7L16 4L14 9Q6 11 -3 7.500Z',
 thumb:'M-3 -7.500L6 -10Q17 -12 19 -6L20 5Q18 11 9 10L-3 7.500Z'
}
function reachArm(a,upper,fore,skin,cloth,line,short){
 const S=[100,160],deg=armAngle(a),at=v=>`<g transform="translate(${a.h[0]} ${a.h[1]}) rotate(${deg.toFixed(1)})">${v}</g>`,palm=v=>a.r===undefined?at(v):`<g transform="translate(${a.h[0]} ${a.h[1]-7}) rotate(${a.r})">${v}</g>`
 const hand=a.k==='pocket'||a.k==='tuck'?'':palm(cloth(handShapes[a.k],skin)+(a.k==='open'?line('M17 -3L31 -2M17 1L33 2.500','#99584388'):a.k==='thumb'?cloth('M6 -8Q3 -24 9 -25Q14 -24 13 -9Z',skin)+line('M12 -4L19 -4M12 0L20 0M12 4L19 4','#99584388'):line('M12 1L18 3','#99584388')))
 const mid=[S[0]+(a.e[0]-S[0])*.56,S[1]+(a.e[1]-S[1])*.56]
 const top=cloth(limb(S,a.e,17,12.5),short?skin:upper)+(short&&upper!==skin?cloth(limb(S,mid,17,15),upper):'')
 const low=cloth(limb(a.e,a.h,12.5,9),fore)+(fore===skin||a.k==='pocket'?'':at(cloth('M-7 -10.500H1V10.500H-7Z',fore)))
 const edge=line(limb(a.e,a.h,12.5,9),'#17131f3d',1.2)
 const pocket=a.k==='pocket'?line(`M${a.h[0]-5} ${a.h[1]+12}L${a.h[0]+15} ${a.h[1]-9}`,'#17131f99',2.4):''
 return top+(a.k==='chin'?low+edge+hand:hand+low+edge)+pocket
}
// 손목 자리: 시계·가방·확대 보기가 함께 쓴다. side 0은 화면 왼쪽, 1은 오른쪽. 왼팔 기준 좌표로 돌려준다.
function wristAt(pose,side){
 const a=poseArm(pose,side)
 if(!a)return {p:[77,354],r:98}
 if(typeof a==='number')return {p:turnPoint([77,354],a),r:98+a}
 if(a.k==='tuck'||a.k==='pocket')return null
 return {p:[a.e[0]+(a.h[0]-a.e[0])*.86,a.e[1]+(a.h[1]-a.e[1])*.86],r:armAngle(a)}
}
function bagGrip(pose){
 if(!pose||!poseArm(pose,1))return [244,376,-1]
 if(!poseArm(pose,0))return [76,376,1]
 if(pose===3)return [209,302,-1]
 if(pose===5)return [270,590,-1]
 const a=poseArm(pose,1)
 if(typeof a==='number'){const p=turnPoint([84,378],a);return [320-p[0],p[1],-1]}
 return [320-a.e[0]-10,a.e[1]+2,-1]
}

// ══ 남성 장식 ══ 브로치 핀·자수 배지·와펜·작업복 주머니처럼 남성복에 실제로 쓰는 것들. 번호는 장식 이름표에 이어 붙인다.
const menDecoNames=['부토니에','라펠 핀','문장 와펜','이니셜 자수','날개 배지','훈장','산 와펜','닻 자수','나침반 배지','견장','스터드','월렛 체인','카라비너','덮개 주머니','무릎 덧댐','버클','금장·은장 단추','뿔단추','데님 단추','리벳','손바느질 땀','칼라 바','칼라 팁','브로치','포켓 스퀘어','반다나','소매 스트랩']
function menMotif(k,c){
 const p=(d,f=c,w=.9,s='#33283299')=>gp(d,f,s,w),l=(d,w=1.4,s=c)=>gl(d,'#33283255',w+1)+gl(d,s,w),o=(x,y,r,f=c)=>gc(x,y,r,f,'#33283288')
 const flip=v=>v+`<g transform="scale(-1 1)">${v}</g>`,shield='M-13 -14Q-6 -12 0 -16Q6 -12 13 -14V1Q12 11 0 17Q-12 11 -13 1Z'
 return [
  l('M0 4L3 19',2,'#5d7a45')+p('M2 11Q10 5 13 11Q9 16 2 13Z','#6f8a58')+Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})">${p('M0 -2Q-6 -7 -4 -12L0 -10L4 -12Q6 -7 0 -2Z')}</g>`).join('')+o(0,0,4),
  gl('M-9 13L9 -11','#33283277',3)+gl('M-9 13L9 -11',c,2)+o(10,-12,5.4)+o(8.4,-13.6,1.6,'#ffffffaa')+gl('M10 -7Q18 6 2 9Q-4 10 -9 13',c,1.2)+o(-9,13,2),
  p(shield)+gl('M-10 -11Q-5 -10 0 -13Q5 -10 10 -11V1Q9 8 0 13Q-9 8 -10 1Z','#fff8e6cc',1.1)+p('M-10 -3H10V2H-10Z','#fff8e6',.5)+p('M0 -11L1.4 -8L4.600 -7.600L2.200 -5.400L0 -4.600L-2.200 -5.400L-4.600 -7.600L-1.400 -8Z','#fff8e6',.3)+gl('M-5 6H5M-3 9H3','#fff8e6',1.3),
  p('M-13 -14H-2V-10H-5V-3L4 -10H1V-14H13V-10H10L0 -2L10 10H13V14H2V10H4L-3 1L-5 3V10H-2V14H-13V10H-10V-10H-13Z',c,1.6,'#fff8e6')+gl('M-7.500 -11V11','#ffffff66',1,'stroke-dasharray="1.500 1.500"'),
  flip(p('M3 -3Q12 -11 26 -9Q24 -5 19 -4Q22 -3 21 0Q17 2 14 1Q16 3 14 5Q8 6 3 3Z')+gl('M8 -3L19 -6M9 0L17 -1','#fff8e688',1))+o(0,0,5.500)+p('M0 -3.600L1 -1L3.600 -1L1.500 .8L2.300 3.400L0 1.800L-2.300 3.400L-1.500 .8L-3.600 -1L-1 -1Z','#fff8e6',.3),
  p('M-7 -18H7V-5L0 0L-7 -5Z')+p('M-2.200 -18H2.200V-2L0 0L-2.200 -2Z','#fff8e6',.4)+p('M0 0L3 6L9.500 6.500L4.700 10.800L6.200 17L0 13.600L-6.200 17L-4.700 10.800L-9.500 6.500L-3 6Z','#d9ae52'),
  o(0,0,15)+gc(0,0,12.8,'#dfe8ea','#33283255')+p('M-11 6L-4 -6L0 0L4 -4L11 6Q6 12 0 12.500Q-6 12 -11 6Z',c,.6)+p('M-4 -6L-6.500 -1.700L-4 -2.700L-1.600 -2.200Z','#fff',.3)+o(5.500,-7.500,2.2,'#e8a33a'),
  gl('M0 -8V13M-7 -5H7','#33283266',4.2)+gl('M0 -8V13M-7 -5H7',c,3)+gc(0,-12,3.600,'none',c,2.2)+gl('M-12 4Q-11 14 0 14.500Q11 14 12 4','#33283266',4.2)+gl('M-12 4Q-11 14 0 14.500Q11 14 12 4',c,3)+p('M-15 7L-12.500 0L-8 6Z')+p('M15 7L12.500 0L8 6Z'),
  o(0,0,15)+gc(0,0,12,'#fff8e6','#33283255')+p('M0 -11L3 0L0 11L-3 0Z','#c2ccd3',.5)+p('M0 -11L3 0H-3Z',c,.5)+gl('M-10.500 0H-7M7 0H10.500','#332832',1.2)+o(0,0,1.6,'#332832'),
  p('M-17 -5.500H12L18 0L12 5.500H-17Z')+gl('M-15 -3.500H11L15 0L11 3.500H-15','#ffffff77',.8,'stroke-dasharray="2 1.500"')+o(11,0,2.2,'#d9ae52'),
  Array.from({length:7},(_,i)=>p(`M${i*8-24} -4L${i*8-20} 0L${i*8-24} 4L${i*8-28} 0Z`)+gl(`M${i*8-26.500} 0L${i*8-24} -2.500`,'#ffffffbb',1)).join(''),
  (()=>{const at=Array.from({length:13},(_,i)=>{const t=i/12;return [-15+30*t,-13+66*t*(1-t)*1.150+4*t]});return at.map(([x,y])=>`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="2.200" fill="none" stroke="#33283288" stroke-width="2.400"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="2.200" fill="none" stroke="${c}" stroke-width="1.500"/>`).join('')+o(-15,-15,3)+o(15,-10,3)})(),
  gl('M-5 -13Q-9 -13 -9 -8V9Q-8 14 -2 14H3Q9 14 9 8V-7Q8 -13 2 -13H-5','#332832aa',5)+gl('M-5 -13Q-9 -13 -9 -8V9Q-8 14 -2 14H3Q9 14 9 8V-7Q8 -13 2 -13H-5',c,3.6)+gl('M9 -6V6','#fff8e6cc',1.6),
  p('M-14 -6H14V13Q14 15 12 15H-12Q-14 15 -14 13Z')+p('M-15 -13H15V-5Q8 -1 0 -1Q-8 -1 -15 -5Z')+gl('M-13 -11.500H13M-12 -3V12.500H12V-3','#ffffff77',.8,'stroke-dasharray="2 1.500"')+o(0,-4.500,1.8,'#d9ae52'),
  p('M-14 -19H14V19H-14Z')+gl('M-11.500 -16.500H11.500V16.500H-11.500Z','#ffffff99',1,'stroke-dasharray="2.500 2"')+gl('M-11 0H11','#33283244',1),
  p('M-15 -4H15V4H-15Z','#3a2b25')+p('M-8 -8H8V8H-8ZM-4.500 -4.500V4.500H4.500V-4.500Z',c)+gl('M-4 0H8',c,2),
  // 부자재
  o(0,0,12)+gc(0,0,9,'none','#ffffff99',1.4)+p('M0 -6L1.700 -2L6 -1.700L2.700 1L3.800 5.300L0 3L-3.800 5.300L-2.700 1L-6 -1.700L-1.700 -2Z','#ffffff66',.4),
  o(0,0,12)+gl('M-10 -4Q-3 -9 9 -6M-11 2Q0 -4 11 1M-8 7Q2 3 9 6','#ffffff55',1.4)+gc(0,0,7.500,'#00000022','#00000033')+[[-2.600,-2.600],[2.600,-2.600],[-2.600,2.600],[2.600,2.600]].map(([x,y])=>gc(x,y,1.3,'#1d1412')).join(''),
  o(0,0,12)+gc(0,0,8,'#00000018','#33283277')+gc(0,0,3.4,'#33283288')+gl('M-8 -5A9.500 9.500 0 0 1 3 -9','#ffffff99',1.6),
  [[-9,-7],[9,-7]].map(([x,y])=>o(x,y,4.6)+gc(x,y,1.8,'#33283255')).join(''),
  gl('M-29 0H29',c,1.5,'stroke-dasharray="2 4"'),
  gl('M-11 0H11','#33283299',4)+gl('M-11 0H11',c,2.700)+o(-12,0,3)+o(12,0,3),
  flip(p('M-19 -9L-9 -2L-13 13Z')+gl('M-17 -6L-11.500 -1.500L-13.500 8','#ffffff99',.9)+o(-14,0,1.5,'#fff8e6')),
  Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})">${p('M0 -7L3 -13L0 -17L-3 -13Z')}</g>`).join('')+o(0,0,8)+p('M-4 -2L-2 -4.500H2L4 -2L0 5Z','#ffffff88',.4),
  // 천 장식
  p('M-13 8L-11 -5L-5 0L-1 -11L4 -1L11 -7L13 8Z')+gl('M-5 0L-4 7M4 -1L3 7','#33283255',1)+gl('M-14 8H14','#33283288',2),
  p('M-11 -9H11L8 6L3 1L0 17L-5 5L-9 9Z')+[[-5,-4],[2,-5],[6,-1],[-1,2],[-6,2],[1,8]].map(([x,y])=>gc(x,y,1.3,'#fff8e6')).join('')+gl('M-11 -9H11','#33283288',2),
  p('M-15 -4.500H15V4.500H-15Z')+gl('M-13 -2.500H13M-13 2.500H13','#ffffff66',.7,'stroke-dasharray="2 1.500"')+p('M-1 -6.500H8V6.500H-1ZM1.500 -3.500V3.500H5.500V-3.500Z','#c9a04e')
 ][k]
}
// 묶음 이름은 부자재 → 봉제선 → 다는 장식 → 천 장식 순서. 장식마다 [번호, 처음 자리, 처음 색(12 골드·13 실버·14 로즈 골드·15 펄·16 블랙·null은 옷과 다른 색), 처음 크기]
const menDecos=[
 [['부자재',[[47,5,12,28],[48,5,16,30],[49,5,13,28],[28,0,13,80],[41,6,13,42]]],
  ['봉제선 · 주머니',[[29,3,null,100],[51,6,null,70],[27,1,null,90],[44,1,null,85],[30,2,null,120]]],
  ['다는 장식',[[52,7,12,65],[53,7,13,90],[54,1,12,60]]],
  ['와펜 · 자수',[[34,1,null,55],[33,1,null,70],[38,1,null,65],[37,1,null,70],[39,1,null,65]]]],
 [['부자재',[[47,6,12,44],[48,6,16,44],[28,2,13,65],[41,0,13,55]]],
  ['봉제선 · 주머니',[[51,3,null,100],[29,3,null,85],[40,5,null,80],[44,2,null,95]]],
  ['다는 장식',[[32,0,12,60],[31,0,null,60],[54,0,13,60],[35,1,12,65],[36,1,null,65]]],
  ['천 장식 · 와펜',[[55,1,null,75],[34,1,null,60],[33,1,null,75],[37,1,null,70]]]],
 [['부자재',[[50,7,14,70],[42,5,13,100],[43,5,13,60],[28,2,13,75],[41,0,13,75]]],
  ['봉제선 · 주머니',[[29,2,null,75],[51,3,null,75],[45,6,null,80],[44,2,null,100],[30,3,null,65]]],
  ['천 장식 · 와펜',[[56,5,null,90],[33,1,null,55]]]],
 [['장식',[[46,0,12,95],[41,0,13,90],[25,0,null,100],[29,0,null,95],[51,0,null,95]]]]
]
// 깃 장식은 셔츠에만, 포켓 스퀘어는 주머니 천이 이미 있는 정장 재킷이 아닐 때만 보여 준다.
const decoFits=i=>decoPart===0&&i>46&&i<50?[1,21].includes(fit.cut[0]):decoPart===0&&(i===52||i===53)?fit.cut[0]===1:!(decoPart===1&&i===55&&fit.cut[1]===1)
const menDecoList=()=>menDecos[decoPart].flatMap(v=>v[1]).filter(v=>decoFits(v[0]))
function menDecoCards(on,shown,full){
 const row=ids=>`<div class="dcuts details decoMen">${ids}</div>`
 return menDecos[decoPart].map(([title,list])=>`<h3 class="decoGroup">${title}</h3>`+row(list.filter(v=>decoFits(v[0])).map(([i,,h])=>`<button aria-pressed="${on.includes(i)}" ${full&&!on.includes(i)?'disabled':''} onclick="pickMenDeco(${i})">${decoSvg(i,shown(h??contrastHue(decoPart)))}<span>${decoNames[i]}</span></button>`).join(''))).join('')
}
function pickMenDeco(n){
 const v=menDecoList().find(v=>v[0]===n)
 if(v)toggleDeco(n,v[2]??contrastHue(decoPart),v[3],v[1]);else noDeco()
}

// ══ 운동복 더하기 ══ fitting.js의 옷 번호에 이어 붙인 그림. x는 plate 안의 도구 모음.
const sportCoatNames=['후드 집업','배색 바람막이','아노락','야구 점퍼','플리스','경량 패딩','롱패딩','니트 베스트','러닝 베스트','등산 재킷']
const sportTopNames=['긴팔 기능성 티','하프 집업','농구 유니폼','야구 유니폼','축구 유니폼']
const sportPantNames=['농구 쇼츠','레깅스 쇼츠','등산 바지','골프 쇼츠']
const sportShoeNames=['등산화','농구화','축구화','골프화']
const sleevelessCoat=j=>[22,31,32].includes(j)
function sportCoat(n,x){
 const {b,c4,cloth,line,duo,sleeve,armPair,path,dot,shade}=x
 const hood=(col=b)=>duo(cloth('M147 117Q118 117 110 147Q132 162 151 157L159 172V150Q147 140 147 117Z',col)+shade('M147 117Q128 126 124 151Q138 158 151 157L159 172V150Q147 140 147 117Z'))
 const zip=(y=152,end=284)=>line(`M160 ${y}V${end}`,'#f1ede4',2.4),pocket=line('M113 238L127 262','#20152266',1.8)
 const body='M144 126L96 148L102 268L104 284H159V151Z',cords=line('M152 166L150 200M168 166L170 200','#fffaf0',2)
 const quilt=(ys,l,r)=>ys.map(y=>line(`M${l} ${y}Q${(l+r)/2} ${y+6} ${r} ${y}`,'#1d14233d',1.8)).join('')
 const cuffs=armPair(line('M64 340L90 345','#fffaf0',3))
 switch(n){
 case 0:return sleeve(b,0)+duo(cloth(body,b)+cloth('M112 232L138 228L150 266H107Z',b)+line('M103 270H159','#20152233',1.6))+hood()+zip(166)+cords
 case 1:return sleeve(b,0)+duo(cloth(body,b)+cloth('M144 126L96 148L99 196L159 212V151Z',c4)+pocket+line('M99 197L159 213','#ffffffaa',2))+hood(c4)+zip(166)+cuffs
 case 2:return sleeve(b,0)+duo(cloth('M144 126L96 148L102 268L101 296H160V151Z',b)+line('M103 288H160','#20152244',1.6))+cloth('M116 212H204V262H116Z',b)+cloth('M114 206H206V222Q160 230 114 222Z',c4)+dot(130,217,2,'#fffaf0')+dot(190,217,2,'#fffaf0')+hood(c4)+line('M160 166V206','#f1ede4',2.6)
 case 3:return sleeve('#f4eee0',0)+armPair(line('M63 338L91 343',c4,4)+line('M62 346L90 351','#fffaf0',2))+duo(cloth(body,b)+cloth('M103 268H159V284H104Z',b)+line('M103 273H159','#fffaf0',2)+line('M103 279H159',c4,2)+cloth('M144 124L160 154L142 156L132 133Z',b)+line('M136 134L148 154','#fffaf0',2)+line('M114 226L130 244','#fffaf0',3))+line('M160 154V284','#20152266',1.4)+[172,196,220,244,266].map(y=>dot(160,y,2.6,'#fffaf0')).join('')+`<g transform="translate(192 192) scale(.62)">${motif(34,c4)}</g>`
 case 4:return sleeve(b,0)+duo(cloth(body,b)+Array.from({length:22},(_,i)=>line(`M${106+(i*17)%46} ${164+(i*29)%108}q3 -4 6 0`,'#ffffff66',1.8)).join('')+cloth('M145 119Q152 134 160 136V160Q146 156 138 142Z',b)+line('M104 279H159',c4,4))+cloth('M178 180H206V208H178Z',c4)+line('M178 187H206','#ffffff88',1.4)+zip(136)+cuffs
 case 5:return sleeve(b,0)+armPair([196,226,256,286,316].map(y=>line(`M${94-(y-190)*.2} ${y}L${110-(y-190)*.16} ${y+5}`,'#1d142333',1.6)).join(''))+duo(cloth(body,b)+quilt([172,190,208,226,244,262],99,159)+cloth('M145 119Q152 134 160 136V158Q146 155 138 141Z',b))+zip(136)
 case 6:return sleeve(b,0)+armPair([190,222,254,286,318].map(y=>line(`M${94-(y-190)*.2} ${y}L${112-(y-190)*.16} ${y+5}`,'#1d142333',2)).join(''))+duo(cloth('M144 126L95 148L99 300L92 486Q126 494 159 490V151Z',b)+quilt([184,218,252,286,320,354,388,422,456],97,159)+line('M108 322L122 350','#20152288',2))+hood()+zip(166,488)
 case 7:return duo(cloth('M140 134L112 146Q117 182 104 200L106 278H160V206Z',b)+line('M140 135L160 206',c4,4)+line('M113 147Q118 182 105 200',c4,3)+line('M106 272H160',c4,4))+[[138,232],[182,232],[160,250]].map(([X,Y])=>path(`M${X} ${Y-17}L${X+11} ${Y}L${X} ${Y+17}L${X-11} ${Y}Z`,c4,'#17131f33')).join('')
 case 8:return duo(cloth('M142 128L114 146Q118 182 105 200L106 274H160V152Z',b)+cloth('M106 226H160V240H106Z','#e9eef0')+line('M126 141V226','#e9eef0',7)+line('M106 268H160',c4,3)+cloth('M145 122Q152 134 160 137V156Q147 153 139 140Z',b))+zip(137,274)
 case 9:return sleeve(b,0)+armPair(cloth('M72 268L97 274L91 304L68 299Z',c4))+duo(cloth('M144 126L95 148L101 268L98 326H159V151Z',b)+cloth('M144 126L95 148L98 186L159 176V151Z',c4)+line('M116 288L138 284','#20152288',2.4)+line('M100 270H159','#20152233',1.6))+line('M190 196V232','#fffaf0',2.6)+hood(c4)+zip(166,326)
 }
}
function sportTop(n,x){
 const {a,c4,cloth,line,duo,sleeve,armPair,path,sleeved,body}=x,crew='M100 150L139 134Q160 159 181 134'+body
 const number=(t,y=236,s=46)=>`<text x="160" y="${y}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${s}" fill="${c4}" stroke="#fffaf0" stroke-width="2.4" paint-order="stroke">${t}</text>`
 switch(n){
 case 0:return (sleeved?'':sleeve(a,0)+armPair(line('M98 160L80 248L68 336',c4,3)))+cloth(crew,a)+duo(line('M108 156Q132 214 110 272',c4,3))+line('M137 135Q160 162 183 135','#ffffff90',3)
 case 1:return (sleeved?'':sleeve(a,0))+cloth(crew,a)+cloth('M142 118Q160 128 178 118L182 146Q160 158 138 146Z',a)+line('M160 126V198','#f1ede4',2.6)+line('M102 180H156M164 180H218',c4,4)
 case 2:return cloth('M118 146L134 136Q160 190 186 136L202 146Q198 178 211 192L212 280H108L109 192Q122 178 118 146Z',a)+line('M134 137Q160 190 186 137',c4,4)+duo(line('M118 147Q122 178 109 192',c4,4)+line('M112 196V279',c4,5))+number(23)
 case 3:return (sleeved?'':sleeve(a,1)+armPair(line('M82 190L117 197',c4,3)))+cloth('M100 150L139 134L160 172L181 134'+body,a)+line('M139 135L160 172L181 135M160 172V276',c4,3)+[190,212,234,256].map(y=>`<circle cx="160" cy="${y}" r="2.4" fill="#fffaf0" stroke="#17131f66" stroke-width=".7"/>`).join('')+`<g transform="translate(190 196) scale(.7)">${motif(34,c4)}</g>`
 case 4:return (sleeved?'':sleeve(a,1)+armPair(line('M82 188L118 196',c4,5)))+cloth(crew,a)+duo(path('M126 141L112 147V276H126ZM140 140L150 149V277H140Z',c4,'none'))+line('M138 135Q160 162 182 135','#fffaf0',4)+number(10,232,40)
 }
}
function sportPant(n,x){
 const {c,c4,cloth,line,duo,waist}=x,tie=line('M155 290V308M165 290V306','#fffaf0',2)
 switch(n){
 case 0:return duo(cloth('M160 277H'+waist+'Q88 330 82 432Q120 444 158 434L160 350Z',c)+line('M101 296Q88 350 87 430',c4,7)+line('M84 424Q120 434 157 426','#fffaf0',2.4))+tie
 case 1:return duo(cloth('M112 300L157 340L150 471Q149 484 145 493Q150 544 134 652H110L109 577Q95 526 107 477Z','#25272d')+line('M116 380Q104 440 112 500L116 640','#ffffff40',1.6)+cloth('M160 277H'+waist+'Q92 300 88 372Q120 382 156 374L160 344Z',c)+line('M89 365Q120 375 155 367',c4,2.6))+tie
 case 2:return duo(cloth('M160 277H'+waist+'Q88 330 98 460L102 652H148L160 351Z',c)+cloth('M99 440L146 440L145 520L101 520Z',c4)+line('M100 372H126V414H101','#20152266',1.8)+line('M103 640H147','#20152244',1.6)+line('M112 298L107 330','#20152266',2))
 case 3:return duo(cloth('M160 277H'+waist+'Q94 320 93 418Q124 428 156 420L160 346Z',c)+line('M128 306L124 418','#20152230',1.3)+line('M113 296L121 320','#20152255',1.6)+line('M94 411Q124 421 156 413','#20152233',1.6))
 }
}
function sportShoe(n,x){
 const {d,c3,cloth,path,line,dot}=x,lace=(ys,k='#fffaf0')=>line(ys.map(([X,Y])=>`M${X} ${Y}l11 5`).join(''),k,2)
 switch(n){
 case 0:return cloth('M107 616H138L136 648L141 668H74Q74 660 88 656L106 646Z',d)+cloth('M74 670Q74 657 90 655L95 670Z','#4b433c')+path('M106 612H139V622H106Z','#2b2723')+lace([[99,652],[105,644],[109,634],[110,625]],'#e8a33a')+path('M72 668H142V676H137V683H130V677H122V683H114V677H106V683H98V677H90V683H80V677H72Z','#2b2723')
 case 1:return cloth('M106 612Q122 618 138 610L137 648L141 670H74Q72 660 88 657L105 646Z',d)+cloth('M118 640L139 632L141 668L112 668Z',c3)+path('M71 668Q100 672 142 666V681H77Q69 678 71 668Z','#f7f3ea')+line('M74 676H140',c3,2)+lace([[98,654],[104,646],[108,636],[109,626]])
 case 2:return cloth('M110 642Q122 650 135 641L141 668Q120 676 78 675Q70 668 84 663Z',d)+line('M108 674L118 652M116 673L126 650',c3,3)+lace([[97,659],[103,653]])+path('M80 675H138V678H134L132 684H127L125 678H112L110 684H105L103 678H94L92 684H87L85 678H80Z','#2b2723')
 case 3:return cloth('M109 638H136L140 668L136 677H78Q70 672 84 664Z',d)+cloth('M92 660L108 647L126 668L104 672Z',c3)+lace([[98,657],[104,651]])+path('M73 674Q100 678 140 672V680H76Q72 678 73 674Z','#f7f3ea')+line('M84 681v3M96 681v3M108 681v3M120 681v3M132 681v3','#2b2723',3)
 }
}
const sportProp=(k,c)=>[
 gc(9,18,23,'#fbfaf6','#17131f99')+gp('M9 9L17.500 15L14.300 25H3.700L.5 15Z','#23252b')+gl('M9 9V-4M17.500 15L30 11M14.300 25L22 36M3.700 25L-4 36M.5 15L-12 11','#23252b',1.6)+gp('M3 -4.500L9 -1L15 -4.500ZM31 9L27 15L32 21ZM-13 9L-9 15L-14 21Z','#23252b'),
 gc(9,18,24,'#d97a35','#17131f99')+gl('M9 -6V42M-15 18H33M-7 0Q8 18 -7 36M25 0Q10 18 25 36','#3a2219',1.8),
 gp('M-4 -34H4L3 6L9 84Q9 100 0 100Q-9 100 -9 84L-3 6Z','#c99a5b','#17131f88')+gl('M-3 -30L3 -26M-3 -22L3 -18M-3 -14L3 -10M-3 -6L3 -2',c,2.4)+gl('M-4 40V88','#ffffff66',1.6),
 gl('M0 -14V16','#2a2b31',5)+gl('M0 16V60','#8b8f98',2.4)+`<ellipse cx="0" cy="88" rx="19" ry="28" fill="#ffffff55" stroke="${c}" stroke-width="3.4"/>`+gl('M-10 66V110M-3 61V115M4 61V115M11 66V110M-17 78H17M-19 88H19M-17 98H17','#8b8f98aa',.8),
 gl('M0 -26L12 288','#17131f88',5)+gl('M0 -26L12 288',c,3.4)+gl('M0 -30L1.500 2','#2a2b31',8)+gl('M-3 -22Q-14 -4 1 0','#2a2b31',2)+gl('M7 272H17','#2a2b31',4),
 gp('M-10 -12H10L13 66H-13Z','#fbfaf6','#17131f77')+gl('M-12 46H12M-12.500 54H12.500',c,4)+gl('M-3 -10L-4 40M4 -10L5 40','#17131f22',1.4)
][k]
propNames.push('축구공','농구공','야구 배트','배드민턴 라켓','등산 스틱','스포츠 타월')
activeMoods.push(
 ['축구','활기차고 빠르게',[33,0,24,15,0],['#a02533','#ffffff','#ffffff','#26272d','#26365c'],{...gentBase,p:[6]},{},'축구 유니폼 · 쇼츠 · 축구화 · 축구공'],
 ['농구','넉넉하고 편하게',[31,0,25,14,0],['#26365c','#ffffff','#26365c','#ffffff','#e8a33a'],{...gentBase,p:[7]},{},'농구 유니폼 · 농구 쇼츠 · 농구화 · 농구공'],
 ['야구','시원하고 경쾌하게',[32,0,23,8,0],['#ffffff','#26365c','#f2f1ec','#26272d','#26365c'],{...gentBase,p:[8]},{3:[1,16,100]},'야구 유니폼 · 트레이닝 팬츠 · 볼캡 · 야구 배트']
)
Object.assign(activeMoods[4],{2:[30,33,27,13,0],6:'등산 재킷 · 등산 바지 · 등산화 · 버킷햇 · 백팩'})
Object.assign(activeMoods[2],{2:[25,0,17,16,0],6:'폴로 셔츠 · 슬랙스 · 골프화 · 웨빙 벨트 · 볼캡 · 골프채'})
activePicks[0]=[28,29,30,25,33,31,32,24,17,18,20,22,26,27]
activePicks[1]=[0,24,25,23,33,26,27,28,29,30,22,31,32,21,7,11]
activePicks[2]=[22,23,24,25,26,27,28,19,10,17,4,18]
activePicks[3]=[8,14,13,15,16,10,0,12,9,6]
menPicks[1].splice(3,0,24,27,28,29,30);menPicks[1].push(25,33,26);menPicks[0].splice(6,0,30);menPicks[2].push(22,28);menPicks[3].push(13,14)
// 여성복: 운동 스타일에서는 운동복을 앞에 두고, 다른 스타일에는 새 운동복을 섞지 않는다.
const sportFrom=[29,24,25,13]
function womenOrder(cat,order){
 if(cat>3)return order
 if(!sporty())return order.filter(i=>i<sportFrom[cat]||i===fit.cut[cat])
 const first=activePicks[cat].filter(i=>cat!==3||i!==12)
 return [...first,...order.filter(i=>!first.includes(i))]
}

// ══ 드레스 워치 ══ 악어무늬 가죽 줄 시계. [문자판, 작은 문자판, 바늘·눈금, 처음 줄 색, 처음 금속]
const dressWatches={9:['#e4e6e8','#d3d6d9','#c8835c',1,0],10:['#20222a','#2f323c','#e7c98a',0,1],11:['#1d3a63','#2b4d7c','#e9edf2',5,0],12:['#fbf5e6','#23345c','#b98a45',2,1],13:['#f7f4ec','#24262d','#24262d',0,0]}
function dressWatch(n,r,m,strap,L){
 const [face,sub,ink]=dressWatches[n],w=r*.62,f=v=>(v*r).toFixed(2),P=(d,c,s,k)=>gp(d,c,s,k)
 let v=P(`M${-w} ${-L}H${w}L${w*1.12} 0L${w} ${L}H${-w}L${-w*1.12} 0Z`,strap,'#17131f80',r*.06)
 // 악어무늬: 줄 양쪽에 불규칙한 칸
 const croc=s=>{let y=r*1.12,d='',i=0;while(y<L-r*.1){const h=r*(.34+(i%3)*.09),x=w*(i%2?.18:-.16);d+=`M${-w*.86} ${s*y}Q${x} ${s*(y+r*.09)} ${w*.86} ${s*(y-r*.03)}M${x} ${s*(y+r*.05)}Q${x+w*.14} ${s*(y+h*.5)} ${x-w*.05} ${s*Math.min(L,y+h)}`;y+=h;i++}return d}
 v+=gl(croc(1)+croc(-1),'#00000059',r*.055)+gl(`M${-w*.84} ${-L}V${-r}M${w*.84} ${-L}V${-r}M${-w*.84} ${r}V${L}M${w*.84} ${r}V${L}`,'#ffffff55',r*.045,`stroke-dasharray="${r*.13} ${r*.09}"`)
 // 러그·용두·단추
 v+=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>P(`M${f(a*.62)} ${f(b*.7)}L${f(a*.6)} ${f(b*1.22)}L${f(a*.76)} ${f(b*1.22)}L${f(a*.95)} ${f(b*.4)}Z`,m,'#17131f90',r*.045)).join('')
 v+=P(`M${f(.96)} ${f(-.15)}H${f(1.24)}V${f(.15)}H${f(.96)}Z`,m,'#17131f90',r*.045)+gl(`M${f(1.04)} ${f(-.06)}H${f(1.22)}M${f(1.04)} ${f(.06)}H${f(1.22)}`,'#17131f66',r*.03)
 if(n!==12)v+=[-32,32].map(a=>`<g transform="rotate(${a})">${P(`M${f(.95)} ${f(-.07)}H${f(1.12)}V${f(-.12)}H${f(1.24)}V${f(.12)}H${f(1.12)}V${f(.07)}H${f(.95)}Z`,m,'#17131f90',r*.045)}</g>`).join('')
 v+=gc(0,0,r,m,'#17131f90',r*.06)+gc(0,0,r*.93,'none','#ffffff88',r*.04)+gc(0,0,r*.86,face,'#17131f55',r*.04)
 const ticks=(k,a,b,c,s)=>gl(Array.from({length:k},(_,i)=>{const t=i*2*Math.PI/k,x=Math.cos(t),y=Math.sin(t);return `M${f(x*a)} ${f(y*a)}L${f(x*b)} ${f(y*b)}`}).join(''),c,r*s)
 v+=ticks(60,.83,.78,n===10||n===11?'#ffffff99':'#17131f88',.018)+ticks(12,.72,.56,ink,.07)
 if(n===12)v+=`<path d="M${f(-.34)} ${f(.34)}A${f(.34)} ${f(.34)} 0 0 1 ${f(.34)} ${f(.34)}Z" fill="${sub}" stroke="${ink}" stroke-width="${f(.03)}"/>`+gc(r*.06,r*.2,r*.1,'#f3d48a','none',0)+[[-.18,.26],[.22,.28],[-.05,.1]].map(([a,b])=>gc(a*r,b*r,r*.02,'#fff','none',0)).join('')
 else v+=[-.4,.4].map(a=>gc(a*r,0,r*.24,sub,'#17131f55',r*.03)+gc(a*r,0,r*.16,'none',n===9?'#ffffffaa':'#ffffff44',r*.02)+gl(`M${f(a)} 0V${f(-.17)}`,n===13?'#fff':ink,r*.035)).join('')+P(`M${f(-.08)} ${f(.38)}H${f(.08)}V${f(.52)}H${f(-.08)}Z`,'#fff','#17131f77',r*.025)
 return v+gl(`M0 0L${f(-.36)} ${f(-.26)}M0 0L${f(.56)} ${f(-.34)}`,ink,r*.085)+gl(`M${f(.12)} ${f(-.12)}L${f(-.42)} ${f(.44)}`,n===13?'#c03a2b':ink,r*.03)+gc(0,0,r*.06,ink,'#17131f77',r*.02)
}
function pickWatch(k){
 const g=structuredClone(gentOf(fit)),d=dressWatches[k]
 g.w[0]=k;if(d){g.w[1]=d[3];g.w[2]=d[4]}
 fit.gent=g;refreshFit()
}

// ══ 남성 헤어 ══ 요즘 많이 하는 머리. fitting.js의 머리 번호(0~11)에 이어 12번부터.
const menHairNames=['투블럭 크롭','가일컷','시스루 댄디','댄디컷','스포츠컷','슬릭백','섀도 펌','울프컷']
function menHair(n,h,cloth,path,line,duo){
 const fade=duo(`<g opacity=".62">${path('M127 82Q121 62 129 44L139 42L133 58L131 82Z',h,'none')}</g>`),st=(d,w=1.3)=>line(d,'#ffffff30',w),dk=(d,w=1.2)=>line(d,'#00000045',w)
 const top=d=>cloth(d,h)
 return [
  ()=>fade+top('M128 58Q121 36 135 26L140 20L148 19L155 13L163 17L172 13L179 19L188 23L193 33Q199 46 193 58L187 52L182 60L175 53L169 62L162 55L155 63L149 55L143 62L137 54L133 61Z')+st('M139 30L136 46M149 24L147 48M160 22L160 50M171 24L173 48M182 30L184 46')+dk('M144 34L142 54M155 30L154 54M166 30L168 54M177 32L178 52'),
  ()=>fade+top('M128 70Q119 44 132 28Q147 8 170 13Q196 15 199 42Q200 60 193 74L189 55Q183 43 171 34Q166 50 150 58Q139 63 134 56L131 72Z')+st('M170 32Q152 26 136 44M172 26Q152 16 134 36M176 34Q188 38 193 54')+dk('M168 38Q156 50 138 54M178 30Q192 36 195 50'),
  ()=>top('M126 82Q115 44 131 26Q148 9 170 13Q199 17 198 52Q199 70 193 82L189 63L185 71L178 54L172 67L166 50L162 45L157 62L150 53L144 69L139 57L134 70L131 63Z')+st('M160 18Q140 24 132 52M162 18Q184 22 192 50')+dk('M161 20Q152 34 148 52M164 20Q172 34 175 52M150 24Q140 38 138 56M176 24Q186 38 188 58'),
  ()=>top('M125 84Q112 46 127 27Q144 9 164 12Q197 11 200 46Q202 68 194 85L190 64Q184 67 178 63L172 67L165 63L158 67L150 63L143 67L136 63L131 67Z')+st('M160 16Q134 22 128 54M168 16Q192 24 196 52')+dk('M160 18Q146 34 144 60M164 18Q164 38 163 60M172 18Q182 34 181 60M152 20Q136 34 134 58'),
  ()=>fade+top('M129 66Q124 50 129 38L125 32L134 30L134 20L143 24L148 13L155 21L163 11L168 21L178 14L179 24L189 22L187 32L196 35L193 44Q197 56 192 66L187 52Q176 43 160 45Q144 43 133 53Z')+st('M136 30L141 42M148 22L150 40M163 20L162 40M178 24L173 40')+dk('M143 28L146 42M156 24L156 41M170 24L168 41M184 30L179 44'),
  ()=>fade+top('M129 53Q120 26 142 15Q166 4 187 17Q202 28 195 52L188 48Q182 37 160 36Q142 37 134 50Z')+st('M138 46Q136 28 150 16M148 40Q148 24 160 12M160 37Q162 22 170 13M172 38Q176 26 180 18M182 42Q188 32 188 24',1.5)+dk('M143 42Q142 26 154 14M154 38Q154 24 164 12M166 37Q170 24 175 15M178 40Q183 30 184 20'),
  ()=>top('M126 80Q115 71 122 60Q112 50 121 41Q117 27 131 26Q135 13 149 17Q158 6 170 15Q184 8 190 22Q204 25 200 40Q209 50 199 60Q204 72 194 80L190 64Q184 71 178 64Q172 71 165 63Q158 71 151 63Q145 71 139 63Q134 68 131 75Z')+st('M130 40Q136 32 142 40Q138 46 134 42M148 28Q156 20 161 30Q156 36 151 31M170 26Q179 20 182 31Q176 36 172 30M186 42Q194 38 195 48',1.5)+dk('M128 56Q134 50 139 57M144 46Q151 38 156 48Q151 55 146 50M164 44Q172 38 176 48Q170 55 166 49M182 56Q189 50 193 58M156 60Q161 54 166 60',1.5),
  ()=>top('M124 92Q110 50 127 28Q146 8 167 13Q200 15 201 50Q203 74 196 93L191 72L186 60Q176 51 166 36Q158 52 146 61L136 66L131 84Z')+st('M165 20Q140 24 130 58M168 20Q190 28 196 58')+dk('M164 30Q150 44 138 58M170 30Q182 44 191 60M126 60Q122 74 125 88M196 60Q201 74 197 88')
 ][n]()
}
const menHairBack=(n,h,cloth)=>n===7?cloth('M127 58Q117 88 122 112L129 108L134 117L141 110L147 119V80H173V119L179 110L186 117L191 108L198 112Q203 88 193 58Z',h):n===2||n===3||n===6?cloth('M126 56Q120 82 126 100L142 98V76H178V98L194 100Q200 82 194 56Z',h):''
menPicks[5]=activePicks[5]=[14,13,15,12,17,18,16,19,3,6,7,8,9,10,11]

// ══ 운동 소품 더하기 ══ 12번부터. 바닥에 놓는 것은 발 옆에 둔다.
propNames.push('배구공','럭비공','볼링공','탁구채','야구 글러브','권투 글러브','케틀벨','줄넘기','짐볼','스케이트보드','운동 가방','서핑보드')
const floorProp=k=>k>19
const propSize=[0,2.1,2.2,1.05,1.75,1.75,2,2.15,1.8,1.8,1.02,2,2,1.9,1.95,2,1.9,1.95,1.95,1.6]
const moreProps=(k,c)=>[
 gc(9,18,23,'#fdf6dc','#17131f99')+gp('M9 18Q-2 6 2 -4Q20 -8 30 8Q22 18 9 18Z',c,'#17131f66',.8)+gp('M9 18Q24 20 28 31Q14 44 -4 37Q-2 24 9 18Z','#2f5d9b','#17131f66',.8)+gl('M9 18Q-2 6 2 -4M9 18Q22 18 30 8M9 18Q24 20 28 31M9 18Q-2 24 -4 37M9 18Q-6 16 -13 20','#17131f88',1.2),
 `<g transform="translate(9 20) rotate(-32)">${gp('M-29 0Q-16 -17 0 -17Q16 -17 29 0Q16 17 0 17Q-16 17 -29 0Z','#a55a2c','#17131f99')+gl('M-19 -11Q-15 0 -19 11M19 -11Q15 0 19 11','#fffaf0',2.4)+gl('M-9 0H9M-6 -4V4M-2 -4V4M2 -4V4M6 -4V4','#fffaf0',1.7)}</g>`,
 gc(9,18,23,c,'#17131f99')+gc(5,8,2.6,'#17131f','none',0)+gc(13,7,2.6,'#17131f','none',0)+gc(10,14,2.6,'#17131f','none',0)+gl('M-6 10Q-2 0 6 -1','#ffffff88',2.6),
 gp('M-3 -14H3V12H-3Z','#c99a5b','#17131f88')+gp('M-18 32Q-18 12 -4 11H4Q18 12 18 32Q17 50 0 50Q-17 50 -18 32Z',c,'#17131f99')+gl('M-14 17Q0 22 14 17','#c99a5b',4)+gc(27,36,5,'#fffaf0','#17131f88'),
 gp('M-20 24Q-26 4 -16 -4Q-12 -10 -7 -4Q-4 -14 2 -10Q6 -16 11 -8Q18 -12 20 -2Q28 4 26 22Q24 44 4 45Q-14 44 -20 24Z','#9a5a2c','#17131f99')+gl('M-7 -4L-3 14M2 -10L3 13M11 -8L9 14M20 -2L15 17','#5d3318',1.6)+gp('M-16 -4L-8 -7L-3 12L-13 16Z','#7d4520','#17131f77',.7)+gl('M-14 28Q4 40 22 26','#f0d2a0',1.4,'stroke-dasharray="3 2.500"'),
 gp('M-11 -8H11L13 8H-13Z','#fbfaf6','#17131f88')+gp('M-14 7H14Q21 22 16 36Q8 46 -4 43Q-19 39 -18 22Z',c,'#17131f99')+gp('M12 10Q24 12 22 24Q18 33 9 28Q4 20 12 10Z',c,'#17131f99')+gl('M-12 14Q-14 24 -10 33','#ffffff88',2.4),
 gl('M-10 14Q-15 -8 0 -8Q15 -8 10 14','#17131f',8)+gl('M-10 14Q-15 -8 0 -8Q15 -8 10 14','#555a63',5.4)+gc(0,28,19,c,'#17131f99')+gp('M-13 41H13V46H-13Z','#17131f','none')+gl('M-11 22Q-8 14 0 13','#ffffff88',2.4),
 gp('M-4 -16H4V12H-4Z','#26272d','#17131f88')+gl('M0 12Q-34 70 4 118Q46 150 38 80Q32 34 8 6',c,3)+gp('M4 -16H11V8H4Z','#3a3d45','#17131f88'),
 gc(0,-46,46,c,'#17131f88')+gl('M-40 -62Q0 -78 40 -62M-46 -46Q0 -56 46 -46M-40 -28Q0 -34 40 -28','#ffffff40',2)+gl('M-28 -70Q-20 -84 -4 -86','#ffffff99',4),
 `<g transform="rotate(8)">${gp('M-14 -150Q-14 -168 0 -168Q14 -168 14 -150V-20Q14 -2 0 -2Q-14 -2 -14 -20Z',c,'#17131f99')+gl('M-14 -96L14 -124M-14 -76L14 -104M-14 -56L14 -84','#fffaf0',4)}${[-138,-32].map(y=>gp(`M12 ${y-10}H22V${y+10}H12Z`,'#aab0b9','#17131f88')+gc(23,y-9,7,'#fbfaf6','#17131f99')+gc(23,y+9,7,'#fbfaf6','#17131f99')).join('')}</g>`,
 gl('M-26 -44Q-24 -78 0 -78Q24 -78 26 -44','#17131f',5)+gp('M-46 -40Q-48 -50 -36 -50H36Q48 -50 46 -40L42 -4Q41 0 36 0H-36Q-41 0 -42 -4Z',c,'#17131f99')+gp('M-46 -38H46L45 -27H-45Z','#17131f33','none')+gl('M-22 -50V0M22 -50V0','#17131f66',5)+gl('M-14 -44H14','#fffaf0',2.4)+gp('M-13 -26H13V-10H-13Z','#fffaf0','#17131f66',.8),
 `<g transform="rotate(5)">${gp('M0 -330Q30 -270 29 -170Q28 -50 11 0H-11Q-28 -50 -29 -170Q-30 -270 0 -330Z','#fbf5e6','#17131f99')+gp('M-28 -205Q0 -190 28 -205L29 -165Q0 -150 -29 -165Z',c,'none')+gp('M-29 -150Q0 -135 29 -150L28 -128Q0 -113 -28 -128Z','#2f5d9b','none')+gl('M0 -326V-4','#17131f55',1.4)}</g>`
][k]

// ══ 옷장 맨 위: 이전 · 다른 스타일로 바꿔 입기 ══ 스타일마다 입던 옷을 기억해 두었다가 돌아오면 다시 보여 준다.
const wornLooks={}
function lookBar(){
 const now=style==='season4'?'season3':style==='yogamen'?'active':style
 return `<nav class="lookBar" aria-label="스타일 바꾸기">${catalogs[male].map(k=>`<button aria-pressed="${k===now}" onclick="switchStyle('${k}')">${names[k]}</button>`).join('')}</nav>`
}
function switchStyle(k){
 if(k===style)return
 const me={cm:fit.cm,skin:fit.skin,hair:fit.hair,eye:fit.eye,shape:fit.shape,lipColor:fit.lipColor},head=fit.cut[5],t=fitTone
 wornLooks[male+style+t]=structuredClone(fit)
 style=k;start(t,true)
 const worn=wornLooks[male+k+t]
 if(worn)fit=structuredClone(worn)
 Object.assign(fit,me);fit.cut[5]=head;hideCoat=false
 refreshFit()
}

// ══ 벨트 더하기 ══ 8번부터. 상표 모양은 쓰지 않고 가죽 결과 버클 생김새만 살렸다.
function moreBelt(n,g,hw,h){
 const c=gentLeathers[g.b[1]][1],m=gentMetals[g.b[2]][1],q=h/2,edge='#17131f90',f=v=>v.toFixed(2)
 const strap=(fill=c)=>gp(`M${-hw} ${-q}H${hw}V${q}H${-hw}Z`,fill,'#17131f88',h*.05),fine=gl(`M${-hw} ${-q*.66}H${hw}M${-hw} ${q*.66}H${hw}`,'#ffffff30',h*.045)
 const shine=(x,y,w)=>gl(`M${f(x)} ${f(y)}h${f(w)}`,'#ffffffb0',h*.07),holes=gl([1.9,2.5,3.1].map(x=>`M${f(-x*h)} 0h.01`).join(''),'#0c0a0f',h*.13)
 const frame=(x,w,r,t=.17)=>`<rect x="${f(x-w)}" y="${f(-q*1.4)}" width="${f(w*2)}" height="${f(q*2.8)}" rx="${f(r)}" fill="none" stroke="#17131f80" stroke-width="${f(h*(t+.08))}"/><rect x="${f(x-w)}" y="${f(-q*1.4)}" width="${f(w*2)}" height="${f(q*2.8)}" rx="${f(r)}" fill="none" stroke="${m}" stroke-width="${f(h*t)}"/>`
 const loop=x=>gp(`M${f(x)} ${-q*1.13}h${f(h*.34)}V${q*1.13}h${f(-h*.34)}Z`,c,edge,h*.05),keeper=x=>gp(`M${f(x)} ${f(-q*1.2)}h${f(h*.32)}V${f(q*1.2)}h${f(-h*.32)}Z`,m,edge,h*.05)+shine(x+h*.06,-q*.8,h*.16)
 const prong=(a,b)=>gl(`M${f(a)} 0H${f(b)}`,'#17131f70',h*.22)+gl(`M${f(a)} 0H${f(b)}`,m,h*.15)
 switch(n){
 case 0:{ // 촘촘한 꼬임: 물고기뼈처럼 엮은 가죽, 끝은 매끈한 가죽
  let v=strap(),a='',b='';for(let x=-hw;x<hw-h*.36;x+=h*.3){a+=`M${f(x)} ${-q}L${f(x+h*.34)} 0`;b+=`M${f(x+h*.34)} 0L${f(x)} ${q}`}
  return v+gl(a+b,'#0000006b',h*.09)+gl(a.replace(/M(\S+) /g,(_,x)=>`M${f(+x+h*.1)} `),'#ffffff33',h*.05)+gp(`M${f(h*.7)} ${-q}H${f(h*2.5)}V${q}H${f(h*.7)}Z`,c,'#17131f66',h*.04)+gl(`M${f(h*1.7)} ${-q*.7}H${f(h*2.4)}M${f(h*1.7)} ${q*.7}H${f(h*2.4)}`,'#ffffff55',h*.05,`stroke-dasharray="${f(h*.14)} ${f(h*.1)}"`)+frame(0,h*.72,h*.34)+prong(-h*.72,h*.7)+loop(h*1.2)}
 case 1:return strap()+fine+holes+`<path d="M${f(h*.75)} ${f(-q*1.4)}H${f(-h*.35)}A${f(q*1.4)} ${f(q*1.4)} 0 0 0 ${f(-h*.35)} ${f(q*1.4)}H${f(h*.75)}" fill="none" stroke="#17131f80" stroke-width="${f(h*.26)}"/><path d="M${f(h*.75)} ${f(-q*1.4)}H${f(-h*.35)}A${f(q*1.4)} ${f(q*1.4)} 0 0 0 ${f(-h*.35)} ${f(q*1.4)}H${f(h*.75)}" fill="none" stroke="${m}" stroke-width="${f(h*.18)}"/>`+prong(-h*1.02,h*.75)+gp(`M${f(h*.7)} ${f(-q*1.45)}h${f(h*.42)}V${f(q*1.45)}h${f(-h*.42)}Z`,m,edge,h*.05)+shine(h*.78,-q,h*.22)+loop(h*1.4)
 case 2:return strap()+fine+holes+frame(0,h*.78,h*.04)+prong(-h*.78,h*.2)+keeper(h*1.2)+loop(h*1.85)
 case 3:return strap()+fine+holes+gp(`M${f(-h*1.15)} ${f(-q*1.45)}H${f(h*1.15)}V${f(q*1.45)}H${f(-h*1.15)}Z`,'#1b1b20',m,h*.13)+gl(`M${f(-h*.95)} ${f(-q*1.05)}L${f(-h*.35)} ${f(-q*1.05)}`,'#ffffff55',h*.07)+loop(h*1.6)
 case 4:return strap()+gp(`M${f(-h*1.7)} ${f(-q*1.12)}h${f(h*.5)}V${f(q*1.12)}h${f(-h*.5)}ZM${f(h*1.2)} ${f(-q*1.12)}h${f(h*.5)}V${f(q*1.12)}h${f(-h*.5)}Z`,'#1b1b20',edge,h*.05)+gp(`M${f(-h*1.1)} ${f(-q*1.35)}H${f(-h*.3)}Q0 ${f(-q*.85)} ${f(h*.3)} ${f(-q*1.35)}H${f(h*1.1)}V${f(q*1.35)}H${f(h*.3)}Q0 ${f(q*.85)} ${f(-h*.3)} ${f(q*1.35)}H${f(-h*1.1)}Z`,m,edge,h*.06)+gl(`M${f(-h*.85)} ${f(-q*.95)}V${f(q*.95)}M${f(h*.85)} ${f(-q*.95)}V${f(q*.95)}`,'#17131f66',h*.07)+shine(-h*.6,-q*.7,h*.5)
 case 5:return strap()+fine+frame(0,h*.52,h*.02,.15)+gl(`M${f(-h*.16)} ${f(-q*1.4)}V${f(q*1.4)}`,m,h*.13)
 case 6:{let v=strap(),d='';for(let x=-hw;x<hw;x+=h*.62)d+=`M${f(x)} ${-q}L${f(Math.min(hw,x+h*.62))} ${q}M${f(Math.min(hw,x+h*.62))} ${-q}L${f(x)} ${q}`;return v+gl(d,'#00000055',h*.07)+gl(d,'#ffffff26',h*.03)+frame(0,h*.74,h*.2)+prong(-h*.74,h*.7)+loop(h*1.2)}
 case 7:{let v=strap(),d='',i=0;for(let x=-hw+h*.3;x<hw;x+=h*(.42+(i%3)*.12),i++)d+=`M${f(x)} ${-q}Q${f(x+h*.14)} 0 ${f(x-h*.04)} ${q}M${f(x+h*.05)} ${f(q*(i%2?.25:-.2))}h${f(h*.36)}`;return v+gl(d,'#00000066',h*.06)+frame(0,h*.72,h*.12)+prong(-h*.72,h*.7)+keeper(h*1.15)+loop(h*1.75)}
 case 8:{let v=strap('#d9c9a4'),s='',t='';for(let x=-hw;x<hw;x+=h*1.05){s+=`M${f(x)} ${-q}V${q}M${f(x+h*.24)} ${-q}V${q}`;t+=`M${f(x+h*.64)} ${-q}V${q}`}return v+gl(s+`M${-hw} ${f(-q*.25)}H${hw}`,'#26365ccc',h*.1)+gl(t+`M${-hw} ${f(q*.42)}H${hw}`,'#2f6b52cc',h*.06)+gp(`M${f(h*.75)} ${-q}H${f(h*2)}V${q}H${f(h*.75)}Z`,c,edge,h*.04)+frame(0,h*.74,h*.08)+prong(-h*.74,h*.7)+loop(h*1.15)}
 case 9:return strap()+gl(`M${-hw} ${f(-q*.86)}H${hw}M${-hw} ${f(q*.86)}H${hw}`,'#c9925a',h*.13)+holes+frame(0,h*.7,h*.26)+prong(-h*.7,h*.68)+loop(h*1.15)
 case 10:return strap()+gp(`M${-hw} ${f(-q*.22)}H${hw}V${f(q*.22)}H${-hw}Z`,'#f2efe6','none')+[-h*.2,h*.3].map(x=>`<path d="M${f(x-h*.4)} ${f(-q*1.35)}V${f(q*1.35)}Q${f(x+h*.95)} ${f(q*1.35)} ${f(x+h*.72)} 0Q${f(x+h*.95)} ${f(-q*1.35)} ${f(x-h*.4)} ${f(-q*1.35)}Z" fill="none" stroke="#17131f77" stroke-width="${f(h*.22)}"/><path d="M${f(x-h*.4)} ${f(-q*1.35)}V${f(q*1.35)}Q${f(x+h*.95)} ${f(q*1.35)} ${f(x+h*.72)} 0Q${f(x+h*.95)} ${f(-q*1.35)} ${f(x-h*.4)} ${f(-q*1.35)}Z" fill="none" stroke="${m}" stroke-width="${f(h*.14)}"/>`).join('')
 case 11:return strap()+fine+gp(`M${f(-h*.95)} 0Q${f(-h*.95)} ${f(-q*1.6)} 0 ${f(-q*1.6)}Q${f(h*.95)} ${f(-q*1.6)} ${f(h*.95)} 0Q${f(h*.95)} ${f(q*1.6)} 0 ${f(q*1.6)}Q${f(-h*.95)} ${f(q*1.6)} ${f(-h*.95)} 0Z`,m,edge,h*.06)+`<ellipse rx="${f(h*.72)}" ry="${f(q*1.2)}" fill="none" stroke="#17131f55" stroke-width="${f(h*.05)}"/>`+gl(`M${f(-h*.5)} ${f(q*.4)}Q${f(-h*.25)} ${f(-q*.6)} 0 ${f(q*.1)}Q${f(h*.25)} ${f(-q*.6)} ${f(h*.5)} ${f(q*.4)}`,'#17131f77',h*.08)
 }
}
const beltOrder=[0,1,8,9,10,2,11,13,15,14,4,3,12,17,16,5,18,19,7,6]

// ══ 공간: 카페(7) · 전시장(8) · 백화점(9) · 식물원(10) · 번화가(11) ══ 가운데(140~260)는 사람이 서는 자리라 비워 둔다. 그림과 진열품에는 고른 팔레트 색을 쓴다.
function placeScene(mode,id){
 const c=types[fitTone].colors.map(x=>x[1])
 const grad=(n,stops,flat)=>`<linearGradient id="${id}${n}" ${flat?'':'x2="0" y2="1"'}>${stops.map(([o,k])=>`<stop offset="${o}" stop-color="${k}"/>`).join('')}</linearGradient>`
 const shade='<ellipse cx="200" cy="502" rx="92" ry="10" fill="#1d1410" opacity=".2"/>'
 if(mode===7){
  const lamp=(x,y,k)=>`<path d="M${x} 0V${y}" stroke="#2b211c" stroke-width="1.6"/><ellipse cx="${x}" cy="${y+36}" rx="44" ry="30" fill="#ffe2a3" opacity=".26"/><path d="M${x-5} ${y}H${x+5}L${x+7} ${y+8}Q${x+22} ${y+14} ${x+23} ${y+29}H${x-23}Q${x-22} ${y+14} ${x-7} ${y+8}Z" fill="${k}"/><path d="M${x-23} ${y+29}H${x+23}" stroke="#00000040" stroke-width="2"/><ellipse cx="${x}" cy="${y+30}" rx="9" ry="6" fill="#fff3cf"/>`
  const cup=(x,y,k)=>`<path d="M${x} ${y}h15l-2 11q-5 4-11 0Z" fill="${k}"/><path d="M${x+15} ${y+2}q6 0 4 5l-5 2" fill="none" stroke="${k}" stroke-width="2"/>`
  return `<defs>${grad('w',[[0,'#efe0c8'],[1,'#e0c9a8']])}${grad('s',[[0,'#cfe3e6'],[.7,'#f5efdc'],[1,'#e7d9b8']])}${grad('f',[[0,'#8b5a38'],[1,'#b67c4f']])}${grad('t',[[0,'#7a4c2f'],[1,'#5b3521']])}</defs>
  <rect width="400" height="550" fill="url(#${id}w)"/>
  <path d="M0 288H400V404H0Z" fill="#4c5a4c"/><path d="M0 288H400" stroke="#39443a" stroke-width="5"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*54+8} 304H${i*54+48}V392H${i*54+8}Z" fill="none" stroke="#63725f" stroke-width="2"/>`).join('')}
  <path d="M14 78H142V276H14Z" fill="#4a3022"/><path d="M21 85H135V269H21Z" fill="url(#${id}s)"/>
  <path d="M21 212Q40 190 58 206T96 200T135 210V269H21Z" fill="#8fa583"/><path d="M21 238Q60 222 135 240V269H21Z" fill="#6f8a68"/>
  <path d="M78 85V269M21 150H135" stroke="#4a3022" stroke-width="5"/><path d="M30 95L62 95L30 142Z M88 95H112L88 130Z" fill="#fff" opacity=".32"/><path d="M8 276H148V286H8Z" fill="#3b251a"/>
  <path d="M28 276V260H46V276Z" fill="#c9764f"/><path d="M37 262Q24 246 26 232Q38 242 37 262Q38 240 50 234Q51 250 37 262" fill="#3f6b48"/>
  <path d="M262 74H390V170H262Z" fill="#5a3a27"/><path d="M268 80H384V164H268Z" fill="#2c3431"/>
  <path d="M280 94H330M280 110H352M280 122H340M280 134H348M280 146H334" stroke="#efe6d2" stroke-width="2.4" opacity=".75"/><path d="M362 110h10M362 122h10M362 134h10M362 146h10" stroke="${c[3]}" stroke-width="2.4"/>
  <path d="M262 206H390V212H262Z" fill="#5a3a27"/>${[270,288,306].map((x,i)=>cup(x,194,['#fffaf0',c[1],'#fffaf0'][i])).join('')}<path d="M332 182h13v24h-13Z" fill="${c[5]}"/><path d="M350 176h11v30h-11Z" fill="#d9c7a6"/><path d="M366 186h14v20h-14Z" fill="${c[2]}"/>
  <path d="M286 262H350V312H286Z" fill="#c9ccce"/><path d="M282 254H354V266H282Z" fill="#8f9598"/><path d="M294 276H342V300H294Z" fill="#4a4f52"/><path d="M304 276V288M332 276V288" stroke="#e8eaeb" stroke-width="4"/><circle cx="318" cy="260" r="3" fill="${c[1]}"/>${cup(297,290,'#fffaf0')}
  <path d="M362 300Q362 270 382 270T400 300V312H362Z" fill="#ffffff" opacity=".4"/><path d="M366 300q8-9 16 0ZM383 300q8-9 16 0Z" fill="#c68745"/>
  <path d="M258 312H400V326H258Z" fill="#7b4e31"/><path d="M264 326H400V424H264Z" fill="url(#${id}t)"/>${[0,1,2].map(i=>`<path d="M${274+i*44} 338h36v74h-36Z" fill="none" stroke="#8b5f40" stroke-width="2.4"/>`).join('')}
  <path d="M0 404H264V424H400V550H0Z" fill="url(#${id}f)"/><path d="M0 432H400M0 466H400M0 506H400M60 404L20 432M150 404L140 432M250 404L262 432M100 432L72 466M210 432V466M330 432L362 466M40 466L0 506M160 466L148 506M280 466L306 506M84 506L60 550M210 506V550M350 506L380 550" stroke="#5e3a24" stroke-width="1.6" opacity=".55"/>
  <ellipse cx="70" cy="516" rx="52" ry="9" fill="#1d1410" opacity=".25"/><path d="M66 420H74V506H66Z" fill="#2d2522"/><path d="M44 512Q70 498 96 512Z" fill="#2d2522"/><ellipse cx="70" cy="420" rx="54" ry="11" fill="#3b271c"/><ellipse cx="70" cy="416" rx="54" ry="11" fill="#a96f45"/>
  <ellipse cx="54" cy="412" rx="14" ry="3.6" fill="#fffaf0"/>${cup(46,399,'#fffaf0')}<ellipse cx="53.500" cy="400" rx="7" ry="1.800" fill="#6a3f24"/><path d="M86 413v-14h9v14Z" fill="${c[0]}"/><path d="M90 400Q82 390 84 380Q92 388 90 400Q92 386 100 382Q100 394 90 400" fill="#4f7a55"/>
  ${lamp(56,30,c[1])}${lamp(200,8,'#2f4a3f')}${lamp(338,30,c[1])}${shade}`
 }
 if(mode===8){
  const frame=(x,y,w,h,art)=>`${y<200?`<path d="M${x-26} ${y+h+50}L${x+w*.36} 26H${x+w*.64}L${x+w+26} ${y+h+50}Z" fill="#fff6dc" opacity=".34"/>`:''}<path d="M${x+3} ${y+5}h${w}v${h}h${-w}Z" fill="#3b3532" opacity=".22"/><path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="#2c2725"/><svg x="${x+4}" y="${y+4}" width="${w-8}" height="${h-8}" viewBox="0 0 100 140" preserveAspectRatio="none"><path d="M0 0H100V140H0Z" fill="#fbf7ee"/>${art}</svg>`
  const spot=x=>`<path d="M${x-3} 17h6v8h-6Z" fill="#26262a"/><path d="M${x-8} 24h16l4 15h-24Z" fill="#26262a"/><ellipse cx="${x}" cy="39" rx="11" ry="3" fill="#fff3c9"/>`
  const post=x=>`<ellipse cx="${x}" cy="437" rx="11" ry="3.500" fill="#8a6a2f"/><path d="M${x-2} 388h4v48h-4Z" fill="#c79b45"/><circle cx="${x}" cy="386" r="4.500" fill="#dab865"/>`
  return `<defs>${grad('w',[[0,'#e2dfda'],[.6,'#f7f5f1'],[1,'#ebe7e1']])}${grad('f',[[0,'#b9b4ad'],[1,'#dcd8d1']])}</defs>
  <rect width="400" height="550" fill="url(#${id}w)"/><path d="M0 0H400V14H0Z" fill="#c9c5bf"/><path d="M0 14H400V18H0Z" fill="#26262a"/>
  ${frame(14,96,112,190,`<path d="M0 88Q30 62 58 84T100 74V140H0Z" fill="${c[7]}"/><path d="M0 112Q36 92 100 108V140H0Z" fill="${c[6]}"/><circle cx="64" cy="42" r="22" fill="${c[1]}"/><path d="M0 60H100" stroke="${c[3]}" stroke-width="5"/>`)}
  ${frame(274,78,112,150,`<path d="M0 0H52V66H0Z" fill="${c[4]}"/><path d="M52 0H100V38H52Z" fill="${c[0]}"/><path d="M52 38H100V96H52Z" fill="#fbf7ee"/><path d="M0 66H52V140H0Z" fill="${c[2]}"/><path d="M52 96H100V140H52Z" fill="${c[7]}"/><path d="M52 0V140M0 66H52M52 38H100M52 96H100" stroke="#2c2725" stroke-width="4"/>`)}
  ${frame(292,262,76,76,`<path d="M10 128Q24 20 50 20T90 128Z" fill="${c[5]}"/><path d="M28 128Q36 62 50 62T72 128Z" fill="${c[3]}"/>`)}
  <path d="M134 262h20v13h-20ZM254 214h14v10h-14Z" fill="#fff" stroke="#c9c3ba" stroke-width="1"/><path d="M137 267h13M137 271h9M257 218h8" stroke="#9b948b" stroke-width="1.200"/>
  <path d="M0 392H400V404H0Z" fill="#fffdf9"/><path d="M0 404H400" stroke="#aaa49c" stroke-width="1.600"/><path d="M0 405H400V550H0Z" fill="url(#${id}f)"/>
  <path d="M14 405H126L112 486H4ZM274 405H386L398 476H288Z" fill="#fff" opacity=".2"/><path d="M0 452H400M0 505H400M98 405L52 550M200 405V550M302 405L348 550" stroke="#a7a199" stroke-width="1" opacity=".6"/>
  ${post(18)}${post(70)}${post(122)}<path d="M18 392Q44 420 70 392Q96 420 122 392" fill="none" stroke="${c[1]}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="334" cy="478" rx="58" ry="7" fill="#1d1a18" opacity=".18"/><path d="M288 444h8v32h-8ZM370 444h8v32h-8Z" fill="#2c2725"/><path d="M278 430H390V446H278Z" fill="#c69a6d"/><path d="M278 430H390L382 424H288Z" fill="#ddb68b"/>
  ${[48,96,304,352].map(spot).join('')}${shade}`
 }
 if(mode===10){
  const palm=(x,y,k,s=1,flip=1)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">${[-78,-52,-26,0,26,52,78].map((a,i)=>`<path transform="rotate(${a})" d="M0 0Q-15-46 0-104Q15-46 0 0Z" fill="${i%2?k:'#2f6a4a'}"/><path transform="rotate(${a})" d="M0 0V-96" stroke="#d6e8bd" stroke-width="1.200" opacity=".6"/>`).join('')}</g>`
  const mon=(x,y,r,s,k)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q-38-8-36-46Q-30-82 0-92Q30-82 36-46Q38-8 0 0Z" fill="${k}"/><path d="M-37-52L-12-44M-34-28L-10-26M37-52L12-44M34-28L10-26M-25-74L-8-60M25-74L8-60" stroke="#e4eddc" stroke-width="5"/><path d="M0 0V-86" stroke="#cfe2b8" stroke-width="2"/></g>`
  const flower=(x,y,k,r=7)=>[0,72,144,216,288].map(a=>`<circle cx="${(x+Math.cos(a*Math.PI/180)*r*.8).toFixed(1)}" cy="${(y+Math.sin(a*Math.PI/180)*r*.8).toFixed(1)}" r="${(r*.62).toFixed(1)}" fill="${k}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${(r*.42).toFixed(1)}" fill="#fff2c2"/>`
  const pot=(x,y,k)=>`<path d="M${x-15} ${y}L${x} 0L${x+15} ${y}" stroke="#6d5a48" stroke-width="1.200" fill="none"/><path d="M${x-17} ${y}h34l-5 21q-12 6-24 0Z" fill="${k}"/><path d="M${x-15} ${y}Q${x-29} ${y+14} ${x-25} ${y+44}M${x-6} ${y}Q${x-13} ${y+30} ${x-9} ${y+58}M${x+8} ${y}Q${x+14} ${y+26} ${x+9} ${y+48}M${x+15} ${y}Q${x+30} ${y+16} ${x+26} ${y+38}" stroke="#4c8757" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/><path d="M${x-18} ${y+2}Q${x-10} ${y-20} ${x} ${y-4}Q${x+10} ${y-20} ${x+18} ${y+2}Z" fill="#5b9a61"/>`
  return `<defs>${grad('w',[[0,'#bfe0e8'],[.7,'#eaf5ea'],[1,'#dbe9cf']])}${grad('f',[[0,'#cdbfa6'],[1,'#e8ddc8']])}</defs>
  <rect width="400" height="550" fill="url(#${id}w)"/>
  <path d="M0 330Q60 276 118 316T236 306T340 312T400 298V400H0Z" fill="#a9cba2"/><path d="M0 352Q80 318 150 346T300 340T400 334V404H0Z" fill="#86b387"/>
  <path d="M20 400V170Q20 20 200 20T380 170V400M74 400V176Q74 62 200 62T326 176V400M132 400V182Q132 108 200 108T268 182V400M200 20V108M20 170H132M268 170H380M20 250H132M268 250H380M20 330H132M268 330H380M44 104L92 128M96 52L122 86M356 104L308 128M304 52L278 86" fill="none" stroke="#f7faf4" stroke-width="5"/><path d="M20 400V170Q20 20 200 20T380 170V400" fill="none" stroke="#5f7d6d" stroke-width="7"/><path d="M0 0H400V46Q330 12 200 12T0 46Z" fill="#5f7d6d" opacity=".9"/>
  <path d="M46 40L132 40 60 400H-40ZM250 40L300 40 330 400H232Z" fill="#fff" opacity=".17"/>
  <path d="M0 396H400V550H0Z" fill="#577b4d"/><path d="M152 396H248L330 550H70Z" fill="url(#${id}f)"/><path d="M146 414H254M136 436H264M122 464H278M104 500H296M178 396L166 414M222 396L236 414M196 414L192 436M158 436L144 464M244 436L254 464M202 464L200 500M150 500L136 550M252 500L268 550" stroke="#a8987c" stroke-width="1.600" opacity=".75"/>
  <path d="M58 402L66 270H78L82 402Z" fill="#8a6847"/><path d="M320 402L326 292H338L344 402Z" fill="#8a6847"/><path d="M61 380h20M62 356h18M64 330h16M65 304h14M322 384h20M323 360h18M325 334h15" stroke="#5f452c" stroke-width="2"/>
  ${palm(72,274,'#3f8658',1.05)}${palm(332,296,'#4a9160',.98)}
  <path d="M0 402Q30 380 62 398T126 400L108 452H0ZM274 400Q306 380 338 398T400 396V452H290Z" fill="#3f6f46"/><path d="M0 440Q40 414 84 438L64 550H0ZM312 440Q356 414 400 436V550H336Z" fill="#335f3e"/>
  ${[[18,410,1],[42,398,2],[68,412,0],[94,404,1],[118,414,3],[288,410,2],[312,400,0],[336,412,1],[362,400,3],[386,412,2]].map(([x,y,k])=>flower(x,y,c[k],8)).join('')}${[[22,456,3,11],[54,446,0,12],[352,448,1,12],[384,458,2,11]].map(([x,y,k,r])=>flower(x,y,c[k],r)).join('')}
  ${mon(6,560,24,1,'#2c6b49')}${mon(52,568,-6,.82,'#3d8559')}${mon(394,560,-24,1,'#2c6b49')}${mon(346,568,8,.82,'#3d8559')}
  ${pot(118,66,c[3])}${pot(284,66,c[3])}${shade}`
 }
 if(mode===11){
  const win=(x,y,cols,rows,w,h,gx,gy,k)=>Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,i)=>`<path d="M${x+i*gx} ${y+r*gy}h${w}v${h}h${-w}Z" fill="${(r*3+i*5)%4?k:'#5c6385'}"/>`).join('')).join('')
  const sign=(x,y,w,h,k,mark)=>`<path d="M${x-5} ${y-5}h${w+10}v${h+10}h${-w-10}Z" fill="${k}" opacity=".3"/><path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="${k}"/><path d="M${x+3} ${y+3}h${w-6}v${h-6}h${6-w}Z" fill="none" stroke="#fff" stroke-width="1.500" opacity=".85"/>${mark}`
  const walker=(x,y,s,k)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${k}"><circle cx="0" cy="-43" r="5"/><path d="M-7-36Q0-41 7-36L9-15H5L6 0H1L0-14-2 0H-7L-5-15H-9Z"/></g>`
  return `<defs>${grad('w',[[0,'#38406f'],[.45,'#8a6f9c'],[.72,'#f0a98b'],[1,'#ffd9a8']])}${grad('l',[[0,'#3a3f5e'],[1,'#4d5069']])}${grad('r',[[0,'#4a4260'],[1,'#5d5068']])}${grad('f',[[0,'#7b6f7c'],[1,'#4b4656']])}${grad('s',[[0,'#fff0c4'],[1,'#ffd58a']])}</defs>
  <rect width="400" height="550" fill="url(#${id}w)"/>
  <path d="M140 390V190H166V150H190V212H208V172H236V228H262V390Z" fill="#6f5f86"/>${win(146,200,2,8,6,9,11,20,'#ffd99a')}${win(172,162,1,10,6,9,11,20,'#ffd99a')}${win(213,184,2,9,6,9,11,20,'#ffd99a')}
  <path d="M0 24L112 66V396H0Z" fill="url(#${id}l)"/><path d="M112 118L148 134V392H112Z" fill="#5a5876"/><path d="M400 14L290 62V396H400Z" fill="url(#${id}r)"/><path d="M290 124L252 140V392H290Z" fill="#695c7a"/>
  ${win(12,80,3,5,20,24,31,38,'#ffe0a0')}${win(118,150,2,6,9,15,14,30,'#ffe0a0')}${win(306,78,3,5,20,24,30,38,'#ffe0a0')}${win(258,156,2,6,9,15,14,30,'#ffe0a0')}
  <path d="M0 286H112V396H0ZM290 286H400V396H290Z" fill="#2b2a3c"/><path d="M6 312H46V392H6ZM52 312H104V392H52ZM298 312H350V392H298ZM356 312H394V392H356Z" fill="url(#${id}s)"/>
  <path d="M0 284H112L118 306H0Z" fill="${c[1]}"/><path d="M14 284h14v22h-14ZM42 284h14v22h-14ZM70 284h14v22h-14ZM98 284h14l5 22h-19Z" fill="#fff6e4"/><path d="M290 284H400V306H284Z" fill="${c[7]}"/><path d="M302 284h14v22h-14ZM330 284h14v22h-14ZM358 284h14v22h-14ZM386 284h14v22h-14Z" fill="#fff6e4"/>
  <path d="M70 336q8-9 16 0l5 30q-13 7-26 0ZM78 366v22M70 388h16" fill="${c[2]}" stroke="#7a5b3c" stroke-width="2"/><path d="M314 336q8-9 16 0l-2 16 8 34h-28l8-34Z" fill="${c[0]}"/><path d="M364 366h22v18h-22Z" fill="${c[3]}"/><path d="M369 366q6-13 12 0" fill="none" stroke="#5d432d" stroke-width="2"/><path d="M14 350h24v4H14ZM14 374h24v4H14Z" fill="#b98a4e"/><path d="M18 338h8v12h-8ZM29 342h7v8h-7ZM17 364h16v10h-16Z" fill="${c[5]}"/>
  ${sign(92,170,24,82,c[0],'<path d="M104 184l7 8-7 8-7-8ZM104 208v30M97 216h14M97 228h14" fill="#fff" stroke="#fff" stroke-width="2"/>')}${sign(284,152,24,74,c[1],'<circle cx="296" cy="172" r="7" fill="none" stroke="#fff" stroke-width="2.500"/><path d="M289 192h14M289 202h14M289 212h14" stroke="#fff" stroke-width="2.500"/>')}${sign(334,226,56,30,c[4],'<path d="M346 248v-9h16v9ZM349 239q5-9 10 0M368 238h14M368 246h10" fill="none" stroke="#fff" stroke-width="2.200"/>')}${sign(12,230,56,28,c[3],'<path d="M24 238h14v7q-7 7-14 0ZM38 240q6 0 0 5M46 240h14M46 248h10" fill="none" stroke="#fff" stroke-width="2.200"/>')}
  <path d="M0 108Q100 168 200 122T400 100M0 60Q110 112 214 74T400 50" fill="none" stroke="#2b2a3c" stroke-width="1.400"/>${[[22,119],[58,134],[98,143],[140,141],[180,130],[222,114],[262,106],[306,102],[350,101],[388,100],[40,76],[84,89],[130,93],[176,86],[220,72],[264,63],[310,57],[356,53]].map(([x,y])=>`<circle cx="${x}" cy="${y+6}" r="8" fill="#ffe7a6" opacity=".35"/><circle cx="${x}" cy="${y+6}" r="3.400" fill="#fff4cf"/>`).join('')}
  <path d="M0 394H400V550H0Z" fill="url(#${id}f)"/><path d="M0 394H140L74 440H0ZM260 394H400V440H326Z" fill="#a397a1"/><path d="M0 440H74L70 447H0ZM400 440H326L330 447H400Z" fill="#6d6472"/>
  ${walker(150,404,.62,'#3f3a55')}${walker(164,402,.56,'#544b68')}${walker(240,402,.58,'#3f3a55')}${walker(253,408,.7,'#4b4361')}${walker(126,416,.86,'#38344d')}
  ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*52-2} 470h30l${(i-3.5)*5} 50h-34Z" fill="#f4eee6" opacity=".86"/>`).join('')}
  <path d="M34 214V440M366 214V440" stroke="#24222f" stroke-width="5"/><path d="M26 440h16v7h-16ZM358 440h16v7h-16Z" fill="#24222f"/><circle cx="34" cy="206" r="26" fill="#ffe7a6" opacity=".28"/><circle cx="366" cy="206" r="26" fill="#ffe7a6" opacity=".28"/><path d="M25 194h18l-4 24h-10ZM357 194h18l-4 24h-10Z" fill="#fff1c0" stroke="#24222f" stroke-width="2.500"/>${shade}`
 }
 const col=x=>`<path d="M${x} 40h34v352h-34Z" fill="url(#${id}c)"/><path d="M${x-6} 40h46v12h-46ZM${x-7} 384h48v18h-48Z" fill="#c9a45c"/><path d="M${x-6} 52h46v5h-46Z" fill="#a98442"/>`
 const bag=(x,y,k,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M8 0Q8-13 17-13T26 0" fill="none" stroke="#4a3527" stroke-width="2.600"/><path d="M2 0H32L35 25H-1Z" fill="${k}"/><path d="M2 0H32L33 8Q17 15 1 8Z" fill="#00000026"/><circle cx="17" cy="11" r="2.200" fill="#e8c877"/></g>`
 const shoe=(x,y,k)=>`<path d="M${x} ${y}q9 1 14 9l12 4v4h-15l-8-7v7h-3Z" fill="${k}"/>`
 const paper=(x,y,w,h,k)=>`<path d="M${x+w*.28} ${y}q0-15 ${w*.22}-15t${w*.22} 15" fill="none" stroke="#5a4636" stroke-width="2"/><path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="${k}"/><path d="M${x+w} ${y}l8 5v${h-9}l-8 4Z" fill="${k}"/><path d="M${x+w} ${y}l8 5v${h-9}l-8 4Z" fill="#00000033"/><path d="M${x} ${y+h*.46}h${w}v4h${-w}Z" fill="#ffffff8c"/>`
 return `<defs>${grad('w',[[0,'#f3e9da'],[1,'#e2d2ba']])}${grad('c',[[0,'#d8c7ae'],[.35,'#fbf4e8'],[1,'#cdbb9f']],1)}${grad('f',[[0,'#cfc0aa'],[1,'#f3ebde']])}${grad('g',[[0,'#fff7e2'],[1,'#e9d9bb']])}</defs>
 <rect width="400" height="550" fill="url(#${id}w)"/><path d="M0 0H400V40H0Z" fill="#fbf5ea"/><path d="M0 36H400V41H0Z" fill="#c9a45c"/>
 <path d="M136 392V152Q136 92 200 92T264 152V392Z" fill="#d9c5a5"/><path d="M144 392V154Q144 100 200 100T256 154V392Z" fill="url(#${id}g)"/>
 <path d="M144 236H256V248H144Z" fill="#f8f0e1"/><path d="M144 214H256V236H144Z" fill="#bcd3d6" opacity=".6"/><path d="M144 214H256" stroke="#c9a45c" stroke-width="3"/><path d="M162 214V236M181 214V236M200 214V236M219 214V236M238 214V236" stroke="#fff" stroke-width="1.500"/>
 <path d="M150 392L222 248H252L186 392Z" fill="#8d8a88"/><path d="M155 392L226 248H248L181 392Z" fill="#595a5e"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${163+i*7.8} ${376-i*16}h${26-i*.5}" stroke="#aeb0b3" stroke-width="2"/>`).join('')}<path d="M148 372L220 228M188 380L256 240" stroke="#302f33" stroke-width="4" stroke-linecap="round"/>
 ${[0,1].map(i=>`<ellipse cx="200" cy="${62+i*16}" rx="${70-i*24}" ry="${9-i*2}" fill="none" stroke="#c9a45c" stroke-width="3.500"/><ellipse cx="200" cy="${64+i*16}" rx="${70-i*24}" ry="${9-i*2}" fill="none" stroke="#fff4cf" stroke-width="2.400"/>`).join('')}<path d="M200 0V52M136 62L200 22L264 62" stroke="#c9a45c" stroke-width="1.200" fill="none"/>
 <path d="M42 96H112V362H42ZM288 96H358V362H288Z" fill="#fffaf0"/><path d="M42 96H112V362H42ZM288 96H358V362H288Z" fill="none" stroke="#c9a45c" stroke-width="3"/>
 ${[0,1,2].map(r=>`<path d="M44 ${176+r*76}h66v5h-66ZM290 ${176+r*76}h66v5h-66Z" fill="#d6bd8a"/><path d="M44 ${181+r*76}h66v7h-66ZM290 ${181+r*76}h66v7h-66Z" fill="#fff1c4" opacity=".75"/>`).join('')}
 ${bag(60,150,c[1])}${shoe(50,235,c[2])}${shoe(78,235,c[2])}${bag(48,306,c[5],.86)}${bag(80,310,c[3],.72)}
 ${shoe(296,159,c[7])}${shoe(324,159,c[7])}${bag(306,226,c[0])}${bag(294,306,c[4],.86)}${bag(326,310,c[6],.72)}
 ${col(2)}${col(364)}
 <path d="M0 396H400V550H0Z" fill="url(#${id}f)"/><path d="M0 396H400" stroke="#a98442" stroke-width="2"/>
 <path d="M80 396L160 396 118 440H18ZM240 396H320L382 440H282ZM118 440H282L314 490H86ZM0 462V490H86L46 550H0ZM400 462V490H314L354 550H400Z" fill="#b79f7c" opacity=".3"/><path d="M0 440H400M0 490H400M160 396L46 550M240 396L354 550M80 396L0 468M320 396L400 468" stroke="#a89272" stroke-width="1" opacity=".7"/>
 <ellipse cx="70" cy="511" rx="52" ry="7" fill="#1d1410" opacity=".2"/>${paper(26,440,42,68,c[1])}${paper(74,466,30,44,c[3])}
 <ellipse cx="342" cy="511" rx="42" ry="7" fill="#1d1410" opacity=".2"/><path d="M308 470H376V480H308Z" fill="#c9a45c"/><path d="M314 480h5v30h-5ZM365 480h5v30h-5Z" fill="#a98442"/><path d="M304 456Q304 448 314 448H370Q380 448 380 456V470H304Z" fill="${c[0]}"/><path d="M304 460H380" stroke="#00000022" stroke-width="2"/>${shade}`
}
