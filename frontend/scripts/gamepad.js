// Gamepad navigation: D-pad/Left stick moves focus; A/Cross confirms; B/Circle back
const GP = { index: null, lastMove: 0 };
function findGamepad(){
  const gps = navigator.getGamepads ? navigator.getGamepads() : [];
  for (let i=0;i<gps.length;i++){ if(gps[i]){ GP.index=i; return gps[i]; } }
  GP.index=null; return null;
}
function axis(gp,i){ return gp.axes[i]||0; }
function btn(gp,i){ return (gp.buttons[i]&&gp.buttons[i].pressed); }
window.pollGamepad = function pollGamepad(on){
  const gp = findGamepad();
  if(!gp) return null;
  const now=performance.now();
  const move = (dir)=>{ if(now-GP.lastMove>180){ GP.lastMove=now; on(dir); } };
  if(btn(gp,14)||axis(gp,0)<-0.5) move('left');
  else if(btn(gp,15)||axis(gp,0)>0.5) move('right');
  else if(btn(gp,12)||axis(gp,1)<-0.5) move('up');
  else if(btn(gp,13)||axis(gp,1)>0.5) move('down');
  return { confirm: btn(gp,0), back: btn(gp,1) };
}
