/* 放在舊網址（GitHub Pages）：按「到雲端同步版」時，把這個瀏覽器裡的舊紀錄交給新網址。紀錄不放進網址。 */
(function(){
const NEW_URL='https://auto-b-quiz-sync.3pmfizz.workers.dev/', NEW_ORIGIN=new URL(NEW_URL).origin;
window.abqGoCloud=function(){
  const w=window.open(NEW_URL,'_blank'); if(!w){ location.href=NEW_URL; return; }
  window.addEventListener('message',ev=>{
    if(ev.origin!==NEW_ORIGIN||ev.source!==w||!ev.data||ev.data.type!=='abq-ready') return;
    let raw=null; try{ raw=localStorage.getItem('auto-b-quiz-v1'); }catch(e){}
    if(raw) w.postMessage({type:'abq-old',data:raw},NEW_ORIGIN);
  });
};
})();
/* 舊網址首頁最上面加一張入口卡；新網址不載入這個檔案 */
(function(){
  if (location.hostname.indexOf('github.io')<0) return;
  const _g=window.goHome;
  window.goHome=function(){
    _g();
    const c=document.createElement('div'); c.className='card';
    c.innerHTML='<h2>新版：雲端同步</h2><div class="muted small">用 email 和 PIN 登入，手機、電腦、任何瀏覽器都看得到同一份紀錄。按下面按鈕會開新版，登入後會把這個瀏覽器裡的舊紀錄一起帶過去（不會重複計算）。這個舊網址照常可以用。</div><div class="row" style="margin-top:12px"><button class="btn primary" onclick="abqGoCloud()">到雲端同步版</button></div>';
    const app=document.getElementById('app'); app.insertBefore(c, app.querySelector('.card'));
  };
})();
