// Fashion plates share the same landmarks, so each layer stays fitted.
const lipTones=['#ef785c','#ee512e','#f487a1','#bb586e','#ba6755','#ac3624','#cf1238','#861935']
const skinTones=['#ffdec8','#eec09f','#c58b68','#85503a','#573429']
const moods=['햇살처럼 가벼운','생기 있고 경쾌한','맑고 시원한','차분하고 부드러운','포근하고 자연스러운','깊이 있고 따뜻한','선명하고 대담한','도시적이고 깊은']
let fit,category=0,bust=false,fitTone=0
function plate(state,view='0 0 320 710',only=-1){
 const {cut,hues,skin,hair,eye,lipColor}=state
 const [top,jacket,bottom,shoes,accent,head]=cut
 const colors=hues.map(i=>types[fitTone].colors[i][1])
 const id='f'+(only+1)+'x'+(cut[only]??0)+'z'
 const path=(d,c,s='#241b252e',w=.85)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const line=(d,c='#21162350',w=1)=>path(d,'none',c,w)
 const duo=s=>s+`<g transform="translate(320 0)scale(-1 1)">${s}</g>`
 const shade=d=>path(d,'#251c3020','none')
 const glint=d=>path(d,'#ffffff38','none')
 const fill=i=>'url(#'+id+i+')'
 const a=fill(0),b=fill(1),c=fill(2),d=fill(3),e=fill(4),h=fill(5),f=fill(6)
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
 const face=`<g transform="translate(160 106) scale(${(male?1.06:1)*shapeWidth} 1) translate(-160 -106)">`+
 duo(path('M130 77Q118 65 126 87Q128 93 133 90',f))+
 cloth('M129 59Q129 30 159 30Q193 30 191 64'+jaw,f)+
 duo(path('M136 76Q144 70 154 77Q144 82 136 76','#fff9ef','none')+dot(145,76,3.45,eye)+dot(145,76,1.9,'#1d191b')+dot(146,75,1,'white')+
 line('M134 73Q137 76 140 74Q147 71 154 77','#291e25',male?1.25:1.7)+
 path('M135 68Q141 62 154 68L153 70Q142 66 135 68',hair,'none')+
 path('M135 84Q144 83 150 87Q145 92 137 90Z','#de665b26','none'))+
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
 const arms=duo(cloth('M109 146Q86 146 86 180L77 249L70 356L65 378L68 393L76 402Q82 406 80 399L76 386L81 373L84 386Q88 390 87 377L84 357Q108 281 102 257L120 184Z',f)+line('M68 382L72 394L79 400','#99584388'))
 const legs=[0,1,2,4].includes(bottom)?duo(cloth('M114 620L134 620L132 665H112Z',f)):duo(cloth('M113 326L155 340L150 471Q149 484 145 493Q150 544 132 616L132 662H112L110 577Q95 526 108 477Z',f))
 const shoe=duo(cloth([
 'M109 641L134 641L139 672L135 681H77Q70 674 82 667Z',
 'M110 648Q120 671 133 647L137 676L94 688L87 684Z',
 'M106 571L141 571L134 643L139 681H126L123 672L78 683Q67 678 82 666L108 644Z',
 'M109 648L135 648L139 677L127 682H80Q69 679 78 671Z'][shoes],d)+
 (shoes===0?path('M77 674L138 672V682H77Z','#efebe2')+line('M97 660L107 665M102 656L112 661M107 653L117 658','white',2):shoes===3?line('M95 661L118 668','#c59755',4):line('M94 670L109 659','#ffffff73',1.8)))
 const waist=male?104:111
 const trousers=duo(cloth([
 'M160 277H'+waist+' Q92 307 96 372L81 651Q119 661 154 652L160 351Z',
 'M160 277H'+waist+' Q77 349 102 481L101 637H143L154 463L160 350Z',
 'M160 277H'+waist+' Q92 327 110 484L77 654L154 657L149 480L160 350Z',
 'M160 277H'+waist+' Q94 295 92 348L84 487H151L160 351Z',
 'M160 277H'+waist+' Q85 322 107 481L109 628L138 633L146 481L160 350Z'
 ][Math.min(4,bottom)],c)+line('M139 294L133 341M110 329L126 297')+shade('M132 302L117 444L121 359Z')+(bottom===0?line('M129 344L117 643','#23172940',1.2):bottom===1?path('M100 606L144 607L144 635H101Z','#ffffff38'):bottom===4?line('M105 314L111 459L118 620','#ffffff90',2):''))
 const skirt=bottom<5?'':cloth(['M110 279H210L260 570Q160 593 60 570Z','M110 279H210Q245 367 212 561H108Q75 367 110 279','M110 279H210L238 407Q160 426 82 407Z'][bottom-5],c)+(bottom===6?line('M194 291L190 456L176 561')+shade('M190 457L198 562H176Z'):duo(Array.from({length:4},(_,j)=>{let x=104+j*15,y=bottom===5?573:410;return shade(`M${114+j*12} 294L${x-(4-j)*(bottom===5?10:5)} ${y}l12 2Z`)}).join('')))
 const lower=(skirt||trousers)+cloth(`M${waist} 276H${320-waist}L${325-waist} 294H${waist-5}Z`,c)+dot(160,285,2.6,gold)
 const sleeve=(col,k)=>duo(cloth([
 'M109 144Q81 143 80 183L63 346L89 351L116 191Z',
 'M112 143Q84 143 82 163L70 203L107 214L119 193Z',
 'M108 144Q78 132 72 181Q60 221 80 256Q57 303 67 332L64 351L91 354L95 334Q124 302 103 253L119 188Z',
 'M110 142L84 151L47 279L95 301L118 189Z'
 ][k],col)+shade('M94 169L86 201L101 191Z')+(k===0?line('M68 326L91 329M76 253L95 244M76 253L90 259')+dot(76,335,2,gold):k===2?line('M66 328L94 333M77 311L80 330L89 314'):'')) 
 const shirtBody=`L${male?231:220} 150L${male?216:205} 276H${waist}L${male?89:100} 150Z`
 const bodice=cloth([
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
 const shirt=(jacket||[4,6,8].includes(top)?'':sleeve(a,[1,0,0,2,0,3,0,1][top]))+bodice+duo(shade('M112 196L129 257L118 242Z'))+line('M126 255Q154 268 195 244','#ffffff70',1.7)+
 [line('M135 137Q160 184 185 137'),collar+line('M160 161V276')+[174,196,218,240,262].map(y=>dot(160,y,2.3,'#fffbef')).join(''),
 line('M143 124Q160 129 177 125M144 132Q158 135 176 131')+duo(Array.from({length:7},(_,j)=>line(`M${115+j*6} 156l3 117`,'#00000012')).join('')),
 duo(cloth('M159 169Q108 128 123 182L156 176L135 238L150 231Z',a))+dot(160,172,7,a),
 line('M112 178Q152 218 203 218M130 207Q154 222 195 227','#ffffff80',2),
 cloth('M126 139Q141 195 209 245L206 278L198 265Q150 202 126 139Z',a)+line('M198 250L115 259'),
 line('M116 213Q157 225 205 213','#ffffff88',3),
 collar+line('M160 165V210','#fff8',3),line('M126 146Q160 204 194 146','#ffffffbb',3)][top]
 const tailored=jacket===1||jacket===2||jacket===5
 const outer=jacket===0?'':jacket===8?duo(cloth('M156 130L100 145Q79 148 68 212L26 317L95 350L127 191L139 332L160 300Z',b)+line('M130 169L93 343M120 180L77 336','#ffffff70',2)+glint('M150 164L161 297L148 256Z'))+dot(160,151,7,gold):jacket===9?sleeve(b,0)+cloth('M145 132L93 146L100 289L158 315L227 270L226 149L175 132L148 256Z',b)+cloth('M99 142L144 124L209 242L139 329L92 312L130 218Z',b)+glint('M144 126L162 206L209 242Z')+line('M102 147L138 216L98 305','#fff7',2)+dot(189,244,6,gold):sleeve(b,jacket===3?3:0)+duo(cloth([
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
 ][accent]
 const portrait=back+neck+face
 const layers=[shirt,outer,lower,shoe,jewel,portrait,portrait]
 // Keep the head and eyewear together. Garments share a scale anchored at the soles.
 const ratio=(state.cm??170)/170
 const full=view===fullFrame
 const sy=full?(664*ratio-88)/576:1
 const sx=full?1+(ratio-1)*.36:1
 const body=`<g transform="translate(160 680) scale(${sx} ${sy}) translate(-160 -680)">${legs+arms+neck+shoe+shirt+lower+outer+(accent<6?jewel:'')}</g>`
 const atHead=layer=>`<g transform="translate(0 ${576*(1-sy)})">${layer}</g>`
 const content=only<0?atHead(back)+body+atHead(face+(accent>=6?jewel:'')):layers[only]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" role="img" aria-label="코디 일러스트"><defs>${defs}${lighting}</defs>${content}</svg>`
}
function newFit(){
 const sporty=['active','season3','season4','yogamen'].includes(style)
 const suit=['suit','edit0'].includes(style),party=style==='season2'
 const cut=sporty?[style==='season4'?8:7,0,style==='season3'?7:4,0,7]:suit?[male?1:3,male?1:2,male?0:6,3,male?3:0]:party?[4,0,5,1,1]:[male?2:1,style==='cotton1'?4:[4,9,3,1,1,5,9,8][fitTone],1,0,0]
 if(male&&style==='season0')cut[1]=[4,6,1,4,1,5,6,1][fitTone]
 const plans=[[1,0,5,0,4],[3,4,0,1,5],[3,0,5,0,2],[0,3,5,2,1],[0,4,3,5,2],[0,5,3,5,1],[0,3,5,5,1],[0,4,5,5,2]]
 return {shape:male?2:0,cm:male?175:165,cut:[...cut,male?3:1],hues:[...plans[fitTone]],skin:skinTones[1],hair:traits[0][me[0]??0][1],eye:traits[1][me[1]??1][1],lipColor:lip==null?'#b66e60':lipTones[lip]}
}
const collections=[
 ['반소매','셔츠','골지 터틀넥','리본 블라우스','원숄더','랩 블라우스','튜브 톱','폴로','슬리브리스'],
 ['없음','롱 블레이저','페플럼','크롭 재킷','숄 카디건','벨티드 코트','블루종','집업','플레어 케이프','비대칭 재킷'],
 ['와이드','롤업 데님','부츠컷','버뮤다','레깅스','롱 플리츠','슬릿 스커트','테니스 스커트'],
 ['스니커즈','슬링백','롱부츠','로퍼'],
 ['없음','펜던트','실크 스카프','넥타이','머플러','비즈 목걸이','선글라스','볼캡'],
 ['긴 생머리','단발','올림머리','짧은 웨이브','앞머리 단발','긴 웨이브','숏컷','가르마 펌'],
 ['달걀형','둥근형','각진형','긴형','역삼각형','마름모형']
]
const fullFrame='-30 -145 380 850'
const sections=['상의','겉옷','하의','신발','소품']
function changeHeight(cm){
 fit.cm=Number(cm);bust=false
 document.querySelector('#cmValue').textContent=fit.cm+' cm'
 const visible={...fit,cut:fit.cut.slice()}
 if(hideCoat)visible.cut[1]=0
 document.querySelector('.figure').innerHTML=plate(visible,fullFrame)
 document.querySelector('.zoom').textContent='상반신 보기 ↗'
}
function bodyPanel(){
 return `<div class="heightBox"><div class="row"><b>키 선택</b><output id="cmValue" for="cmRange">${fit.cm} cm</output></div>
 <input aria-label="키 (cm)" id="cmRange" type="range" min="140" max="205" step="1" value="${fit.cm}" oninput="changeHeight(this.value)">
 <div class="row"><span>140 cm</span><span>205 cm</span></div><small>아바타의 비율을 조절하는 예시예요.</small></div>`
}
function fitting(){
 if(!fit){fitTone=tone;fit=newFit();category=0;bust=false;hideCoat=false}
 screen=fitting
 show('<div id="atelier"></div>',()=>result(),'← 사진 코디')
 refreshFit()
}
function fitSelect(i){category=i;if(i===5||i===6)bust=true;if(i===2||i===3||i===7)bust=false;refreshFit()}
function fitChange(i){if(category===6)fit.shape=i;else fit.cut[category]=i;if(category===1)hideCoat=false;refreshFit()}
function fitColor(i){fit.hues[category]=i;if(category===1){hideCoat=false;if(!fit.cut[1])fit.cut[1]=1}if(category===4&&!fit.cut[4])fit.cut[4]=1;refreshFit()}
function fitPreset(i){fitTone=i;fit.hues=newFit().hues;refreshFit()}
function resetFit(){hideCoat=false;fitTone=tone;fit=newFit();refreshFit()}
function refreshFit(){
 const visible={...fit,cut:fit.cut.slice()};if(hideCoat)visible.cut[1]=0
 const target=document.getElementById('atelier')
 const t=types[fitTone],face=category===5||category===6,view=bust?'34 0 252 298':fullFrame
 const thumb=['40 116 240 245','35 115 250 335','41 258 238 410','56 552 208 150','70 100 180 190','87 0 146 174','97 5 126 126']
 const dots=(label,key,list)=>`<div class="fdots"><span>${label}</span>${list.map((v,i)=>`<button aria-label="${label} ${i+1}" aria-pressed="${fit[key]===v}" style="background:${v}" onclick="fit.${key}='${v}';refreshFit()"></button>`).join('')}</div>`
 target.innerHTML=`<div class="fitHead"><div><span class="tag">KFTA　/　FITTING ROOM</span><h2>내 코디 완성하기</h2></div>
 <select aria-label="퍼스널컬러 타입" onchange="fitPreset(+this.value)">${types.map((p,i)=>`<option value="${i}" ${fitTone===i?'selected':''}>${p.name}${tone===i?' · 내 색':''}</option>`).join('')}</select></div>
 <div class="studio"><div class="mirror">
 <div class="figure">${plate(visible,view)}</div>
 <button class="zoom" onclick="bust=!bust;refreshFit()">${bust?'전신 보기':'상반신 보기'} ↗</button>
 </div><div class="wardrobe">
 <div class="ftabs custom">${['얼굴형','헤어스타일','키'].map((label,i)=>{const k=[6,5,7][i];return `<button aria-pressed="${category===k}" onclick="fitSelect(${k})">${label}</button>`}).join('')}</div>
 <div class="ftabs">${sections.map((s,i)=>`<button aria-pressed="${category===i}" onclick="fitSelect(${i})">${s}</button>`).join('')}</div>
 ${category===7?bodyPanel():category===5?dots('머리색','hair',traits[0].map(v=>v[1])):face?dots('피부','skin',skinTones)+dots('눈동자','eye',traits[1].map(v=>v[1]))+dots('입술','lipColor',noPink?['#b66e60',...[1,5,6,7].map(i=>lipTones[i])]:['#b66e60',...lipTones]):`<div class="ftitle">${moods[fitTone]} ${t.name} <b>${t.colors[fit.hues[category]][0]}</b></div>
 <div class="fcolors">${t.colors.map(([n,v],i)=>`<button aria-label="${n}" title="${n}" aria-pressed="${fit.hues[category]===i}" style="background:${v}" onclick="fitColor(${i})"></button>`).join('')}</div>`}
 ${fit.cut[1]&&(category===0||category===1||hideCoat)?`<button class="link" onclick="hideCoat=!hideCoat;refreshFit()">${hideCoat?'겉옷 다시 입기':'겉옷 잠시 벗기'}</button>`:""}<div class="dcuts">${(collections[category]||[]).map((s,i)=>{
 const cut=fit.cut.slice();cut[category]=i
 return `<button aria-pressed="${(category===6?fit.shape:fit.cut[category])===i}" onclick="fitChange(${i})">${s==='없음'?'<strong>×</strong>':plate({...fit,cut,shape:category===6?i:fit.shape},category===4&&i>=6?'89 0 142 113':thumb[category],category)}${s}</button>`
 }).join('')}</div>
 <div class="row"><button class="link" onclick="resetFit()">기본 코디로</button><button class="downloadFit" onclick="exportFit(this)">이미지 저장 ↓</button></div>
 </div></div>`
}
async function exportFit(btn){
 const svg=document.querySelector('.figure svg'),name=types[fitTone].name
 const url=URL.createObjectURL(new Blob([svg.outerHTML.replace('<svg ','<svg width="'+(bust?1260:1520)+'" height="'+(bust?1490:3400)+'" ')],{type:'image/svg+xml'}))
 try{
 const img=new Image();img.src=url;await img.decode()
 const c=document.createElement('canvas');c.width=1080;c.height=1440
 const g=c.getContext('2d');g.fillStyle='#f4f1eb';g.fillRect(0,0,1080,1440)
 g.fillStyle='#252727';g.font='bold 33px sans-serif';g.fillText('KFTA    /    '+name,65,78)
 const width=1210*svg.viewBox.baseVal.width/svg.viewBox.baseVal.height
 g.drawImage(img,(1080-width)/2,100,width,1210)
 types[fitTone].colors.forEach(([,v],i)=>{g.fillStyle=v;g.fillRect(60+160*i,1340,160,40)})
 const a=document.createElement('a');a.href=c.toDataURL();a.download=name+'-아바타.png';a.click()
 }catch(err){btn.textContent='다시 저장하기'}finally{URL.revokeObjectURL(url)}
}

