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
const poses=['정면','한 손 허리에','손 흔들기','양손 허리에']
function stylingCards(){
 const makeup=category===10
 const model={...fit,cut:fit.cut.slice()}
 if(hideCoat)model.cut[1]=0
 const list=makeup?makeupLooks.map(v=>v[0]):poses
 return `<div class="sets variations ${makeup?'cosmetics':''}">${list.map((label,i)=>{
  const f={...model}
  if(makeup){f.makeup=i;f.lipColor=makeupLooks[i][1]??fit.baseLip??fit.lipColor}
  else f.pose=i
  const art=uniqueArt(f,makeup?'101 14 118 122':'0 -6 320 716',makeup?6:-1,'choice'+category+'n'+i)
  return `<button aria-pressed="${(fit[makeup?'makeup':'pose']??0)===i}" onclick="applyStyle(${i})">${art}<span>${label}</span></button>`
 }).join('')}</div>`
}
function applyStyle(i){
 if(category===10){
  if(!fit.makeup)fit.baseLip=fit.lipColor
  fit.makeup=i
  fit.lipColor=makeupLooks[i][1]??fit.baseLip
 }else fit.pose=i
 refreshFit()
}

function plate(state,view='0 0 320 710',only=-1){
 const {cut,hues,skin,hair,eye,lipColor}=state
 const [top,jacket,bottom,shoes,accent,head]=cut
 const colors=state.fabrics??hues.map((i,j)=>state.legacy?.[j]!=null?legacyPalette[fitTone][state.legacy[j]]:j===0&&state.sampleColor?state.sampleColor:types[fitTone].colors[i][1])
 const id='f'+(only+1)+'x'+(cut[only]??0)+'z'
 const path=(d,c,s='#241b252e',w=.85)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const line=(d,c='#21162350',w=1)=>path(d,'none',c,w)
 const duo=s=>s+`<g transform="translate(320 0)scale(-1 1)">${s}</g>`
 const shade=d=>path(d,'#251c3020','none')
 const glint=d=>path(d,'#ffffff38','none')
 const fill=i=>'url(#'+id+i+')'
 const a=top===12?fill('checks'):state.print===1&&top===2?fill('stripe'):fill(0),b=jacket===12?fill('leaves'):jacket===13?fill('flora'):fill(1),c=fill(2),d=fill(3),e=fill(4),h=fill(5),f=fill(6)
 const gold=fill(7)
 const defs=[...colors.slice(0,5),hair,skin,'#c39552'].map((v,i)=>`<linearGradient id="${id+i}"><stop stop-color="${v}"/><stop offset="1" stop-color="${v}"/></linearGradient>`).join('')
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
 ][shape]
 const shapeWidth=[1,1.07,1.04,.93,1.04,1][shape]
 const [, ,blush,shadow,liner]=makeupLooks[state.makeup??0]
 const face=`<g transform="translate(160 106) scale(${(male?1.06:1)*shapeWidth} 1) translate(-160 -106)">`+
 duo(path('M130 77Q118 65 126 87Q128 93 133 90',f))+
 cloth('M129 59Q129 30 159 30Q193 30 191 64'+jaw,f)+
 duo(path('M132 71Q144 64 155 76L149 79L138 78Z',shadow,'none')+
 path('M136 76Q144 70 154 77Q144 82 136 76','#fff9ef','none')+dot(145,76,3.45,eye)+dot(145,76,1.9,'#1d191b')+dot(146,75,1,'white')+
 line('M134 73Q137 76 140 74Q147 71 154 77','#291e25',state.makeup?liner:male?1.25:1.7)+
 path('M135 68Q141 62 154 68L153 70Q142 66 135 68',hair,'none')+
 `<ellipse cx="141" cy="86" rx="11" ry="6.5" fill="url(#${id}cheek)"/>`)+
 line('M160 78L157 89Q160 91 163 89','#793e395e',1.1)+
 path('M150 97L158 95L160 96L163 95L170 97Q160 106 150 97',lipColor,'none')+line('M150 97Q160 99 170 97','#62242c99',.7)+
 (male?'':duo(dot(129,90,2.6,gold)+dot(128.6,89,1,'#ffefb2')))+
 cloth([
 'M128 81Q112 25 154 24Q198 14 191 82Q181 68 170 45Q155 63 129 65Z',
 'M127 87Q114 20 155 25Q202 19 191 89L184 61Q168 61 151 46Q145 58 132 63Z',
 'M128 78Q115 37 143 28Q188 12 194 58L191 81L184 59Q163 56 159 39Q149 55 132 61Z',
 'M127 79Q117 71 122 51Q108 33 134 34Q133 12 163 22Q189 10 193 37Q206 41 191 81L183 53L170 63L173 51Q153 68 132 61Z',
 'M127 84C108 28 144 20 160 20Q203 20 192 84L184 64L168 64L165 51L163 64H134L132 78Z',
 'M128 86Q112 21 165 21C207 23 198 67 191 83Q190 53 175 45Q157 67 130 66Z',
 'M127 79Q120 66 123 45Q143 17 180 29L193 47L191 81L185 54Q149 42 134 55Z',
 'M129 82Q112 53 127 41Q123 20 153 25Q178 10 195 39Q205 61 190 83L184 55Q175 55 159 39Q149 61 130 63Z'
 ][head],h)+line('M130 54Q131 35 154 30M135 53Q140 38 155 33M169 32Q189 40 188 60','#ffffff29',1.5)+'</g>'
 const back=[cloth('M127 60Q115 115 103 147Q131 167 160 150Q190 167 217 147Q201 100 192 55Z',h),cloth('M127 52L118 112Q159 128 202 112L191 50Z',h),cloth('M139 32C118 1 192 -2 182 34Z',h),'',
 cloth('M126 48Q110 72 120 127L142 122L137 66H182L178 122L201 127Q209 60 191 46Z',h),
 cloth('M125 44Q102 66 115 90Q91 120 103 139Q86 168 130 171L160 127L190 171Q234 166 213 133Q228 108 201 83Q214 61 183 38Z',h),
 '',cloth('M126 56Q97 100 131 107L140 79H183L188 107Q224 99 192 54Z',h)][head]
 const neck=path('M145 98L142 133L104 150L118 231L204 231L216 150L178 133L175 98Z',f)+shade('M144 102L144 121Q164 135 176 107Q160 124 144 102')
 // Replace only the moving side of a sleeve. Paper patterns keep straight arms.
 const pose=only<0&&!state.paperBase?(state.pose??0):0
 const mirrorArm=s=>`<g transform="translate(320 0) scale(-1 1)">${s}</g>`
 const armPair=s=>!pose?duo(s):pose===1?mirrorArm(s):pose===2?s:''
 const bentArm=(wave)=>{
  const sleeveColor=jacket?b:a
  const bare=!jacket&&[4,6,8,9,11].includes(top)
  const short=!jacket&&[0,7,13,15].includes(top)
  const upper=wave?'M108 145Q91 142 80 161L38 227Q30 246 49 250L73 229L116 176Z':'M108 145Q91 141 78 166L25 231Q19 245 38 251L71 219L116 177Z'
  const fore=wave?'M34 241Q34 254 52 248L66 232L34 149L18 154Z':'M29 250L99 307L110 294L47 227Q19 226 29 250Z'
  const hand=wave?'M20 164L13 149L9 135Q9 129 13 134L18 143L13 123Q13 118 17 122L22 137L20 117Q22 111 24 117L27 135L28 120Q31 116 32 122L33 142L39 132Q45 127 42 136L34 153L33 163Z':'M94 289L109 294L123 296L136 304Q139 309 130 307L122 305L133 315Q133 320 128 317Q124 321 116 314L103 309L93 301Z'
  const cuff=wave?'M16 156L36 149L41 164L20 170Z':'M90 305L107 287L115 295L98 312Z'
  const cap=wave?'M111 144Q84 132 60 184L92 209L120 168Z':'M111 144Q90 134 55 190L88 211L120 168Z'
  const color=bare||short?f:sleeveColor
  return cloth(upper,color)+cloth(hand,f)+cloth(fore,color)+(short?cloth(cap,sleeveColor):bare?'':cloth(cuff,color)+line(wave?'M35 223L48 239':'M37 237L51 238'))
 }
 const gesture=!pose?'':pose===1?bentArm(false):pose===2?mirrorArm(bentArm(true)):duo(bentArm(false))

 const arms=armPair(cloth('M109 146Q86 146 86 180L77 249L70 356L65 378L68 393L76 402Q82 406 80 399L76 386L81 373L84 386Q88 390 87 377L84 357Q108 281 102 257L120 184Z',f)+line('M68 382L72 394L79 400','#99584388'))
 const legs=[0,1,2,4,10,13].includes(bottom)?duo(cloth('M114 620L134 620L132 665H112Z',f)):duo(cloth('M113 326L155 340L150 471Q149 484 145 493Q150 544 132 616L132 662H112L110 577Q95 526 108 477Z',f))
 const shoe=duo(cloth([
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
  if(top===13)return (jacket?'':armPair(cloth('M114 147C74 121 44 180 81 218L105 215L122 189Z',a)+shade('M87 148Q61 182 93 211Q78 180 87 148Z')+line('M77 211L105 209',trim,5)))+base+
   duo(cloth('M160 148L140 130L111 151Q130 199 160 148Z',trim))+pleats(5,i=>dot(160,175+20*i,2.5,gold))
  if(top===14)return (jacket?'':sleeve(a,0))+base+duo(cloth('M142 135C93 79 81 167 143 181L160 159Z',a)+glint('M149 148Q95 96 109 157Z')+cloth('M160 164L151 155L111 227L136 218L141 238Z',a)+line('M111 147L153 160'))+dot(160,158,9,gold)
  if(top===15)return (jacket?'':sleeve(a,1))+base+pleats(6,i=>line(`M${107+i} ${181+i*15}q${53-i} 8 ${106-2*i} 0`,trim,6))+duo(cloth('M101 147L139 130L160 176Z',a)+line('M103 147L160 177',trim,3))
  return (jacket?'':sleeve(a,2))+base+cloth('M138 139L160 164L182 139L202 212Q180 267 196 277H124Q140 245 118 212Z',trim)+line('M160 164V271',colors[0],2)+pleats(4,i=>dot(160,191+i*21,3.4,gold))+duo(line('M125 211L143 226','#08081366',3))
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

 const specialTop=()=>{
  if(top>=13)return runwayTop()
  if(top===12)return (jacket?'':sleeve(a,0))+cloth('M96 149L134 134L160 184L186 134L224 149L209 277H111Z',a)+line('M134 136L160 185L186 136M110 269H210','#fff9e9',9)+line('M134 136L160 185L186 136M110 269H210',colors[0],2)
  if(top===9)return cloth('M104 191L120 185V139H128V184Q160 193 192 184V139H200V185L216 191L206 277H114Z',a)
    +line('M111 195Q160 205 209 195M116 267H204','#fff9',4)
    +Array.from({length:11},(_,i)=>line(`M${120+i*8} 194l${4-i*.8} 71`,'#24162b2a')).join('')
    +[204,224,244,264].map(y=>dot(160,y,2.8,gold)).join('')
    +duo(cloth('M160 191Q131 172 139 194L159 192L149 217L155 216Z',a))
  if(top===10)return (jacket?'':sleeve(a,2))+cloth('M91 152L139 131Q160 161 181 131L229 152L218 274Q160 285 102 274Z',a)
   +line('M102 261Q160 270 218 261M136 133Q160 171 184 133','#16142344',4)
   +path('M160 163L169 190L198 190L175 207L183 235L160 218L137 235L145 207L122 190L151 190Z',colors[4])
   +line('M160 170L166 195H187L170 205L176 225L160 212L144 225L150 205L133 195H154Z','#ffffff82')
  return cloth('M100 149L138 132Q159 156 181 132L220 149L208 278H111Z',a)
   +[0,1,2].map(i=>`<g transform="translate(0 ${i*21})">`+cloth('M104 150Q173 205 216 145Q166 224 105 182Z',a)+glint('M105 154Q161 208 210 155Q160 219 105 154')+'</g>').join('')
 }
 const specialOuter=()=>{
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
 const lower=state.paperBase?cloth('M110 276H210L217 361H164L160 344L156 361H103Z',c):(bottom>=8?specialBottom():skirt||trousers)+cloth(`M${waist} 276H${320-waist}L${325-waist} 294H${waist-5}Z`,c)+dot(160,285,2.6,gold)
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
 const shirt=top>=9?specialTop():(jacket||[4,6,8].includes(top)?'':sleeve(a,[1,0,0,2,0,3,0,1][top]))+bodice+duo(shade('M112 196L129 257L118 242Z'))+line('M126 255Q154 268 195 244','#ffffff70',1.7)+
 [line('M135 137Q160 184 185 137'),collar+line('M160 161V276')+[174,196,218,240,262].map(y=>dot(160,y,2.3,'#fffbef')).join(''),
 line('M143 124Q160 129 177 125M144 132Q158 135 176 131')+duo(Array.from({length:7},(_,j)=>line(`M${115+j*6} 156l3 117`,'#00000012')).join('')),
 duo(cloth('M159 169Q108 128 123 182L156 176L135 238L150 231Z',a))+dot(160,172,7,a),
 line('M112 178Q152 218 203 218M130 207Q154 222 195 227','#ffffff80',2),
 cloth('M126 139Q141 195 209 245L206 278L198 265Q150 202 126 139Z',a)+line('M198 250L115 259'),
 line('M116 213Q157 225 205 213','#ffffff88',3),
 collar+line('M160 165V210','#fff8',3),line('M126 146Q160 204 194 146','#ffffffbb',3)][top]
 const tailored=jacket===1||jacket===2||jacket===5
 const outer=jacket>=10?specialOuter():jacket===0?'':jacket===8?duo(cloth('M156 130L100 145Q79 148 68 212L26 317L95 350L127 191L139 332L160 300Z',b)+line('M130 169L93 343M120 180L77 336','#ffffff70',2)+glint('M150 164L161 297L148 256Z'))+dot(160,151,7,gold):jacket===9?sleeve(b,0)+cloth('M145 132L93 146L100 289L158 315L227 270L226 149L175 132L148 256Z',b)+cloth('M99 142L144 124L209 242L139 329L92 312L130 218Z',b)+glint('M144 126L162 206L209 242Z')+line('M102 147L138 216L98 305','#fff7',2)+dot(189,244,6,gold):sleeve(b,jacket===3?3:0)+duo(cloth([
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
 const jewel=[
 '',line('M136 137Q160 208 184 137',colors[4],2)+dot(160,173,5,gold),
 duo(cloth('M141 129Q157 153 160 153L153 174L128 147Z',e))+cloth('M150 162L172 164L199 236L177 229Z',e),
 cloth('M149 151H171L164 169L173 244L160 257L147 244L156 169Z',e),
 cloth('M130 127Q160 141 190 126L197 155L180 164L199 290L167 279L160 166Q118 157 130 127Z',e)+line('M132 145Q153 155 188 143','#fff8',2),
 duo(Array.from({length:9},(_,j)=>dot(133+27*(1-Math.cos(j*.19)),135+33*Math.sin(j*.19),3.3,colors[4])+dot(132+27*(1-Math.cos(j*.19)),134+33*Math.sin(j*.19),1.2,'#fff9')).join('')),
 duo(cloth('M131 72Q145 69 157 74L153 85Q134 92 131 72Z',e)+line('M130 72L157 73L160 76','#1e1821',2)+glint('M136 74L141 83L145 74Z')),
 cloth('M118 65Q112 8 160 8Q207 8 201 65Z',e)+cloth('M116 55Q160 44 205 55L199 64Q160 56 121 64Z',e)
,duo(path('M122 68L156 72L152 88L133 86Z','#221d27cc',colors[4],4)+line('M155 74H161',colors[4],4)+glint('M132 70L139 85L145 72Z')+path('M119 59Q124 9 160 10','none','#fffbef',6)+dot(123,80,12,'#fffbed')+dot(123,80,7,colors[4])),
 duo(cloth('M160 155Q101 117 122 175L152 162L127 211L150 205Z',e))+dot(160,155,8,gold)
 ][accent]
 const portrait=back+neck+face
 const layers=[shirt,outer,lower,shoe,jewel,portrait,portrait]
 // Keep the head and eyewear together. Garments share a scale anchored at the soles.
 const ratio=(state.cm??170)/170
 const full=view===fullFrame
 const sy=full?(664*ratio-88)/576:1
 const sx=full?1+(ratio-1)*.36:1
 const body=`<g transform="translate(160 680) scale(${sx} ${sy}) translate(-160 -680)">${legs+arms+neck+shoe+shirt+lower+outer+(accent<6||accent===9?jewel:'')+gesture}</g>`
 const atHead=layer=>`<g transform="translate(0 ${576*(1-sy)}) rotate(${[0,-6,7,3][pose]} 160 110)">${layer}</g>`
 const content=only<0?atHead(back)+body+atHead(face+(accent>=6&&accent!==9?jewel:'')):(only<3?paperTabs(only,cut[only]):'')+layers[only]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" role="img" aria-label="코디 일러스트"><defs><radialGradient id="${id}cheek"><stop stop-color="${blush}"/><stop offset="1" stop-color="${blush}" stop-opacity="0"/></radialGradient>${defs}${lighting}${patterns(id,colors)}</defs>${content}</svg>`
}
function styleCut(kind){
 const sporty=['active','season3','season4','yogamen'].includes(kind)
 const suit=['suit','edit0'].includes(kind),party=kind==='season2'
 const cut=sporty?[kind==='season4'?8:7,0,kind==='season3'?7:4,0,7]:suit?[male?1:3,male?1:2,male?0:6,3,male?3:0]:party?[4,0,5,1,1]:[male?2:1,4,1,0,0]
 if(male&&kind==='season0')cut[1]=6
 const head=male?3:({edit0:2,season2:5,season3:0,season4:0}[kind]??1)
 return [...cut,head]
}
function newFit(kind=style){
 const plans=[[2,4,7,4,6],[4,7,7,4,1],[2,1,7,1,5],[1,7,6,7,5],[4,5,6,3,7],[4,3,2,1,6],[6,4,4,6,2],[3,6,4,2,1]]
 return {shape:male?2:0,cm:male?175:165,cut:styleCut(kind),hues:[...plans[fitTone]],skin:skinTones[1],hair:traits[0][me[0]??0][1],eye:traits[1][me[1]??1][1],lipColor:lip==null?'#b66e60':lipTones[lip]}
}
const collections=[
 ['반소매','셔츠','골지 터틀넥','리본 블라우스','원숄더','랩 블라우스','튜브 톱','폴로','슬리브리스','리본 캐미솔','스타 스웨트','드레이프 톱','체크 니트','퍼프 블라우스','빅 보 블라우스','마린 티','테일러드 베스트'],
 ['없음','롱 블레이저','페플럼','크롭 재킷','숄 카디건','벨티드 코트','블루종','집업','플레어 케이프','비대칭 재킷','오리가미','필드 재킷','리프 재킷','플로럴 재킷','트렌치코트','트위드 재킷','라이더','롱 로브'],
 ['와이드','롤업 데님','부츠컷','버뮤다','레깅스','롱 플리츠','슬릿 스커트','테니스 스커트','벌룬 스커트','체크 플리츠','카고 팬츠','사선 랩스커트','티어드 스커트','배럴 팬츠','머메이드','퀼로트'],
 ['스니커즈','슬링백','롱부츠','로퍼'],
 ['없음','펜던트','실크 스카프','넥타이','머플러','비즈 목걸이','선글라스','볼캡','헤드폰 룩','빅 리본'],
 ['긴 생머리','단발','올림머리','짧은 웨이브','앞머리 단발','긴 웨이브','숏컷','가르마 펌'],
 ['달걀형','둥근형','각진형','긴형','역삼각형','마름모형']
]
const fullFrame='-30 -145 380 850'
const sections=['상의','겉옷','하의','신발','소품','헤어','얼굴','키','코디','포즈','메이크업']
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
 if(!fit){fitTone=tone;fit=newFit();category=8;bust=false;hideCoat=false}
 screen=fitting
 show('<div id="atelier"></div>',()=>result(),'← 사진 코디')
 refreshFit()
}
function fitSelect(i){category=i;bust=i===5||i===6||i===10;refreshFit()}
function fitChange(i){if(category===6)fit.shape=i;else fit.cut[category]=i;if(category===1)hideCoat=false;refreshFit()}
function fitColor(i){if(fit.legacy)fit.legacy[category]=null;fit.hues[category]=i;if(category===0&&fit.cut[1])hideCoat=true;if(category===1){hideCoat=false;if(!fit.cut[1])fit.cut[1]=1}if(category===4&&!fit.cut[4])fit.cut[4]=1;refreshFit()}
function fitPreset(i){if(screen===home){carried=i;return home()}fitTone=i;delete fit.legacy;fit.hues=newFit().hues;refreshFit()}
function resetFit(){hideCoat=false;fitTone=tone;fit=newFit();refreshFit()}
function backdrop(mode){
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
function sceneButtons(){
 return '<div class="scenes">'+['패션 무대','컬러 배경','옷장'].map((name,i)=>`<button title="${name}" aria-label="${name}" aria-pressed="${(fit.scene??0)===i}" onclick="fit.scene=${i};refreshFit()">${i===2?icon('closet'):backdrop(i)}</button>`).join('')+'</div>'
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
 modal.innerHTML=`<div class="row"><b>퍼스널컬러</b>${tool('cross','닫기',"this.closest('dialog').close()")}</div><div class="pages">${types.map((t,i)=>`<button aria-pressed="${screen===home?carried===i:fitTone===i}" onclick="this.closest('dialog').close();fitPreset(${i})">${swatchBar(t)}${t.name}${(screen===home?i===carried:i===tone)?' ♥':''}</button>`).join('')}</div>`
 modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal()
}
function styled(n){
 const cut=[[2,12,0,3,8],[12,0,male?1:9,0,6],[1,13,male?0:6,3,9],[male?1:13,15,male?13:5,3,1],[2,14,0,2,4],[15,0,15,0,7],[male?16:14,0,male?0:14,1,5],[1,16,13,2,6]][n]
 const hues=[[3,4,5,0,1],[3,0,5,0,1],[0,4,4,5,1],[0,1,0,5,3],[0,2,5,5,4],[4,0,5,0,3],[2,0,3,5,0],[0,5,3,5,1]][n]
 return {...fit,legacy:undefined,cut:cut.concat(fit.cut[5]),print:n<3?n+1:0,hues}
}
function ensemble(n){fit=styled(n);hideCoat=false;shut=false;bust=false;refreshFit()}
function uniqueArt(f,frame,part,key){
 const prefix='f'+(part+1)+'x'+(f.cut[part]??0)+'z'
 return plate(f,frame,part).replaceAll(prefix,key+'z')
}
const outfitNames=['리프와 스트라이프','체크 니트','플로럴과 리본','트위드','트렌치','마린 룩','드레스업','라이더']
function lookCards(){
 return `<div class="sets">${[3,5,0,6,4,1,7,2].map(i=>{
 const f=styled(i)
 return `<button aria-label="${outfitNames[i]}" title="${outfitNames[i]}" aria-pressed="${f.cut.join()==fit.cut.join()&&f.hues.join()==fit.hues.join()&&!hideCoat}" onclick="ensemble(${i})">${uniqueArt(f,'20 0 280 708',-1,'look'+i)}</button>`
 }).join('')}</div>`
}
const views=['35 100 250 264','20 99 280 350','27 258 266 410','56 552 208 150','70 100 180 190','87 0 146 174','97 5 126 126']
function categoryArt(i){
 if(i>=9)return icon(i===9?'pose':'makeup')
 if(i===7)return icon('height')
 const f={...fit,pose:0,cut:[0,1,0,0,6,5],hues:[1,3,5,2,4],shape:0}
 if(i===8)return uniqueArt(f,'42 96 236 330',-1,'menu8')
 if(i===0)f.cut[1]=0
 if(i===6)f.cut[5]=2
 return uniqueArt(f,['56 121 208 176','50 105 220 271','23 255 274 410','63 613 87 81','110 42 100 66',views[5],views[6]][i],i,'menu'+i)
}
function menu(ids){
 return `<div class="iconTabs">${ids.map(i=>`<button aria-label="${sections[i]}" title="${sections[i]}" onclick="fitSelect(${i})" aria-pressed="${category===i}">${categoryArt(i)}<span>${sections[i]}</span></button>`).join('')}</div>`
}
function closetControls(){
 const t=types[fitTone]
 if(category>=9)return stylingCards()
 if(category===8)return lookCards()
 if(category===7)return bodyPanel()
 const dots=(label,key,list,glyph)=>`<div class="fdots"><span>${glyph?icon(glyph):categoryArt(key==='hair'?5:6)}</span>${list.map((v,i)=>`<button aria-label="${label} ${i+1}" aria-pressed="${fit[key]===v}" style="background:${v}" onclick="fit.${key}='${v}';${key==='lipColor'?'if(!fit.makeup)fit.baseLip=fit.lipColor;':''}refreshFit()"></button>`).join('')}</div>`
 const controls=category===5?dots('머리색','hair',traits[0].map(v=>v[1])):category===6?dots('피부','skin',skinTones)+dots('눈동자','eye',traits[1].map(v=>v[1]),'eye')+dots('입술','lipColor',noPink?['#b66e60',...[1,5,6,7].map(i=>lipTones[i])]:['#b66e60',...lipTones],'lip'):`<div class="fcolors">${t.colors.map(([n,v],i)=>`${i===8?'<b>코디 보조색</b>':''}<button aria-label="${n}" title="${n}" aria-pressed="${fit.legacy?.[category]==null&&fit.hues[category]===i}" style="background:${v}" onclick="fitColor(${i})"></button>`).join('')}</div>`
 const order=collections[category].map((_,i)=>i)
 if(category<3)order.reverse()
 if(category===1)order.unshift(order.pop())
 return controls+`<div class="dcuts">${order.map(i=>{
 const cut=fit.cut.slice();cut[category]=i;if(category===0)cut[1]=0
 const label=collections[category][i],empty=label==='없음'
 const frame=category===4&&i>=6&&i!==9?'89 0 142 113':views[category]
 return `<button title="${label}" aria-label="${label}" aria-pressed="${(category===6?fit.shape:category===1&&hideCoat?0:fit.cut[category])===i}" ${category<5&&!empty?`data-piece="${i}"`:''} onclick="if(!this.dataset.dragged)wear(${i})">${empty?icon('cross'):plate({...fit,cut,shape:category===6?i:fit.shape},frame,category)}</button>`
 }).join('')}</div>`
}
function refreshFit(){
 shut=false
 const visible={...fit,cut:fit.cut.slice()};if(hideCoat)visible.cut[1]=0
 if(category===10&&bust&&[6,8].includes(visible.cut[4]))visible.cut[4]=0
 const target=document.getElementById('atelier')
 const t=types[fitTone],view=bust?(category===10?'82 0 156 165':'34 0 252 298'):fullFrame
 target.innerHTML=`${paletteHeader(t.name)}
 <div class="studio"><div class="mirror">
 <div class="cabinet ${fit.scene===2?'':'theatre'}">${fit.scene===2?'':backdrop(fit.scene??0)}<div class="figure">${plate(visible,view)}</div>
 ${fit.scene===2?'<div class="doors" onclick="wardrobeDoor()"><i></i><i></i></div>':''}</div>${sceneButtons()}
 ${fit.scene===2?tool('closet','옷장 닫기','wardrobeDoor()','doorSwitch'):''}${tool(bust?'shrink':'zoom',bust?'전신 보기':'상반신 보기','bust=!bust;refreshFit()','zoom')}
 <div class="shelfActions">${tool('heart','보관','keepLook()')}${tool('closet','내 옷장 '+outfits.length,'shelf()')}${tool('undo','처음 옷','resetFit()')}${tool('print','인쇄','printDoll()','printDoll')}${tool('save','저장','exportFit(this)','downloadFit')}</div>
 <div id="kept" role="status"></div>
 </div><div class="wardrobe">${menu([8,0,1,2,3,4])}${menu([6,5,7,9,10])}${closetControls()}</div></div>`
 bindDoll(target)
}

async function exportFit(btn){
 const svg=category===10&&bust?new DOMParser().parseFromString(plate({...fit,cut:fit.cut.map((v,i)=>i===1&&hideCoat?0:v)},fullFrame),'image/svg+xml').documentElement:document.querySelector('.figure svg'),name=types[fitTone].name
 const url=URL.createObjectURL(new Blob([svg.outerHTML.replace('<svg ','<svg width="'+(bust&&category!==10?1260:1520)+'" height="'+(bust&&category!==10?1490:3400)+'" ')],{type:'image/svg+xml'}))
 try{
 const img=new Image();img.src=url;await img.decode()
 const c=document.createElement('canvas');c.width=1080;c.height=1440
 const g=c.getContext('2d');g.fillStyle='#f4f1eb';g.fillRect(0,0,1080,1440)
 const scene=document.querySelector('.theatre>svg')
 if(scene){
  const bg=new Image()
  bg.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(scene.outerHTML.replace('<svg ','<svg width="1080" height="1240" '))
  await bg.decode()
  g.drawImage(bg,0,90,1080,1240)
 }
 g.fillStyle='#252727';g.font='bold 33px sans-serif';g.fillText('KFTA    /    '+name,65,78)
 const width=1210*svg.viewBox.baseVal.width/svg.viewBox.baseVal.height
 g.drawImage(img,(1080-width)/2,100,width,1210)
 types[fitTone].colors.forEach(([,v],i)=>{
  g.fillStyle=v;g.fillRect(60+78*i+(i>=8?24:0),1340,78,58)
 })
 const a=document.createElement('a');a.href=c.toDataURL();a.download=name+'-아바타.png';a.click()
 }catch(err){btn.textContent='다시 저장하기'}finally{URL.revokeObjectURL(url)}
}


function paperTabs(part,n){
 const tabs=part===0&&n===6?'M114 215H68V239H114Z':part===0&&n===4?'M118 209H71V234H118Z':part===2?'M113 280H66V304H113Z':'M106 152L94 116L115 110L129 151Z'
 return `<g fill="#fff" stroke="#8d887e" stroke-width="1.1" stroke-dasharray="4 2"><path d="${tabs}"/><path transform="translate(320 0) scale(-1 1)" d="${tabs}"/></g>`
}
function bindDoll(target){
 for(const button of target.querySelectorAll('[data-piece]')){
  button.onpointerdown=event=>{
   if(event.pointerType==='touch'&&event.target===button)return
   if(event.button!==0||!event.isPrimary)return
   const x=event.clientX,y=event.clientY,board=target.querySelector('.mirror')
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
 if(category===0&&fit.cut[1])hideCoat=true
 if(category===2||category===3)bust=false
 fitChange(i)
}
function printDoll(){
 const sheet=document.createElement('section')
 sheet.id='paperSheet'
 const base={...fit,pose:0,paperBase:true,cut:[6,0,3,fit.cut[3],0,fit.cut[5]],hues:fit.hues.slice()}
 base.hues[0]=0;base.hues[2]=0
 const design=(part,n,color,idx)=>{
  const state={...fit,cut:fit.cut.slice(),hues:fit.hues.slice()}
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
 return f&&(!f.legacy||Array.isArray(f.legacy)&&f.legacy.length===5&&f.legacy.every(v=>v===null||valid(v,12)))&&valid(o.type,8)&&valid(o.sex,2)&&valid(f.shape,6)&&valid(f.cm,206)&&f.cm>=140&&valid(f.print??0,4)&&valid(f.pose??0,poses.length)&&valid(f.makeup??0,makeupLooks.length)&&(!('baseLip' in f)||/^#[a-f0-9]{6}$/i.test(f.baseLip))
 &&[f.skin,f.hair,f.eye,f.lipColor].every(v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))
 &&Array.isArray(f.cut)&&f.cut.length===6&&f.cut.every((v,i)=>valid(v,collections[i].length))
 &&Array.isArray(f.hues)&&f.hues.length===5&&f.hues.every(v=>valid(v,types[o.type].colors.length))
}
try{outfits=JSON.parse(localStorage.getItem(looksKey)||'[]').filter(validLook).slice(0,8).map(o=>{
 if(o.board!==1){o.fit.legacy=o.fit.hues.slice();o.board=1}
 return o
})}catch{}
function storeLooks(){
 try{localStorage.setItem(looksKey,JSON.stringify(outfits));return true}catch{return false}
}
function keepLook(){
 const copy=structuredClone(fit)
 if(hideCoat)copy.cut[1]=0
 const saved={fit:copy,type:fitTone,sex:male,board:1}
 const note=document.getElementById('kept')
 if(outfits.some(o=>JSON.stringify(o)===JSON.stringify(saved))){note.textContent='이미 보관한 코디예요.';return}
 if(outfits.length>=8){note.textContent='옷장이 가득 찼어요. 한 벌을 지우면 새로 보관할 수 있어요.';return}
 outfits.unshift(saved)
 const ok=storeLooks()
 refreshFit()
 document.getElementById('kept').textContent=ok?'이 기기에 보관했어요.':'이 창에서만 보관할 수 있어요.'
}
function shelf(){
 const modal=document.createElement('dialog')
 modal.id='savedLooks'
 modal.innerHTML=`<div class="row"><b>내 옷장 · ${outfits.length} / 8</b><button onclick="this.closest('dialog').close()">닫기 ×</button></div>
 <div class="shelf">${outfits.map((o,i)=>{
 const old=male,prev=fitTone;male=o.sex;fitTone=o.type
 const image=plate(o.fit,fullFrame).replaceAll('f0x0z','stored'+i+'z')
 male=old;fitTone=prev
 return `<div><button onclick="restoreLook(${i})">${image}${types[o.type].name}<br>꺼내 입기</button><button class="link" onclick="removeLook(${i})">삭제</button></div>`
 }).join('')}</div><p>${outfits.length?'이 브라우저에 저장한 코디예요.':'마음에 드는 옷을 입히고 ‘보관하기’를 눌러 보세요.'}</p>`
 modal.onclose=()=>modal.remove();document.body.append(modal);modal.showModal()
}
function removeLook(i){
 if(!confirm('이 코디를 옷장에서 지울까요?'))return
 outfits.splice(i,1);storeLooks();document.getElementById('savedLooks').remove();refreshFit();shelf()
}
function restoreLook(i){
 const o=outfits[i]
 document.getElementById('savedLooks').close()
 if(male!==o.sex){male=o.sex;style=catalogs[male][0];start(tone);fitting()}
 fit=structuredClone(o.fit);fitTone=o.type;hideCoat=false;category=0;bust=false;refreshFit()
}
function wardrobeDoor(){
 shut=!shut
 document.querySelector('.mirror').classList.toggle('shut',shut)
 const btn=document.querySelector('.doorSwitch');btn.title=shut?'옷장 열기':'옷장 닫기';btn.setAttribute('aria-label',btn.title)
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
