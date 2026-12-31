/* Shared fixes for all games: same speed on every display, fit to screen, touch controls */
(function(){
var raf=window.requestAnimationFrame.bind(window),STEP=1000/60,q=[],last=0,acc=0,on=false,id=0;
function tick(t){
  if(!last)last=t-STEP;
  acc+=Math.min(t-last,100);last=t;
  var n=0;
  while(acc>=STEP-1&&n<3&&q.length){var c=q;q=[];acc-=STEP;n++;c.forEach(function(f){try{f(t)}catch(e){setTimeout(function(){throw e})}});}
  if(n===3)acc=0;
  if(q.length)raf(tick);else{on=false;last=0;acc=0;}
}
window.requestAnimationFrame=function(f){q.push(f);if(!on){on=true;raf(tick);}return ++id;};

var page=location.pathname.split("/").pop().replace(".html","");
var css="canvas{max-width:96vw!important;max-height:calc(100vh - 140px)!important;max-height:calc(100dvh - 140px)!important;touch-action:none}button{touch-action:manipulation}";
if(/^(tetris|frogger|2048|asteroids|snake)$/.test(page))css+="body{touch-action:none;overscroll-behavior:none}";
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);

function key(type,code){document.dispatchEvent(new KeyboardEvent(type,{code:code,key:code,bubbles:true}));}
function press(code){key("keydown",code);key("keyup",code);}
addEventListener("DOMContentLoaded",function(){
  window.focus();
  if(page==="minesweeper"){
    var st=document.createElement("style");st.textContent=".cell{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}";document.head.appendChild(st);
    var tm,px,py,touch=false,swallow=false,stop=function(){clearTimeout(tm);};
    document.addEventListener("pointerdown",function(e){
      touch=e.pointerType!=="mouse";swallow=false;var c=e.target.closest(".cell");if(!touch||!c)return;
      px=e.clientX;py=e.clientY;
      tm=setTimeout(function(){swallow=true;c.dispatchEvent(new MouseEvent("contextmenu",{bubbles:true,cancelable:true}));if(navigator.vibrate)navigator.vibrate(30);},400);
    },true);
    document.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-px)+Math.abs(e.clientY-py)>12)stop();},true);
    document.addEventListener("pointerup",stop,true);document.addEventListener("pointercancel",stop,true);
    document.addEventListener("contextmenu",function(e){if(touch&&e.isTrusted){e.preventDefault();e.stopPropagation();}},true);
    document.addEventListener("click",function(e){if(swallow){swallow=false;e.preventDefault();e.stopPropagation();}},true);
    var mh=document.querySelector(".hint");if(mh)mh.textContent+=" · mobil: podrž políčko = vlajka";
  }
  var cv=document.querySelector("canvas");if(!cv)return;
  var sx,sy,lx,t0,moved,held;
  if(page==="snake"){
    cv.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY;});
    cv.addEventListener("pointermove",function(e){
      if(sx==null)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
      press(Math.abs(dx)>Math.abs(dy)?(dx>0?"ArrowRight":"ArrowLeft"):(dy>0?"ArrowDown":"ArrowUp"));sx=e.clientX;sy=e.clientY;
    });
    addEventListener("pointerup",function(){sx=null;});addEventListener("pointercancel",function(){sx=null;});
  }
  if(page==="tetris"){
    cv.addEventListener("pointerdown",function(e){sx=lx=e.clientX;sy=e.clientY;t0=Date.now();moved=false;});
    cv.addEventListener("pointermove",function(e){
      if(sx==null)return;
      while(Math.abs(e.clientX-lx)>=28){var d=e.clientX>lx?1:-1;press(d>0?"ArrowRight":"ArrowLeft");lx+=28*d;moved=true;}
    });
    cv.addEventListener("pointerup",function(e){
      if(sx==null)return;var dy=e.clientY-sy;
      if(dy>60&&Date.now()-t0<350)press("Space");
      else if(!moved&&Math.abs(dy)<20)press(typeof run!=="undefined"&&!run?"Space":"ArrowUp");
      sx=null;
    });
    var h=document.querySelector(".hint");if(h)h.textContent+=" · mobil: ťukni = otoč, táhni = posun, švihni dolů = shoď";
  }
  if(page==="frogger"){
    cv.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY;});
    cv.addEventListener("pointerup",function(e){
      var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
      press(Math.abs(dx)>Math.abs(dy)?(dx>0?"ArrowRight":"ArrowLeft"):(dy>0?"ArrowDown":"ArrowUp"));
    });
  }
  if(page==="asteroids"){
    var up=function(){if(held){key("keyup",held);held=null;}};
    cv.addEventListener("pointerdown",function(e){
      if(e.pointerType==="mouse")return;var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
      up();held=x<0.33?"ArrowLeft":x>0.67?"ArrowRight":"ArrowUp";key("keydown",held);
    });
    addEventListener("pointerup",up);addEventListener("pointercancel",up);
  }
});
})();
