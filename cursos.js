'use strict';
const root = document.querySelector('#catalogo,#curso,#editor');
const $ = selector => root.querySelector(selector);
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const valid = id => /^[\w-]{11}$/.test(id || '');
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const options = list => list.map((v,i)=>`<option value="${i}">${esc(v)}</option>`).join('');
const link = i => 'curso.html?id='+(i+1);
let courses, videos;

async function start(){
  [courses,videos] = await Promise.all(['cursos','videos'].map(async name=>{
    const response = await fetch(name+'.json',{cache:'no-cache'});
    if(!response.ok) throw Error(name);
    return response.json();
  }));
  courses.forEach((c,i)=>{
    c.id=i;
    c.clases.push(...(videos[i+1]?.extras||[]));
    c.count=c.clases.filter((_,j)=>valid(videos[i+1]?.[j+1])).length;
    c.status=!c.count?'Próximamente':c.count===c.clases.length?'Completo':'En desarrollo';
  });
  if(root.id==='catalogo') catalog();
  if(root.id==='curso') viewer();
  if(root.id==='editor') editor();
}

function catalog(){
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry])=>{
      document.body.classList.toggle("en-cursos",entry.isIntersecting);
    }).observe(document.querySelector("#cursos"));
  }
  const areas=[...new Set(courses.map(c=>c.area))];
  const main=courses.find(c=>c.count)||courses[0];
  const cover=c=>`<div class="cover" style="--tone:${(167+c.id*37)%360}">
    <small>PA / ${String(c.id+1).padStart(2,'0')}</small>
    <i aria-hidden="true" class="fa-solid fa-${esc(c.icono)}"></i>
    <span>${c.status}</span></div>`;
  root.innerHTML=`<div class="feature"><div>
    <small>CURSO DESTACADO · ${main.status}</small>
    <h3>${esc(main.titulo)}</h3>
    <p>${esc(main.descripcion || 'Conoce los fundamentos de la gestión empresarial. El temario se publicará próximamente.')}</p>
    <a class="action" href="${link(main.id)}">Ver curso →</a></div>${cover(main)}</div>
    <div class="filters">
    <input type="search" aria-label="Buscar cursos" placeholder="Buscar por materia…">
    <select aria-label="Área"><option value="">Todas las áreas</option>${options(areas)}</select>
    <select aria-label="Disponibilidad" id="status"><option value="">Todos los estados</option><option>Próximamente</option><option>En desarrollo</option><option>Completo</option></select>
    </div><p role="status"></p><div id="rows"></div>
    <a class="back" href="#inicio">↑ Volver arriba</a>`;
  function filter(){
    const term=fold($('input').value), area=$('select').value, status=$('#status').value;
    let total=0;
    $('#rows').innerHTML=areas.map((a,n)=>{
      const items=courses.filter(c=>c.area===a && (!area||areas[area]===a) &&
        (!status||c.status===status) && fold(c.titulo+' '+a).includes(term));
      total+=items.length;
      if(!items.length)return '';
      return `<div class="shelf"><div class="rowhead"><h3>${esc(a)}</h3>
        <button aria-label="Anterior en ${esc(a)}">‹</button><button aria-label="Siguiente en ${esc(a)}">›</button></div>
        <div class="rail">${items.map(c=>`<a href="${link(c.id)}">${cover(c)}
        <strong>${esc(c.titulo)}</strong><small>${c.clases.length?c.count+' de '+c.clases.length+' clases disponibles':'Temario pendiente'}</small></a>`).join('')}</div></div>`;
    }).join('');
    $('[role=status]').textContent=total?total+(total===1?' curso':' cursos'):'Sin resultados. Prueba con otra materia o cambia los filtros.';
    root.querySelectorAll('.rail').forEach(rail=>{
      const buttons=rail.previousElementSibling.querySelectorAll('button');
      buttons.forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*rail.clientWidth,behavior:'smooth'}));
      rail.onscroll=()=>sync(rail,buttons);
      sync(rail,buttons);
    });
  }
  function sync(r,b){
    const max=r.scrollWidth-r.clientWidth;
    b[0].disabled=r.scrollLeft<2;
    b[1].disabled=r.scrollLeft>=max-2;
    b.forEach(el=>el.hidden=max<2);
  }
  root.oninput=filter;
  window.addEventListener('resize',()=>root.querySelectorAll('.rail').forEach(r=>sync(r,r.previousElementSibling.querySelectorAll('button'))));
  filter();
}

function viewer(){
  const id=Number(new URLSearchParams(location.search).get('id'));
  const c=courses[id-1];
  if(!c){root.textContent='Curso no encontrado.';return}
  document.title=c.titulo+' | Profe Admin';
  const available=c.clases.map((_,j)=>j+1).filter(n=>valid(videos[id]?.[n]));
  root.innerHTML=`<h1>${esc(c.titulo)}</h1><p>${esc(c.descripcion)}</p>
    <div class="lesson"><div id="screen"></div><aside><h2>Temario · ${c.count}/${c.clases.length}</h2>
    ${c.clases.map((t,j)=>`<button ${available.includes(j+1)?'':'disabled'}>${j+1}. ${esc(t)}<small>${available.includes(j+1)?'Reproducir':'Próximamente'}</small></button>`).join('')||'Temario pendiente de publicación.'}</aside></div>`;
  const screen=$('#screen');
  if(!available.length){screen.innerHTML='<div class="soon">Próximamente<br><small>Las clases aparecerán aquí a medida que se publiquen.</small></div>';return}
  const key='profeadmin-'+id;
  function play(n){
    const k=available.indexOf(n);
    screen.innerHTML=`<iframe title="${esc(c.clases[n-1])}" src="https://www.youtube-nocookie.com/embed/${videos[id][n]}" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>
      <h2>${n}. ${esc(c.clases[n-1])}</h2><button ${k?'':'disabled'}>← Anterior</button> <button ${k===available.length-1?'disabled':''}>Siguiente →</button>`;
    screen.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>play(available[k+(i?1:-1)]));
    root.querySelectorAll('aside button').forEach((b,i)=>{
      b.setAttribute('aria-current',String(i+1===n));
      b.onclick=()=>{play(i+1);screen.scrollIntoView({block:'start'})};
    });
    try{localStorage.setItem(key,n)}catch{}
  }
  let last;
  try{last=Number(localStorage.getItem(key))}catch{}
  play(available.includes(last)?last:available[0]);
}

function editor(){
  root.innerHTML=`<h1>Editar clases</h1>
    <p>Sube el video a YouTube como público o no listado y permite su inserción. Selecciona la clase y pega el enlace. Puedes guardar varios cambios antes de descargar.</p>
    <label>Curso<select>${options(courses.map(c=>c.titulo))}</select></label>
    <label>Clase<select id="lesson"></select></label>
    <details><summary>Añadir una clase al final del temario</summary>
    <label>Título<input id="title" maxlength="180"></label><button id="add">Añadir clase</button></details>
    <label>Enlace de YouTube<input type="url" placeholder="https://youtu.be/…"></label>
    <button id="save">Guardar en borrador</button> <button id="remove">Quitar video</button>
    <p role="status"></p><button id="export">Descargar videos.json</button>
    <p>El borrador se pierde al recargar. Para publicar, reemplaza videos.json en la raíz del repositorio de GitHub con el archivo descargado y confirma el cambio. Solo quienes tienen acceso de escritura pueden publicarlo.</p>`;
  const course=$('select'), lesson=$('#lesson'), input=$('input[type=url]'), message=$('[role=status]');
  const id=()=>course.selectedIndex+1, num=()=>lesson.selectedIndex+1;
  function load(){
    const v=videos[id()]?.[num()];
    input.value=v?'https://youtu.be/'+v:'';
    $('#save').disabled=input.disabled=!num();
    $('#remove').disabled=!v;
    message.textContent=num()?'':'Añade la primera clase con su título.';
  }
  course.onchange=()=>{lesson.innerHTML=options(courses[id()-1].clases);load()};
  lesson.onchange=load;
  course.onchange();
  $('#add').onclick=()=>{
    const name=$('#title').value.trim();
    if(!name){message.textContent='Escribe el título de la clase.';return}
    videos[id()]??={};
    (videos[id()].extras??=[]).push(name);
    courses[id()-1].clases.push(name);
    course.onchange();
    lesson.selectedIndex=lesson.options.length-1;
    load();
    $('#title').value='';
    message.textContent='Clase añadida al borrador. Puedes guardar su enlace ahora.';
  };
  function change(v){
    videos[id()]??={};
    if(v)videos[id()][num()]=v;
    else delete videos[id()][num()];
    load();
    message.textContent='Borrador actualizado. Descarga el archivo para conservarlo.';
  }
  $('#save').onclick=()=>{
    try{
      const u=new URL(input.value.trim()),host=u.hostname.replace(/^(www|m|music)\./,'');
      const parts=u.pathname.split('/');
      const v=host==='youtu.be'?parts[1]:host==='youtube.com'?
        (parts[1]==='watch'?u.searchParams.get('v'):['embed','shorts','live'].includes(parts[1])?parts[2]:null):null;
      if(valid(v)){change(v);return}
    }catch{}
    message.textContent='Revisa el enlace de YouTube.';
  };
  $('#remove').onclick=()=>change(null);
  $('#export').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(videos,null,2)],{type:'application/json'}));
    a.download='videos.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
}
start().catch(error=>{console.error(error);root.textContent='No se pudieron cargar los cursos. Recarga la página para volver a intentarlo.'});
