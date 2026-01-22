window.onload=()=>document.getElementById("preloader")?.remove();

const counters=document.querySelectorAll('.count');
counters.forEach(counter=>{
 let update=()=>{
  let target=+counter.dataset.target;
  let c=+counter.innerText;
  let inc=target/100;
  if(c<target){
   counter.innerText=Math.ceil(c+inc);
   setTimeout(update,40);
  }
 }
 update();
});
