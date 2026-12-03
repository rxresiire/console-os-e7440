// Reserved for overlay routing (setup, settings, power)
window.showOverlay = function(html){ const o=document.getElementById('overlay'); o.innerHTML='<div class="panel">'+html+'</div>'; o.classList.remove('hidden'); };
window.hideOverlay = function(){ const o=document.getElementById('overlay'); o.classList.add('hidden'); o.innerHTML=''; };
