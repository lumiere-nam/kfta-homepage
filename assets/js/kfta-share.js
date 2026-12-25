// 보내기 창: 카카오톡 · 문자 · 내 폰에 저장 · 링크 복사를 큰 단추로 보여 준다.
// 브라우저는 앱을 곧바로 고를 수 없어, 사진과 카카오톡은 기기의 공유 창을 한 번 거친다. 링크 문자는 문자 창을 바로 연다.
// open({title, text, url}) 링크 보내기 / open({title, file: Promise<File>}) 사진 보내기. save()는 기기에 저장, sent()는 보낸 뒤 할 일.
window.KFTAShare=(()=>{
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),phone=ios||/Android/.test(navigator.userAgent)
 const mark={
  talk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.500C6.500 3.500 2 7 2 11.300c0 2.800 1.900 5.200 4.700 6.600l-1 3.600 4.200-2.700c.7.1 1.400.2 2.100.2 5.500 0 10-3.500 10-7.700S17.500 3.500 12 3.500Z"/></svg>',
  sms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h18v13H3zM3 6l9 7 9-7"/></svg>',
  save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l1-1"/></svg>'
 }
 function open({title,text='',url,file,save,sent}){
  document.getElementById('kftaShare')?.remove()
  const d=document.createElement('dialog');d.id='kftaShare';d.className='kshare'
  d.setAttribute('aria-labelledby','kshareTitle')
  const row=(k,name,tip='')=>`<button type="button" data-k="${k}" class="k-${k}">${mark[k]}<span>${name}${tip?`<small>${tip}</small>`:''}</span></button>`
  d.innerHTML=`<h2 id="kshareTitle">어디로 보낼까요?</h2>
  ${row('talk','카카오톡','다음 창에서 카카오톡을 누르세요')}
  ${phone?row('sms','문자 메시지',file?'다음 창에서 메시지를 누르세요':''):''}
  ${row('save',phone?'내 폰에 사진 저장':'내 컴퓨터에 사진 저장')}
  ${url?row('link','링크 복사'):''}
  <p class="me"><b>나에게 보내려면</b> 카카오톡에서 내 이름(나와의 채팅)을 고르세요.</p>
  <p class="say" role="status"></p><button type="button" class="shut">닫기</button>`
  document.body.append(d)
  const say=t=>{d.querySelector('.say').textContent=t},big=[...d.querySelectorAll('[data-k]')]
  let ready=null
  const wait=on=>big.forEach(b=>b.disabled=on)
  if(file){
   wait(true);say('사진을 준비하고 있어요.')
   file.then(f=>{ready=f;wait(false);say('')},()=>say('사진을 만들지 못했어요. 닫고 다시 눌러 주세요.'))
  }
  const copy=async()=>{
   try{await navigator.clipboard.writeText(url);say('링크를 복사했어요. 대화창을 길게 눌러 붙여 넣으세요.')}
   catch{window.prompt('아래 링크를 복사해 보내세요.',url)}
  }
  async function send(){
   const data=file?{files:[ready],title}:{title,text,url}
   if(navigator.share&&(!file||navigator.canShare?.(data))){
    try{await navigator.share(data);sent?.();d.close();return}
    catch(e){if(e.name==='AbortError')return}
   }
   if(!file)return copy()
   save(ready);say('여기서는 바로 보낼 수 없어 사진으로 저장했어요. 대화창에서 그 사진을 골라 보내 주세요.')
  }
  const act={
   talk:send,
   sms(){if(file)return send();location.href='sms:'+(ios?'&':'?')+'body='+encodeURIComponent(text+'\n'+url)},
   async save(){try{await save(ready);say('사진 저장을 시작했어요.')}catch{say('저장하지 못했어요. 다시 눌러 주세요.')}},
   link:copy
  }
  d.onclick=e=>{
   if(e.target===d||e.target.closest('.shut'))return d.close()
   const b=e.target.closest('[data-k]');if(b)act[b.dataset.k]()
  }
  d.onclose=()=>d.remove()
  d.showModal()
 }
 return {open}
})()
