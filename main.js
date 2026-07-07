/* 简易贪吃蛇：HTML5 Canvas 实现 */
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const levelEl = document.getElementById('level');
const highscoreEl = document.getElementById('highscore');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const soundBtn = document.getElementById('soundBtn');
const overlay = document.getElementById('overlay');
const overlayScore = document.getElementById('overlay-score');
const overlayHighscore = document.getElementById('overlay-highscore');
const overlayRestart = document.getElementById('overlay-restart');
const toast = document.getElementById('toast');

const HS_KEY = 'snake_highscore_v1';
const SOUND_KEY = 'snake_sound_on_v1';
let highscore = parseInt(localStorage.getItem(HS_KEY)) || 0;
let soundEnabled = localStorage.getItem(SOUND_KEY) !== '0';
let audioCtx = null;

function ensureAudio(){
  if(!audioCtx){
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if(audioCtx.state === 'suspended') audioCtx.resume().catch(()=>{});
  return audioCtx;
}

function playBeep(freq=440, type='sine', duration=0.08, vol=0.08){
  if(!soundEnabled) return;
  const ctx = ensureAudio();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.value = vol;
  o.connect(g); g.connect(ctx.destination);
  o.start();
  const t = ctx.currentTime + duration;
  g.gain.setValueAtTime(vol, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
  o.stop(t + 0.03);
}

function playEatSound(){ playBeep(900,'sawtooth',0.06,0.12); }
function playDieSound(){ playBeep(120,'sine',0.45,0.18); }
function playLevelUpSound(){ playBeep(1200,'triangle',0.12,0.12); setTimeout(()=>playBeep(900,'sine',0.08,0.08), 80); }
function playClickSound(){ playBeep(520,'square',0.05,0.06); }

function updateSoundButton(){ if(!soundBtn) return; soundBtn.textContent = soundEnabled ? '🔊' : '🔇'; }
updateSoundButton();
if(soundBtn){
  soundBtn.addEventListener('click', ()=>{
    soundEnabled = !soundEnabled;
    try{ localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0'); }catch(e){}
    updateSoundButton();
    playClickSound();
  });
}

const TILE = 20;
const COLS = canvas.width / TILE;
const ROWS = canvas.height / TILE;

let snake, dir, queuedDir, food, score, timer, speed, paused, currentLevel;

function randCell(){
  return {
    x: Math.floor(Math.random()*COLS),
    y: Math.floor(Math.random()*ROWS)
  };
}

function reset(){
  snake = [{x:6,y:10},{x:5,y:10},{x:4,y:10}];
  dir = {x:1,y:0};
  queuedDir = null;
  food = randCell();
  score = 0;
  speed = 8; // 基础速度（ticks 每秒）
  paused = false;
  currentLevel = 1;
  clearInterval(timer);
  timer = setInterval(tick, 1000/ speed);
  hideOverlay();
  updateHUD();
}

function start(){ reset(); }

function updateHUD(){
  scoreEl.textContent = score;
  const level = Math.floor(score / 50) + 1;
  levelEl.textContent = level;
  highscoreEl.textContent = highscore;
  if(level !== currentLevel){
    currentLevel = level;
    // 每升一级加速一点
    setSpeed(8 + (currentLevel - 1));
    showLevelToast(currentLevel);
    playLevelUpSound();
  }
}

function setSpeed(newSpeed){
  speed = newSpeed;
  clearInterval(timer);
  timer = setInterval(tick, 1000/ speed);
}

function tick(){
  if(paused) return;

  if(queuedDir){
    // 应用缓冲方向，避免瞬间反向导致穿墙
    if(!(queuedDir.x === -dir.x && queuedDir.y === -dir.y)){
      dir = queuedDir;
    }
    queuedDir = null;
  }

  const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};

  // 边界碰撞
  if(head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS){
    gameOver(); return;
  }
  // 自己碰到自己
  if(snake.some(s=>s.x===head.x && s.y===head.y)){ gameOver(); return; }

  snake.unshift(head);

  // 吃到食物
  if(head.x===food.x && head.y===food.y){
    score += 10;
    food = placeFood();
    updateHUD();
    playEatSound();
  } else {
    snake.pop();
  }

  draw();
}

function placeFood(){
  let f;
  do{ f = randCell(); }
  while(snake.some(s=>s.x===f.x && s.y===f.y));
  return f;
}

function draw(){
  // 背景
  ctx.fillStyle = '#000';
  ctx.fillRect(0,0,canvas.width,canvas.height);

  // 食物
  ctx.fillStyle = '#ff6b6b';
  ctx.fillRect(food.x * TILE + 2, food.y * TILE + 2, TILE-4, TILE-4);

  // 蛇
  ctx.fillStyle = '#6ee7b7';
  for(let i=0;i<snake.length;i++){
    const s = snake[i];
    ctx.fillRect(s.x * TILE + 1, s.y * TILE + 1, TILE-2, TILE-2);
  }
}

function gameOver(){
  clearInterval(timer);
  paused = true;
  pauseBtn.textContent = '继续';
  // 更新并保存高分
  if(score > highscore){
    highscore = score;
    try{ localStorage.setItem(HS_KEY, String(highscore)); }catch(e){}
  }
  // 始终显示友好的重试提示文本
  overlay.querySelector('#overlay-title').textContent = '啊哦~再来一次吧';
  overlayScore.textContent = score;
  overlayHighscore.textContent = highscore;
  showOverlay();
  playDieSound();
}

window.addEventListener('keydown', e=>{
  const key = e.key;
  if(key === 'ArrowUp' || key === 'w' || key === 'W'){ queuedDir = {x:0,y:-1}; }
  if(key === 'ArrowDown' || key === 's' || key === 'S'){ queuedDir = {x:0,y:1}; }
  if(key === 'ArrowLeft' || key === 'a' || key === 'A'){ queuedDir = {x:-1,y:0}; }
  if(key === 'ArrowRight' || key === 'd' || key === 'D'){ queuedDir = {x:1,y:0}; }
  if(key === ' '){ togglePause(); }
});

startBtn.addEventListener('click', ()=>{ playClickSound(); reset(); });
pauseBtn.addEventListener('click', ()=>{ playClickSound(); togglePause(); });
overlayRestart.addEventListener('click', ()=>{ playClickSound(); reset(); });

function showOverlay(){
  overlay.classList.remove('hidden');
}
function hideOverlay(){
  overlay.classList.add('hidden');
}

function togglePause(){
  paused = !paused;
  pauseBtn.textContent = paused ? '继续' : '暂停';
}

function showLevelToast(level){
  if(!toast) return;
  toast.textContent = `第 ${level} 关`;
  toast.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>{ toast.classList.add('hidden'); }, 1200);
}

// 自动初始化
reset();
