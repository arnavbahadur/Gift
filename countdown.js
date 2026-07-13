const btn=document.getElementById('openBtn');
function targetDate(){
 const now=new Date();
 let y=now.getFullYear();
 let t=new Date(y,6,21,0,0,0);
 if(now>t){t=new Date(y+1,6,21,0,0,0);}
 return t;
}
let target=targetDate();
function tick(){
 const now=new Date();
 let diff=target-now;
 if(diff<=0){
 document.getElementById('d').textContent=0;
 document.getElementById('h').textContent=0;
 document.getElementById('m').textContent=0;
 document.getElementById('s').textContent=0;
 btn.disabled=false;
 btn.onclick=()=>location.href='welcome.html';
 return;
 }
 const d=Math.floor(diff/86400000);diff%=86400000;
 const h=Math.floor(diff/3600000);diff%=3600000;
 const m=Math.floor(diff/60000);diff%=60000;
 const s=Math.floor(diff/1000);
 dEl.textContent=d;hEl.textContent=h;mEl.textContent=m;sEl.textContent=s;
}
const dEl=document.getElementById('d'),hEl=document.getElementById('h'),mEl=document.getElementById('m'),sEl=document.getElementById('s');
tick();setInterval(tick,1000);






// const btn = document.getElementById('openBtn');

// // Enable button immediately
// btn.disabled = false;

// // Optional: Show all zeros
// document.getElementById('d').textContent = 0;
// document.getElementById('h').textContent = 0;
// document.getElementById('m').textContent = 0;
// document.getElementById('s').textContent = 0;

// // Go to your website when clicked
// btn.onclick = () => {
//     location.href = "welcome.html";
// };