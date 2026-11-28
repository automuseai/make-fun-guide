// AURIX demo front-end state (localStorage only — no backend yet)
var TASKS = [
  { id: 'register', label: 'Register an account', pts: 100 },
  { id: 'follow_x', label: 'Follow @aurixexchange on X', pts: 50 },
  { id: 'join_tg', label: 'Join the Telegram community', pts: 50 },
  { id: 'repost', label: 'Repost the airdrop announcement', pts: 75 },
  { id: 'daily', label: 'Daily check-in', pts: 10 },
  { id: 'refer', label: 'Per friend who registers with your code', pts: 100 }
];
var KEY = 'aurix_demo_v1';
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } }
function save(s){ localStorage.setItem(KEY, JSON.stringify(s)); }
var state = load();
if (typeof state.points !== 'number') state.points = 0;
if (!state.done) state.done = {};
if (!state.code) state.code = null;

function render(){
  document.getElementById('points').textContent = state.points.toLocaleString('en-US');
  document.getElementById('statUsers').textContent = state.registered ? '1' : '0';
  var list = document.getElementById('taskList');
  list.innerHTML = '';
  TASKS.forEach(function(t){
    var done = !!state.done[t.id];
    var row = document.createElement('div');
    row.className = 'task' + (done ? ' done' : '');
    row.innerHTML = '<div><b>' + t.label + '</b></div><div class="pts">+' + t.pts + '</div>';
    var b = document.createElement('button');
    b.className = 'btn ghost'; b.textContent = done ? 'Done' : 'Complete';
    b.disabled = done || (t.id === 'register') || (t.id === 'refer');
    if (t.id === 'register') { b.textContent = state.registered ? 'Done' : 'Use the form'; b.disabled = true; }
    if (t.id === 'refer') { b.textContent = 'Auto'; b.disabled = true; }
    b.addEventListener('click', function(){
      state.done[t.id] = true; state.points += t.pts; save(state); render();
    });
    row.appendChild(b);
    list.appendChild(row);
  });
  var ref = document.getElementById('myRef');
  ref.value = state.code ? (location.origin + location.pathname + '?ref=' + state.code) : 'Register first to get your link';
}
document.getElementById('btnRegister').addEventListener('click', function(){
  var email = document.getElementById('email').value.trim();
  var msg = document.getElementById('regMsg');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = 'Please enter a valid email address.'; return; }
  if (state.registered) { msg.textContent = 'This browser is already registered (demo stores one account locally).'; return; }
  state.registered = true; state.email = email;
  state.code = 'AURIX-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  state.done['register'] = true; state.points += 100;
  var refUsed = document.getElementById('refcode').value.trim();
  if (refUsed) { state.points += 25; msg.textContent = 'Registered with referral code ' + refUsed + ' — bonus +25 pts applied (demo).'; }
  else { msg.textContent = 'Registered! +100 points credited (demo).'; }
  save(state); render();
});
document.getElementById('btnCopy').addEventListener('click', function(){
  var ref = document.getElementById('myRef');
  ref.select(); document.execCommand('copy');
});
render();
