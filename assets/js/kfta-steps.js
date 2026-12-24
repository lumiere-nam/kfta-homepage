// 이전·다음 막대: 두 웹앱의 모든 화면에서 같은 자리, 같은 모양으로 쓴다.
// stepBar({at,now,of,prev,next,nextName,wait}) — wait가 있으면 다음 단추를 흐리게 두고, 눌렀을 때 그 말을 보여 준다.
function stepBar({at='',now=0,of=0,prev='',next='',nextName='다음',wait=''}){
 const arrow=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
 const bars=of?`<span class="bars" aria-hidden="true">${Array.from({length:of},(_,i)=>`<i class="${i<now?'on':''}"></i>`).join('')}</span>`:''
 return `<nav class="stepBar" aria-label="이전 다음">
 ${prev?`<button type="button" class="prev" onclick="${prev}">${arrow('M20 12H5M11 5L4 12L11 19')}이전</button>`:'<span></span>'}
 <div class="at"><p><b>${at}</b>${of?`<small>${now} / ${of}</small>`:''}</p>${bars}</div>
 ${next||wait?`<button type="button" class="next" ${wait?'aria-disabled="true"':''} data-wait="${wait}" onclick="if(this.getAttribute('aria-disabled')==='true')stepWait(this);else{${next}}">${nextName}${arrow('M4 12H19M13 5L20 12L13 19')}</button>`:'<span></span>'}
 <em role="status"></em></nav>`
}
function stepWait(btn){
 const note=btn.closest('.stepBar').querySelector('em')
 note.textContent=btn.dataset.wait
 clearTimeout(stepWait.t)
 stepWait.t=setTimeout(()=>{note.textContent=''},3500)
}
// 맨 위 길잡이: 어느 화면에서나 같은 자리. now = 지금 있는 곳(0 내 색 찾기, 1 코디하기, 2 퍼스널 컬러 8가지)
function appMenu(now){
 const closet=!!document.getElementById('nav'),go=[closet?"location.href='personal-color.html'+(sexPicked?'?wear='+male:'')":'home()',closet?'goHome()':"location.href='color-play.html'+(wearKnown?'?wear='+wear:'')",'gallery()']
 document.querySelector('.appMenu').innerHTML=['내 색 찾기','코디하기','퍼스널 컬러 8가지'].map((n,i)=>`<button type="button" ${i===now?'aria-current="page"':''} onclick="${go[i]}">${n}</button>`).join('')
}
