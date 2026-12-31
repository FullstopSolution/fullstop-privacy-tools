function clean(value){
  const url=new URL(value)
  if(!['https:','http:'].includes(url.protocol)||url.username||url.password)throw Error('Use a web address without credentials.')
  for(const key of [...url.searchParams.keys()]){
    if(/^(utm_.*|fbclid|gclid|msclkid)$/i.test(key))url.searchParams.delete(key)
  }
  return url.href
}
function password(){
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
  return Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>chars[x&63]).join('')
}
