const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const titles={dashboard:"Resumen",inbox:"Bandeja de entrada",content:"Contenido y publicaciones",videos:"Estudio de videos",weekly:"Programa semanal",calendar:"Calendario editorial",sources:"Fuentes y suscripciones",accounts:"Canales conectados",users:"Usuarios y permisos",settings:"Configuración IA"};
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
function go(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#crumb").textContent=titles[view]||"Resumen";$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
function modal(title,text){$("#modalTitle").textContent=title;$("#modalText").textContent=text;$("#modal").classList.add("open")}
$("#closeModal").addEventListener("click",()=>$("#modal").classList.remove("open"));$("#modalOk").addEventListener("click",()=>$("#modal").classList.remove("open"));
const mailData=[
{sender:"Mike Holcomb · Guarding Gears",subject:"Hack or Bad Update? Down Is Still Down.",detail:"Noticias OT/ICS, incidentes y novedades industriales"},
{sender:"SecurityWeek",subject:"Industrial cybersecurity weekly briefing",detail:"Vulnerabilidades y alertas del sector"},
{sender:"Industria Noticias",subject:"Automatización y energía: resumen semanal",detail:"Actualidad de minería, energía y tecnología"},
{sender:"OT Cyber Brief",subject:"New advisories and threat intelligence",detail:"Boletín de seguridad operacional"}];
$$(".mail-row").forEach(b=>b.addEventListener("click",()=>{$$(".mail-row").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");const m=mailData[+b.dataset.mail];$(".mail-detail h2").textContent=m.subject;$(".mail-sender").textContent="De: "+m.sender;$(".mail-intro").textContent=m.detail;$("#mailDetail").dataset.selected=b.dataset.mail;}));
$("#mailSearch").addEventListener("input",e=>{$$(".mail-row").forEach((r,i)=>r.style.display=(mailData[i].sender+" "+mailData[i].subject).toLowerCase().includes(e.target.value.toLowerCase())?"flex":"none")});
$("#mailFilter").addEventListener("change",e=>toast("Filtro aplicado: "+e.target.options[e.target.selectedIndex].text));
$("#processMail").addEventListener("click",()=>{toast("Análisis de demostración completado · no se llamó a una IA externa");go("content")});
$("#markRead").addEventListener("click",()=>toast("Correo marcado como revisado en esta demostración"));
$("#simulateMail").addEventListener("click",()=>toast("Recepción simulada. La casilla aún no está conectada."));
$("#newDraft").addEventListener("click",()=>modal("Nuevo borrador","En la versión funcional se abrirá un editor para redactar, asignar una fuente, elegir canal y guardar el contenido."));
$("#newVideo").addEventListener("click",()=>modal("Crear video","Selecciona el origen, formato, guion, voz y plantilla. La generación real se incorporará tras validar herramientas y costos."));
$$("[data-create]").forEach(b=>b.addEventListener("click",()=>modal(b.dataset.create==="newsletter"?"Video desde newsletter · 60 segundos":"Clip de noticia · 30 segundos","Se creará un proyecto de video de prueba. La composición y locución todavía no están conectadas.")));
$$(".approve-post").forEach(b=>b.addEventListener("click",()=>{const card=b.closest(".post-card");card.dataset.status="approved";$(".status",card).textContent="Aprobado";$(".status",card).className="status status-approved";b.textContent="Aprobado";b.disabled=true;toast("Contenido aprobado en la demostración");}));
$$(".edit-post").forEach(b=>b.addEventListener("click",()=>modal("Editar publicación","El editor de texto y la gestión de versiones se implementarán en la siguiente etapa.")));
$$(".tab").forEach(b=>b.addEventListener("click",()=>{$$(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");const f=b.dataset.filter;$$(".post-card").forEach(c=>c.style.display=f==="all"||c.dataset.status===f?"block":"none")}));
["addSource","addUser","addCalendar","buildWeekly","saveWeekly"].forEach(id=>$("#"+id)?.addEventListener("click",()=>toast("Acción registrada solo en la maqueta; falta implementar persistencia.")));
$("#prevMonth").addEventListener("click",()=>toast("Navegación de calendario de demostración"));
$("#nextMonth").addEventListener("click",()=>toast("Navegación de calendario de demostración"));
function drawCalendar(){const g=$("#calendarGrid");const days=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];g.innerHTML=days.map(d=>'<div class="calendar-cell head">'+d+'</div>').join("");const events={3:["LinkedIn · OT/ICS",""],5:["Clip · Instagram","instagram-bg"],8:["LinkedIn · Industria",""],11:["Reel · Facebook","instagram-bg"],18:["Resumen semanal","youtube-bg"],22:["LinkedIn · Análisis",""]};for(let i=1;i<=31;i++){const ev=events[i];g.insertAdjacentHTML("beforeend",'<div class="calendar-cell"><span class="day">'+i+'</span>'+(ev?'<span class="event-pill '+ev[1]+'">'+ev[0]+'</span>':"")+"</div>")}}drawCalendar();
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("open")});
