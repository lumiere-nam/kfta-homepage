// 나의 패션 필름: 공간마다 다르게 움직인다. 런웨이는 걸어 나오고, 스튜디오는 포즈를 바꾸고, 자동차는 타고 내린다.
// 좌표는 배경 그림(400×550)을 따른다. y는 발바닥 높이, s는 1일 때 화면에 꽉 찬 크기.
const walkPose=poseBook.length
;[-1,-.5,0,.5,1].forEach(v=>poseBook.push(['걷기',5+4*v,5-4*v,v*1.2]))   // 걸을 때 팔 흔들기. 고르는 목록(poses)에는 나오지 않는다.
const filmEase=(t,a,b)=>{const v=Math.min(1,Math.max(0,(t-a)/(b-a)));return v*v*(3-2*v)}
const filmMix=(a,b,v)=>a+(b-a)*v
const filmSeconds=k=>k===6?9.5:8

// 걷는 동안: 다리 쪽을 가는 세로띠로 나누어 한쪽씩 들어 올린다. 치마와 긴 코트도 끊어지지 않고 흔들린다.
function filmPerson(g,img,{x,y,s,walk=0,phase=0,sy=1}){
 const H=915*s,W=H*380/850,X=x*1.8,Y=y*960/550,step=Math.sin(phase),top=Y-H*825/850-Math.abs(step)*H*.007*walk,left=X-W/2+step*W*.012*walk
 if(!walk){g.drawImage(img,left,top,W,H);return}
 const hip=Math.round((825-330*sy)/850*1020),ratio=H/1020,legs=1020-hip
 g.drawImage(img,0,0,456,hip+1,left,top,W,(hip+1)*ratio)
 for(let i=0;i<456;i+=6){
  const side=Math.max(-1,Math.min(1,((i+3)/456*380-190)/20)),up=1-.075*walk*Math.max(0,side*step)
  g.drawImage(img,i,hip,Math.min(7,456-i),legs,left+i*W/456,top+hip*ratio,Math.min(7,456-i)*W/456,legs*ratio*up)
 }
}
function filmShadow(g,x,y,s,a=.22){g.save();g.globalAlpha=a;g.fillStyle='#1d1410';g.beginPath();g.ellipse(x*1.8,y*960/550-6*s,150*s,15*s,0,0,7);g.fill();g.restore()}
const filmGlow=(g,x,y,r,color,a)=>{const v=g.createRadialGradient(x*1.8,y*1.745,0,x*1.8,y*1.745,r);v.addColorStop(0,color);v.addColorStop(1,color+'00');g.save();g.globalAlpha=a;g.fillStyle=v;g.fillRect(x*1.8-r,y*1.745-r,r*2,r*2);g.restore()}
// 떨어지는 꽃잎
function filmPetals(g,t,colors,n=16){
 for(let i=0;i<n;i++){
  const speed=52+i*7%34,y=(i*83+t*speed)%1010-30,x=(i*137)%720+Math.sin(t*1.3+i)*34
  g.save();g.translate(x,y);g.rotate(t*1.2+i);g.globalAlpha=.85;g.fillStyle=colors[i%colors.length];g.beginPath();g.ellipse(0,0,9,5,0,0,7);g.fill();g.restore()
 }
}
function filmButterfly(g,t,i,color){
 const x=360+Math.sin(t*.7+i*2.1)*290,y=330+Math.cos(t*.9+i*1.7)*150,w=Math.abs(Math.sin(t*11+i))*.8+.2
 g.save();g.translate(x,y);g.rotate(Math.sin(t+i)*.4);g.fillStyle=color
 ;[-1,1].forEach(d=>{g.beginPath();g.ellipse(d*10*w,-6,11*w,12,d*.5,0,7);g.ellipse(d*8*w,9,8*w,8,0,0,7);g.fill()})
 g.fillStyle='#2b211c';g.fillRect(-1.500,-12,3,25);g.restore()
}
// 손에 든 것: 인형 그림의 자리를 화면 자리로 옮긴다.
const filmAt=(p,px,py,sy)=>{const u=915*p.s/850;return [p.x*1.8+(px-160)*u,p.y*960/550-(680-py)*u*sy,u]}
function filmCup(g,p,sy,t){
 const [x,y,u]=filmAt(p,302,206,sy)
 g.save();g.translate(x,y);g.scale(u,u)
 g.fillStyle='#fffaf0';g.beginPath();g.moveTo(-13,-34);g.lineTo(13,-34);g.lineTo(9,6);g.lineTo(-9,6);g.fill()
 g.fillStyle=types[fitTone].colors[1][1];g.fillRect(-11.500,-22,23,14);g.fillStyle='#4a3022';g.fillRect(-15,-40,30,7)
 g.strokeStyle='#ffffff';g.lineWidth=3;g.lineCap='round'
 for(let i=0;i<3;i++){const v=(t*.6+i/3)%1;g.globalAlpha=.75*Math.sin(v*Math.PI);g.beginPath();g.moveTo(-8+i*8,-44-v*30);g.quadraticCurveTo(-13+i*8+Math.sin(t*3+i)*4,-54-v*30,-8+i*8,-64-v*30);g.stroke()}
 g.restore()
}
function filmBag(g,x,y,u,color){
 g.save();g.translate(x,y);g.scale(u,u);g.strokeStyle='#5a4636';g.lineWidth=2.5;g.beginPath();g.moveTo(-10,20);g.quadraticCurveTo(0,-14,10,20);g.stroke()
 g.fillStyle=color;g.fillRect(-23,18,46,58);g.fillStyle='#00000030';g.beginPath();g.moveTo(23,18);g.lineTo(31,24);g.lineTo(31,70);g.lineTo(23,76);g.fill();g.fillStyle='#ffffff90';g.fillRect(-23,44,46,4);g.restore()
}

// 장면표: at(t)는 사람의 자리와 걸음, poses는 [초, 포즈]. own은 고객이 고른 포즈.
function filmPlan(mode,own,leave){
 const from=(x0,y0,s0,b,x1=200,y1=508,s1=1,a=0,pace=1.9)=>t=>{const v=Math.min(1,Math.max(0,(t-a)/(b-a))),e=filmMix(v,v*v*(3-2*v),.35);return {x:filmMix(x0,x1,e),y:filmMix(y0,y1,e),s:filmMix(s0,s1,e*e*.35+e*.65),walk:t<a||t>=b?0:Math.min(1,(b-t)*4,(t-a)*4+.3),phase:t*Math.PI*pace}}
 const still={x:200,y:508,s:1,walk:0,phase:0}
 if(mode===4)return {at:from(200,392,.34,4.6),poses:[[4.6,1],[5.7,3],[6.8,own]],flash:[4.9,5.25,6,6.35,7.1],bulbs:true}
 if(mode===5)return {at:t=>({...still,s:[1,1.05,1,1.07,1.02,1.05,1][Math.min(6,Math.floor(t/1.12))]}),poses:[0,1,9,8,3,10,own].map((v,i)=>[i*1.12,v]),flash:[1.12,2.24,3.36,4.48,5.6,6.72],hard:true}
 if(mode===6)return {car:true,poses:leave?[[0,2],[2.6,0]]:[[0,0],[6.6,1],[7.8,own===1?2:own]]}
 if(mode===7)return {at:from(-60,508,1,3),poses:[[3,6],[5.7,14],[6.9,own]],cup:[3.15,5.7]}
 if(mode===8)return {at:t=>t<2.8?from(465,508,1,2.6,262)(t):t<5.2?from(262,508,1,5,146,508,1,4)(t):from(146,508,1,7,200,508,1,6.2)(t),poses:[[2.6,10],[4,0],[5,9],[6.2,0],[7,own]]}
 if(mode===9)return {at:from(200,398,.36,4.4),poses:[[4.4,0],[5,3],[6.4,own===3?1:own]],bags:4.9}
 if(mode===10)return {at:from(200,404,.36,4.4),poses:[[4.4,4],[5.9,11],[7,own]],petals:true,butterfly:true}
 if(mode===11)return {at:from(-60,508,1,3.2),poses:[[3.2,2],[5.4,13],[6.7,own]],lights:true}
 if(mode===0)return {at:from(-60,508,1,3),poses:[[3,12],[4.7,11],[6.3,own]],petals:true}
 if(mode===2)return {at:t=>({...still,y:466,s:filmMix(.72,.776,filmEase(t,1.2,2.2))}),poses:[[0,0],[2.2,2],[4.4,3],[6,own]],doors:true}
 return {at:t=>still,poses:[[0,0],[1.5,1],[3,8],[4.5,3],[6,own]],sweep:[1.5,3,4.5,6]}
}

async function fashionFilm(leave=false){
 const mode=fit.scene??3,seconds=filmSeconds(mode),dialog=document.createElement('dialog')
 dialog.className='film'
 dialog.innerHTML=`<div class="row"><b>나의 패션 필름</b><button aria-label="닫기" onclick="this.closest('dialog').close()">${icon('cross')}</button></div>${mode===6?`<div class="filmCar" role="group" aria-label="자동차 장면">${['차에서 내리기','차에 타기'].map((n,i)=>`<button aria-pressed="${+leave===i}" onclick="this.closest('dialog').close();fashionFilm(${!!i})">${n}</button>`).join('')}</div>`:''}<canvas width="720" height="960"></canvas><div class="filmActions"><button disabled>↻ 다시 보기</button><span role="status">영상 준비 중</span></div>`
 document.body.append(dialog);dialog.showModal()
 const canvas=dialog.querySelector('canvas'),g=canvas.getContext('2d'),replay=dialog.querySelector('.filmActions button'),note=dialog.querySelector('[role=status]')
 let movie,recorder,stream,raf
 dialog.onclose=()=>{
  cancelAnimationFrame(raf)
  if(recorder?.state==='recording')recorder.stop()
  stream?.getTracks().forEach(t=>t.stop())
  if(movie)URL.revokeObjectURL(movie)
  dialog.remove()
 }
 const loadSVG=async(svg,w,h)=>{
  const img=new Image()
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ',`<svg width="${w}" height="${h}" `))
  await img.decode()
  return img
 }
 const wrap=body=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 550" preserveAspectRatio="none">${body}</svg>`
 try{
  const model={...fit,cut:fit.cut.slice()},sy=(fit.cm??170)/170,colors=types[fitTone].colors.map(c=>c[1])
  if(hideCoat)model.cut[1]=0
  const plan=filmPlan(mode,model.pose??0,leave)
  let bg
  if(mode===2){bg=new Image();bg.src='assets/closet/armoire.png';await bg.decode()}
  // 배경에 그려 둔 발밑 그림자는 빼고, 사람을 따라다니는 그림자를 새로 그린다.
  else bg=await loadSVG((mode===6?wrap(carScene('film','road')):setBackdrop(mode)).replace(/<ellipse cx="200" cy="(?:49|50)\d"[^>]*\/>/g,''),720,960)
  const car=mode===6?await loadSVG(wrap(carScene('film','car')),720,960):null
  const light=lighting()?await loadSVG(lighting(),720,960):null
  // 필요한 그림만 미리 그린다.
  const need=new Map(),want=(key,extra)=>{if(!need.has(key))need.set(key,extra)}
  const walks=!!plan.car||[4,7,8,9,10,11,0].includes(mode)
  if(walks)[0,1,2,3,4].forEach(i=>want('w'+i,{pose:walkPose+i}))
  for(const [,p] of plan.poses){
   if(p===2)[-10,-4,3,9].forEach((v,i)=>want('v'+i,{pose:2,wave:v}))
   else{want('p'+p,{pose:p});want('b'+p,{pose:p,blink:.09})}
  }
  const frames={}
  await Promise.all([...need].map(async([k,extra])=>{frames[k]=await loadSVG(plate({...model,...extra},fullFrame),456,1020)}))
  if(!dialog.open)return
  const pick=(p,t,rest)=>p===2?frames['v'+[0,1,2,3,3,2,1,0][Math.floor(t*9)%8]]:!rest&&t%2.7>2.58?frames['b'+p]:frames['p'+p]
  const walkFrame=phase=>frames['w'+Math.round(2+2*Math.sin(phase))]
  // 사람 한 명을 그린다. 포즈가 바뀔 때는 짧게 겹쳐 부드럽게 잇는다.
  const person=(t,p)=>{
   if(p.walk>.05)return filmPerson(g,walkFrame(p.phase),{...p,sy})
   let i=plan.poses.length-1;while(i>0&&plan.poses[i][0]>t)i--
   const [at,pose]=plan.poses[i],blend=plan.hard||at===0?1:Math.min(1,(t-at)/.2)
   if(t<at)return filmPerson(g,frames.w2??frames['p'+pose]??frames.v0,{...p,walk:0,sy})
   const quiet={...p,walk:0,sy,s:p.s*(1+.0025*Math.sin(t*2.6))}
   if(blend<1){const old=plan.poses[i-1]?.[1],img=i&&old!==undefined?pick(old,t,true):frames.w2;if(img)filmPerson(g,img,quiet);g.save();g.globalAlpha=blend;filmPerson(g,pick(pose,t),quiet);g.restore()}
   else filmPerson(g,pick(pose,t),quiet)
  }
  const [doorL,doorR,glass,doorTop,headTop,sill]=mode===6?carDoor(fit.car?.[0]??0):[]
  const carFrame=now=>{
   // 타는 장면은 내리는 장면을 거꾸로 잇되, 떠날 때는 차가 앞으로 나간다.
   const t=leave?seconds-now:now,arrive=1-filmEase(t,-.5,1.9),dx=arrive*(leave?-1:1)*860,bump=t>1.75&&t<2.5?Math.sin((t-1.75)*13)*4*(2.5-t):arrive>0?Math.sin(t*34)*1.2:0
   const open=filmEase(t,2.2,2.9)*(1-filmEase(t,4.6,5.2)),ky=960/550,X=v=>(4+1.03*v)*1.8+dx,Y=v=>(482+1.28*v)*ky+bump
   const rise=filmEase(t,2.9,3.8),go=filmEase(t,3.9,6.5),mid=(X((doorL+doorR)/2)/1.8),out=t>2.9
   const p={x:filmMix(mid,200,go),y:filmMix(filmMix(520,487,rise),508,go),s:filmMix(.36,1,go*go*.5+go*.5),walk:t>3.9&&t<6.5?Math.min(1,(6.5-t)*4):0,phase:t*Math.PI*1.9}
   const convertible=(fit.car?.[0]??0)===3
   const seated={x:mid,y:convertible?500:482+1.28*headTop+142*sy,s:.36,walk:0,sy}
   if(convertible&&!out){g.save();g.beginPath();g.rect(0,0,720,Y(-50));g.clip();filmPerson(g,frames.p0??frames.w2,seated);g.restore()}
   g.drawImage(car,dx,bump,720,960)
   const windowSeat=()=>{
    g.save();g.beginPath();const path=new Path2D(),m=new DOMMatrix([1.03*1.8,0,0,1.28*ky,4*1.8+dx,482*ky+bump]);path.addPath(new Path2D(glass),m);g.clip(path);filmPerson(g,frames.p0??frames.w2,seated);if(open<=.01){g.fillStyle='#bcd3de55';g.fillRect(0,0,720,960)}g.restore()
   }
   if(!convertible&&!out)windowSeat()
   if(open>.01){
    // 문이 열린 자리와, 앞쪽 경첩을 따라 접히는 문
    g.save();const m=new DOMMatrix([1.03*1.8,0,0,1.28*ky,4*1.8+dx,482*ky+bump]),hole=new Path2D();hole.addPath(new Path2D(`M${doorL} ${sill+5}H${doorR}V-19H${doorL}Z`),m);if(!convertible)hole.addPath(new Path2D(glass),m)
    g.fillStyle='#17161c';g.fill(hole);g.fillStyle='#6b4a36';g.fillRect(X(doorR-26),Y(sill+14),24*1.85,Y(-24)-Y(sill+14));g.restore()
    if(!convertible&&!out)windowSeat()
   }
   const door=()=>{
    if(open<=.01)return
    const x0=X(doorL),w=X(doorR)-x0,y0=Y(doorTop),h=Y(-17)-y0,wide=w*Math.cos(open*1.2)
    for(let i=0;i<24;i++){const u=i/24,grow=1+.13*u*Math.sin(open*1.2);g.drawImage(car,x0-dx+w*u,y0-bump,w/24+1,h,x0+wide*u,y0+h*(1-grow)*.72,wide/24+1,h*grow)}
    g.save();g.globalAlpha=.16*open;g.fillStyle='#0c0b14';g.fillRect(x0,Y(sill+5),wide,Y(-17)-Y(sill+5));g.restore()
   }
   if(!out)door()
   if(out){
    if(go<.12){
     g.save();g.beginPath();g.rect(0,0,720,filmMix(Y(-17),Y(8),filmEase(t,3.5,3.9)));g.clip()
     filmPerson(g,p.walk>.05?walkFrame(p.phase):frames.w2,{...p,sy});g.restore();door()
    }else{door();filmShadow(g,p.x,p.y,p.s);if(leave&&t>6.5)person(now,p);else person(t,p)}
   }
  }
  const render=t=>{
   g.fillStyle='#f6f1e7';g.fillRect(0,0,720,960)
   g.drawImage(bg,0,0,720,960)
   if(plan.car)carFrame(t)
   else{
    const p=plan.at(t)
    if(plan.sweep)for(const [i,s] of plan.sweep.entries()){const v=(t-s+.35)/.9;if(v>0&&v<1){g.save();g.globalAlpha=.9;g.fillStyle=colors[(i*2+1)%8];g.fillRect(filmMix(-420,740,v),0,400,960);g.fillStyle=colors[(i*2+4)%8];g.fillRect(filmMix(-520,640,v),0,84,960);g.restore()}}
    if(plan.lights)[[22,125],[58,140],[98,149],[140,147],[180,136],[222,120],[262,112],[306,108],[350,107],[40,82],[84,95],[130,99],[176,92],[220,78],[264,69],[310,63],[356,59]].forEach(([x,y],i)=>filmGlow(g,x,y,34,'#ffe9a8',.35+.6*Math.abs(Math.sin(t*2.2+i*1.3))))
    if(plan.bulbs)for(let i=0;i<10;i++){const v=(t*1.7+i*.37)%1;if(v<.12&&t>.8)filmGlow(g,i%2?346+i*5:18+i*6,372+i*13,80,'#ffffff',.95*(1-v/.12))}
    filmShadow(g,p.x,p.y,p.s)
    if(plan.bulbs){g.save();const v=g.createLinearGradient(0,0,0,p.y*1.745);v.addColorStop(0,'#fff6d855');v.addColorStop(1,'#fff6d808');g.fillStyle=v;g.beginPath();g.moveTo(335,0);g.lineTo(385,0);g.lineTo(p.x*1.8+210*p.s,p.y*1.745);g.lineTo(p.x*1.8-210*p.s,p.y*1.745);g.fill();g.restore()}
    if(plan.bags&&t>=plan.bags){const u=915/850;filmBag(g,112*1.8,508*1.745-76*u,u,colors[1]);filmBag(g,290*1.8,508*1.745-76*u,u,colors[3])}
    person(t,p)
    if(plan.bags&&t<plan.bags){const sway=p.walk?Math.sin(p.phase)*5:0;[[70,1],[250,3]].forEach(([px,c],i)=>{const [x,y,u]=filmAt(p,px+(i?-1:1)*sway*.6-(i?0:3),384,sy);filmBag(g,x,y-Math.abs(sway)*.3*p.s,u*.92,colors[c])})}
    if(plan.cup&&t>plan.cup[0]&&t<plan.cup[1])filmCup(g,p,sy,t)
    if(mode===2){
     // 옷장 문: 앱 화면과 같은 자리(배경 그림에서 오려 낸 문)
     const o=filmEase(t,.5,1.7),x=720*.18,y=960*.125,w=720*.32,h=960*.753,W=bg.width,HH=bg.height,c=Math.cos(o*1.64)
     if(c>.01)[0,1].forEach(i=>{for(let k=0;k<20;k++){const u=k/20,far=i?1-u:u,grow=1+.1*far*Math.sin(o*1.57);g.drawImage(bg,W*(i?.828+.1587*u:.0135+.1587*u),HH*.069,W*.1587/20+1,HH*.862,i?x+w*2-w*c*(1-u):x+w*c*u,y-h*(grow-1)/2,w*c/20+1,h*grow)}})
    }
    if(plan.petals)filmPetals(g,t,[colors[0],colors[1],colors[3],'#fff6ea'],mode===10?9:16)
    if(plan.butterfly)[0,1,2].forEach(i=>filmButterfly(g,t,i,colors[[1,3,0][i]]))
   }
   if(light)g.drawImage(light,0,0,720,960)
   for(const f of plan.flash??[]){const v=(t-f)/.32;if(v>=0&&v<1){g.save();g.globalAlpha=(1-v)*(plan.hard?.85:.38);g.fillStyle='#fff';g.fillRect(0,0,720,960);g.restore()}}
   g.fillStyle='#fffaf3';g.fillRect(0,910,720,50)
   g.fillStyle='#254438';g.font='bold 24px Georgia';g.fillText('KFTA   /   Color Closet',28,943)
   colors.slice(0,8).forEach((c,i)=>{g.fillStyle=c;g.fillRect(388+i*38,923,38,24)})
  }
  dialog.film={render,seconds}
  function playFilm(){
   replay.disabled=true
   const start=performance.now()
   function tick(now){
    const t=Math.min(seconds,Math.max(0,(now-start)/1000));render(t)
    if(t<seconds)raf=requestAnimationFrame(tick)
    else{
     replay.disabled=false
     if(recorder?.state==='recording')recorder.stop()
    }
   }
   tick(start)
  }
  replay.onclick=playFilm
  note.textContent='미리보기'
  try{
   const mime=['video/mp4','video/webm;codecs=vp8','video/webm'].find(v=>MediaRecorder.isTypeSupported(v))
   if(mime&&canvas.captureStream){
    render(0)
    stream=canvas.captureStream(24)
    recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000})
    const parts=[]
    recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
    recorder.onerror=()=>note.textContent='미리보기 전용'
    recorder.onstop=()=>{
     stream.getTracks().forEach(t=>t.stop())
     if(!dialog.open||!parts.length)return
     movie=URL.createObjectURL(new Blob(parts,{type:mime}))
     note.innerHTML=`<a download="KFTA-코디.${mime.includes('mp4')?'mp4':'webm'}" href="${movie}">영상 저장 ↓</a>`
    }
    recorder.start();note.textContent='영상 만드는 중'
   }
  }catch{note.textContent='미리보기 전용'}
  playFilm()
 }catch(e){console.error(e);note.textContent='영상을 열 수 없어요'}
}
