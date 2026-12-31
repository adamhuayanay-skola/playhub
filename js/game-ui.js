(function(){
  if (document.querySelector('.ph-home')) return;
  if (!document.getElementById('leave') && !document.getElementById('leaveBtn')) {
    var home=document.createElement('a'); home.className='ph-home'; home.href='../index.html'; home.textContent='← Katalog'; home.setAttribute('aria-label','Zpět do katalogu her'); document.body.appendChild(home);
  }
  if (!window.matchMedia || !window.matchMedia('(pointer:coarse)').matches) return;
  var pad=document.createElement('div'); pad.className='ph-touch'; pad.setAttribute('aria-label','Dotykové ovládání');
  [['ArrowUp','▲'],['ArrowLeft','◀'],['ArrowDown','▼'],['ArrowRight','▶'],['Space','AKCE']].forEach(function(item){
    var b=document.createElement('button'); b.type='button'; b.dataset.key=item[0]; b.textContent=item[1]; b.setAttribute('aria-label',item[0]==='Space'?'Akce / skok':item[0]);
    function send(type){var key=item[0]==='Space'?' ':item[0];var code=item[0]==='Space'?'Space':item[0];document.dispatchEvent(new KeyboardEvent(type,{key:key,code:code,bubbles:true,cancelable:true}));}
    b.addEventListener('pointerdown',function(e){e.preventDefault();b.setPointerCapture(e.pointerId);send('keydown');});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){b.addEventListener(t,function(){send('keyup');});});
    pad.appendChild(b);
  });
  document.body.appendChild(pad);
})();
