// 휴대폰 뒤로가기를 누르면 앱 밖으로 나가지 않고 앞 단계로 간다.
window.KFTABack=(()=>{
 let list=[],cur=history.state?.kt??0,busy=false
 const api={home:()=>{}}
 const put=way=>{try{history[way]({kt:cur},'')}catch{}}
 put('replaceState')
 addEventListener('popstate',e=>{
  const k=e.state?.kt
  if(k==null)return
  const box=[...document.querySelectorAll('dialog[open]')].pop()
  if(box){box.close();if(k<cur)put('pushState');return}
  const same=k<cur&&list[k]&&list[k].key===list[cur]?.key
  cur=k
  if(same&&k>0){history.back();return}
  busy=true
  try{(list[k]?.open||api.home)()}finally{busy=false}
 })
 api.mark=(key,open)=>{
  const now=list[cur]
  if(!busy&&now&&now.key!==key&&list[cur-1]?.key!==key){cur++;list.length=cur;list[cur]={key,open};put('pushState')}
  else list[cur]={key,open}
 }
 // 새로고침했거나 다른 쪽에서 뒤로 돌아왔는지
 api.returned=()=>['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type)
 api.keep=(name,make)=>addEventListener('pagehide',()=>{try{const v=make();v?sessionStorage.setItem(name,JSON.stringify(v)):sessionStorage.removeItem(name)}catch{}})
 api.kept=name=>{try{return api.returned()?JSON.parse(sessionStorage.getItem(name)):null}catch{return null}}
 return api
})()
