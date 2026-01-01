/* ==========================
  Windows 13 Web OS - Full JS
========================== */

/* --- BOOT --- */
const bootBar = document.getElementById('bootBar');
bootBar.addEventListener('animationend', () => {
  const boot = document.getElementById('boot-screen');
  boot.style.transition = 'opacity 300ms';
  boot.style.opacity = '0';
  setTimeout(() => boot.remove(), 320);
  playStartup();
});

function playStartup() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(); 
    const g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = 520;
    g.gain.value = 0.0001;
    o.connect(g); g.connect(ctx.destination); o.start();
    g.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
    o.stop(ctx.currentTime + 0.9);
  } catch(e){}
}

/* --- CLOCK --- */
function updateClock(){
  document.getElementById('clock').innerText = new Date().toLocaleTimeString('uz-UZ',{hour:'2-digit',minute:'2-digit'});
}
setInterval(updateClock, 1000); updateClock();

/* --- START MENU --- */
const startBtn = document.getElementById('start-btn'),
      startMenu = document.getElementById('start-menu');
startBtn.onclick = () => startMenu.style.display = startMenu.style.display === 'block' ? 'none' : 'block';
document.addEventListener('click', e => { 
  if(!startMenu.contains(e.target) && !startBtn.contains(e.target)) startMenu.style.display='none'; 
});

/* --- DESKTOP ICONS --- */
const desktop = document.getElementById('desktop');
document.querySelectorAll('.desktop-icon').forEach(icon => {
  icon.addEventListener('dblclick', ()=> openWindow(icon.dataset.window));
  icon.addEventListener('dragstart', e => { 
    e.dataTransfer.setData('text/plain', icon.dataset.window); 
    icon.style.opacity = 0.6; 
  });
  icon.addEventListener('dragend', () => icon.style.opacity = 1);
});
desktop.addEventListener('dragover', e => e.preventDefault());
desktop.addEventListener('drop', e => {
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  const icon = document.querySelector(`.desktop-icon[data-window="${id}"]`);
  const rect = desktop.getBoundingClientRect();
  const x = e.clientX - rect.left - 44, y = e.clientY - rect.top - 44;
  icon.style.position='absolute'; icon.style.left = x+'px'; icon.style.top = y+'px';
});

/* --- OPEN WINDOW --- */
let z = 500;
function openWindow(id){
  const win = document.getElementById(id);
  if(!win) return;
  win.style.display='flex';
  if(!win.style.left) win.style.left = Math.max(24,(window.innerWidth-win.offsetWidth)/2 + (Math.random()*80-40))+'px';
  if(!win.style.top) win.style.top = Math.max(24,(window.innerHeight-win.offsetHeight)/2 + (Math.random()*80-40))+'px';
  bringToFront(win);
  startMenu.style.display='none';
}
function bringToFront(win){
  z++; win.style.zIndex = z;
  document.querySelectorAll('.task-app').forEach(t=> t.classList.toggle('active', t.dataset.window === win.id));
  document.querySelectorAll('.window').forEach(w=> w.classList.remove('active'));
  win.classList.add('active');
}
document.querySelectorAll('.task-app').forEach(t=>{
  t.addEventListener('click', ()=> {
    const win = document.getElementById(t.dataset.window);
    if(!win) return;
    if(win.style.display==='flex') { win.style.display='none'; t.classList.remove('active'); }
    else openWindow(t.dataset.window);
  });
});
document.querySelectorAll('.desktop-icon').forEach(t=>{
  t.addEventListener('click', ()=> openWindow(t.dataset.window));
});

/* --- WINDOW CONTROLS --- */
document.querySelectorAll('.win-btn').forEach(b=>{
  b.addEventListener('click', e=>{
    e.stopPropagation();
    const action = b.dataset.action;
    const win = b.closest('.window');
    if(action==='close'){ win.style.display='none'; return; }
    if(action==='min'){ win.style.display='none'; return; }
    if(action==='max'){
      if(!win.dataset.maxed){
        win.dataset.prev = JSON.stringify({left:win.style.left,top:win.style.top,width:win.style.width,height:win.style.height});
        win.style.left='10px'; win.style.top='10px';
        win.style.width=(window.innerWidth-20)+'px';
        win.style.height=(window.innerHeight-120)+'px';
        win.dataset.maxed='1';
      } else {
        const prev = JSON.parse(win.dataset.prev||'{}');
        win.style.left=prev.left||'80px'; win.style.top=prev.top||'80px';
        win.style.width=prev.width||'560px'; win.style.height=prev.height||'380px';
        delete win.dataset.maxed;
      }
      bringToFront(win); return;
    }
    if(action==='snap-left'){ win.style.left='8px'; win.style.top='8px'; win.style.width=(window.innerWidth/2 - 20)+'px'; win.style.height=(window.innerHeight - 140)+'px'; bringToFront(win); return; }
    if(action==='snap-right'){ win.style.left=(window.innerWidth/2 + 4)+'px'; win.style.top='8px'; win.style.width=(window.innerWidth/2 - 20)+'px'; win.style.height=(window.innerHeight - 140)+'px'; bringToFront(win); return; }
  });
});

/* --- DRAG WINDOWS --- */
document.querySelectorAll('.window-header').forEach(h=>{
  h.addEventListener('mousedown', e=>{
    const win = h.parentElement;
    bringToFront(win);
    const rect = win.getBoundingClientRect();
    const dx = e.clientX - rect.left, dy = e.clientY - rect.top;
    function onMove(ev){
      let nx = ev.clientX - dx, ny = ev.clientY - dy;
      nx = Math.max(6,Math.min(nx,window.innerWidth - win.offsetWidth - 6));
      ny = Math.max(6,Math.min(ny,window.innerHeight - win.offsetHeight - 86));
      win.style.left=nx+'px'; win.style.top=ny+'px';
    }
    function onUp(){ document.removeEventListener('mousemove',onMove); document.removeEventListener('mouseup',onUp);}
    document.addEventListener('mousemove',onMove); document.addEventListener('mouseup',onUp);
  });
  h.addEventListener('dblclick', ()=> h.querySelector('.win-btn[data-action="max"]').click());
});

/* --- RESIZER --- */
document.querySelectorAll('.resizer').forEach(r=>{
  r.addEventListener('mousedown', e=>{
    e.stopPropagation();
    const win = r.closest('.window');
    const startW = win.offsetWidth, startH = win.offsetHeight;
    const startX = e.clientX, startY = e.clientY;
    function onMove(ev){
      let nw = Math.max(300, startW + (ev.clientX - startX));
      let nh = Math.max(180, startH + (ev.clientY - startY));
      nw = Math.min(nw, window.innerWidth - 40);
      nh = Math.min(nh, window.innerHeight - 80);
      win.style.width=nw+'px'; win.style.height=nh+'px';
    }
    function onUp(){ document.removeEventListener('mousemove',onMove); document.removeEventListener('mouseup',onUp);}
    document.addEventListener('mousemove',onMove); document.addEventListener('mouseup',onUp);
  });
});

/* --- WALLPAPER --- */
document.getElementById('wallpaperUrl').addEventListener('change', e=>{
  const v = e.target.value.trim();
  if(v) desktop.style.backgroundImage = `url('${v}')`;
  localStorage.setItem('w13-wallpaper', v);
});
const savedWall = localStorage.getItem('w13-wallpaper');
if(savedWall){ document.getElementById('wallpaperUrl').value=savedWall; desktop.style.backgroundImage=`url('${savedWall}')`; }

/* --- THEME TOGGLE --- */
let dark=true;
document.getElementById('themeToggle').addEventListener('click', ()=>{
  dark=!dark;
  if(dark){
    document.documentElement.style.setProperty('--bg','#0f1720');
    document.documentElement.style.setProperty('--card','rgba(255,255,255,0.06)');
    document.documentElement.style.setProperty('--text','#e7eef8');
  } else {
    document.documentElement.style.setProperty('--bg','#f6f7fb');
    document.documentElement.style.setProperty('--card','rgba(2,6,23,0.04)');
    document.documentElement.style.setProperty('--text','#0b1220');
  }
  document.body.style.background=getComputedStyle(document.documentElement).getPropertyValue('--bg');
});

/* --- FILES --- */
function getFiles(){ return JSON.parse(localStorage.getItem('w13-files')||'[]'); }
function saveFiles(list){ localStorage.setItem('w13-files', JSON.stringify(list)); }
function renderFiles(){
  const list = getFiles(); const container = document.getElementById('fileList'); container.innerHTML='';
  list.forEach((f,i)=>{
    const el=document.createElement('div'); el.className='file';
    el.innerHTML=`<div class="name">${escapeHtml(f)}</div><div><button onclick="openFile(${i})">Och</button> <button onclick="renameFile(${i})">Tahrir</button> <button onclick="delFile(${i})">O'ch</button></div>`;
    container.appendChild(el);
  });
  updateBadge();
}
function createFile(name){ const nm=name||prompt('Fayl nomi:')||('Yangi fayl ' + (Date.now()%10000)); const arr=getFiles(); arr.push(nm); saveFiles(arr); renderFiles();}
function delFile(i){ const arr=getFiles(); arr.splice(i,1); saveFiles(arr); renderFiles();}
function renameFile(i){ const arr=getFiles(); const n=prompt('Yangi nom:',arr[i]); if(n){ arr[i]=n; saveFiles(arr); renderFiles(); } }
function openFile(i){ const arr=getFiles(); alert('Fayl ochildi: ' + arr[i]); }
function clearFiles(){ if(confirm('Haqiqatan ham hammasini o‘chirilsinmi?')){ saveFiles([]); renderFiles(); } }
function escapeHtml(s){ return s.replaceAll('<','&lt;').replaceAll('>','&gt;'); }
renderFiles();
function updateBadge(){ const n=getFiles().length; const badge=document.getElementById('filesBadge'); if(n>0){ badge.style.display='inline-block'; badge.innerText=n>99?'99+':n;} else badge.style.display='none';}

/* --- SAVE / LOAD LAYOUT --- */
function saveLayout(){ const layout={}; document.querySelectorAll('.window').forEach(w=>{ layout[w.id]={left:w.style.left,top:w.style.top,width:w.style.width,height:w.style.height,display:w.style.display||''};}); localStorage.setItem('w13-layout', JSON.stringify(layout)); }
function loadLayout(){ const layout=JSON.parse(localStorage.getItem('w13-layout')||'{}'); Object.keys(layout).forEach(id=>{ const w=document.getElementById(id); if(!w) return; const s=layout[id]; if(s.left) w.style.left=s.left; if(s.top) w.style.top=s.top; if(s.width) w.style.width=s.width; if(s.height) w.style.height=s.height; if(s.display) w.style.display=s.display;}); }
window.addEventListener('beforeunload', saveLayout); loadLayout();
// Wallpaper preview va qo‘llash
const wallpaperInput = document.getElementById('wallpaperInput');
const applyWallpaper = document.getElementById('applyWallpaper');
const wallpaperPreview = document.getElementById('wallpaperPreview');

// Preview yangilash
wallpaperInput.addEventListener('input', () => {
    const url = wallpaperInput.value.trim();
    wallpaperPreview.style.backgroundImage = url ? `url('${url}')` : 'none';
});

// Qo‘llash
applyWallpaper.addEventListener('click', () => {
    const url = wallpaperInput.value.trim();
    if(!url) return alert('Iltimos, URL kiriting.');
    document.getElementById('desktop').style.backgroundImage = `url('${url}')`;
    localStorage.setItem('w13-wallpaper', url);
});

// Saqlangan fonni yuklash
const savedWallpaper = localStorage.getItem('w13-wallpaper');
if(savedWallpaper){
    document.getElementById('desktop').style.backgroundImage = `url('${savedWallpaper}')`;
    wallpaperInput.value = savedWallpaper;
    wallpaperPreview.style.backgroundImage = `url('${savedWallpaper}')`;
}
