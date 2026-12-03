const tiles = Array.from(document.querySelectorAll('.tile'));
let idx = 0;
function focusTile(i){ idx=(i+tiles.length)%tiles.length; tiles[idx].focus(); play('move'); }
function play(name){ try{ const a=new Audio('sounds/'+name+'.wav'); a.volume=.35; a.play().catch(()=>{});}catch(e){} }
function launch(app){ play('confirm'); console.log('launch',app); }
function tick(){
  const r = window.pollGamepad && window.pollGamepad((dir)=>{
    if(dir==='left') focusTile(idx-1);
    if(dir==='right') focusTile(idx+1);
  });
  if(r && r.confirm){ launch(tiles[idx].dataset.app); }
  requestAnimationFrame(tick);
}
window.addEventListener('load',()=>{
  setTimeout(()=>{ document.getElementById('splash').classList.add('hidden'); document.getElementById('app').classList.remove('hidden'); focusTile(0); },2600);
  tick();
});
document.addEventListener('keydown',(e)=>{
  if(e.key==='ArrowRight') focusTile(idx+1);
  if(e.key==='ArrowLeft') focusTile(idx-1);
  if(e.key==='Enter') launch(tiles[idx].dataset.app);
});
