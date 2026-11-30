let data;
fetch('data.json')
 .then(r=>r.json())
 .then(json=>{data=json;mostrar('historia');});

document.querySelectorAll('button').forEach(btn=>{
 btn.addEventListener('click',()=>mostrar(btn.dataset.section));
});

function mostrar(seccion){
 const cont=document.getElementById('contenido');
 if(seccion==='historia'){
   cont.innerHTML=`<div class="card"><h2>${data.historia.titulo}</h2><p>${data.historia.descripcion}</p></div>`;
   return;
 }
 const lista=data[seccion];
 cont.innerHTML=lista.map(x=>`<div class="card"><h3>${x.nombre}</h3><p>${x.descripcion}</p></div>`).join('');
}