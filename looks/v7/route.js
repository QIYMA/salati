const query=()=>new URLSearchParams(location.search)
const onWorlds=()=>query().get('look')==='10'&&query().get('view')!=='crystal'
const worlds=onWorlds()
const link=document.createElement('link')
link.rel='stylesheet'
link.href=worlds?'./v7/worlds.css':"/salati/assets/index-DOk4vQJl.css"
document.head.append(link)
if(worlds){
 document.title='صلاتي · عوالم اليوم'
 document.body.innerHTML="<main id=\"world\"></main><header><button id=\"brand\" aria-label=\"تجربة الشعارات\"></button><nav><button id=\"prev\" aria-label=\"اليوم السابق\">❯</button><button id=\"choose\"></button><button id=\"next\" aria-label=\"اليوم التالي\">❮</button></nav><div id=\"tools\"><button id=\"galleryNav\" aria-label=\"معرض الهويات\" title=\"معرض الهويات\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><path d=\"M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z\"/></svg></button><button id=\"logos\" aria-label=\"خيارات الشعار\"></button></div></header>\n<div id=\"title\" aria-live=\"polite\"><h1></h1><div id=\"desc\"></div></div>\n<footer><div id=\"row\"></div><div id=\"bar\"><span id=\"score\"></span><button id=\"primary\"></button><button id=\"reset\">إعادة اليوم</button></div></footer><dialog></dialog>"
 const script=document.createElement('script')
 script.src='./v7/worlds.js'
 document.body.append(script)
}else{
 const synchronize=()=>{
   if(onWorlds()!==worlds)location.reload()
   const compare=document.getElementById('returnWorlds')
   if(compare)compare.hidden=query().get('look')!=='10'
 }
 for(const fn of ['pushState','replaceState']){
 const native=history[fn]
 history[fn]=function(...args){
 const url=args[2]?new URL(args[2],location.href):null
 if(url&&url.searchParams.get('look')!=='10'&&url.searchParams.get('view')==='crystal'){url.searchParams.delete('view');args[2]=url.href}
 const result=native.apply(this,args)
 queueMicrotask(synchronize)
 return result
 }
 }
 addEventListener('popstate',synchronize)
 const old=query().get('view')==='crystal'
 await import("/salati/assets/index-CWcwwIsE.js")
 if(old&&query().get('look')==='10'){
 const a=document.createElement('a')
 a.id='returnWorlds';a.href='?look=10';a.textContent='عوالم صلاتي'
 a.style.cssText='position:fixed;top:calc(env(safe-area-inset-top) + 46px);left:50%;transform:translateX(-50%);background:#103739;color:#fff5db;padding:5px 10px;border-radius:22px;font:13px sans-serif;z-index:10;text-decoration:none'
 document.body.append(a)
 }
}