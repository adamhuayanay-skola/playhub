/* Shared visual effects: animated background, particles, shake, end panel */
var FX=(function(){
var t=0,p=[],k=0,label="",lt=0;
function bg(c,W,H,hue){
  t++;var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"hsl("+hue+",55%,14%)");g.addColorStop(1,"hsl("+(hue+40)+",60%,6%)");
  c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<45;i++){var z=1+i%3;c.fillStyle="rgba(255,255,255,"+(0.1*z)+")";c.fillRect((i*97)%W,(i*53+t*z*0.25)%H,z,z);}
  c.save();if(k>0.3){c.translate((Math.random()-.5)*k,(Math.random()-.5)*k);k*=0.85;}
}
function burst(x,y,col,n){for(var i=0;i<(n||14);i++){var a=Math.random()*6.28,v=1+Math.random()*4;p.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col});}}
function end(c,W,H){
  c.restore();
  p=p.filter(function(q){q.x+=q.vx;q.y+=q.vy;q.vy+=0.08;q.l-=0.025;if(q.l<=0)return false;c.globalAlpha=q.l;c.fillStyle=q.c;c.fillRect(q.x-2,q.y-2,4,4);return true;});
  c.globalAlpha=1;
  if(lt>0){lt--;c.globalAlpha=Math.min(1,lt/20);c.fillStyle="#fde047";c.font="900 24px system-ui";c.textAlign="center";c.fillText(label,W/2,90);c.globalAlpha=1;}
}
function panel(c,W,H,title,sub){
  c.fillStyle="rgba(2,6,23,.6)";c.fillRect(0,0,W,H);
  var w=Math.min(300,W-40),x=(W-w)/2,y=H/2-60;
  c.fillStyle="#111827";c.fillRect(x,y,w,120);c.strokeStyle="#22d3ee";c.lineWidth=3;c.strokeRect(x,y,w,120);
  c.textAlign="center";c.fillStyle="#fff";c.font="900 26px system-ui";c.fillText(title,W/2,y+50);
  c.fillStyle="#94a3b8";c.font="15px system-ui";c.fillText(sub,W/2,y+86);
}
return{bg:bg,burst:burst,end:end,panel:panel,shake:function(v){k=v;},say:function(s){label=s;lt=60;}};
})();
