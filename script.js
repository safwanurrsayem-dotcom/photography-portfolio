document.getElementById('year').textContent=new Date().getFullYear();
const buttons=document.querySelectorAll('.filters button'), figures=document.querySelectorAll('.gallery figure');
buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>x.classList.remove('active'));b.classList.add('active');figures.forEach(f=>f.hidden=b.dataset.filter!=='all'&&f.dataset.category!==b.dataset.filter)}));
const dlg=document.getElementById('viewer'), big=dlg.querySelector('img');
figures.forEach(f=>f.querySelector('img').addEventListener('click',()=>{big.src=f.querySelector('img').src;big.alt=f.querySelector('img').alt;dlg.showModal()}));
document.getElementById('close').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});