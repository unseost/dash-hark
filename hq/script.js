(function(){
  var c=document.getElementById('clock'),d=document.getElementById('date');
  var W=['일','월','화','수','목','금','토'];
  function p(n){return (n<10?'0':'')+n}
  function tick(){
    var t=new Date();
    c.textContent=p(t.getHours())+':'+p(t.getMinutes())+':'+p(t.getSeconds());
    d.textContent=t.getFullYear()+'년 '+(t.getMonth()+1)+'월 '+t.getDate()+'일 ('+W[t.getDay()]+')';
  }
  tick();setInterval(tick,1000);
  // seamless ticker loop
  var tk=document.getElementById('tk');
  if(tk){tk.innerHTML+=tk.innerHTML;}
})();
