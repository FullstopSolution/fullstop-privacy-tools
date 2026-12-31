const input=document.querySelector('#value')
const out=document.querySelector('output')
const form=document.querySelector('form')
const saveLink=document.querySelector('#save')
let revision=0
function reset(){
  revision++
  out.replaceChildren()
  if(saveLink)saveLink.hidden=true
}
form.oninput=reset
document.querySelector('#generate').onclick=()=>{reset();out.textContent=password()}
form.onsubmit=async event=>{
  event.preventDefault()
  reset()
  const current=revision
  try{
    out.textContent=clean(input.value)
  }catch(error){out.textContent=error.message}
}
