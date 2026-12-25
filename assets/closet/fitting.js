// Fashion plates share the same landmarks, so each layer stays fitted.
const lipTones=['#ef785c','#ee512e','#f487a1','#bb586e','#ba6755','#ac3624','#cf1238','#861935']
const skinTones=['#ffdec8','#eec09f','#c58b68','#85503a','#573429']
const moods=['햇살처럼 가벼운','생기 있고 경쾌한','맑고 시원한','차분하고 부드러운','포근하고 자연스러운','깊이 있고 따뜻한','선명하고 대담한','도시적이고 깊은']
let fit,category=0,bust=false,fitTone=0,hideCoat=false
const makeupLooks=[
 ['기본',null,'#de665b26','#00000000',1.6],
 ['내추럴 메이크업','#b86d62','#ef977c42','#a3705045',1.45],
 ['피치 코랄','#eb6746','#f47d4b66','#de855590',1.8],
 ['로지 메이크업','#b94665','#d55c7866','#af527982',1.9],
 ['소프트 스모키','#965654','#a554453a','#423244b0',2.6],
 ['클래식 레드','#bd1424','#e75e4c36','#8f5e403f',2.1]
]
// [이름, 색, 분홍 계열인지]
const cosmetics={
 lipColor:{name:'립스틱',off:'#b66e60',list:[['살구빛','#ef785c'],['주황빛 빨강','#ee512e'],['연한 분홍','#f487a1',1],['차분한 장미','#bb586e',1],['로즈 베이지','#ba6755'],['벽돌색','#ac3624'],['체리색','#cf1238'],['와인색','#861935'],['초콜릿 브라운','#6f3328']]},
 blush:{name:'블러셔',off:'#00000000',list:[['연한 살구','#f79a6c8c'],['산호색','#f4664a80'],['벚꽃색','#f58cab8c',1],['말린 장미','#c4607280',1],['살구 베이지','#cf835a80'],['진한 살구','#dc6a3a85'],['선명한 분홍','#ea3f7f73',1],['자줏빛 분홍','#b03a6c73',1],['황토빛 브라운','#a65a3480']]},
 shadow:{name:'아이섀도',off:'#00000000',list:[['샴페인 베이지','#d6a878b0'],['복숭아빛 금색','#e39a5cb8'],['연보라','#a98bd0b0'],['회갈색','#8a7268b8'],['연한 갈색','#a8734fb8'],['구릿빛 갈색','#9a4f28c0'],['은회색','#7f8798c0'],['자줏빛 갈색','#6e3550c0'],['짙은 초록','#2f6b58b8']]}
}
const cosmeticKeys=['lipColor','blush','shadow']
function cosmeticPanel(key){
 const {name,off,list}=cosmetics[key]
 const now=fit[key]??makeupLooks[fit.makeup??0][key==='blush'?2:3]
 return `<button class="linerOff" aria-pressed="${now===off}" onclick="setCosmetic('${key}','${off}')">${now===off?'✓':'⊘'} ${name} 안 함</button>
 <div class="sets cosmetics tones">${list.filter(v=>!(noPink&&v[2])).map(([label,color],i)=>`<button aria-pressed="${now===color}" onclick="setCosmetic('${key}','${color}')">${uniqueArt({...fit,[key]:color},key==='lipColor'?'138 88 44 27':key==='blush'?'121 62 78 50':'123 57 74 37',6,key+i)}<span><i style="background:${color.slice(0,7)}"></i>${label}</span></button>`).join('')}</div>`
}
function setCosmetic(key,color){
 fit[key]=color
 if(key==='lipColor'&&!fit.makeup)fit.baseLip=color
 refreshFit()
}
function stylingCards(){
 const makeup=category===10
 const model={...fit,cut:fit.cut.slice()}
 if(hideCoat)model.cut[1]=0
 const list=makeup?makeupLooks.map(v=>v[0]):poses
 return `<div class="sets variations ${makeup?'cosmetics':''}">${(makeup?list.map((_,i)=>i):poseOrder()).map(i=>{
  const label=list[i]
  const f={...model}
  if(makeup){delete f.blush;delete f.shadow;f.makeup=i;f.lipColor=makeupLooks[i][1]??fit.baseLip??fit.lipColor}
  else f.pose=i
  const art=uniqueArt(f,makeup?'101 14 118 122':'-30 -20 380 740',makeup?6:-1,'choice'+category+'n'+i)
  return `<button aria-pressed="${(fit[makeup?'makeup':'pose']??0)===i}" onclick="applyStyle(${i})">${art}<span>${label}</span></button>`
 }).join('')}</div>`
}
function applyStyle(i){
 if(category===10){
  if(!fit.makeup)fit.baseLip=fit.lipColor
  delete fit.blush;delete fit.shadow
  fit.makeup=i
  fit.lipColor=makeupLooks[i][1]??fit.baseLip
 }else fit.pose=i
 refreshFit()
}

const faces=['클래식','동그란 눈','직선 눈썹','긴 눈매','하트 라인','아치 눈썹','주근깨','눈웃음','캣 아이','도톰한 입술','보조개','시크']
const lines=['메이크업 기본','아이라인 없이','점막 라인','캣 아이','강아지 눈매','그래픽 윙']
const inks=['#18141c','#623627','#565766','#642550','#122e66','#00504f']
const strokes=['M134 73Q137 76 140 74Q147 71 154 77','','M136 76Q145 70 154 77','M130 68Q135 78 141 74Q148 71 154 77','M131 80Q143 67 154 77','M130 69L137 77Q146 70 154 77M133 71L142 73']
function features(state,shape,hair,eye,lip,liner,shadow,blush,id){
 const [width,height,tilt,gap,brow,nose,mouth,smile]=[
 [1,1,0,0,0,0,1,1],[.93,1.4,-5,-1,1,1,.85,3],[1.07,.7,6,0,2,2,1,0],
 [1.12,.76,0,1,0,3,.86,0],[.97,1.25,7,1,3,1,.92,2],[1.05,.9,11,-1,3,3,1.14,0],
 [.88,1.25,-4,-2,2,1,1.13,3],[1,.58,-7,-1,1,0,1.21,5],[1.08,.88,15,0,3,0,.95,1],
 [1.04,1.12,0,-1,1,2,1.14,0],[.94,1,-8,1,0,1,1.16,4],[1.08,.66,9,1,2,3,1.02,-1]
 ][shape]
 const k=state.liner??0,ink=inks[state.ink??0]
 const arch=['M135 68Q141 62 154 68','M136 67Q144 60 153 66','M135 67L153 68','M134 68L142 63L154 67'][brow]
 const bridge=['M160 78L157 89Q160 91 163 89','M157 88Q160 91 163 88','M159 79L155 89L160 91L165 89','M161 76L157 91L163 91'][nose]
 const side=`<g transform="translate(${gap} 0)">
 <path d="${arch}" stroke="${hair}" stroke-linecap="round" stroke-width="${brow===2?3.4:2.1}" fill="none"/>
 <g transform="translate(145 76) rotate(${tilt}) scale(${width} ${height*(state.blink??1)}) translate(-145 -76)">
 <path d="M132 71Q144 64 155 76L149 79L138 78Z" fill="${shadow}"/>
 <path d="M136 76Q144 69 154 77Q144 83 136 76" fill="#fff9ef"/>
 <circle cx="145" cy="76" r="3.45" fill="${eye}"/><circle cx="145" cy="76" r="1.9" fill="#201820"/><circle cx="146" cy="75" r="1" fill="white"/>
 <path d="M136 76Q144 69 154 77" fill="none" stroke="#593735" stroke-width=".6"/>
 ${k===1?'':`<path d="${strokes[k]}" fill="none" stroke="${ink}" stroke-linecap="round" stroke-width="${k===2?1:k?2.1:state.makeup?liner:male?1.25:1.7}"/>`}
 </g></g><ellipse cx="141" cy="86" rx="11" ry="6.5" fill="url(#${id}cheek)"/>`+
 (shape===6?'<path d="M137 84h1m4 2h1m2-3h1m2 4h1m3-3h1m1 4h1" stroke="#945534" stroke-width="1.6"/>':shape===10?'<path d="M144 94q-2 2 1 4" stroke="#864b4280" fill="none"/>':'')
 const lipY=nose===3?101:97
 return side+`<g transform="translate(320 0)scale(-1 1)">${side}</g>
 <path d="${bridge}" fill="none" stroke="#793e3977" stroke-width="1.2"/>
 <g transform="translate(160 ${lipY}) scale(${mouth} ${shape===9?1.6:shape===2?.72:1})">
 <path d="M-10 ${-smile/2}Q-5 -1 -2 -2L0 -1L2 -2Q6 -1 10 ${-smile/2}Q0 ${9+smile} -10 ${-smile/2}" fill="${lip}"/>
 <path d="M-9 ${-smile/2}Q0 ${smile} 9 ${-smile/2}" fill="${smile>=4?'white':'none'}" stroke="#62242c88" stroke-width=".7"/></g>`
}

const groups=[
 ['귀걸이','기본','스터드','후프','진주 드롭','체인','플라워','다이아','물방울','샹들리에','별드롭','더블링'],
 ['목걸이','펜던트','진주','초커','두 줄 체인','롱 드롭','하트','메달리온','칼라','체인링크','리본'],
 ['안경','선글라스','라운드','스퀘어','캣아이','틴트','헤드폰','오벌','보잉','하금테','슬림선글라스'],
 ['모자','볼캡','베레모','리본 클로슈','페도라','비니','헤어밴드','버킷햇','와이드브림','마린캡','반다나','헌팅캡'],
 ['스카프','실크','넥타이','머플러','리본','트윌리','보타이','네커치프'],
 ['가방','토트','버킷','클러치','새들','호보','미니백','빅백','라지 클러치','미니 클러치','백팩','서류가방','슬링백','크로스백']
]
const origins=[[129,90],[160,134],[160,77],[160,49],[160,146],[160,376]]
const windows=['115 82 28 38','114 115 92 95','97 3 126 100','81 -8 158 95','85 110 150 190','88 367 144 132']
const metals=['#bb8d40','#a2adb9','#cf8669','#fff6e2','#201c23']
let slot=0,makeTab=0
function piece(state,g){
 const stored=state.extras?.[g]
 if(stored)return stored
 const old=state.cut[4],n=[[0],[0,1,5],[0,6,-1,-1,-1,-1,8],[0,7],[0,2,3,4,9],[0]][g].indexOf(old)
 return [g===0?(male?0:1):Math.max(n,0),g===0?12:state.hues[4],100]
}
function accessory(st,g,preview=false,behind=false){
 const [n,hue,percent]=piece(st,g)
 if(!n)return ''
 const c=hue>=12?metals[hue-12]:types[fitTone].colors[hue][1]
 let [x,y]=origins[g];const s=percent/100
 const p=(d,f=c,w=.7,k='#33283270')=>`<path d="${d}" fill="${f}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`
 const l=(d,w=2,k=c)=>p(d,'none',w,k)
 const o=(a,b,r,f=c)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${f}" stroke="#3a211d50" stroke-width=".55"/>`
 const gem=(a,b,r)=>o(a,b,r)+o(a-r*.3,b-r*.4,r*.27,'#fffbed')
 const flip=v=>`<g transform="translate(320 0)scale(-1 1)">${v}</g>`
 const pair=v=>v+flip(v)
 let v=''
 if(g===0)v=[null,gem(129,90,2.6),gem(129,90,4),l('M129 90a6 8 0 1 0 .1 0',2.5),gem(129,90,2)+l('M129 90v10',1)+o(129,103,5,'#fff9e9'),l('M128 90v19m3-19v12',1.5)+gem(128,111,2),Array.from({length:6},(_,i)=>o(129+4*Math.cos(i*1.047),93+4*Math.sin(i*1.047),2.6)).join('')+o(129,93,2,'#fff8d7'),gem(129,90,2.5)+p('M129 93l6 9-6 9-6-9Z')+l('M129 95l-3 7 3 5',1,'white')][n]
 if(g===1)v=[null,l('M139 135Q160 208 181 135')+gem(160,172,5),Array.from({length:17},(_,i)=>gem(160-25*Math.cos(i*Math.PI/16),134+29*Math.sin(i*Math.PI/16),3.4)).join(''),l('M143 125Q160 133 177 125',6)+gem(160,131,3),l('M138 134Q160 186 182 134M135 135Q160 222 185 135',2.2),l('M138 134L160 178L182 134M160 178V195')+gem(160,199,5),l('M137 134Q160 200 183 134')+p('M160 167C148 156 146 172 160 179C174 172 172 156 160 167Z')][n]
 if(g===2){
  const lens=['','M130 72Q144 69 157 74L154 84Q133 92 130 72Z','M134 76a10 10 0 1 0 20 0a10 10 0 1 0-20 0','M132 70H155V85H132Z','M126 66Q157 69 156 76Q148 99 126 66Z','M131 76a12 9 0 1 0 24 0a12 9 0 1 0-24 0','M125 68L155 72L153 86L130 83Z'][n]
  v=pair(p(lens,n===2||n===3?'#fff1':n===5?c+'80':'#191823de',n===2?1.3:2.5,c)+l('M154 75Q157 73 160 74M126 73H133',1.7)+l('M137 76l4-3',1.4,'#fff8')+(n===6?l('M123 80Q115 14 160 13',6)+gem(123,80,11):''))
 }
 if(g===3){
  v=[null,p('M118 62Q113 9 160 9Q206 8 201 62Z')+p('M116 55Q160 44 205 55L200 65Q160 54 120 65Z')+l('M160 11V48',1,'#fff6'),p('M115 53C93 18 155 6 194 20Q218 29 192 55L125 60Z')+l('M119 55L193 50',6),p('M112 62Q123 54 122 41C124 1 196 1 198 41Q199 56 209 62Q162 71 112 62Z')+l('M122 46Q160 55 198 46',8,'#25162877')+p('M146 50l-15-7v14l15-7 13-6v15Z'),p('M90 58L119 49L128 15L160 20L191 15L201 49L230 58Q160 71 90 58Z')+l('M121 44Q160 49 199 44',8,'#2b2125aa'),p('M121 61Q111 4 160 7Q209 5 199 61Z')+p('M119 45H201V65H119Z'),l('M125 70Q127 19 160 29Q195 19 195 70',8)+p('M182 38L164 14L159 33L182 38L204 32L194 16Z')][n]
 }
 // Additional designs keep existing wardrobe item numbers stable.
 if(g===0&&n>=8){
  const stud=gem(129,90,2.3)
  if(n===8)v=stud+p('M129 93C126 98 117 111 129 112C141 111 132 98 129 93Z')+l('M127 100Q123 109 128 110',1,'#fff9')
  if(n===9)v=stud+l('M129 92L121 102H137ZM122 102V108M129 102V113M136 102V108',1.3)+gem(122,109,2.4)+gem(129,114,2.7)+gem(136,109,2.4)
  if(n===10)v=stud+l('M129 91V97',1.5)+p('M129 95L132 101L139 102L134 107L135 114L129 110L123 114L124 107L119 102L126 101Z')+o(129,105,2,'#fff7da')
  if(n===11)v=l('M129 89a4 6 0 1 0 .1 0 M129 98a6 8 0 1 0 .1 0',2.5)+l('M127 100Q123 106 127 111',.8,'#fff9')
 }
 if(g===1&&n>=7){
  const chain=l('M136 133Q160 205 184 133',2)
  if(n===7)v=chain+o(160,176,9)+o(160,176,6.8,'#fff3')+p('M160 170L162 175L166 176L162 178L160 182L158 178L154 176L158 175Z','#fff5cf')
  if(n===8)v=l('M138 131Q160 182 182 131',8)+l('M138 129Q160 178 182 129',1.5,'#fff9')+l('M139 137Q160 187 181 137',1.4)
  if(n===9)v=Array.from({length:13},(_,i)=>{const a=i*Math.PI/12;return `<ellipse cx="0" cy="0" rx="6" ry="3.5" fill="none" stroke="${c}" stroke-width="2.6" transform="translate(${160-26*Math.cos(a)} ${134+29*Math.sin(a)}) rotate(${90-i*15})"/>`}).join('')
  if(n===10)v=chain+pair(l('M160 168C135 143 131 175 160 168L146 192',3))+gem(160,168,4)
 }
 if(g===2&&n>=7){
  const glass=['M131 74C134 67 156 69 156 76C156 85 130 85 131 74Z','M130 71Q144 67 156 73C154 93 132 94 130 76Z','M131 70L151 69L156 75L150 84L136 85L129 78Z','M125 72L156 73L154 81Q129 87 125 72Z'][n-7]
  v=pair(p(glass,n===8?'#383029ae':n===10?'#161520ed':'#fff2',n===7?1.4:2,c)+l('M155 75Q158 74 160 75M125 73H131',2)+l('M136 76L140 73',1.4,'#fff9'))
  if(n===8)v+=l('M148 70Q160 66 172 70',1.6)
  if(n===9)v+=pair(l('M129 73L131 69H152L156 73',3.6))
 }
 if(g===3&&n>=7){
  if(n===7)v=p('M122 47L129 17Q160 6 191 17L198 47Z')+p('M122 44Q160 56 198 44L214 66Q160 79 106 66Z')+l('M113 62Q160 72 207 62M119 55Q160 65 201 55',1.5,'#fff7')
  if(n===8)v=p('M119 50Q119 7 160 7Q201 7 201 50Z')+l('M120 43H200',10,'#37262bbd')+p('M85 58Q97 43 160 49T235 52C237 77 88 81 85 58Z')+l('M90 57Q160 77 230 56',1.6,'#fff9')
  if(n===9)v=p('M114 48Q102 25 124 19Q157 8 194 18Q212 23 205 49L198 55H121Z')+p('M116 46Q160 55 204 46L199 56H121Z','#251c29ad')+p('M119 54Q160 51 201 54Q160 79 119 54Z')+pair(gem(122,50,3))
  if(n===10)v=p('M117 50Q130 10 161 10Q193 10 204 50L194 60H126Z')+l('M123 43Q160 50 197 43',7,'#fff8')+pair(p('M120 45L119 76L135 62Z'))+p('M192 44Q222 37 211 54L230 77L203 68Z')+gem(196,49,5)
 }
 if(g===3&&n===11)v=p('M114 52Q104 20 146 12Q198 4 206 44L198 56Q160 44 122 60Z')+l('M160 10Q150 30 146 47M160 10Q176 28 182 46',1,'#00000040')+p('M108 60Q134 44 172 49L168 58Q136 56 112 68Z')+o(160,10,2.6)
 if(g===4&&n===7)v=p('M134 130Q160 146 186 130L190 142Q176 152 160 176Q144 152 130 142Z')+l('M138 138Q160 154 182 138',1.4,'#fff9')+[[150,150],[160,158],[170,150],[160,147]].map(([a,b])=>o(a,b,1.5,'#fff8ea')).join('')+p('M184 131L198 126L195 140L186 138Z')
 else if(g===4)v=[null,p('M136 129L159 145L183 128L182 149L165 164L194 230L166 222L151 161L137 151Z'),p('M149 148H171L164 169L173 244L160 257L147 244L156 169Z'),p('M130 127Q160 141 190 126L197 155L180 164L199 290L167 279L160 166Q118 157 130 127Z')+l('M132 145Q153 155 188 143',2,'#fff8'),pair(p('M160 155Q101 117 122 175L152 162L127 211L150 205Z'))+gem(160,155,8),l('M139 135Q162 162 182 132',10)+p('M143 144L104 171L124 175L118 199L152 145Z'),pair(p('M160 147L130 133V162Z'))+gem(160,147,6)][n]
 if(g===5&&n>11){
  // 어깨에서 허리로 비스듬히 메는 가방
  const sling=n===12
  v=l('M116 143L214 262',sling?8:5.5,'#17131f88')+l('M116 143L214 262',sling?6.5:4)+(sling?p('M168 196Q186 176 208 194L226 232Q222 252 200 250L166 220Q160 206 168 196Z')+l('M176 202Q198 202 214 234',1.6,'#fff9')+l('M182 192L206 240',1,'#17131f66')+o(186,212,2.6,'#c9ced6'):p('M184 250H240V304Q212 312 184 304Z')+p('M182 248H242V278Q212 288 182 278Z')+l('M198 276V290M226 276V290',3.2,'#17131f77')+o(198,288,2.4,'#d8ae63')+o(226,288,2.4,'#d8ae63'))
 }else if(g===5){
  if(n===10){
   // Pack sits behind the torso. Shoulder straps are drawn over the jacket.
   if(!preview&&!behind){
    const w=15*s
    const strap='M103 145C127 148 116 242 106 274L95 297'
    const side=l(strap,w+2,'#231c2366')+l(strap,w)+l('M103 141C121 151 111 241 102 271',1.5,'#ffffff88')+
     p('M99 254L116 258 113 270 96 266Z','#413836')+l('M100 260L112 263',3,'#e2c797')
    return side+flip(side)
   }
   const shell='M113 476L110 416Q111 382 160 382Q209 382 210 416L207 476Q201 491 160 491Q119 491 113 476Z'
   const pocket='M124 443Q125 435 135 435H185Q196 435 196 444V474Q160 484 124 474Z'
   const side=p('M113 438L101 434 103 469 116 476Z')+l('M102 442L115 445',3,'#32262277')
   v=l('M146 386Q160 361 174 386',6)+side+flip(side)+p(shell)+
    p('M110 416L122 431 124 482 113 476Z M210 416L198 431 196 482 207 476Z','#24182429')+
    l('M118 430V414Q123 390 160 391Q197 390 202 414V430',2,'#392921aa')+
    l('M122 426V415Q126 395 160 395Q194 395 198 415V426',1,'#ffffff80')+
    p(pocket)+p(pocket,'#ffffff19')+l('M125 446H195',2,'#30252ab0')+
    l('M181 446V455M191 398L188 408',3,'#dfbc7a')+
    p('M150 408H170V417H150Z','#43342e')+l('M154 412H166',1,'#efdaa4')
   if(preview)return v
   const scale=1.85*s
   return `<g transform="translate(160 130) scale(${scale}) translate(-160 -382)">${v}</g>`
  }
  if(n===11){
   v=l('M144 392V382Q144 376 150 376H170Q176 376 176 382V392',5)+p('M108 392Q108 388 113 388H207Q212 388 212 392V458Q212 463 207 463H113Q108 463 108 458Z')+p('M108 390H212V420Q160 432 108 420Z','#ffffff1f')+l('M113 458H207M108 420Q160 432 212 420',1.2,'#17131f77')+p('M132 414h9v16h-9ZM179 414h9v16h-9Z','#d8ae63')+p('M155 420H165V432H155Z','#d8ae63')
  }else if(n===7){
   // Oversized wing tote, with double handles and folded gussets.
   v=l('M129 411C132 363 188 363 191 411',7)+
    p('M84 401Q160 412 236 401L224 485Q160 495 96 485Z')+
    p('M84 401L105 422 96 485Z M236 401L215 422 224 485Z','#26182833')+
    l('M124 464V414C124 366 196 366 196 414V464',6)+
    l('M124 461V414C124 366 196 366 196 414V461',1,'#ffffff88')+
    l('M99 478Q160 486 221 478',1,'#43241960')+o(124,426,2.6,'#d8ae63')+o(196,426,2.6,'#d8ae63')
  }else if(n===8){
   v=p('M96 399Q96 394 102 394H218Q224 394 224 399V455Q224 460 218 460H102Q96 460 96 455Z')+
    p('M96 402L160 447 224 402V394H96Z','#ffffff25')+
    l('M98 407L160 451 222 407',1,'#2d1b2b55')+
    p('M149 437H171V445H149Z','#cba05b')+l('M152 439H168',1,'#fff4cf')
  }else if(n===9){
   v=p('M126 416Q126 410 133 410H187Q194 410 194 416L197 437Q197 447 185 447H135Q123 447 123 437Z')+
    p('M126 420Q160 442 194 420L194 416Q194 410 187 410H133Q126 410 126 416Z','#ffffff25')+
    l('M128 413H192',2.5,'#d5ae69')+o(160,431,4,'#e6c582')
  }else{
  const bags=['','M123 407H197L205 466H115Z','M124 405Q160 418 196 405L189 469Q160 477 131 469Z','M110 394H210V446H110Z','M118 406H202V439Q160 500 118 439Z','M112 408Q160 447 208 408Q224 486 160 475Q96 486 112 408Z','M134 407H186V447H134Z']
  v=l('M140 410Q160 342 180 410',5)+p(bags[n])+l(n===2?'M126 418H194M160 418V450':'M125 414L160 431L195 414',1.7,'#39211166')+o(160,430,4,'#d8ab59')
  }
  if(!preview){
   const hold=bagGrip(st.pose)
   x=hold[0];y=hold[1]
   const grip=n===8?394:n===9?410:376
   const offset=n===7?18:n===8?12:0
   const shift=hold[2]*offset
   v=`<g transform="translate(${x-160+shift} ${y-grip})">${v}</g>`
  }
 }
 v=`<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${v}</g>`
 return g===0&&!preview?pair(v):v
}

// 옷에 다는 장식. fit.deco[부위]=[종류,색,크기,자리]. 값이 없으면 옷에 원래 달린 그대로, 종류 0은 빼기.
// 여러 개를 달면 지금 고치는 장식이 앞의 네 값이고, 나머지는 다섯째 값에 같은 꼴의 목록으로 담는다(최대 decoMax개).
const decoNames=['빼기','리본','긴 리본','큰 리본','별','잔별','하트','꽃','데이지','장미','나비','잎','체리','달','번개','눈꽃','왕관','단추','진주','진주 줄','보석','브로치','체인','프릴','레이스','술 장식','방울','주머니','지퍼','스티치','줄무늬 띠',...menDecoNames]
const decoParts=['상의','겉옷','하의','신발']
const decoSpots=[['가운데 위','왼쪽 가슴','가운데','아랫단','여러 개','단추 줄','어깨선','깃'],['깃','왼쪽 가슴','주머니 양쪽','아랫단 양쪽','여러 개','어깨 양쪽','단추 줄'],['허리','한쪽 앞','양쪽 옆','아랫단','여러 개','허리 옆','무릎','주머니 모서리'],['발등']]
let decoPart=0
const decoMax=4
const decoList=d=>d&&d[0]?[d.slice(0,4),...(d[4]||[])]:[]
function motif(n,c){
 if(n>30)return menMotif(n-31,c)
 const p=(d,f=c,w=.8,k='#33283280')=>`<path d="${d}" fill="${f}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
 const l=(d,w=1.6,k=c)=>p(d,'none',w+1,'#33283255')+p(d,'none',w,k)
 const o=(x,y,r,f=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#33283270" stroke-width=".7"/>`
 const flip=v=>v+`<g transform="scale(-1 1)">${v}</g>`
 const ring=(k,fn)=>Array.from({length:k},(_,i)=>`<g transform="rotate(${i*360/k})">${fn}</g>`).join('')
 const row=(k,gap,fn)=>Array.from({length:k},(_,i)=>`<g transform="translate(${(i-(k-1)/2)*gap} 0)">${fn}</g>`).join('')
 const star='M0 -14L4 -4.5L14 -4L6 2.5L9 13L0 7L-9 13L-6 2.5L-14 -4L-4 -4.5Z'
 const bow=flip(p('M0 0C-7 -11 -19 -12 -18 0C-19 11 -7 10 0 0Z')+p('M-3 0Q-10 -3 -14 -2','none',1,'#33283260'))
 return ['',
  flip(p('M-1 2L-11 16L-5 15L-3 19L2 4Z'))+bow+o(0,0,3.6),
  flip(p('M-1 2L-10 40L-5 37L-2 41L2 4Z'))+bow+o(0,0,3.6),
  `<g transform="scale(1.75)">${flip(p('M-1 2L-11 16L-5 15L-3 19L2 4Z'))+bow+o(0,0,3.6)}</g>`,
  p(star)+p('M0 -9L2 -2L-6 -1Z','#ffffff77',0),
  [[0,-9,.55],[-13,3,.42],[12,4,.45],[0,13,.35]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${p(star)}</g>`).join(''),
  p('M0 13C-22 -2 -12 -16 0 -6C12 -16 22 -2 0 13Z')+p('M-8 -5Q-11 -2 -8 2','none',1.6,'#ffffff99'),
  ring(5,p('M0 -2C-8 -8 -5 -16 0 -15C5 -16 8 -8 0 -2Z'))+o(0,0,4,'#ffe08a'),
  ring(10,p('M0 -4C-3 -9 -2.5 -15 0 -15C2.5 -15 3 -9 0 -4Z','#fffdf4'))+o(0,0,4.8),
  o(0,0,12)+l('M-8 5Q0 13 8 4M-9 -2Q-7 -10 1 -10M9 -3Q8 6 0 7Q-6 6 -5 0Q-4 -5 1 -5Q5 -4 4 0Q2 3 -1 1',1,'#ffffffb0')+p('M9 8Q20 6 18 16Q9 17 9 8Z','#6f8a58'),
  flip(p('M-1 0C-9 -17 -21 -13 -17 -2C-15 3 -6 3 -1 0ZM-1 1C-9 1 -15 8 -11 12C-6 15 -2 8 -1 1Z')+o(-12,-6,2,'#ffffff99'))+l('M0 -7V9M0 -7L-4 -13M0 -7L4 -13',1.3,'#3b2d33'),
  l('M-2 15Q3 0 0 -15',1.3)+[[-1,9,-60],[1,3,55],[1,-3,-55],[1,-8,50],[0,-13,0]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${p('M0 0Q-6 -6 0 -13Q6 -6 0 0Z')}</g>`).join(''),
  l('M-6 6Q-4 -8 6 -14Q8 -4 7 5',1.4,'#5d7a45')+p('M6 -14Q15 -18 17 -9Q10 -7 6 -14Z','#6f8a58')+o(-7,9,6.2)+o(8,8,6.2)+o(-9,7,1.4,'#ffffffb0')+o(6,6,1.4,'#ffffffb0'),
  p('M5 -14A14 14 0 1 0 12 9A11.5 11.5 0 0 1 5 -14Z'),
  p('M4 -16L-9 3H-1L-5 16L10 -4H2Z'),
  ring(6,l('M0 0V-15M0 -9L-4 -13M0 -9L4 -13',1.3)),
  p('M-14 9L-16 -8L-7 0L0 -12L7 0L16 -8L14 9Z')+o(0,-12,2,'#fff6d8')+o(-16,-8,1.8,'#fff6d8')+o(16,-8,1.8,'#fff6d8')+l('M-13 5H13',1,'#ffffff99'),
  o(0,0,8.5)+p('M0 -6A6 6 0 1 0 .1 -6','none',1,'#ffffff80')+[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#33283299"/>`).join(''),
  o(0,0,7)+o(-2,-2.4,2,'#ffffffcc'),
  row(9,6.6,o(0,0,3.2)+o(-.8,-1,.9,'#ffffffcc')),
  p('M-10 -5L-5 -11H5L10 -5L0 12Z')+l('M-10 -5H10M-4 -5L0 12L4 -5L0 -11Z',.7,'#ffffffb0'),
  ring(12,o(0,-11,2.3,'#fff6e2'))+`<ellipse rx="8" ry="8" fill="${c}" stroke="#33283280"/>`+o(-2.5,-3,1.8,'#ffffffb0'),
  row(7,8,`<ellipse rx="5.4" ry="3.2" fill="none" stroke="#33283255" stroke-width="3"/><ellipse rx="5.4" ry="3.2" fill="none" stroke="${c}" stroke-width="2"/>`),
  row(7,9,p('M-6 -5H6Q8 3 4 8Q0 3 -4 8Q-8 3 -6 -5Z'))+l('M-31 -5H31',1.4),
  row(7,9,p('M-5 -5H5V1A5 5 0 0 1 -5 1Z')+o(0,1,1.5,'#ffffffcc'))+l('M-31 -5H31',1.6),
  row(11,5.4,l('M0 -5V11',1.7))+l('M-29 -6H29',2.6),
  flip(l('M0 -10Q-3 -2 -7 2',1.2)+o(-8,7,6)),
  p('M-13 -11H13V8L0 14L-13 8Z')+l('M-13 -6H13',1)+o(0,-1,1.8,'#fff6d8'),
  l('M0 -17V13',4.4,'#d9d4c8')+l('M-2 -15H2M-2 -11H2M-2 -7H2M-2 -3H2M-2 1H2M-2 5H2M-2 9H2',.8,'#645b58')+p('M-3 12H3V20H-3Z'),
  `<path d="M-30 -3H30M-30 3H30" fill="none" stroke="${c}" stroke-width="1.7" stroke-dasharray="5 3.4"/>`,
  p('M-30 -6H30V6H-30Z')+l('M-30 0H30',2,'#ffffffb0')
 ][n]
}
const isCollarDeco=d=>[52,53].includes(d[0])
// 늘 종류 번호가 작은 것부터 그려서, 고치는 장식을 바꿔도 겹치는 순서가 달라지지 않는다.
const decoration=(st,part,pick=()=>true)=>decoList(st.deco?.[part]).sort((a,b)=>a[0]-b[0]).filter(pick).map((d,i)=>oneDeco(st,part,d,i)).join('')
function oneDeco(st,part,d,order){
 const [n,hue,percent,spot]=d,c=hue>=12?metals[hue-12]:types[fitTone].colors[hue][1]
 const top=st.cut[0],low=st.cut[2],drop=top===6||top===4?52:top===9?34:0
 const long=[20,30].includes(st.cut[1])||[4,5,12,13].includes(st.cut[1])
 const hem={3:466,5:556,6:544,7:398,8:382,9:398,11:520,14:560,15:508,19:414,20:456,21:572,24:374,25:432,26:372,28:418}[low]??620
 const skirt=[5,6,7,8,9,11,12,14,20,21].includes(low)
 const side=hem<430?338:380
 const at=[
  [[[160,170+drop]],[[190,190+drop*.5]],[[160,218]],[[160,262]],[[131,185+drop*.6],[188,182+drop*.6],[160,212],[134,238],[187,240]],[174,196,218,240,262].map(y=>[160,y]),[[122,156,-28],[198,156,28]],[[160,n===52?157:156]]],
  [[[122,168]],[[194,196]],[[125,258],[195,258]],[[124,long?392:276],[196,long?392:276]],[[122,184],[198,184],[124,222],[196,222],[125,262],[195,262]],[[108,147,-22],[212,147,202]],[[160,239],[160,262]]],
  [[[160,287]],[[129,side]],[[114,side],[206,side]],skirt?[[160,hem]]:[[125,hem],[195,hem]],[[128,320],[192,328],[126,side+14],[194,side+20],[132,(side+hem)/2+14],[190,(side+hem)/2+20]],[[122,318]],[[129,478],[191,478]],[[128,308],[192,308]]],
  [[[97,667-order*17],[223,667-order*17]]]
 ][part][spot]
 if(!at)return ''
 if(part===1&&spot===1&&st.cut[1]===1&&male&&n>30&&n!==55)at[0][1]+=22   // 가슴 주머니 천을 가리지 않게
 const wide=[19,22,23,24,25,29,30,41,51].includes(n)
 let k=percent/100*(part===3?.5:spot===4?.7:at.length>1&&wide?.62:1)
 if(part===2&&spot===3&&skirt&&wide)k*=1.7
 return at.map(([x,y,r=0])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${motif(n,c)}</g>`).join('')
}
// 처음 다는 장식은 옷 색과 가장 다른 색으로 시작해 눈에 띄게 한다.
function contrastHue(part){
 const list=types[fitTone].colors.map(v=>v[1]),rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
 const base=rgb(list[fit.hues[part]]),far=c=>rgb(c).reduce((n,v,i)=>n+(v-base[i])**2,0)
 return list.reduce((best,c,i)=>i<8&&far(c)>far(list[best])?i:best,0)
}
function saveDecos(list){
 const next={...fit.deco}
 if(list.length)next[decoPart]=list.length>1?[...list[0],list.slice(1)]:list[0];else delete next[decoPart]
 if(Object.keys(next).length)fit.deco=next;else delete fit.deco
 refreshFit()
}
// 누르면 달고, 달린 것을 다시 누르면 뗀다. 자리가 겹치면 빈자리로 옮겨 단다.
function toggleDeco(n,hue,size,spot){
 const list=decoList(fit.deco?.[decoPart])
 if(list.some(d=>d[0]===n))return dropDeco(n)
 if(list.length>=decoMax)return
 const used=list.map(d=>d[3]),free=(decoPart?[0,1,2,3]:fit.cut[1]&&!hideCoat?[0,2,3,1]:[1,2,3,0]).find(i=>i<decoSpots[decoPart].length&&!used.includes(i))
 if(used.includes(spot)&&free!==undefined)spot=free
 saveDecos([[n,hue,size,spot],...list])
}
function dropDeco(n){saveDecos(decoList(fit.deco?.[decoPart]).filter(d=>d[0]!==n))}
function editDeco(n){const list=decoList(fit.deco?.[decoPart]);saveDecos([list.find(d=>d[0]===n),...list.filter(d=>d[0]!==n)])}
function setDeco(key,value){
 const d=(fit.deco?.[decoPart]??[1,contrastHue(decoPart),120,0]).slice()
 d[key]=Number(value)
 fit.deco={...fit.deco,[decoPart]:d}
 if(key===2&&document.querySelector('.sizeBox')){
  document.querySelector('.sizeBox output').textContent=value+'%'
  const visible={...fit,cut:fit.cut.slice()}
  if(hideCoat)visible.cut[1]=0
  document.querySelector('.figure').innerHTML=plate(visible,currentView())
 }else refreshFit()
}
function clearDeco(){
 const next={...fit.deco};delete next[decoPart]
 if(Object.keys(next).length)fit.deco=next;else delete fit.deco
 refreshFit()
}
function switchDeco(g){decoPart=g;bust=g<2;if(g===1&&fit.cut[1])hideCoat=false;refreshFit()}
function decoSvg(n,c){
 const wide=[19,22,23,24,25,29,30,35,41,51].includes(n)
 return `<svg viewBox="${wide?'-34 -34 68 68':n===3?'-36 -26 72 64':n===2?'-26 -16 52 60':'-21 -20 42 42'}" aria-hidden="true">${motif(n,c)}</svg>`
}
function decoPanel(){
 const d=fit.deco?.[decoPart],[n,h,size,spot]=d??[-1,0,100,0]
 const list=decoList(d).sort((a,b)=>a[0]-b[0]),on=list.map(v=>v[0]),full=list.length>=decoMax
 const colors=[...types[fitTone].colors.slice(0,12),...metals.map((c,i)=>[['골드','실버','로즈 골드','펄','블랙'][i],c])]
 const partTabs=tabs(decoParts,decoPart,'switchDeco')
 if(decoPart===1&&!fit.cut[1])return partTabs+'<p>겉옷을 먼저 골라 주세요.</p>'
 return partTabs+`<p class="gentHint">${full?`${decoMax}개를 모두 달았어요. 하나를 떼면 다른 장식을 달 수 있어요.`:list.length>1?'이름을 누르면 그 장식의 색·자리·크기를 바꿀 수 있어요.':`여러 개를 함께 달 수 있어요. (${decoMax}개까지)`}</p>`+
  (list.length?`<div class="decoOn">${list.map(v=>`<span class="${v[0]===n?'now':''}"><button aria-pressed="${v[0]===n}" onclick="editDeco(${v[0]})">${decoSvg(v[0],colors[v[1]][1])}${decoNames[v[0]]}</button><button aria-label="${decoNames[v[0]]} 떼기" onclick="dropDeco(${v[0]})">✕</button></span>`).join('')}</div>`:'')+
  (n>0?`<div class="paletteDots">${colors.map(([name,c],i)=>`<button aria-label="${name}" title="${name}" style="background:${c}" aria-pressed="${h===i}" onclick="setDeco(1,${i})"></button>`).join('')}</div>
  ${decoSpots[decoPart].length>1?tabs(male?decoSpots[decoPart]:/*여성복은 늘 쓰던 다섯 자리*/decoSpots[decoPart].slice(0,5),spot,'setDecoSpot'):''}
  <label class="sizeBox">크기 <input type="range" aria-label="장식 크기" min="${male?20:50}" max="180" step="5" value="${size}" oninput="setDeco(2,this.value)"><output>${size}%</output></label>`:'')+
  (male?`<div class="dcuts details"><button aria-pressed="${!d}" onclick="clearDeco()">${icon('undo')}<span>원래대로</span></button><button aria-pressed="${n===0}" onclick="pickMenDeco(0)">${icon('cross')}<span>빼기</span></button></div>`+menDecoCards(on,i=>colors[i]?.[1]??colors[0][1],full)
  :`<div class="dcuts details"><button aria-pressed="${!d}" onclick="clearDeco()">${icon('undo')}<span>원래대로</span></button>${decoNames.slice(0,31).map((name,i)=>`<button aria-pressed="${i?on.includes(i):n===0}" ${full&&i&&!on.includes(i)?'disabled':''} onclick="${i?`toggleDeco(${i},contrastHue(decoPart),${n>0?size:120},0)`:'noDeco()'}">${i?decoSvg(i,n>0?colors[h][1]:'#c3182a'):icon('cross')}<span>${name}</span></button>`).join('')}</div>`)
}
function noDeco(){fit.deco={...fit.deco,[decoPart]:[0,0,100,0]};refreshFit()}
function setDecoSpot(i){setDeco(3,i)}

function switchSlot(g){
 slot=g;bust=g!==5;refreshFit()
}
function setPiece(key,value){
 const v=piece(fit,slot).slice()
 v[key]=Number(value)
 if(key&&!v[0])v[0]=slot===0?2:1
 fit.extras??={}
 fit.extras[slot]=v
 if(key===2&&document.querySelector('.sizeBox')){
  document.querySelector('.sizeBox output').textContent=value+'%'
  const visible={...fit,cut:fit.cut.slice()}
  if(hideCoat)visible.cut[1]=0
  document.querySelector('.figure').innerHTML=plate(visible,currentView())
 }else refreshFit()
}
function pieceArt(g,n,h){
 return `<svg viewBox="${g===5&&n>11?'104 134 146 184':g===4&&n===7?'112 116 96 70':g===5&&n===7?'77 365 166 132':g===2&&n!==6?'116 52 88 50':g===1&&n!==5&&n!==10?'123 119 74 71':windows[g]}" aria-hidden="true">${accessory({extras:{[g]:[n,h,100]}},g,true)}</svg>`
}
function piecePanel(){
 const [n,h,s]=piece(fit,slot)
 const colors=[...types[fitTone].colors,...metals.map((c,i)=>[['골드','실버','로즈 골드','펄','블랙'][i],c])]
 const ids=slot<2?[12,13,14,15,16,0,1,2,3,4,5,6,7,8,9,10,11]:colors.map((_,i)=>i)
 return `<div class="trinkets">${groups.map(([name],g)=>`<button aria-pressed="${slot===g}" onclick="switchSlot(${g})">${pieceArt(g,[4,1,2,4,4,1][g],g<2?12:16)}${name}</button>`).join('')}</div>
 <div class="paletteDots">${ids.map(i=>`<button aria-label="${colors[i][0]}" title="${colors[i][0]}" style="background:${colors[i][1]}" aria-pressed="${h===i}" onclick="setPiece(1,${i})"></button>`).join('')}</div>
 ${n?`<label class="sizeBox">크기 <input type="range" aria-label="${groups[slot][0]} 크기" min="${slot<2?65:80}" max="${[155,130,115,115,125,130][slot]}" step="5" value="${s}" oninput="setPiece(2,this.value)"><output>${s}%</output></label>`:''}
 <div class="dcuts details">${groups[slot].map((name,i)=>male&&!menPieces[slot].includes(i)&&i!==n?'':`<button aria-pressed="${i===n}" ${i?`data-piece="${i}"`:''} onclick="if(!this.dataset.dragged)setPiece(0,${i})">${i?pieceArt(slot,i,h):icon('cross')}<span>${i?name:'빼기'}</span></button>`).join('')}</div>`
}
function beautyTools(){
 const tabsBar=tabs(['한 번에','립스틱','블러셔','아이섀도','아이라이너'],makeTab,'beautyTab').replace('pills','pills beautyTabs')
 if(!makeTab)return tabsBar+stylingCards()
 if(makeTab<4)return tabsBar+cosmeticPanel(cosmeticKeys[makeTab-1])
 const off=fit.liner===1
 const toggle=`<button class="linerOff" aria-pressed="${off}" onclick="fit.liner=1;refreshFit()">${off?'✓':'⊘'} 아이라이너 안 함</button>`
 return tabsBar+toggle+`<div class="paletteDots inks" ${off?'style="display:none"':''} >${inks.map((v,i)=>`<button style="background:${v}" aria-label="${['블랙','브라운','그레이','버건디','네이비','딥 그린'][i]}" aria-pressed="${(fit.ink??0)===i}" onclick="fit.ink=${i};refreshFit()"></button>`).join('')}</div>
 <div class="sets cosmetics liner">${lines.map((name,i)=>i===1?'':`<button aria-pressed="${(fit.liner??0)===i}" onclick="fit.liner=${i};refreshFit()">${uniqueArt({...fit,liner:i},'123 57 74 37',6,'ink'+i)}${name}</button>`).join('')}</div>`
}
function beautyTab(i){makeTab=i;bust=true;refreshFit()}
function currentView(){
 if(!bust)return fullFrame
 if(category===17)return '52 560 216 140'
 if(category===16)return '34 60 252 300'
 if(category===14)return '88 226 144 122'
 if(category===15)return fit.pose===2?'32 306 92 92':fit.pose===3?'168 250 100 100':fit.pose>3?(at=>at?`${(274-at.p[0]).toFixed(0)} ${(at.p[1]-46).toFixed(0)} 92 92`:fullFrame)(wristAt(fit.pose,1)):'196 306 92 92'
 if(category===10)return makeTab?'108 31 104 95':'82 0 156 165'
 if(category===6)return '85 0 150 155'
 if(category===4)return ['82 0 156 155','62 54 196 202','84 0 152 147','67 -12 186 177','45 27 230 275',fullFrame][slot]
 return '34 0 252 298'
}
function goHome(){
 if(fit)draft=snapFit()
 hasStyle=false;home()
}
function snapFit(){return structuredClone({fit,fitTone,category,bust,hideCoat,male,style,me,tone,look,sets,part,step,answers,lip,beauty,useOwn,examples,carried,slot,makeTab})}
let draft
function resumeFit(){
 if(!draft)return
 ;({fit,fitTone,category,bust,hideCoat,male,style,me,tone,look,sets,part,step,answers,lip,beauty,useOwn,examples,carried,slot,makeTab}=draft)
 draft=null;hasStyle=true;fitting()
}

// 영상(fashionFilm)은 film.js 에 있다.

function plate(state,view='0 0 320 710',only=-1){
 const {cut,hues,skin,hair,eye,lipColor}=state
 const [top,jacket,bottom,shoes,accent,head]=cut
 const sleeved=jacket&&!sleevelessCoat(jacket)
 const trimOff=part=>state.deco?.[part]!==undefined   // 장식을 바꾸거나 뺐으면 옷에 원래 달린 장식은 그리지 않는다
 const colors=state.fabrics??hues.map((i,j)=>state.legacy?.[j]!=null?legacyPalette[fitTone][state.legacy[j]]:j===0&&state.sampleColor?state.sampleColor:types[fitTone].colors[i][1])
 const id='f'+(only+1)+'x'+(cut[only]??0)+'z'
 const path=(d,c,s='#241b252e',w=.85)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const line=(d,c='#21162350',w=1)=>path(d,'none',c,w)
 const duo=s=>s+`<g transform="translate(320 0)scale(-1 1)">${s}</g>`
 const shade=d=>path(d,'#251c3020','none')
 const glint=d=>path(d,'#ffffff38','none')
 const fill=i=>'url(#'+id+i+')'
 const g=male&&(state.gent||top===1)?gentOf(state):null,tailor=g&&top===1,suit=!!g?.j
 const a=tailor?fill('weave'):top===12?fill('checks'):state.print===1&&top===2?fill('stripe'):fill(0),b=suit&&(jacket===1||!jacket&&g.j[5])?fill('suit'):jacket===12?fill('leaves'):jacket===13?fill('flora'):fill(1),c=suit&&bottom===17&&!g.j[11]?fill('suit'):fill(2),d=fill(3),e=fill(4),h=fill(5),f=fill(6)
 const gold=fill(7)
 const defs=[...colors.slice(0,5),hair,skin,'#c39552'].map((v,i)=>`<linearGradient id="${id+i}"><stop stop-color="${v}"/><stop offset="1" stop-color="${v}"/></linearGradient>`).join('')
 const gentDefs=(suit?suitDef(id+'suit',g.j[1],suitHues()[g.j[0]][1]):'')+(tailor?weaveDef(id+'weave',g.s[0],colors[0],.55)+(g.t[0]?tieDef(id+'tie',g.t[0],tieHues()[g.t[1]][1],.8):''):'')
 const lighting=`<linearGradient id="${id}shadow"><stop stop-color="#170f20" stop-opacity=".22"/><stop offset=".22" stop-color="white" stop-opacity=".14"/><stop offset=".6" stop-color="white" stop-opacity="0"/><stop offset=".9" stop-color="#150d21" stop-opacity=".15"/><stop offset="1" stop-color="white" stop-opacity=".16"/></linearGradient>`
 const cloth=(shape,col)=>path(shape,col)+path(shape,fill('shadow'),'none')
 const shape=state.shape??(male?2:0)
 const jaw=[
 'L188 89Q179 113 160 115Q141 113 132 89Z',
 'L191 82C192 120 128 120 129 82Z',
 'L189 98L175 112H145L131 98Z',
 'L187 94Q183 119 160 121Q137 119 133 94Z',
 'L189 82Q184 98 160 116Q136 98 131 82Z',
 'L193 82L181 101L160 115L139 101L127 82Z'
 ,'L191 78Q191 111 160 115Q129 111 129 78Z',
 'L191 86Q187 112 160 110Q133 112 129 86Z',
 'L190 81L182 99L160 116L138 99L130 81Z',
 'L191 89Q186 118 160 118Q134 118 129 89Z',
 'L191 78Q193 104 160 114Q127 104 129 78Z',
 'L190 92L174 115L146 115L130 92Z'
 ][shape]
 const shapeWidth=[1,1.1,1.08,.92,1.04,1,1.02,1.09,.96,1,1.08,.97][shape]
 const [, ,setBlush,setShadow,liner]=makeupLooks[male?0:state.makeup??0],blush=male?'#de665b00':state.blush??setBlush,shadow=male?'#c9826500':state.shadow??setShadow
 const face=`<g transform="translate(160 106) scale(${(male?1.06:1)*shapeWidth} 1) translate(-160 -106)">`+
 duo(path('M130 77Q118 65 126 87Q128 93 133 90',f))+
 cloth('M129 59Q129 30 159 30Q193 30 191 64'+jaw,f)+
 features(state,shape,hair,eye,lipColor,liner,shadow,blush,id)+(head>11?menHair(head-12,h,cloth,path,line,duo):
 cloth([
 'M128 81Q112 25 154 24Q198 14 191 82Q181 68 170 45Q155 63 129 65Z',
 'M127 87Q114 20 155 25Q202 19 191 89L184 61Q168 61 151 46Q145 58 132 63Z',
 'M128 78Q115 37 143 28Q188 12 194 58L191 81L184 59Q163 56 159 39Q149 55 132 61Z',
 'M127 79Q117 71 122 51Q108 33 134 34Q133 12 163 22Q189 10 193 37Q206 41 191 81L183 53L170 63L173 51Q153 68 132 61Z',
 'M127 84C108 28 144 20 160 20Q203 20 192 84L184 64L168 64L165 51L163 64H134L132 78Z',
 'M128 86Q112 21 165 21C207 23 198 67 191 83Q190 53 175 45Q157 67 130 66Z',
 'M127 79Q120 66 123 45Q143 17 180 29L193 47L191 81L185 54Q149 42 134 55Z',
 'M129 82Q112 53 127 41Q123 20 153 25Q178 10 195 39Q205 61 190 83L184 55Q175 55 159 39Q149 61 130 63Z',
 'M127 81Q120 60 124 44Q134 18 160 18Q188 18 196 44Q199 62 192 81L188 60L181 55L176 59L169 54L163 59L156 54L149 59L143 54L133 60Z',
 'M127 81Q115 50 128 31Q150 6 180 16Q203 27 198 56Q196 70 192 81L188 56Q181 40 161 37Q140 40 133 57Z',
 'M127 94Q110 62 125 37Q141 14 161 19Q182 13 196 36Q211 60 194 94L190 72Q186 50 163 33Q138 48 131 73Z',
 'M129 78Q122 29 160 26Q198 29 192 78L189 59Q181 44 160 44Q139 44 132 59Z'
 ][head],h)+line('M130 54Q131 35 154 30M135 53Q140 38 155 33M169 32Q189 40 188 60','#ffffff29',1.5))+'</g>'
 const back=head>11?menHairBack(head-12,h,cloth):[cloth('M127 60Q115 115 103 147Q131 167 160 150Q190 167 217 147Q201 100 192 55Z',h),cloth('M127 52L118 112Q159 128 202 112L191 50Z',h),cloth('M139 32C118 1 192 -2 182 34Z',h),'',
 cloth('M126 48Q110 72 120 127L142 122L137 66H182L178 122L201 127Q209 60 191 46Z',h),
 cloth('M125 44Q102 66 115 90Q91 120 103 139Q86 168 130 171L160 127L190 171Q234 166 213 133Q228 108 201 83Q214 61 183 38Z',h),
 '',cloth('M126 56Q97 100 131 107L140 79H183L188 107Q224 99 192 54Z',h),'','',cloth('M126 60Q112 98 128 122L146 116L142 78H179L176 116L193 122Q208 98 194 60Z',h),''][head]
 const neck=path('M145 98L142 133L104 150L118 231L204 231L216 150L178 133L175 98Z',f)+shade('M144 102L144 121Q164 135 176 107Q160 124 144 102')
 // Replace only the moving side of a sleeve. Paper patterns keep straight arms.
 const pose=only<0&&!state.paperBase?(state.pose??0):0
 const mirrorArm=s=>`<g transform="translate(320 0) scale(-1 1)">${s}</g>`
 const swing=(s,side)=>{const v=poseArm(pose,side);return typeof v==='object'?'':v?`<g transform="rotate(${v} 104 156)">${s}</g>`:s}
 const armPair=s=>!pose?duo(s):swing(s,0)+mirrorArm(swing(s,1))
 const bentArm=(wave)=>{
  const sleeveColor=sleeved?b:a
  const bare=!sleeved&&[4,6,8,9,11,24,31].includes(top)
  const short=!sleeved&&([0,7,13,15,17,21,25,28,32,33].includes(top)||tailor&&g.s[4]===5)
  const upper=wave?'M108 145Q91 142 80 161L38 227Q30 246 49 250L73 229L116 176Z':'M108 145Q91 141 78 166L25 231Q19 245 38 251L71 219L116 177Z'
  const fore=wave?'M34 241Q34 254 52 248L66 232L34 149L18 154Z':'M29 250L99 307L110 294L47 227Q19 226 29 250Z'
  const hand=wave?'M20 164L13 149L9 135Q9 129 13 134L18 143L13 123Q13 118 17 122L22 137L20 117Q22 111 24 117L27 135L28 120Q31 116 32 122L33 142L39 132Q45 127 42 136L34 153L33 163Z':'M94 289L109 294L123 296L136 304Q139 309 130 307L122 305L133 315Q133 320 128 317Q124 321 116 314L103 309L93 301Z'
  const cuff=wave?'M16 156L36 149L41 164L20 170Z':'M90 305L107 287L115 295L98 312Z'
  const cap=wave?'M111 144Q84 132 60 184L92 209L120 168Z':'M111 144Q90 134 55 190L88 211L120 168Z'
  const color=bare||short?f:sleeveColor
  return cloth(upper,color)+cloth(hand,f)+cloth(fore,color)+(short?cloth(cap,sleeveColor):bare?'':cloth(cuff,color)+line(wave?'M35 223L48 239':'M37 237L51 238'))
 }
 const gesture=!pose?'':pose===1?bentArm(false):pose===2?mirrorArm(`<g transform="rotate(${state.wave??0} 102 154)">${bentArm(true)}</g>`):pose===3?duo(bentArm(false)):(()=>{const part=side=>{const v=poseArm(pose,side);if(typeof v!=='object')return '';const bare=!sleeved&&[4,6,8,9,11,24,31].includes(top),short=!sleeved&&([0,7,13,15,17,21,25,28,32,33].includes(top)||tailor&&g.s[4]===5),col=sleeved?b:a;return reachArm(v,bare?f:col,bare||short?f:col,f,cloth,line,bare||short)};return mirrorArm(part(1))+part(0)})()

 const arms=armPair(cloth('M109 146Q86 146 86 180L77 249L70 356L65 378L68 393L76 402Q82 406 80 399L76 386L81 373L84 386Q88 390 87 377L84 357Q108 281 102 257L120 184Z',f)+line('M68 382L72 394L79 400','#99584388'))
 const ankle=shoes===4?650:663
 const legs=[0,1,2,4,10,13,16,17,18,22,23,26,27].includes(bottom)?duo(cloth(`M114 620L134 620L132 ${ankle}H112Z`,f)):duo(cloth(`M113 326L155 340L150 471Q149 484 145 493Q150 544 132 616L132 ${ankle}H112L110 577Q95 526 108 477Z`,f))
 // Open footwear shows the wearer's foot only on the doll.
 function footwear(){
  const foot=only===3?'':cloth('M112 649L132 649 135 669Q130 675 118 675L84 678Q73 673 84 666L105 658Z',f)+line('M84 666l5 3M81 669l5 3M81 673l4 2','#79463366',.8)
  const sole=cloth('M74 672Q80 668 104 669L136 667V676Q126 681 82 682Q72 681 74 672Z',d)+shade('M74 676Q99 679 136 672V676Q124 681 82 682Q74 681 74 676')
  const strap=(s,w)=>line(s,'#271d2544',w+1.5)+line(s,colors[3],w)
  if(shoes>12)return sportShoe(shoes-13,{d,c3:colors[4],cloth,path,line,dot})
  switch(shoes){
   case 10: // canvas sneaker
    return cloth('M109 640L134 640L139 672L135 679H78Q70 673 84 665Z',d)+path('M76 673L138 671V682H78Q74 679 76 673Z','#f7f3ea')+
     path('M77 674Q82 663 95 664L99 673Z','#f7f3ea')+line('M98 658L109 664M103 653L114 659M108 647L119 653','#fff',2)
   case 11: // ankle boot
    return cloth('M108 611H139L135 645L139 680H126L122 673L79 682Q68 677 82 665L108 645Z',d)+path('M124 617L133 617L131 641L122 641Z','#00000030')+line('M78 681L122 674','#3b2c28',2)
   case 12: // oxford
    return cloth('M109 636H136L139 668L136 681H79Q66 678 70 670Q74 663 90 661L107 647Z',d)+path('M68 676Q96 682 139 674V683H77Q68 682 68 676Z','#241c1a')+
     path('M107 640H134V644H107Z','#00000038')+line('M93 660Q99 666 97 674','#ffffff55',1.2)+line('M101 654L110 660M105 650L114 656M109 646L117 651','#f5ede0',1.5)+glint('M74 672Q80 666 90 665L88 669Z')
   case 4: // pointed pump
    return (only===3?'':cloth('M111 647H132L133 656 97 677 83 674Z',f))+
     path('M122 651L138 649 134 683H130L129 663Z',d)+path('M130 680H135V684H130Z','#322831')+
     cloth('M65 681L90 663Q99 678 120 651L134 639Q143 642 138 655C115 655 111 679 96 683Q80 686 65 681Z',d)+
     line('M69 681Q93 686 101 679L120 660','#4e3737',1.6)+glint('M75 678L89 666 94 671Z')
   case 5: // thong sandal
    return sole+foot+strap('M113 656Q99 659 89 670L119 675',4)+dot(89,670,2.8,gold)
   case 6: // ankle strap
    return sole+foot+strap('M88 664L96 677M104 659L125 674M133 650L110 673',6)+
     cloth('M109 641H135V649H109Z',d)+line('M112 642H119V648H112Z','#d0a050',2)
   case 7: // ballet flat
    return foot+cloth('M74 673Q75 665 91 662Q110 681 133 653L138 676Q113 681 82 681Q74 680 74 673Z',d)+
     line('M79 680Q104 682 138 676','#594338',2)+line('M96 666C75 665 92 650 96 666C110 649 113 666 96 666L103 671M96 666L88 672','#382e35',2)+dot(96,666,2,gold)
   case 8: // running shoe
    return cloth('M72 669Q77 663 89 661L109 638Q114 634 119 645Q130 651 135 640L142 669 122 676 80 678Z',d)+
     path('M71 667Q87 675 108 667Q123 661 142 664L143 677L134 681 115 679 104 683H80Q68 678 71 667Z','#f9f6ed')+
     path('M72 675Q89 681 113 674L142 672V678L131 681 114 679 104 683H79Z','#343239')+
     path('M104 662L123 650 118 658 136 653 113 667 118 659Z','#fff')+
     line('M94 657L103 660M99 651L108 655M104 646L113 650','#fff',2.5)+line('M119 670H136',colors[3],3)
   case 9: // wide slide
    return sole+foot+cloth('M90 662L108 652Q121 657 119 676L95 678Q96 669 90 662Z',d)+
     glint('M93 662L106 655 112 658 97 665Z')+line('M101 663L110 660','#f5d593',2)
  }
 }
 const shoePair=only===3?single=>single:duo
 const shoe=g?.f&&shoes===12?shoePair(dollShoe(g.f)):shoes>=4?shoePair(footwear()):shoePair(cloth([
 'M109 641L134 641L139 672L135 681H77Q70 674 82 667Z',
 'M110 648Q120 671 133 647L137 676L94 688L87 684Z',
 'M106 571L141 571L134 643L139 681H126L123 672L78 683Q67 678 82 666L108 644Z',
 'M109 648L135 648L139 677L127 682H80Q69 679 78 671Z'][shoes],d)+
 (shoes===0?path('M77 674L138 672V682H77Z','#efebe2')+line('M97 660L107 665M102 656L112 661M107 653L117 658','white',2):shoes===3?line('M95 661L118 668','#c59755',4):line('M94 670L109 659','#ffffff73',1.8)))
 const waist=male?104:111
  // Separate plates keep the same shoulder and waist points as the base doll.
 // Separate cuts for the collection. Contrast details follow the selected palette.
 const trim=state.fabrics?.[0]??(colors[0]===types[fitTone].colors[0][1]?types[fitTone].colors[5][1]:types[fitTone].colors[0][1])
 const pleats=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
 const runwayTop=()=>{
  const base=cloth('M100 150L138 134Q160 156 182 134L220 150L207 278H113Z',a)
  if(top===13)return (sleeved?'':armPair(cloth('M114 147C74 121 44 180 81 218L105 215L122 189Z',a)+shade('M87 148Q61 182 93 211Q78 180 87 148Z')+line('M77 211L105 209',trim,5)))+base+
   duo(cloth('M160 148L140 130L111 151Q130 199 160 148Z',trim))+pleats(5,i=>dot(160,175+20*i,2.5,gold))
  if(top===14)return (sleeved?'':sleeve(a,0))+base+(trimOff(0)?'':duo(cloth('M142 135C93 79 81 167 143 181L160 159Z',a)+glint('M149 148Q95 96 109 157Z')+cloth('M160 164L151 155L111 227L136 218L141 238Z',a)+line('M111 147L153 160'))+dot(160,158,9,gold))
  if(top===15)return (sleeved?'':sleeve(a,1))+base+pleats(6,i=>line(`M${107+i} ${181+i*15}q${53-i} 8 ${106-2*i} 0`,trim,6))+duo(cloth('M101 147L139 130L160 176Z',a)+line('M103 147L160 177',trim,3))
  return (sleeved?'':sleeve(a,2))+base+cloth('M138 139L160 164L182 139L202 212Q180 267 196 277H124Q140 245 118 212Z',trim)+line('M160 164V271',colors[0],2)+pleats(4,i=>dot(160,191+i*21,3.4,gold))+duo(line('M125 211L143 226','#08081366',3))
 }
 const runwayCoat=()=>{
  if(jacket===14)return sleeve(b,0)+duo(cloth('M139 130L92 145L100 268L80 515L140 523L159 265Z',b)+cloth('M135 120L94 152L126 168L104 180L160 264Z',b)+shade('M135 120L126 168L160 264Z')+cloth('M100 145L93 212L143 207L129 162Z',b)+line('M100 326L129 293','#30262270',4)+dot(133,224,3.5,gold))+cloth('M104 253H216V271H104Z',b)+line('M146 254H174V270H146Z','#d6af67',3)+cloth('M171 259L186 253L211 351L197 340Z',b)
  if(jacket===15)return sleeve(b,0)+armPair(line("M68 335L90 338",colors[0],7))+duo(cloth('M141 129L90 144L103 258L154 259L153 169Z',b)+line('M139 134L151 171V254H102',colors[0],7)+pleats(9,i=>line(`M101 ${162+10*i}h47`,'#fff4',2))+pleats(7,i=>line(`M${104+i*7} 157v97`,'#301a242a',1))+line('M110 197H140M111 232H140',colors[0],5)+dot(124,203,3,gold)+dot(124,238,3,gold))
  if(jacket===16)return sleeve(b,0)+duo(cloth('M136 132L89 146L100 290L159 301L159 184Z',b)+cloth('M137 130L102 169L141 195L158 180Z',b)+line('M112 233L133 216M77 320L93 322','#ffffffe0',3))+line('M113 291L171 187L210 156','#ffe6bd',3)+dot(135,179,3,gold)+dot(190,164,3,gold)
  return duo(cloth('M146 127Q50 153 60 253L42 340L101 328L111 249L101 391L147 385L155 193Z',b)+line('M143 134L153 196L142 377M53 319L96 309',colors[0],9)+glint('M111 165Q59 220 75 304Z')+shade('M103 250L99 323L75 329Z'))
 }
 const runwayBottom=()=>{
  if(bottom===12)return cloth('M108 277H212L252 588Q160 606 68 588Z',c)+pleats(3,i=>{
   const l=104-18*i,r=320-l,y=282+i*95
   return cloth(`M${l} ${y}H${r}L${r+20} ${y+110}q${l-180} 31 ${2*l-360} 0Z`,c)+pleats(12,k=>shade(`M${l+k*(r-l)/12} ${y+16}l${k*3-18} 95l7 1Z`))
  })
  if(bottom===13)return duo(cloth('M160 281H108Q58 364 79 516L104 635H142L160 351Z',c)+line('M116 297Q67 473 123 625')+line('M101 614L145 614','#ffffff99',3))
  if(bottom===14)return cloth('M109 278H211Q230 313 202 487L270 634Q160 662 50 634L118 487Q90 313 109 278Z',c)+duo(shade('M126 468L78 635L113 643Z')+glint('M150 438L142 644L117 638Z'))+line('M119 485Q160 530 201 485')
  return duo(cloth('M160 278H106L73 526Q113 543 154 532L160 355Z',c)+line('M130 299L112 519M113 305L94 342')+shade('M146 300L145 514L128 526Z'))
 }

 // 평범한 옷: 장식 없이 선만 살린 기본 모양
 const basicTop=()=>{
  const crew='M100 150L139 134Q160 159 181 134'+shirtBody,neck=line('M137 136Q160 164 183 136','#ffffff90',3)
  const hem=line(`M${waist+2} 268H${318-waist}`,'#20152230',1.6)
  if(top===17)return (sleeved?'':sleeve(a,1))+cloth(crew,a)+neck
  if(top===25||top===26){
   // 폴로 셔츠: 골지 깃과 두 단추 앞트임. 럭비 셔츠는 굵은 가로줄과 흰 깃.
   const rug=top===26,edge=rug?'#fffaf0':a,tip=rug?colors[4]:'#fffaf0'
   const hoops=rug?[0,1,2].map(i=>{const y=176+i*34,e=v=>89+(v-150)*.119;return path(`M${e(y)} ${y}H${320-e(y)}L${320-e(y+17)} ${y+17}H${e(y+17)}Z`,colors[4],'none')}).join(''):''
   return (sleeved?'':sleeve(a,rug?0:1)+(rug?armPair(path('M73 232L101 238 99 255 71 249ZM67 288L97 294 95 311 65 305Z',colors[4],'none')):armPair(line('M71 200L107 211',tip,2.2))))+
    cloth('M100 150L141 131L160 158L179 131'+shirtBody,a)+hoops+cloth('M153 150H167V200H153Z',edge)+[166,186].map(y=>dot(160,y,2.1,rug?'#e9e2d2':'#fffbef')).join('')+
    duo(cloth('M141 122L160 156L146 172L127 143Q133 129 141 122Z',edge)+line('M158 157L146 168L131 144',tip,1.8))+hem
  }
  if(top>28)return sportTop(top-29,{a,c4:colors[4],cloth,line,duo,sleeve,armPair,path,sleeved,body:shirtBody})
  if(top===28)return (sleeved?'':sleeve(a,1)+armPair(path('M112 143Q94 143 86 153L101 172L119 190V150Z',colors[4],'none')))+cloth(crew,a)+duo(line('M112 160L118 240L112 274',colors[4],3.2))+neck+path('M184 178h12l-4 6h-12Z','#ffffffaa','none')
  if(top===27)return (sleeved?'':sleeve(a,0))+cloth('M97 150L141 133L160 170L179 133L223 150L215 276Q160 283 105 276Z',a)+
   duo([118,136].map(x=>line(Array.from({length:8},(_,i)=>`M${x} ${172+i*12}q9 6 0 12M${x+8} ${172+i*12}q-9 6 0 12`).join(''),'#1b142338',1.6)+line(`M${x-4} 170V268M${x+12} 170V268`,'#1b142322',1)).join(''))+
   duo(line('M139 135L160 174',colors[4],3)+line('M136 138L159 180','#fffaf0',2))+line('M107 268Q160 275 213 268',colors[4],2.4)
  if(top===18)return (sleeved?'':sleeve(a,0))+cloth(crew,a)+neck+hem
  if(top===19)return (sleeved?'':sleeve(a,0))+cloth('M100 150L141 134L160 180L179 134'+shirtBody,a)+line('M139 137L160 184L181 137','#ffffff90',3.5)+hem
  if(top===21)return (sleeved?'':sleeve(a,1))+cloth('M100 150L143 131L160 167L177 131'+shirtBody,a)+duo(cloth('M142 124L160 165L134 151L129 139Z',a))+line('M160 163V275')+[176,199,222,245].map(y=>dot(160,y,2.1,'#fffbef')).join('')
  if(top===23)return (sleeved?'':sleeve(a,0))+cloth(crew,a)+duo(Array.from({length:6},(_,j)=>line(`M${117+j*7} 166l2 98`,'#00000014',1.4)).join(''))+neck+hem
  if(top===24)return cloth('M117 148L132 137Q160 182 188 137L203 148Q199 176 210 188L207 277H113L110 188Q121 176 117 148Z',a)+line('M131 140Q160 187 189 140','#ffffff90',2.4)
  const sweat=cloth('M93 151L139 132Q160 157 181 132L227 151L216 274Q160 282 104 274Z',a)+line('M105 262Q160 270 215 262','#16142344',3)
  if(top===20)return (sleeved?'':sleeve(a,0))+sweat+line('M136 134Q160 166 184 134','#16142330',3)+line('M153 156L160 165L167 156','#16142344',1.4)
  return (sleeved?'':sleeve(a,0))+sweat+cloth('M132 131Q120 160 160 176Q200 160 188 131Q183 153 160 157Q137 153 132 131Z',a)+line('M150 172V203M170 172V200','#fffaf0',2.4)+cloth('M126 226H194L205 262H115Z',a)
 }
 const basicOuter=()=>{
  if(jacket===18)return sleeve(b,0)+duo(cloth('M140 129L93 147L101 289H157V205Z',b)+line('M141 132L155 203V288','#ffffff80',4)+line('M106 280H154','#20152230',1.6)+path('M110 240H138V268H110Z','none','#20152240'))+[216,240,264].map(y=>dot(156,y,2.6,'#fffbef')).join('')
  if(jacket>23)return sportCoat(jacket-24,{b,c4:colors[4],cloth,line,duo,sleeve,armPair,path,dot,shade})
  if(jacket===23)return sleeve(b,0)+armPair(line('M101 156L84 214L70 322','#fffaf0',4.5))+duo(cloth('M144 124L96 148L103 268L105 284H159V146Z',b)+line('M104 274H158','#ffffff66',2.4)+line('M114 236L128 252'))+cloth('M145 121Q160 131 175 121L177 143Q160 152 143 143Z',b)+line('M160 128V284','#f1ede4',2.4)
  if(jacket===21)return sleeve(b,0)+duo(cloth('M144 126L96 148L101 268H159V151Z',b)+cloth('M102 267H159V283H104Z',b)+cloth('M146 121L160 151L141 153L130 135Z',b)+line('M112 226L130 240'))+line('M160 152V282','#f1ede4',2.4)
  if(jacket===22)return duo(cloth('M143 128L110 145Q114 180 101 195L103 286H159V152Z',b)+cloth('M145 120L160 150L140 152L131 134Z',b)+[186,212,238,263].map(y=>line(`M103 ${y}Q131 ${y+7} 158 ${y}`,'#1d14233d',2)).join(''))+line('M160 152V285','#f1ede4',2.4)
  const long=jacket===20
  return sleeve(b,0)+duo(cloth(long?'M139 128L91 146L101 262L91 468L161 472V218Z':'M139 128L91 146L102 303H161V218Z',b)+
   cloth('M140 126L116 156L128 163L118 172L160 226L149 166Z',b)+line(long?'M107 312L139 308V316L107 320Z':'M110 262L139 259V266L110 269Z'))+
   (long?[238,270,302]:[238,264]).map(y=>dot(153,y,3,'#2b20264d')+dot(153,y,2.2,b)).join('')
 }
 const basicBottom=()=>{
  if(bottom>24)return sportPant(bottom-25,{c,c4:colors[4],cloth,line,duo,waist})
  if(bottom===22)return duo(cloth('M160 277H'+waist+'Q88 330 95 460L104 622Q100 636 107 646H140Q147 636 143 622L160 351Z',c)+line('M103 626Q124 632 144 626M106 638H141','#00000040',1.6)+line('M116 298L110 326','#20152244',1.3))+line('M155 290V312M165 290V310','#fffaf0',2)
  if(bottom===23)return duo(cloth('M160 277H'+waist+'Q92 320 98 450L98 652Q123 658 148 652L160 351Z',c)+line('M101 300Q91 360 101 460L101 650','#fffaf0',4))+line('M155 290V312M165 290V310','#fffaf0',2)
  if(bottom===24)return duo(cloth('M160 277H'+waist+'Q92 300 88 384Q120 394 156 386L160 344Z',c)+cloth('M99 330Q88 352 88 384L100 387Q98 356 105 330Z',colors[4])+line('M89 377Q120 387 155 379','#ffffff66',1.4))+line('M155 290V308M165 290V306','#fffaf0',2)
  if(bottom===20)return cloth('M110 279H210L236 468Q160 484 84 468Z',c)+duo(shade('M134 330L119 472L128 474Z'))
  if(bottom===21)return cloth('M110 279H210Q227 372 217 586Q160 598 103 586Q93 372 110 279Z',c)+shade('M187 430L190 589L203 588Z')
  const leg=['M160 277H'+waist+'Q92 320 101 450L99 650Q123 656 149 650L160 351Z',
   'M160 277H'+waist+'Q91 320 101 440L108 650Q126 654 144 650L160 351Z',
   'M160 277H'+waist+'Q92 320 101 450L101 650Q123 656 147 650L160 351Z',
   'M160 277H'+waist+'Q95 300 92 428Q122 436 154 430L160 351Z'][bottom-16]
  const seam=bottom===18?line('M112 304Q124 318 138 296M106 636H145','#ffffff99',1.5)+line('M104 330Q97 400 107 460L106 640','#ffffff66',1.2):
   bottom===19?line('M95 420Q122 427 153 422','#20152238',1.4):line('M128 308L125 640','#20152230',1.3)+line('M113 296L121 318','#20152244',1.3)
  return duo(cloth(leg,c)+seam)+(bottom===18?line('M160 296V338Q168 336 169 322','#ffffff99',1.4):'')
 }

 const specialTop=()=>{
  if(top>=17)return basicTop()
  if(top>=13)return runwayTop()
  if(top===12)return (sleeved?'':sleeve(a,0))+cloth('M96 149L134 134L160 184L186 134L224 149L209 277H111Z',a)+line('M134 136L160 185L186 136M110 269H210','#fff9e9',9)+line('M134 136L160 185L186 136M110 269H210',colors[0],2)
  if(top===9)return cloth('M104 191L120 185V139H128V184Q160 193 192 184V139H200V185L216 191L206 277H114Z',a)
    +line('M111 195Q160 205 209 195M116 267H204','#fff9',4)
    +Array.from({length:11},(_,i)=>line(`M${120+i*8} 194l${4-i*.8} 71`,'#24162b2a')).join('')
    +[204,224,244,264].map(y=>dot(160,y,2.8,gold)).join('')
    +(trimOff(0)?'':duo(cloth('M160 191Q131 172 139 194L159 192L149 217L155 216Z',a)))
  if(top===10)return (sleeved?'':sleeve(a,2))+cloth('M91 152L139 131Q160 161 181 131L229 152L218 274Q160 285 102 274Z',a)
   +line('M102 261Q160 270 218 261M136 133Q160 171 184 133','#16142344',4)
   +(trimOff(0)?'':path('M160 163L169 190L198 190L175 207L183 235L160 218L137 235L145 207L122 190L151 190Z',colors[4])
   +line('M160 170L166 195H187L170 205L176 225L160 212L144 225L150 205L133 195H154Z','#ffffff82'))
  return cloth('M100 149L138 132Q159 156 181 132L220 149L208 278H111Z',a)
   +[0,1,2].map(i=>`<g transform="translate(0 ${i*21})">`+cloth('M104 150Q173 205 216 145Q166 224 105 182Z',a)+glint('M105 154Q161 208 210 155Q160 219 105 154')+'</g>').join('')
 }
 const specialOuter=()=>{
  if(jacket>=18)return basicOuter()
  if(jacket>=14)return runwayCoat()
  if(jacket>=12)return sleeve(b,0)+duo(cloth('M133 130L87 147L96 252L87 361L147 370L156 260Z',b)+cloth('M135 123L100 157L119 169L104 179L158 250Z',b)+shade('M135 123L100 157L119 169L104 179L158 250Z')+line('M101 295L143 287','#fff8',5)+dot(144,271,4,gold))
  if(jacket===10)return sleeve(b,0)+duo(cloth('M144 123L158 257L143 306L84 285L106 243L67 203L89 149Z',b)
    +Array.from({length:5},(_,i)=>{let y=144+i*21,x=[91,68,57,65,77][i];return cloth(`M140 248L${x} ${y+26}L${x+12} ${y}Z`,b)+shade(`M140 248L${x} ${y+26}L${x+3} ${y+16}Z`)}).join('')
    +cloth('M102 145L140 115L162 236Z',b)+glint('M102 145L140 115L147 156Z'))
    +cloth('M111 242H209V256H111Z',b)+dot(160,249,5,gold)
  return sleeve(b,0)+duo(cloth('M141 126L89 149L102 347L148 348L157 175Z',b)
    +cloth('M138 129L152 159L119 177L96 148Z',b)
    +[182,276].map(y=>`<g transform="translate(0 ${y})">`+cloth('M105 0H142V47L123 52L105 47Z',b)+shade('M105 6H142L123 24Z')+cloth('M104 0H143V10L123 17L104 10Z',b)+dot(123,10,2.7,gold)+'</g>').join('')
    +line('M145 172L144 344','#ffffff80',2))
 }
 const specialBottom=()=>{
  if(bottom>=16)return basicBottom()
  if(bottom>=12)return runwayBottom()
  if(bottom===8)return cloth('M110 279H210Q272 321 228 396Q160 430 92 396Q48 321 110 279Z',c)+duo(cloth('M113 290Q15 384 146 403Q80 373 152 292Z',c)+shade('M123 295Q65 355 144 403Q99 365 152 292Z')+glint('M111 306Q72 341 91 369Q85 344 111 306Z'))+cloth('M132 288Q183 364 124 407Q221 397 192 288Z',c)
  if(bottom===9)return cloth('M110 278H210L241 413Q160 432 79 413Z',c)+duo(Array.from({length:5},(_,j)=>{let x=110+j*10;return line(`M${x} 292L${85+j*15} 414`,'#160d2755',5)+line(`M${x+4} 292L${90+j*15} 414`,'#fffe',.9)}).join(''))+Array.from({length:5},(_,i)=>line(`M${105-i*5} ${300+i*24}q${55+i*5} 9 ${110+i*10} 0`,'#21142855',5)+line(`M${105-i*5} ${304+i*24}q${55+i*5} 9 ${110+i*10} 0`,'#fffa',1)).join('')+line('M179 292Q205 347 224 307','#edce8a',2)
  if(bottom===10)return duo(cloth('M160 278H108Q62 370 96 492L82 647H150L160 353Z',c)+cloth('M86 352L125 358L122 421L82 414Z',c)+cloth('M84 351L127 355L124 377L84 370Z',c)+dot(105,365,3,gold)+line('M99 483L140 470M90 630L147 630','#ffffff77',2))
  return cloth('M110 277H210Q259 387 236 564L114 629L77 477Z',c)+cloth('M108 282L220 307L78 486L91 356Z',c)+cloth('M194 291L236 371L100 566L167 395Z',c)+line('M107 298L206 318M201 310L227 367L119 534','#fff8',2)
 }

 const trousers=duo(cloth([
 'M160 277H'+waist+' Q92 307 96 372L81 651Q119 661 154 652L160 351Z',
 'M160 277H'+waist+' Q77 349 102 481L101 637H143L154 463L160 350Z',
 'M160 277H'+waist+' Q92 327 110 484L77 654L154 657L149 480L160 350Z',
 'M160 277H'+waist+' Q94 295 92 348L84 487H151L160 351Z',
 'M160 277H'+waist+' Q85 322 107 481L109 628L138 633L146 481L160 350Z'
 ][Math.min(4,bottom)],c)+line('M139 294L133 341M110 329L126 297')+shade('M132 302L117 444L121 359Z')+(bottom===0?line('M129 344L117 643','#23172940',1.2):bottom===1?path('M100 606L144 607L144 635H101Z','#ffffff38'):bottom===4?line('M105 314L111 459L118 620','#ffffff90',2):''))
 const skirt=bottom<5||bottom>=8?'':cloth(['M110 279H210L260 570Q160 593 60 570Z','M110 279H210Q245 367 212 561H108Q75 367 110 279','M110 279H210L238 407Q160 426 82 407Z'][bottom-5],c)+(bottom===6?line('M194 291L190 456L176 561')+shade('M190 457L198 562H176Z'):duo(Array.from({length:4},(_,j)=>{let x=104+j*15,y=bottom===5?573:410;return shade(`M${114+j*12} 294L${x-(4-j)*(bottom===5?10:5)} ${y}l12 2Z`)}).join('')))
 const lower=state.paperBase?cloth('M110 276H210L217 361H164L160 344L156 361H103Z',c):(suit&&bottom===17?suitPants(g,{c,cloth,duo}):bottom>=8?specialBottom():skirt||trousers)+cloth(`M${waist} 276H${320-waist}L${325-waist} 294H${waist-5}Z`,c)+dot(160,285,2.6,gold)
 const sleeve=(col,k)=>armPair(cloth([
 'M109 144Q81 143 80 183L63 346L89 351L116 191Z',
 'M112 143Q84 143 82 163L70 203L107 214L119 193Z',
 'M108 144Q78 132 72 181Q60 221 80 256Q57 303 67 332L64 351L91 354L95 334Q124 302 103 253L119 188Z',
 'M110 142L84 151L47 279L95 301L118 189Z'
 ][k],col)+shade('M94 169L86 201L101 191Z')+(k===0?line('M68 326L91 329M76 253L95 244M76 253L90 259')+dot(76,335,2,gold):k===2?line('M66 328L94 333M77 311L80 330L89 314'):''))
 const shirtBody=`L${male?231:220} 150L${male?216:205} 276H${waist}L${male?89:100} 150Z`
 const bodice=top>=9?"":cloth([
 'M100 150L139 134Q160 175 181 134'+shirtBody,
 'M100 150L143 131L160 167L177 131'+shirtBody,
 'M100 150L143 133V116Q160 120 177 116V133'+shirtBody,
 'M100 150L141 135L160 183L179 135'+shirtBody,
 'M102 158L128 143Q148 183 214 188Q223 207 207 277H110Z',
 'M100 150L126 139Q160 208 194 139'+shirtBody,
 'M109 202Q160 214 211 202L205 278H113Z',
 'M101 149L132 140L160 170L188 140'+shirtBody,
 'M103 151L133 137Q160 186 187 137L217 151L208 278H112Z'
 ][top],a)
 const collar=duo(cloth('M142 124L160 165L134 151L129 139Z',a))
 const shirt=tailor?dollShirt(g,{a,shirtBody,sleeved,sleeve,armPair,cloth,duo,shade})+(only<0?'':dollLeaves(g,a,false)):top>=9?specialTop():(sleeved||[4,6,8].includes(top)?'':sleeve(a,[1,0,0,2,0,3,0,1][top]))+bodice+duo(shade('M112 196L129 257L118 242Z'))+line('M126 255Q154 268 195 244','#ffffff70',1.7)+
 [line('M135 137Q160 184 185 137'),collar+line('M160 161V276')+[174,196,218,240,262].map(y=>dot(160,y,2.3,'#fffbef')).join(''),
 line('M143 124Q160 129 177 125M144 132Q158 135 176 131')+duo(Array.from({length:7},(_,j)=>line(`M${115+j*6} 156l3 117`,'#00000012')).join('')),
 trimOff(0)?'':duo(cloth('M159 169Q108 128 123 182L156 176L135 238L150 231Z',a))+dot(160,172,7,a),
 line('M112 178Q152 218 203 218M130 207Q154 222 195 227','#ffffff80',2),
 cloth('M126 139Q141 195 209 245L206 278L198 265Q150 202 126 139Z',a)+line('M198 250L115 259'),
 line('M116 213Q157 225 205 213','#ffffff88',3),
 collar+line('M160 165V210','#fff8',3),line('M126 146Q160 204 194 146','#ffffffbb',3)][top]
 const tailored=jacket===1||jacket===2||jacket===5
 const outer=suit&&jacket===1?suitCoat(g,{b,cloth,duo,sleeve}):jacket>=10?specialOuter():jacket===0?'':jacket===8?duo(cloth('M156 130L100 145Q79 148 68 212L26 317L95 350L127 191L139 332L160 300Z',b)+line('M130 169L93 343M120 180L77 336','#ffffff70',2)+glint('M150 164L161 297L148 256Z'))+dot(160,151,7,gold):jacket===9?sleeve(b,0)+cloth('M145 132L93 146L100 289L158 315L227 270L226 149L175 132L148 256Z',b)+cloth('M99 142L144 124L209 242L139 329L92 312L130 218Z',b)+glint('M144 126L162 206L209 242Z')+line('M102 147L138 216L98 305','#fff7',2)+dot(189,244,6,gold):sleeve(b,jacket===3?3:0)+duo(cloth([
 '', 'M139 128L91 146L103 269L88 370Q136 377 164 358L164 257Z',
 'M140 127L97 148L111 268L84 318Q119 350 160 322L160 237Z',
 'M139 134L90 147L99 264L153 262L153 174Z',
 'M140 127L95 148L101 266L88 433L141 442L151 222Z',
 'M139 127L92 146L100 253L87 397L164 411L164 240Z',
 'M152 133L97 147Q109 222 89 276L101 297L159 298Z',
 'M143 126L97 149L105 285L160 286L160 155Z'
 ][jacket],b)+
 (tailored?cloth('M140 125L109 161L124 168L111 178L160 251L146 166Z',b)+glint('M140 126L123 162L157 234Z')+line('M109 283L141 278L142 287L108 291Z')+dot(142,259,3.4,b)+dot(142,259,2.8,'#0002'):jacket===3?line('M151 177L151 259L102 261M103 206H135',colors[0],5)+dot(120,211,3,gold):jacket===4?cloth('M139 129Q103 153 135 291L145 300L152 183Z',b)+line('M104 333L132 335L128 378H100Z'):jacket===6?line('M100 277L157 278M154 144L155 297','#ffffff99',3):line('M156 160V284M106 150L130 180L121 261','#ffffffa0',2)))+
 ([2,5].includes(jacket)?cloth('M108 254H212V265H108Z',b)+line('M151 254H169V265H151Z','#f7dda5',2):'')
 const jewel=accessory(state,2)
 const portrait=back+neck+face+accessory(state,0)
 const ornaments=only<0?accessory(state,4)+accessory(state,1):''
 const headwear=only<0?accessory(state,0)+accessory(state,3)+(state.uncovered?'':jewel):''
 // 남성 소품: 벨트는 바지 위, 넥타이는 겉옷 안쪽, 시계는 손목에 놓는다.
 const dressed=g&&only<0&&!state.paperBase
 const belt=dressed?`<g transform="translate(160 285)">${beltArt(g,56,12)}</g>`:'',tie=dressed?gentTie(state,g,id,a,suit?fill('suit'):b):''
 const wrist=dressed?(tailor&&sleeved&&!pose?duo(gp('M62 347L90 351L89 359L61 355Z',g.s[2]===4?'#fffefa':a)):'')+gentWatch(g,pose)+gentRing(g,pose)+gentProp(g,state,pose):!male&&state.gent&&only<0&&!state.paperBase?gentProp(state.gent,state,pose):''
 const sidePanel=male&&jacket===1&&pose?[0,1].map(i=>poseArm(pose,i)?(v=>i?mirrorArm(v):v)(path('M101 152Q94 175 98 215L102 284H128V152Z',b,'none')+path('M101 152Q94 175 98 215L102 284H128V152Z',fill('shadow'),'none')):'').join(''):''
 const layers=[shirt+decoration(state,0,d=>!isCollarDeco(d)),outer+(jacket?decoration(state,1):''),lower+decoration(state,2),shoe+(only===3?'':decoration(state,3)),jewel,portrait,portrait]
 // Keep the head and eyewear together. Garments share a scale anchored at the soles.
 const ratio=(state.cm??170)/170
 const full=view===fullFrame
 const sy=full?(664*ratio-88)/576:1
 const sx=full?1+(ratio-1)*.36:1
 const packBack=piece(state,5)[0]===10?accessory(state,5,false,true):''
 const body=`<g transform="translate(160 680) scale(${sx} ${sy}) translate(-160 -680)">${packBack+legs+arms+neck+layers[3]+layers[0]+layers[2]+belt+tie+decoration(state,0,isCollarDeco)+sidePanel+layers[1]+accessory(state,5)+ornaments+gesture+wrist}</g>`
 const atHead=layer=>`<g transform="translate(0 ${576*(1-sy)}) rotate(${poseBook[pose][3]+(state.nod??0)} 160 110)">${layer}</g>`
 const content=only<0?atHead(back)+body+atHead(face+headwear):(only<3?paperTabs(only,cut[only]):'')+layers[only]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" role="img" aria-label="코디 일러스트"><defs><radialGradient id="${id}cheek"><stop stop-color="${blush}"/><stop offset="1" stop-color="${blush}" stop-opacity="0"/></radialGradient>${defs}${gentDefs}${lighting}${patterns(id,colors)}</defs>${content}</svg>`
}
function styleCut(kind){
 const sporty=['active','season3','season4','yogamen'].includes(kind)
 const suit=['suit','edit0'].includes(kind),party=kind==='season2'
 const cut=sporty&&male?(kind==='yogamen'?[28,0,22,9,0]:[28,0,23,8,0]):sporty?[kind==='season4'?8:7,0,kind==='season3'?7:4,0,7]:suit?[male?1:3,male?1:2,male?17:6,male?12:3,0]:party?[4,0,5,1,1]:male?[25,0,17,12,0]:[1,4,1,0,0]
 const head=male?3:({edit0:2,season2:5,season3:0,season4:0}[kind]??1)
 return [...cut,head]
}
// The same editable outfits are used to illustrate the color checklist.
function paletteLook(i){
 const plans=[
  [[3,0,0,7,1,3],[8,0,9,8,10],1,1,0],
  [[0,0,5,4,0,2],[1,0,8,8,10],1,10,1],
  [[1,0,0,0,5,0],[2,0,10,9,8],6,9,0],
  [[11,0,5,7,1,1],[4,0,6,1,8],4,1,1],
  [[1,0,15,3,0,4],[8,0,5,11,9],5,9,0],
  [[2,0,6,2,1,5],[6,0,9,11,4],8,1,1],
  [[1,0,0,4,6,2],[4,0,8,8,8],1,2,0],
  [[2,3,0,3,0,1],[8,6,4,4,10],9,1,1]
 ]
 const [cut,hues,bag,color,pose]=plans[i]
 return {...newFit(),cut,hues,pose,extras:{5:[bag,color,100]}}
}
function openPaletteLook(){
 if(carried<0)return home()
 style='season0';hasStyle=true;start(carried,true)
 fit=paletteLook(carried);refreshFit()
}
function newFit(kind=style){
 const plans=[[2,4,7,4,6],[4,7,7,4,1],[2,1,7,1,5],[1,7,6,7,5],[4,5,6,3,7],[4,3,2,1,6],[6,4,4,6,2],[3,6,4,2,1]]
 return {shape:male?2:0,cm:male?175:165,cut:styleCut(kind),hues:male&&['suit'].includes(kind)?['#ffffff','#232f4b','#3b3e45','#2a1d18','#6b1f33'].map(nearHue):[...plans[fitTone]],skin:skinTones[1],hair:traits[0][me[0]??0][1],eye:traits[1][me[1]??1][1],lipColor:lip==null?'#b66e60':lipTones[lip],...(male?{gent:gentStart(kind,plans[fitTone][4])}:{})}
}
const collections=[
 ['반소매','셔츠','골지 터틀넥','리본 블라우스','원숄더','랩 블라우스','튜브 톱','폴로','슬리브리스','리본 캐미솔','스타 스웨트','드레이프 톱','체크 니트','퍼프 블라우스','빅 보 블라우스','마린 티','테일러드 베스트','라운드 티셔츠','롱슬리브 티셔츠','브이넥 니트','스웨트셔츠','반소매 셔츠','후디','라운드 니트','민소매 티셔츠','폴로 셔츠','럭비 셔츠','케이블 니트','기능성 티',...sportTopNames],
 ['없음','롱 블레이저','페플럼','크롭 재킷','숄 카디건','벨티드 코트','블루종','집업','플레어 케이프','비대칭 재킷','오리가미','필드 재킷','리프 재킷','플로럴 재킷','트렌치코트','트위드 재킷','라이더','롱 로브','버튼 카디건','싱글 재킷','싱글 코트','집업 블루종','패딩 베스트','트랙 재킷',...sportCoatNames],
 ['와이드','롤업 데님','부츠컷','버뮤다','레깅스','롱 플리츠','슬릿 스커트','테니스 스커트','벌룬 스커트','체크 플리츠','카고 팬츠','사선 랩스커트','티어드 스커트','배럴 팬츠','머메이드','퀼로트','스트레이트 팬츠','슬랙스','스트레이트 데님','쇼츠','A라인 스커트','H라인 롱스커트','조거 팬츠','트레이닝 팬츠','러닝 쇼츠',...sportPantNames],
 ['스니커즈','슬링백','롱부츠','로퍼','하이힐','플립플롭','샌들','플랫슈즈','운동화','슬리퍼','캔버스화','앵클부츠','정장 구두',...sportShoeNames],
 ['없음','펜던트','실크 스카프','넥타이','머플러','비즈 목걸이','선글라스','볼캡','헤드폰 룩','빅 리본'],
 ['긴 생머리','단발','올림머리','짧은 웨이브','앞머리 단발','긴 웨이브','숏컷','가르마 펌','크롭컷','올백','리프컷','버즈컷',...menHairNames],
 faces
]
const fullFrame='-30 -145 380 850'
const sections=['상의','겉옷','하의','신발','소품','헤어','얼굴','키','코디','포즈','메이크업','장식','셔츠','넥타이','벨트','시계','정장','구두','운동 소품']
function changeHeight(cm){
 if(shut)wardrobeDoor()
 fit.cm=Number(cm);bust=false
 document.querySelector('#cmValue').textContent=fit.cm+' cm'
 const visible={...fit,cut:fit.cut.slice()}
 if(hideCoat)visible.cut[1]=0
 document.querySelector('.figure').innerHTML=plate(visible,fullFrame)
 document.querySelector('.zoom').innerHTML=icon('zoom')
}
function bodyPanel(){
 return `<div class="heightBox"><div class="row"><b>키 선택</b><output id="cmValue" for="cmRange">${fit.cm} cm</output></div>
 <input aria-label="키 (cm)" id="cmRange" type="range" min="140" max="205" step="1" value="${fit.cm}" oninput="changeHeight(this.value)">
 <div class="row"><span>140 cm</span><span>205 cm</span></div><small>아바타의 비율을 조절하는 예시예요.</small></div>`
}
function fitting(){
 choosingSpace=false
 if(!fit){fitTone=tone;fit=newFit();category=8;bust=false;hideCoat=false}
 screen=fitting
 show('<div id="atelier"></div>',()=>result(),'사진 코디')
 refreshFit()
}
function fitSelect(i){category=i;bust=i===5||i===6||i===10||(i===4&&slot!==5)||(i===11&&decoPart<2)||i>12&&i!==18&&!(i===16&&suitTab>5&&suitTab<9);refreshFit()}
function fitChange(i){if(category===6)fit.shape=i;else fit.cut[category]=i;if(category===1)hideCoat=false;refreshFit()}
function fitColor(i){if(male&&fit.gent?.j){if(category===1&&fit.cut[1]===1)fit.gent.j[0]=i;if(category===2&&fit.cut[2]===17)fit.gent.j[11]=1}if(fit.legacy)fit.legacy[category]=null;fit.hues[category]=i;if(category===0&&fit.cut[1])hideCoat=true;if(category===1){hideCoat=false;if(!fit.cut[1])fit.cut[1]=1}if(category===4&&!fit.cut[4])fit.cut[4]=1;refreshFit()}
function fitPreset(i){
 if(screen===home){
  applyPalette(i)
  if(hasStyle)return start(i,true)
  return home()
 }
 fitTone=i;delete fit.legacy;fit.hues=newFit().hues;refreshFit()}
function resetFit(){hideCoat=false;fitTone=tone;fit=newFit();refreshFit()}
function backdrop(mode){
 if(mode===3)return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 550" preserveAspectRatio="none"><rect width="400" height="550" fill="#fafafa"/></svg>'
 const [paper,rose,amber,sun,leaf,sky]=types[fitTone].colors.map(v=>v[1])
 const ink='#30232b'
 const cloud='M-8 208Q28 204 19 166Q65 165 54 111Q112 134 117 81Q164 90 173 44Q148 25 156 -9H-9Z'
 const column=`<g stroke="${ink}" stroke-width="2.5" fill="#fff7e5" stroke-linejoin="round">
 <path d="M19 203H72L78 467H13Z"/><path d="M29 212L26 453M40 212L39 456M51 212L53 456M62 212L66 453" fill="none"/>
 <path d="M11 465H80V476H11ZM7 476H85V486H7ZM16 191H76V204H16Z"/>
 <path d="M18 174H75Q99 175 86 194Q71 205 68 189H24Q13 208 4 191Q-1 178 18 174Z"/>
 <path d="M17 190Q22 181 12 183L11 187M76 191Q67 182 79 182L81 186" fill="none"/>
 <path d="M12 163H79V175H12Z" fill="${paper}"/></g>`
 const vase=`<g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
 <path d="M44 431Q8 375 55 278M35 367L64 335" fill="none"/>
 ${[0,1,2,3].map(i=>`<g transform="translate(${[36,31,35,45][i]} ${405-i*32}) rotate(${15-i*12})" fill="${leaf}"><path d="M0 0Q-26 -7 -24 -35Q-3 -26 0 0M0 0Q2 -24 26 -34Q25 -9 0 0Z"/></g>`).join('')}
 <path d="M33 430Q-6 403 10 462L24 475M62 430Q103 403 84 462L73 475" stroke-width="6" fill="none"/>
 <path d="M23 410H72Q56 431 74 441Q99 463 58 508L68 518H26L37 508Q-3 465 20 442Q37 430 23 410Z" fill="${rose}"/>
 <path d="M24 423H70M20 443H75M14 476H80M31 501H63" stroke="#fff6e1" stroke-width="6"/>
 <path d="M15 464L25 452L36 464L47 452L58 464L69 452L80 464" fill="none"/></g>`
 const stage=`<path fill="${sky}" d="M0 0H400V550H0Z"/>
 <path fill="#fff" opacity=".2" d="M0 0H400V550H0Z"/>
 <ellipse cx="200" cy="542" rx="350" ry="111" fill="${paper}"/>
 <ellipse cx="200" cy="509" rx="107" ry="13" fill="${ink}" opacity=".13"/>
 <g stroke="${ink}" stroke-width="2" fill="${sun}">
 ${Array.from({length:17},(_,i)=>`<path transform="rotate(${i*12-96} 200 0)" d="M193 44L200 ${i%2?90:72}L207 44Z"/>`).join('')}
 <circle cx="200" cy="0" r="55" fill="${amber}"/></g>
 ${column}<g transform="translate(387 258) scale(-.8 .49)">${column}</g>
 <g transform="translate(395 0) scale(-1 1)">${vase}</g>
 <g transform="translate(3 116) scale(.8)">${vase}</g>
 ${['','translate(400 0) scale(-1 1)'].map(tr=>`<g transform="${tr}" stroke="${ink}" stroke-width="2"><path d="${cloud}" fill="${ink}" opacity=".22" transform="translate(4 10)"/><path d="${cloud}" fill="#fff9eb"/><path d="${cloud}" transform="translate(-16 -21)" fill="${paper}" stroke="${sky}" stroke-width="7"/><path d="M12 114Q25 72 70 74Q43 52 66 28M116 54Q100 42 119 34" fill="none" stroke-width="3"/></g>`).join('')}`
 return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 400 550" preserveAspectRatio="none"><rect width="400" height="550" fill="${rose}"/><rect width="400" height="550" fill="#fffaf4" opacity=".51"/>${mode===0?stage:''}</svg>`
}
let choosingSpace=false
// 배경을 글이 아니라 그림으로 보여 주고, 누르면 그 배경에 바로 세운다.
const quickList=[[7,'카페'],[11,'번화가'],[4,'런웨이'],[10,'식물원']]
function quickScenes(){
 return `<div class="quick" role="group" aria-label="배경 넣기"><b>배경<br>넣기</b>${quickList.map(([m,name])=>`<button aria-label="${name}에 세워 보기" onclick="fit.scene=${m};spaceStep(true)">${setBackdrop(m,true)}<span>${name}</span></button>`).join('')}<button class="more" onclick="spaceStep(true)"><i aria-hidden="true">＋</i><span>더 보기</span></button></div>`
}
// 배경을 아직 안 골랐으면 런웨이를 걷는 영상을 보여 주고, 닫으면 배경 고르기 화면이 나온다.
function filmNow(){
 if((fit.scene??3)===3)fit.scene=4
 spaceStep(true);fashionFilm()
}
function spaceStep(open){
 choosingSpace=open
 bust=false
 refreshFit()
 document.getElementById('atelier').scrollIntoView({block:'start'})
}
function setBackdrop(mode,preview=false){
 const color=types[fitTone].colors[fit.wall??1]?.[1]||'#dedbe8'
 const id=preview?'miniSet'+mode:'mainSet'
 const svg=body=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 550" preserveAspectRatio="none" aria-hidden="true">${body}</svg>`
 if(mode===1)return svg(`<rect width="400" height="550" fill="${color}"/>`)
 if(mode===6)return svg(carScene(id))
 if(mode>6)return svg(placeScene(mode,id))
 if(mode===4)return svg(`<defs>
 <linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#100f1c"/><stop offset=".75" stop-color="#464158"/><stop offset="1" stop-color="#161623"/></linearGradient>
 <linearGradient id="${id}r" x2="0" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#f6f2fb"/></linearGradient></defs>
 <rect width="400" height="550" fill="url(#${id})"/>
 <path d="M0 380H400V550H0" fill="#161520"/>
 <path d="M103 381V53H297V381" fill="#171626" stroke="${color}" stroke-width="3"/>
 <path d="M62 381V28H338V381 M22 381V5H378V381" stroke="#fff" opacity=".52" fill="none"/>
 <path d="M126 380H274L412 550H-12Z" fill="url(#${id}r)"/>
 <path d="M126 380L-12 550M274 380L412 550" stroke="#fff" stroke-width="5"/>
 ${[0,1,2,3,4].map(i=>`<circle cx="${104-i*22}" cy="${390+i*25}" r="${2+i*.65}" fill="white"/><circle cx="${296+i*22}" cy="${390+i*25}" r="${2+i*.65}" fill="white"/>`).join('')}
 <ellipse cx="200" cy="499" rx="104" ry="11" opacity=".19"/>`)
 if(mode===5)return svg(`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#dedad4"/><stop offset=".68" stop-color="#faf9f6"/><stop offset=".8" stop-color="#e4dfdb"/><stop offset="1" stop-color="#f9f7f1"/></linearGradient></defs>
 <rect width="400" height="550" fill="url(#${id})"/>
 <path d="M0 0H400V550H0Z" fill="${color}" opacity=".11"/>
 ${[0,1].map(i=>`<g transform="${i?'translate(400 15) scale(-1 1)':'translate(0 0)'}">
 <path d="M32 196V429L5 458M32 429L64 458M32 429V466" stroke="#38393b" stroke-width="3" fill="none"/>
 <g transform="rotate(16 41 173)"><path d="M-15 120L45 89 79 119V221L43 247 -15 207Z" fill="#323137"/><path d="M45 96L74 123V216L46 240 26 214V131Z" fill="#fffdf4"/></g></g>`).join('')}
 <ellipse cx="200" cy="501" rx="99" ry="10" fill="#443e49" opacity=".14"/>`)
 return backdrop(mode)
}
function lighting(){
 const k=fit.light??0
 if(!choosingSpace||!k)return ''
 const tone=['','#fff0bd','#c7e5ff','#fff8dc'][k]
 return `<svg class="studioLight" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 550" preserveAspectRatio="none" aria-hidden="true">
 <defs><radialGradient id="lightGlow" cx="${k===3?'50%':k===1?'12%':'88%'}" cy="${k===3?'48%':'8%'}" r="${k===3?'54%':'96%'}">
 <stop stop-color="${tone}" stop-opacity="${k===3?.06:.44}"/><stop offset=".63" stop-color="${tone}" stop-opacity=".09"/><stop offset="1" stop-color="#101429" stop-opacity="${k===3?.68:.13}"/></radialGradient></defs>
 <rect width="400" height="550" fill="url(#lightGlow)"/>
 ${k===3?'<path d="M162 0H238L358 500H42Z" fill="#fffada" opacity=".1"/><ellipse cx="200" cy="497" rx="158" ry="22" fill="#fff" opacity=".24"/>':''}</svg>`
}
function sceneButtons(){
 const names=['클래식 가든','컬러 배경','옷장','배경 없음','런웨이','스튜디오','자동차','카페','전시장','백화점','식물원','번화가']
 const active=fit.scene??3
 const cards=[3,1,7,8,9,11,10,6,4,5,0,2].map(i=>{
  const pic=i===2?'<span class="cabinet sampleRoom"></span>':setBackdrop(i,true)
  return `<button aria-pressed="${active===i}" onclick="fit.scene=${i};refreshFit()">${pic}${names[i]}</button>`
 }).join('')
 const colors=active===1?`<div class="paletteDots walls">${types[fitTone].colors.map(([name,c],i)=>`<button aria-label="배경 ${name}" title="${name}" style="background:${c}" aria-pressed="${(fit.wall??1)===i}" onclick="fit.wall=${i};refreshFit()"></button>`).join('')}</div>`:''
 const lights=['조명 끄기','웜 라이트','쿨 라이트','스포트라이트'].map((name,i)=>`<button aria-pressed="${(fit.light??0)===i}" onclick="fit.light=${i};refreshFit()">${name}</button>`).join('')
 return `<section class="spacePicker"><h2>어디에 세워 볼까요?</h2>
 <div class="spaceList">${cards}</div>${active===6?carPicker():''}${colors}
 <div class="lightList" role="group" aria-label="조명">${lights}</div>
 <div class="fitActions">
 <button onclick="shareFit(this)">코디 공유하기 ↗</button>
 <button onclick="exportFit(this)">이미지 저장 ↓</button>
 <button onclick="spaceStep(false)">코디 수정하기</button>
 <button onclick="goHome()">처음으로</button>
 </div><div id="fitMessage" role="status"></div>
 <nav class="fitPrograms" aria-label="한국패션테라피협회 프로그램">
 <b>한국패션테라피협회와 함께하기</b>
 <a target="_blank" rel="noopener" href="https://xn--3e0bu4ql8h0sq7fckteigx7cw5a.kr/academy_oneday_closet.html?utm_source=kfta_closet&utm_medium=referral&utm_campaign=look">옷장 다이어트 · 내 옷으로 코디하기</a>
 <a target="_blank" rel="noopener" href="https://xn--3e0bu4ql8h0sq7fckteigx7cw5a.kr/consulting_branding.html?utm_source=kfta_closet&utm_medium=referral&utm_campaign=look">1:1 퍼스널 이미지 브랜딩 · 룩북 제작</a>
 <a target="_blank" rel="noopener" href="https://xn--3e0bu4ql8h0sq7fckteigx7cw5a.kr/contact.html?utm_source=kfta_closet&utm_medium=referral&utm_campaign=look">기업·학교·기관 출강 문의</a>
 </nav></section>`
}

const symbols={
 pose:'M15 4a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M3 14l5-5 7 1 5-7M12 10l-2 6-6 5M10 16l6 1 2 5',
 makeup:'M6 22h11V12H6zM8 12V6l6-4q1 0 1 2v8M8 8h7M6 15h11',
 heart:'M12 21 3 12C-2 4 8 0 12 7C16 0 26 4 21 12Z',
 closet:'M3 3H21V20H3ZM12 3V20M9 10V13M15 10V13M5 20V22M19 20V22',
 undo:'M8 3 3 8 8 13M4 8H14A6 6 0 0 1 14 20H8',
 print:'M6 8V3H18V8M6 17H3V8H21V17H18M6 14H18V22H6ZM17 11h1',
 save:'M12 2V16M6 10 12 16 18 10M3 16V21H21V16',
 zoom:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L22 22M7 10H13M10 7V13',
 shrink:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L22 22M7 10H13',
 height:'M5 3V21M2 6L5 3 8 6M2 18L5 21 8 18M11 3H21V21H11ZM11 7H16M11 12H18M11 17H16',
 next:'M5 9 12 16 19 9',back:'M20 12H4M11 5L4 12 11 19',cross:'M5 5 19 19M19 5 5 19',
 remove:'M7 4H17L22 10L18 13L16 11V20H8V11L6 13L2 10ZM2 2L22 22',
 delete:'M3 6H21M9 6V3H15V6M5 6L7 22H17L19 6M10 10V18M14 10V18',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 lip:'M2 11L9 7L12 9L15 7L22 11Q13 25 2 11M2 11Q12 14 22 11'
}
function icon(k){return `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="${symbols[k]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`}
function tool(key,label,cmd,cl=''){return `<button class="${cl}" aria-label="${label}" title="${label}" onclick="${cmd}">${icon(key)}<span>${label}</span></button>`}
function swatchBar(t){return `<span class="miniColors">${t.colors.slice(0,8).map(([,c])=>`<i style="background:${c}"></i>`).join('')}</span>`}
function paletteHeader(name){return `<button class="paletteHero" aria-label="${name} 팔레트 변경" aria-haspopup="dialog" onclick="selectPalette()"><b>${name}</b>${swatchBar(types[fitTone])}${icon('next')}</button>`}
function selectPalette(){
 const modal=document.createElement('dialog')
 modal.className='paletteBook'
 modal.innerHTML=`<div class="row"><b>${screen===home?'내 색 찾기 결과 선택':'팔레트 변경'}</b>${tool('cross','닫기',"this.closest('dialog').close()")}</div><div class="pages">${types.map((t,i)=>`<button aria-pressed="${screen===home?carried===i:fitTone===i}" onclick="this.closest('dialog').close();fitPreset(${i})">${swatchBar(t)}${t.name}${(screen===home?i===carried:i===tone)?' ♥':''}</button>`).join('')}</div>`
 modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal()
}
// 평범한 코디: [상의,겉옷,하의,신발,소품],[색 번호],이름. 남성복은 치마 대신 바지를 입힌다.
const plainLooks=[
 [[17,0,18,0,0],[0,8,11,8,4],'티셔츠 · 데님'],[[1,0,17,3,0],[0,8,10,10,4],'셔츠 · 슬랙스'],
 [[23,0,16,0,0],[8,0,11,8,4],'니트 · 스트레이트 팬츠'],[[17,18,18,10,0],[0,8,11,8,4],'카디건 · 데님'],
 [[20,0,16,10,0],[9,0,8,10,4],'스웨트셔츠 · 치노 팬츠'],[[19,0,21,7,0],[8,0,10,10,4],'니트 · H라인 롱스커트'],
 [[18,19,17,3,0],[0,10,10,8,4],'재킷 · 슬랙스 셋업'],[[23,20,16,11,0],[0,9,11,10,4],'싱글 코트'],
 [[22,0,18,8,0],[8,0,11,8,4],'후디 · 데님'],[[18,21,16,0,0],[0,11,8,11,4],'블루종 · 팬츠'],
 [[18,22,18,10,0],[8,10,9,8,4],'패딩 베스트'],[[21,0,20,0,0],[0,8,9,8,4],'셔츠 · A라인 스커트']
]
function styled(n){
 if(n>=8){
  const [cut,hues]=plainLooks[n-8],c=cut.slice()
  if(male){if(c[2]===20)c[2]=19;if(c[2]===21)c[2]=17;if(c[3]===7)c[3]=3}
  return {...fit,legacy:undefined,deco:undefined,extras:{0:[0,12,100],1:[0,12,100],2:[0,16,100],3:[0,0,100],4:[0,0,100],5:[0,8,100]},cut:c.concat(fit.cut[5]),print:0,hues:hues.slice()}
 }
 const cut=[[2,12,0,3,8],[12,0,male?1:9,0,6],[1,13,male?0:6,3,9],[male?1:13,15,male?13:5,3,1],[2,14,0,2,4],[15,0,15,0,7],[male?16:14,0,male?0:14,1,5],[1,16,13,2,6]][n]
 const hues=[[3,4,5,0,1],[3,0,5,0,1],[0,4,4,5,1],[0,1,0,5,3],[0,2,5,5,4],[4,0,5,0,3],[2,0,3,5,0],[0,5,3,5,1]][n]
 if(male&&cut[4]===3){cut[4]=0;const gent=structuredClone(gentOf(fit));if(!gent.t[0])gent.t[0]=2;return {...fit,gent,legacy:undefined,deco:undefined,cut:cut.concat(fit.cut[5]),print:0,hues}}
 return {...fit,legacy:undefined,deco:undefined,cut:cut.concat(fit.cut[5]),print:n<3?n+1:0,hues}
}
function ensemble(n){fit=styled(n);hideCoat=false;shut=false;bust=false;refreshFit()}
function uniqueArt(f,frame,part,key){
 const prefix='f'+(part+1)+'x'+(f.cut[part]??0)+'z'
 return plate(f,frame,part).replaceAll(prefix,key+'z')
}
const outfitNames=['패턴 믹스','체크 니트','플로럴 · 리본','트위드','트렌치코트','마린 룩','빅 보 드레스업','라이더 재킷']
function lookCards(){
 const cards=(ids,more='')=>`<div class="sets${more}">${ids.map(i=>{
 const f=styled(i)
 return `<button aria-label="${outfitNames[i]??plainLooks[i-8][2]}" title="${outfitNames[i]??plainLooks[i-8][2]}" aria-pressed="${f.cut.join()==fit.cut.join()&&f.hues.join()==fit.hues.join()&&!hideCoat}" onclick="ensemble(${i})">${uniqueArt(f,'20 0 280 708',-1,'look'+i)}<b>${outfitNames[i]??plainLooks[i-8][2]}</b></button>`
 }).join('')}</div>`
 if(male)return moodCards()+'<h3 class="lookKind">데일리 베이직</h3>'+cards((sporty()?[0,8,9]:[0,1,2,3,4,6,7,9,10]).map(i=>i+8))
 return '<h3 class="lookKind">데일리 베이직</h3>'+cards(plainLooks.map((_,i)=>i+8))+'<h3 class="lookKind">포인트 스타일링</h3>'+cards([3,5,0,6,4,1,7,2],' four')
}
const views=['35 100 250 264','20 99 280 350','27 258 266 410','56 552 208 150','70 100 180 190','87 0 146 174','97 5 126 126']
function categoryArt(i){
 if(i>11)return gentIcon(i)
 if(i===11)return male?decoSvg(33,'#26365c'):decoSvg(1,'#c3182a')
 if(i>=9)return icon(i===9?'pose':'makeup')
 if(i===4)return pieceArt(2,1,16)
 if(i===7)return icon('height')
 if(i===11&&male)return decoSvg(33,'#26365c')
 if(i===8&&male)return uniqueArt({...fit,pose:0},'20 0 280 708',-1,'menu8')
 const f={...fit,pose:0,cut:male?[17,sporty()?23:20,sporty()?22:17,sporty()?8:0,0,3]:[0,1,0,0,6,5],hues:male?fit.hues:[1,3,5,2,4],shape:male?2:0,extras:male?{}:fit.extras,gent:male?gentStart(''):undefined}
 if(i===8)return uniqueArt(f,'42 96 236 330',-1,'menu8')
 if(i===0)f.cut[1]=0
 if(i===6)f.cut[5]=male?6:2
 return uniqueArt(f,['56 121 208 176','50 105 220 271','23 255 274 410','63 613 87 81','110 42 100 66',views[5],views[6]][i],i,'menu'+i)
}
function menu(ids){
 return `<div class="iconTabs">${ids.map(i=>`<button aria-label="${sections[i]}" title="${sections[i]}" onclick="fitSelect(${i})" aria-pressed="${category===i}">${categoryArt(i)}<span>${sections[i]}</span></button>`).join('')}</div>`
}
function closetControls(){
 const t=types[fitTone]
 if(category>11)return gentPanel()
 if(category===4)return piecePanel()
 if(category===10)return beautyTools()
 if(category===11)return decoPanel()
 if(category===9)return stylingCards()
 if(category===8)return lookCards()
 if(category===7)return bodyPanel()
 const dots=(label,key,list,glyph)=>`<div class="fdots"><span>${glyph?icon(glyph):categoryArt(key==='hair'?5:6)}</span>${list.map((v,i)=>`<button aria-label="${label} ${i+1}" aria-pressed="${fit[key]===v}" style="background:${v}" onclick="fit.${key}='${v}';${key==='lipColor'?'if(!fit.makeup)fit.baseLip=fit.lipColor;':''}refreshFit()"></button>`).join('')}</div>`
 const controls=category===5?dots('머리색','hair',traits[0].map(v=>v[1])):category===6?dots('피부','skin',skinTones)+dots('눈동자','eye',traits[1].map(v=>v[1]),'eye')+(male?'':dots('입술','lipColor',noPink?['#b66e60',...[1,5,6,7].map(i=>lipTones[i])]:['#b66e60',...lipTones],'lip')):`<div class="fcolors">${t.colors.map(([n,v],i)=>`${i===8?'<b>코디 보조색</b>':''}<button aria-label="${n}" title="${n}" aria-pressed="${fit.legacy?.[category]==null&&fit.hues[category]===i}" style="background:${v}" onclick="fitColor(${i})"></button>`).join('')}</div>`
 const order=collections[category].map((_,i)=>i)
 if(category<3)order.reverse()
 if(category===1)order.unshift(order.pop())
 const picks=male&&(sporty()?activePicks:menPicks)[category]
 if(picks){const now=category===1&&hideCoat?0:fit.cut[category];order.splice(0,order.length,...(picks.includes(now)?picks:[now,...picks]))}
 else if(!male&&category===5)order.splice(8)
 else if(!male)order.splice(0,order.length,...womenOrder(category,order))
 return controls+`<div class="dcuts">${order.map(i=>{
 const cut=fit.cut.slice();cut[category]=i;if(category===0)cut[1]=0
 const label=collections[category][i],empty=label==='없음'
 const frame=category===3?(i===2?'54 560 100 135':'55 '+(i>12?'604 98 91':'624 98 71')):category===1&&sporty()&&i&&![30,33].includes(i)?'50 104 220 200':views[category]
 return `<button title="${label}" aria-label="${label}" aria-pressed="${(category===6?fit.shape:category===1&&hideCoat?0:fit.cut[category])===i}" ${category<5&&!empty?`data-piece="${i}"`:''} onclick="if(!this.dataset.dragged)wear(${i})">${empty?icon('cross'):uniqueArt({...fit,deco:undefined,cut,shape:category===6?i:fit.shape},frame,category,'item'+category+'n'+i)}${category===3||sporty()&&category<4||male&&category===5?label:''}</button>`
 }).join('')}</div>`
}
function refreshFit(){
 shut=false
 const sceneId=choosingSpace?(fit.scene??3):3
 const visible={...fit,cut:fit.cut.slice()};if(hideCoat)visible.cut[1]=0
 if(bust&&[6,10].includes(category))visible.uncovered=true
 const target=document.getElementById('atelier')
 const t=types[fitTone],view=currentView()
 target.innerHTML=`${choosingSpace?stepBar({at:'배경',now:4,of:4,prev:'spaceStep(false)',next:'shelf()',nextName:'스타일북'}):stepBar({at:'코디',now:3,of:4,prev:'goHome()',next:'spaceStep(true)'})+lookBar()}${paletteHeader(t.name)}
 <div class="studio ${choosingSpace?'finished':''}"><div class="mirror">
 <div class="cabinet ${sceneId===2?'':sceneId===3?'theatre clean':'theatre'}">${sceneId===2?'':setBackdrop(sceneId)}<div class="figure">${plate(visible,view)}</div>${lighting()}
 ${sceneId===2?'<div class="doors" onclick="wardrobeDoor()"><i></i><i></i></div>':''}${choosingSpace?'<button class="playFilm" onclick="fashionFilm()"><i aria-hidden="true"></i>영상 보기</button>':''}${choosingSpace?'':tool(bust?'shrink':'zoom',bust?'전신 보기':'상반신 보기','bust=!bust;refreshFit()','zoom')}</div>
 ${sceneId===2?tool('closet',shut?'옷장 문 열기':'옷장 문 닫기','wardrobeDoor()','doorSwitch'):''}
 <div class="shelfActions">${tool('heart','스타일북에 담기','keepLook()','addBook')}${tool('closet','스타일북 ('+outfits.length+')','shelf()','viewBook')}${choosingSpace?'':tool('undo','코디 초기화','resetFit()')}${tool('print','인쇄','printDoll()','printDoll')}${choosingSpace?'':tool('save','이미지 저장','exportFit(this)','downloadFit')}</div>
 ${choosingSpace?'':quickScenes()+'<button class="filmBtn nextFilm" onclick="filmNow()"><i aria-hidden="true"></i>영상 보기</button>'}<div id="kept" role="status"></div><div id="krReview"></div>
 </div>${choosingSpace?sceneButtons():`<div class="wardrobe">${male?menMenus():menu([8,0,1,2,3,4])+(sporty()?menu([18,11,6,5,7,9,10]).replace('iconTabs','iconTabs seven'):menu([11,6,5,7,9,10]))}${closetControls()}</div>`}</div>`
 bindDoll(target)
 syncBookAction()
 target.oninput=syncBookAction
}

const closetQR='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0AQAAAAAVtjufAAABrklEQVR4nO1YwW0DMQyjgvzpDbr/WLeBNAELKi36SYEWJdBPjMR3ZxxkmpIoJSU8G3N7ugy81uM8VNUpDFBThePHnH1IlEjfkfvxSqfs3wGUrYPA4Pp8DMfJRU5NH+D8yc53628XhOae4ifv/4of4fTB4G3a8OUpZb+E+kLtMQA7lr934wUGLGFwPuUiGZ9txBIdovsNxickmxMh76BWoxW1LxEN55VA3zCLn7ZKdnsnkxXmh2gKBs0WtVPUfht/t2H7EKYs6l8tOfAO3BAK46dk86bI/Dey+Mm2WQeR+bEv8vEvX/cgG0cx+zdPZXUbATM4OCdbv9reZfPjDJtqSX56XSC71RtsSqfjR06rblh71g1R/WkL6COLgc7nL5yzTjHQO4Txtz28ZcZufvg5jV9yjj1EKI0fVvwVIF82YMP6LO/hyLGL8/rTrikbmOuFdP31sGnLnLnxeZL9ZxnyBXDGvedBn073zzBm1xYXyLR+1gFRxZ7hTG2Pm+w/AYvzObgsFHAXHeUHls8VoK3u20ok+ZHjcz56XIGTxY8lZWVtm6Goftbr9/WO//rf4B2G7obSa0p33wAAAABJRU5ErkJggg=='
// 보내기 창을 먼저 열고 그 사이 사진을 만든다. 누르는 순간 사진이 준비돼 있어야 폰에서 바로 보내진다.
function shareFit(btn){
 KFTAShare.open({title:types[fitTone].name+' · KFTA 내 코디',file:exportFit(btn,true),save:saveFile})
}
function saveFile(file){
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function exportFit(btn,share=false){
 const note=document.getElementById('fitMessage')
 const finished=choosingSpace
 if(note)note.textContent=share?'':'이미지를 준비하고 있어요.'
 btn.disabled=true
 const svg=bust?new DOMParser().parseFromString(plate({...fit,cut:fit.cut.map((v,i)=>i===1&&hideCoat?0:v)},fullFrame),'image/svg+xml').documentElement:document.querySelector('.figure svg'),name=types[fitTone].name
 const url=URL.createObjectURL(new Blob([svg.outerHTML.replace('<svg ','<svg width="'+(1520)+'" height="'+(3400)+'" ')],{type:'image/svg+xml'}))
 try{
 const img=new Image();img.src=url;await img.decode()
 const c=document.createElement('canvas');c.width=1080;c.height=finished?1680:1440
 const g=c.getContext('2d');g.fillStyle='#f4f1eb';g.fillRect(0,0,1080,1440)
 const scene=document.querySelector('.theatre>svg')
 if(scene){
  const bg=new Image()
  bg.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(scene.outerHTML.replace('<svg ','<svg width="1080" height="1240" '))
  await bg.decode()
  g.drawImage(bg,0,90,1080,1240)
 }else{
  const room=new Image()
  room.src=getComputedStyle(document.querySelector('.mirror .cabinet')).backgroundImage.slice(5,-2)
  await room.decode()
  g.drawImage(room,0,90,1080,1240)
 }
 g.fillStyle='#252727';g.font='bold 33px sans-serif';g.fillText('KFTA    /    '+name,65,78)
 const height=scene?1210:920, width=height*svg.viewBox.baseVal.width/svg.viewBox.baseVal.height
 g.drawImage(img,(1080-width)/2,scene?100:245,width,height)
 if(lighting()){
  const light=new Image()
  light.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(lighting().replace('<svg ','<svg width="1080" height="1240" '))
  await light.decode()
  g.drawImage(light,0,90,1080,1240)
 }
 types[fitTone].colors.forEach(([,v],i)=>{
  const w=960/types[fitTone].colors.length;g.fillStyle=v;g.fillRect(60+Math.round(w*i),1340,Math.ceil(w),58)
 })
 if(finished){
  const qr=new Image();qr.src=closetQR;await qr.decode()
  g.fillStyle='#edf3ef';g.fillRect(0,1440,1080,240)
  g.fillStyle='#214639';g.font='bold 39px sans-serif';g.fillText('KFTA  한국패션테라피협회',60,1530)
  g.font='31px sans-serif';g.fillText('QR로 나만의 코디를 만들어 보세요.',60,1600)
  g.drawImage(qr,1020-qr.width,1560-qr.height/2)
 }
 const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'))
 if(!blob)throw new Error('PNG')
 const filename='KFTA-'+name+'-코디.png'
 const file=new File([blob],filename,{type:'image/png'})
 if(share)return file
 saveFile(file)
 if(note)note.textContent='코디 이미지 다운로드를 시작했어요.'
 }catch(err){if(share)throw err;if(note)note.textContent='이미지를 만들지 못했어요. 다시 시도해 주세요.';else btn.textContent='다시 저장하기'}finally{btn.disabled=false;URL.revokeObjectURL(url)}
}


function paperTabs(part,n){
 const tabs=part===0&&n===6?'M114 215H68V239H114Z':part===0&&n===4?'M118 209H71V234H118Z':part===2?'M113 280H66V304H113Z':'M106 152L94 116L115 110L129 151Z'
 return `<g fill="#fff" stroke="#8d887e" stroke-width="1.1" stroke-dasharray="4 2"><path d="${tabs}"/><path transform="translate(320 0) scale(-1 1)" d="${tabs}"/></g>`
}
function bindDoll(target){
 for(const button of target.querySelectorAll('[data-piece]')){
  button.onpointerdown=event=>{
   if(event.pointerType==='touch')return   // 폰에서는 끌어 입히기를 쓰지 않는다. 화면을 밀다가 옷이 바뀌기 때문이다.
   if(event.button!==0||!event.isPrimary)return
   const x=event.clientX,y=event.clientY,board=target.querySelector(innerWidth>740?'.mirror':'.cabinet')
   let ghost
   button.setPointerCapture(event.pointerId)
   button.onpointermove=move=>{
    if(!ghost&&Math.hypot(move.clientX-x,move.clientY-y)<7)return
    if(!ghost){
     ghost=document.createElement('div');ghost.className='cutout'
     ghost.append(button.querySelector('svg').cloneNode(true));document.body.append(ghost)
    }
    ghost.style.left=move.clientX+'px';ghost.style.top=move.clientY+'px'
    board.classList.toggle('landing',inside(move))
   }
   function inside(e){
    const r=board.getBoundingClientRect()
    return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
   }
   button.onpointerup=button.onpointercancel=button.onlostpointercapture=end=>{
    button.onpointermove=button.onpointerup=button.onpointercancel=button.onlostpointercapture=null
    board.classList.remove('landing')
    if(!ghost)return
    ghost.remove()
    button.dataset.dragged='yes'
    setTimeout(()=>delete button.dataset.dragged,250)
    if(end.type==='pointerup'&&inside(end))wear(+button.dataset.piece)
   }
  }
 }
}
function wear(i){
 if(category===4)return setPiece(0,i)
 if(category===0&&fit.cut[1])hideCoat=true
 if(category===2||category===3)bust=false
 fitChange(i)
}
function printDoll(){
 const sheet=document.createElement('section')
 sheet.id='paperSheet'
 const base={...fit,pose:0,paperBase:true,deco:undefined,cut:[6,0,3,fit.cut[3],0,fit.cut[5]],hues:fit.hues.slice()}
 base.hues[0]=0;base.hues[2]=0
 const design=(part,n,color,idx)=>{
  const state={...fit,cut:fit.cut.slice(),hues:fit.hues.slice()}
  if(n!==fit.cut[part])delete state.deco
  state.cut[part]=n;state.hues[part]=color
  if(part===0)state.cut[1]=0
  const frame=['30 100 260 265','25 96 270 360','32 267 256 402'][part]
  const [,,w,h]=frame.split(' ').map(Number)
  return `<div style="width:${w*.238}mm;height:${h*.238}mm">${plate(state,frame,part).replaceAll('id="f','id="p'+idx+'f').replaceAll('url(#f','url(#p'+idx+'f')}</div>`
 }
 const [a,b,c]=fit.cut,[x,y,z]=fit.hues
 sheet.innerHTML=`<header><b>한국패션테라피협회</b> ${types[fitTone].name}　/　종이인형 옷장</header>
 <div class="sheetGrid"><div>${plate(base,'0 0 320 710').replaceAll('f0x0z','printedDoll')}</div>
 <div>${design(0,a,x,0)}${design(0,a===10?11:10,(x+2)%types[fitTone].colors.length,1)}${design(1,b||10,y,2)}</div>
 <div>${design(2,c,z,3)}${design(2,c===9?10:9,(z+2)%types[fitTone].colors.length,4)}</div></div>
 <p>점선 날개까지 함께 오린 뒤 어깨와 허리 뒤로 접어 주세요.　·　 A4 실제 크기 인쇄</p>`
 document.body.append(sheet)
 window.addEventListener('afterprint',()=>sheet.remove(),{once:true})
 window.print()
}

const looksKey='kfta-paper-closet-v1'
let outfits=[],shut=false
function validLook(o){
 const f=o?.fit,valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
 return f&&valid(f.scene??3,12)&&validCar(f.car)&&valid(f.light??0,4)&&valid(f.wall??1,17)&&valid(f.liner??0,lines.length)&&valid(f.ink??0,inks.length)
 &&['blush','shadow'].every(k=>f[k]===undefined||/^#[a-f0-9]{8}$/i.test(f[k]))
 &&(!f.extras||Object.entries(f.extras).every(([key,v])=>valid(+key,groups.length)&&Array.isArray(v)&&valid(v[0],groups[key].length)&&valid(v[1],17)&&Number.isInteger(v[2])&&v[2]>=65&&v[2]<=155))
 &&(!f.deco||typeof f.deco==='object'&&Object.entries(f.deco).every(([k,v])=>/^[0-3]$/.test(k)&&Array.isArray(v)&&(v.length===4||v.length===5&&v[0]>0&&Array.isArray(v[4])&&v[4].length<decoMax)&&[v.slice(0,4),...(v[4]||[])].every((d,i)=>Array.isArray(d)&&d.length===4&&valid(d[0],decoNames.length)&&(!i||d[0]>0)&&valid(d[1],17)&&Number.isInteger(d[2])&&d[2]>=20&&d[2]<=180&&valid(d[3],decoSpots[k].length))))
 &&validGent(f.gent)
 &&(!f.legacy||Array.isArray(f.legacy)&&f.legacy.length===5&&f.legacy.every(v=>v===null||valid(v,12)))&&valid(o.type,8)&&valid(o.sex,2)&&valid(f.shape,faces.length)&&valid(f.cm,206)&&f.cm>=140&&valid(f.print??0,4)&&valid(f.pose??0,poses.length)&&valid(f.makeup??0,makeupLooks.length)&&(!('baseLip' in f)||/^#[a-f0-9]{6}$/i.test(f.baseLip))
 &&[f.skin,f.hair,f.eye,f.lipColor].every(v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))
 &&Array.isArray(f.cut)&&f.cut.length===6&&f.cut.every((v,i)=>valid(v,collections[i].length))
 &&Array.isArray(f.hues)&&f.hues.length===5&&f.hues.every(v=>valid(v,types[o.type].colors.length))
}
let temporaryShelf=false
function readLooks(){
 if(temporaryShelf)return
 try{
  outfits=JSON.parse(localStorage.getItem(looksKey)||'[]').filter(validLook).slice(0,8).map(o=>{
   if(o.board!==1){o.fit.legacy=o.fit.hues.slice();o.board=1}
   return o
  })
 }catch{temporaryShelf=true}
}
readLooks()
function updateShelfCount(){
 syncBookAction()
 const btn=document.querySelector('.shelfActions button[onclick="shelf()"]')
 if(btn){
  const text='스타일북 ('+outfits.length+')'
  btn.title=text;btn.setAttribute('aria-label',text);btn.querySelector('span').textContent=text
 }
 const homeShelf=document.getElementById('homeShelf')
 if(homeShelf){
  homeShelf.hidden=false
  homeShelf.textContent='♡ 내 스타일북 · '+outfits.length+'벌'
 }
}
function syncShelf(){
 readLooks()
 updateShelfCount()
}
window.addEventListener('storage',e=>{if(e.key===looksKey||e.key===null)syncShelf()})
window.addEventListener('pageshow',syncShelf)
function changeShelf(fn){
 const run=()=>{readLooks();fn();updateShelfCount()}
 let started=false
 try{
  if(navigator.locks)return navigator.locks.request(looksKey,()=>{started=true;run()}).catch(err=>{
   if(started)throw err
   run()
  })
 }catch{}
 run()
}
function storeLooks(){
 if(!temporaryShelf){
  try{localStorage.setItem(looksKey,JSON.stringify(outfits));return true}catch{temporaryShelf=true}
 }
 return false
}
function currentBookLook(){
 const copy=structuredClone(fit)
 if(!choosingSpace){copy.scene=3;copy.light=0}
 if(hideCoat)copy.cut[1]=0
 return {fit:copy,type:fitTone,sex:male,board:1,style}
}
function hasBookLook(saved){
 const key=({scene=3,light=0,...rest})=>JSON.stringify({scene,light,...rest})
 const target=key(saved.fit)
 return outfits.some(o=>o.type===saved.type&&o.sex===saved.sex&&key(o.fit)===target)
}
function syncBookAction(){
 const add=app.querySelector('.addBook')
 if(!add||!fit)return
 const done=!temporaryShelf&&hasBookLook(currentBookLook())
 const label=done?'담았어요 ✓':'스타일북에 담기'
 add.classList.toggle('done',done)
 add.querySelector('span').textContent=label
 add.title=label;add.setAttribute('aria-label',label)
}
// 동의한 사람의 코디만, 이름 없이 넘긴다.
function researchCard(o){
 const f=o.fit,t=types[o.type],cut=i=>collections[i][f.cut[i]],hue=i=>cut(i)==='없음'?'':t.colors[f.hues[i]][0]
 const items=Object.entries(f.extras||{}).filter(([,v])=>v[0]).map(([k,v])=>groups[k][0]+' '+groups[k][v[0]])
 if(cut(4)!=='없음')items.unshift(cut(4))
 Object.entries(f.deco||{}).forEach(([k,v])=>{if(k!=='1'||f.cut[1])items.push(decoParts[k]+' '+(decoList(v).map(d=>decoNames[d[0]]).join('·')||'장식 뺌'))})
 if(o.sex)items.push(...gentWords(f));else if(f.gent?.p?.[0])items.push('운동 소품 '+propNames[f.gent.p[0]])
 window.KFTAResearch?.hold('closet',{line:o.sex?'남성복':'여성복',style:names[o.style],palette:t.name,top:cut(0),topColor:hue(0),outer:cut(1),outerColor:hue(1),bottom:cut(2),bottomColor:hue(2),shoes:cut(3),shoesColor:hue(3),items:items.join(', ')},1500)
}
function keepLook(){
 const saved=currentBookLook()
 const note=document.getElementById('kept')
 function feedback(message,done){
  if(!note?.isConnected)return
  note.textContent=message
  note.classList.toggle('success',done)
 }
 return changeShelf(()=>{
  if(hasBookLook(saved)){
   feedback(temporaryShelf?'이 창에만 담은 코디예요.':'이미 스타일북에 담은 코디예요.',!temporaryShelf);return
  }
  if(outfits.length>=8){feedback('스타일북이 가득 찼어요. 한 벌을 지우면 다시 담을 수 있어요.',false);return}
  outfits.unshift(saved)
  bookCount('saved');bookCount('style'+saved.sex+saved.style)
  const ok=storeLooks()
  researchCard(saved)
  window.KFTAResearch?.count('closet.save')
  window.KFTAResearch?.review('closet',document.getElementById('krReview'))
  if(innerWidth<=740&&document.getElementById('krReview')?.innerHTML)document.getElementById('krReview').scrollIntoView({behavior:'smooth',block:'start'})
  feedback(ok?'내 스타일북에 담았어요.':'이 창에만 담았어요. 이미지로도 저장해 주세요.',ok)
 })
}
const bookStatsKey='kfta-stylebook-counts-v1'
function bookStats(){
 try{return JSON.parse(localStorage.getItem(bookStatsKey))||{}}catch{return {}}
}
function bookCount(key){
 try{
  const totals=bookStats()
  totals[key]=(Number(totals[key])||0)+1
  localStorage.setItem(bookStatsKey,JSON.stringify(totals))
 }catch{}
}
function bookReport(){
 const data=bookStats()
 const rows=[['방문 세션',data.visits],['재방문 세션',data.returns],['보관 횟수',data.saved],['스타일북 열기',data.open],['비교하기',data.compare],['스타일북 다운로드',data.download],['공유 창 완료',data.share],['상담 링크 클릭',data.contact],['출강 문의 링크 클릭',data.lecture]]
 for(const sex of [0,1])for(const key of catalogs[sex].concat(sex?'yogamen':'season4')){
  rows.push([(sex?'남성복 ':'여성복 ')+names[key]+' 보관',data['style'+sex+key]])
 }
 const modal=document.createElement('dialog')
 modal.className='bookReport'
 modal.innerHTML='<button class="link" onclick="this.closest(\'dialog\').close()">닫기 ×</button><h2>이 브라우저 이용 기록</h2><p>마지막 페이지 열기에서 30분 이상 지나 다시 열면 재방문으로 셉니다. 상담·출강 수치는 링크를 누른 횟수입니다.</p>'
 const lines=['항목,횟수']
 for(const [name,value] of rows){
  const n=Number(value)||0
  const row=document.createElement('div')
  row.textContent=name+'　'+n
  modal.append(row);lines.push(name+','+n)
 }
 const csv=document.createElement('button')
 csv.textContent='CSV 내려받기';csv.className='filmBtn'
 csv.onclick=()=>bookDownload(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),'KFTA-이용기록.csv')
 modal.append(csv);modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal()
}
function bookVisit(){
 try{
  const now=Date.now(),last=Number(localStorage.getItem('kfta-book-visit'))
  if(!last||now-last>=1800000){
   bookCount('visits')
   if(last)bookCount('returns')
  }
  localStorage.setItem('kfta-book-visit',String(now))
 }catch{}
}
bookVisit()
document.addEventListener('click',event=>{
 const link=event.target.closest('.fitPrograms a,.bookConsult')
 if(link?.pathname.endsWith('/consulting_branding.html'))bookCount('contact')
 if(link?.pathname.endsWith('/contact.html'))bookCount('lecture')
})
function openBookStats(){
 if(location.hash==='#stylebook-stats'&&!document.querySelector('.bookReport'))bookReport()
}
window.addEventListener('load',openBookStats)
window.addEventListener('hashchange',openBookStats)
function bookArt(o,i){
 const old=male,prev=fitTone
 try{
  male=o.sex;fitTone=o.type
  return uniqueArt(o.fit,'-30 -62 380 782',-1,'book'+i)
 }finally{male=old;fitTone=prev}
}
function bookTitle(o,i){
 return typeof o.title==='string'&&o.title.trim()?o.title.slice(0,30):((o.sex?'남성복':'여성복')+' '+(names[o.style]||'코디')+' '+(i+1))
}
async function addFromEmpty(button){
 const modal=button.closest('dialog')
 button.disabled=true
 await keepLook()
 if(modal.open){modal.remove();shelf()}
}
function shelf(){
 syncShelf()
 bookCount('open')
 const modal=document.createElement('dialog')
 modal.id='savedLooks'
 modal.setAttribute('aria-labelledby','bookHeading')
 modal.looks=outfits.slice()
 modal.innerHTML=`<div class="row"><h2 id="bookHeading">♡ 내 스타일북 <small>${outfits.length} / 8</small></h2><button class="link" onclick="this.closest('dialog').close()">닫기 ×</button></div>
 <p>${temporaryShelf?'현재 창에서만 볼 수 있어요. 닫기 전에 이미지로 저장하세요.':outfits.length?'이 브라우저에 보관한 코디예요. 그림을 눌러 비교할 옷을 고르세요.':'인형 아래 ‘♡ 스타일북에 담기’를 누르면 여기에 코디가 모여요.'}</p>
 ${outfits.length?`<div class="bookTools"><button id="compareLooks" disabled onclick="compareBook()">두 벌 이상 비교</button><button onclick="exportBook('png')">이미지 저장</button><button onclick="exportBook('pdf')">PDF 저장</button><button onclick="exportBook('share')">공유 ↗</button></div>
 <small id="bookSelection"></small><div class="bookGrid"></div>`:fit?`<button class="filmBtn" onclick="addFromEmpty(this)">♡ 지금 코디를 스타일북에 담기</button>`:'<button class="filmBtn" onclick="this.closest(\'dialog\').close()">코디하러 가기 →</button>'}
 <p role="status" id="bookNote"></p>
 <a class="bookConsult" target="_blank" rel="noopener" href="https://xn--3e0bu4ql8h0sq7fckteigx7cw5a.kr/consulting_branding.html?utm_source=kfta_stylebook&utm_medium=referral">1:1 스타일링 상담 · 퍼스널 이미지 브랜딩 ↗</a>`
 modal.looks.forEach((o,i)=>{
  const card=document.createElement('article')
  card.innerHTML=`<button class="lookPick" aria-pressed="false" onclick="this.setAttribute('aria-pressed',this.getAttribute('aria-pressed')!=='true');bookSelection()">
  ${bookArt(o,i)}<b></b><small>${types[o.type].name}</small></button>
  <button class="wear" onclick="restoreLook(${i})">꺼내 입기</button>
  <div class="bookEdit"><button onclick="nameLook(${i})">이름 변경</button><button onclick="removeLook(${i})">삭제</button></div>`
  card.querySelector('b').textContent=bookTitle(o,i)
  modal.querySelector('.bookGrid').append(card)
 })
 modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal()
 if(modal.looks.length)bookSelection()
}
function selectedLooks(){
 const modal=document.getElementById('savedLooks')
 return Array.from(modal.querySelectorAll('.lookPick'),(el,i)=>el.getAttribute('aria-pressed')==='true'?i:-1).filter(i=>i>=0)
}
function bookSelection(){
 const count=selectedLooks().length,modal=document.getElementById('savedLooks')
 const btn=modal.querySelector('#compareLooks')
 const comparing=modal.classList.contains('comparing')
 btn.disabled=!comparing&&count<2
 btn.textContent=comparing?'전체 보기':count<2?'두 벌 이상 비교':count+'벌 비교'
 document.getElementById('bookSelection').textContent=count?'선택한 '+count+'벌을 저장하거나 공유해요.':'선택하지 않으면 전체 코디를 저장하거나 공유해요.'
}
function compareBook(){
 const modal=document.getElementById('savedLooks'),ids=selectedLooks()
 const comparing=modal.classList.toggle('comparing')
 modal.querySelector('#bookNote').textContent=''
 if(comparing)bookCount('compare')
 modal.querySelectorAll('article').forEach((card,i)=>{
  card.hidden=comparing&&!ids.includes(i)
  card.querySelector('.lookPick').disabled=comparing
 })
 modal.querySelector('.bookGrid').style.setProperty('--cols',Math.min(4,ids.length))
 modal.scrollTop=0;bookSelection()
}
function nameLook(i){
 const modal=document.getElementById('savedLooks'),o=modal.looks[i]
 const text=prompt('코디 이름을 입력하세요. 최대 30자까지 저장돼요.',bookTitle(o,i))
 if(!text?.trim())return
 return changeShelf(()=>{
  const index=outfits.findIndex(item=>JSON.stringify(item)===JSON.stringify(o))
  const note=modal.querySelector('#bookNote')
  if(index<0){note.textContent='다른 창에서 변경했어요. 스타일북을 다시 열어 주세요.';return}
  const item={...outfits[index],title:text.trim().slice(0,30)}
  outfits[index]=item;modal.looks[i]=item
  modal.querySelectorAll('.lookPick b')[i].textContent=item.title
  note.textContent=storeLooks()?'이름을 저장했어요.':'이 창에서만 변경했어요.'
 })
}
function bookDownload(blob,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
// One A4 page containing a JPEG of the comparison board, including Korean labels.
async function bookPdf(canvas){
 const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94))
 if(!jpg)throw Error('JPEG')
 const parts=[],offsets=[0]
 let pos=0
 function add(v){parts.push(v);pos+=typeof v==='string'?v.length:v.size}
 function obj(n,body){offsets.push(pos);add(n+' 0 obj\n'+body+'\nendobj\n')}
 add('%PDF-1.4\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Board 4 0 R >> >> /Contents 5 0 R >>')
 offsets.push(pos)
 add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n')
 add(jpg);add('\nendstream\nendobj\n')
 const draw='q 595 0 0 842 0 0 cm /Board Do Q\n'
 obj(5,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream')
 const start=pos
 add('xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join(''))
 add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n')
 return new Blob(parts,{type:'application/pdf'})
}
async function bookBoard(looks,ids){
 const c=document.createElement('canvas');c.width=1600;c.height=2264
 const g=c.getContext('2d')
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function label(s,x,y,font,w){g.fillStyle='#1e4035';g.font=font;g.fillText(s,x,y,w)}
 rect(0,0,c.width,c.height,'#f7f6f1')
 label('KFTA   /   한국패션테라피협회',80,96,'bold 32px sans-serif',1250)
 label('My Stylebook',76,218,'italic 108px Georgia',1230)
 label(ids.length+' LOOKS',1300,208,'bold 35px Georgia',215)
 const cols=ids.length<=2?ids.length:ids.length<=4?2:ids.length<=6?3:4
 const rows=Math.ceil(ids.length/cols),w=1460/cols,h=1710/rows
 for(const [n,i] of ids.entries()){
  const o=looks[i],row=Math.floor(n/cols),remaining=Math.min(cols,ids.length-row*cols)
  const x=70+w*(n%cols+(cols-remaining)/2),y=270+row*h
  rect(x+10,y+10,w-20,h-20,'white')
  const img=new Image()
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(bookArt(o,i).replace('<svg ','<svg width="760" height="1564" '))
  await img.decode()
  const height=Math.min(h-198,(w-50)*782/380),width=height*380/782
  g.drawImage(img,x+(w-width)/2,y+(h-154-height)/2,width,height)
  g.textAlign='center'
  label(bookTitle(o,i),x+w/2,y+h-113,'bold 36px sans-serif',w-52)
  label(types[o.type].name,x+w/2,y+h-67,'30px sans-serif',w-50)
  g.textAlign='left'
  const colors=types[o.type].colors
  colors.forEach(([,v],k)=>rect(x+10+k*(w-20)/colors.length,y+h-32,Math.ceil((w-20)/colors.length),22,v))
 }
 const qr=new Image();qr.src=closetQR;await qr.decode()
 label('KFTA   /   Color Closet',80,2102,'bold 44px Georgia',1200)
 label('QR로 나만의 코디를 만들어 보세요.',80,2178,'34px sans-serif',1200)
 g.drawImage(qr,1520-qr.width,2120-qr.height/2)
 return c
}
async function exportBook(mode){
 if(mode==='share'){
  const modal=document.getElementById('savedLooks'),ids=selectedLooks(),looks=modal.looks.slice()
  if(modal.busy)return
  const file=bookBoard(looks,ids.length?ids:looks.map((_,i)=>i)).then(board=>new Promise((ok,no)=>board.toBlob(b=>b?ok(new File([b],'KFTA-스타일북.png',{type:'image/png'})):no(Error('PNG')))))
  return KFTAShare.open({title:'KFTA 내 스타일북',file,save:f=>{saveFile(f);bookCount('download')},sent:()=>bookCount('share')})
 }
 const modal=document.getElementById('savedLooks'),note=modal.querySelector('#bookNote')
 if(modal.busy)return
 modal.busy=true
 const ids=selectedLooks(),looks=modal.looks.slice()
 note.textContent='스타일북을 만들고 있어요.'
 try{
  const board=await bookBoard(looks,ids.length?ids:looks.map((_,i)=>i))
  const pdf=mode==='pdf',name='KFTA-스타일북.'+(pdf?'pdf':'png')
  const blob=pdf?await bookPdf(board):await new Promise(resolve=>board.toBlob(resolve))
  if(!blob)throw Error('PNG')
  bookDownload(blob,name);bookCount('download')
  note.textContent='다운로드를 시작했어요.'
 }catch{note.textContent='스타일북을 만들지 못했어요. 다시 시도해 주세요.'}
 finally{modal.busy=false}
}
function removeLook(i){
 const modal=document.getElementById('savedLooks')
 const item=modal.looks[i]
 if(!confirm('이 코디를 스타일북에서 지울까요?'))return
 return changeShelf(()=>{
  const index=outfits.findIndex(o=>JSON.stringify(o)===JSON.stringify(item))
  if(index>=0){outfits.splice(index,1);storeLooks()}
  if(modal.open){modal.remove();if(fit)refreshFit();shelf()}
 })
}
function restoreLook(i){
 const modal=document.getElementById('savedLooks')
 const o=modal.looks[i]
 modal.close()
 male=o.sex
 const allowed=catalogs[male].concat(male?'yogamen':'season4')
 style=allowed.includes(o.style)?o.style:catalogs[male][0]
 hasStyle=true
 start(o.type,true)
 fit=structuredClone(o.fit);choosingSpace=!!fit.light||(fit.scene!=null&&fit.scene!==3);fitTone=o.type;hideCoat=false;category=0;bust=false;refreshFit()
}
function wardrobeDoor(){
 shut=!shut
 document.querySelector('.mirror').classList.toggle('shut',shut)
 const btn=document.querySelector('.doorSwitch');btn.title=shut?'옷장 문 열기':'옷장 문 닫기';btn.setAttribute('aria-label',btn.title);btn.querySelector('span').textContent=btn.title
}
function patterns(id,colors){
 const ink=colors[0]
 return `<pattern id="${id}stripe" patternUnits="userSpaceOnUse" width="10" height="10"><rect width="10" height="10" fill="${colors[0]}"/><path d="M2 0V10" stroke="#fffbee" stroke-width="4"/></pattern>
 <pattern id="${id}checks" patternUnits="userSpaceOnUse" width="38" height="38"><rect width="38" height="38" fill="${colors[0]}"/><path fill="#fff9e8" d="M0 0H19V19H0ZM19 19H38V38H19Z"/></pattern>
 <pattern id="${id}leaves" patternUnits="userSpaceOnUse" width="27" height="32"><rect width="27" height="32" fill="${colors[1]}"/><path fill="#fffbe8" d="M2 3Q12 5 12 14Q4 12 2 3M14 16Q15 5 24 5Q24 12 14 16M3 28Q4 20 13 18Q11 27 3 28M15 20Q24 19 25 30Q17 28 15 20"/></pattern>
 <pattern id="${id}flora" patternUnits="userSpaceOnUse" width="35" height="38"><rect width="35" height="38" fill="${colors[1]}"/><path fill="#fff9df" d="M15 13Q3 -1 16 4Q29 -3 21 13Q35 9 26 19Q24 29 17 19Q7 30 8 20Q-1 11 15 13"/><circle cx="17" cy="15" r="4" fill="${colors[4]}"/><path fill="#33443199" d="M16 24Q4 22 4 32Q10 34 16 24M19 28Q30 24 31 35Q21 35 19 28"/></pattern>`
}


function comparisonTop(color,index){
 const sample=newFit()
 sample.cut[1]=0
 sample.sampleColor=color
 return uniqueArt(sample,'30 98 260 251',0,'compare'+index)
}
