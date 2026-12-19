(function(){
  var REPO='BakuretsuBaka/Umami-3DS-Theme-Editor';
  function get(u){var k='rel:'+u,c;try{c=JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){}
    if(c&&Date.now()-c.t<6e5)return Promise.resolve(c.d);
    return fetch(u).then(function(r){return r.json()}).then(function(d){if(d&&d.assets)try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),d:d}))}catch(e){}return d})}
  var ua=navigator.userAgent, plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';
  var os=/Android/i.test(ua)?'':/Win/i.test(plat+ua)?'win':/Mac/i.test(plat+ua)?'mac':/Linux|X11/i.test(plat+ua)&&!/Android/i.test(ua)?'linux':'';
  var rec={win:'win-setup',mac:'mac-arm',linux:'linux-x64'}[os];
  if(/Android/i.test(ua))rec='android';
  function mark(id,cls){var el=document.querySelector('[data-id="'+id+'"]');if(el)el.classList.add(cls||'rec')}
  function macArch(){
    var gl,r='';try{gl=document.createElement('canvas').getContext('webgl');var x=gl&&gl.getExtension('WEBGL_debug_renderer_info');r=x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):''}catch(e){}
    if(/Apple M\d/i.test(r))return Promise.resolve('arm');
    if(/Intel|AMD|Radeon|NVIDIA|GeForce/i.test(r))return Promise.resolve('intel');
    if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues)
      return navigator.userAgentData.getHighEntropyValues(['architecture']).then(function(v){return v.architecture==='arm'?'arm':v.architecture==='x86'?'intel':''},function(){return ''});
    return Promise.resolve('');
  }
  if(os==='mac')macArch().then(function(a){
    if(a==='arm')mark('mac-arm');else if(a==='intel')mark('mac-intel');
    else{mark('mac-arm','rec2');mark('mac-intel','rec2')}
  });
  else if(rec)mark(rec);
  get('https://api.github.com/repos/'+REPO+'/releases/latest').then(function(rel){
    if(!rel||!rel.assets)return;
    document.querySelectorAll('[data-asset]').forEach(function(a){
      var re=new RegExp(a.dataset.asset),m=rel.assets.find(function(x){return re.test(x.name)});
      if(m)a.href=m.browser_download_url;
    });
    document.querySelectorAll('[data-version]').forEach(function(e){e.textContent=rel.tag_name});
  }).catch(function(){});
  get('https://api.github.com/repos/BakuretsuBaka/UmamiMobile/releases/latest').then(function(rel){
    if(!rel||!rel.assets)return;
    var m=rel.assets.find(function(x){return /\.apk$/.test(x.name)});
    var a=document.querySelector('[data-id="android"]');if(m&&a)a.href=m.browser_download_url;
  }).catch(function(){});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(e){io.observe(e)});
  var f=document.querySelector('.shot .frame');
  if(f&&matchMedia('(hover:hover)').matches)document.querySelector('.shot').addEventListener('mousemove',function(e){
    var b=this.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
    f.style.setProperty('--ry',(x*8)+'deg');f.style.setProperty('--rx',(4-y*6)+'deg');
  });
})();
