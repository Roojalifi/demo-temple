{
const $=s=>document.querySelector(s), plata=n=>"$"+n.toLocaleString("es-AR"), local=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const chips=(el,lista,activo,fn)=>{const pinta=()=>el.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===activo));el.innerHTML=lista.map(x=>`<button type="button">${x}</button>`).join("");el.onclick=e=>{const b=e.target.closest("button");if(b){activo=b.textContent;pinta();fn(activo);}};pinta();};
let servir=()=>{}; try{servir=crearCopa($("#copa"));}catch(e){console.error(e);}

let birra=BIRRAS[0], plan=PLANES[0], personas=4;
$("#canillas").innerHTML=BIRRAS.map((b,i)=>`<button type="button" data-b="${i}" style="--b:${b.birra}"><i aria-hidden="true"></i>${b.n}</button>`).join("");
function elegir(i){birra=BIRRAS[i];const s=$("#birras").style;s.setProperty("--fondo",birra.fondo);s.setProperty("--txt",birra.tinta);$("#bNombre").textContent=birra.n;$("#bTexto").textContent=birra.t;$("#bTags").innerHTML=birra.tags.map(t=>`<li>${t}</li>`).join("");document.querySelectorAll("[data-b]").forEach((b,j)=>b.setAttribute("aria-pressed",i===j));servir(birra.birra);ticket();}
$("#canillas").onclick=e=>{const b=e.target.closest("[data-b]");if(b)elegir(+b.dataset.b);};

$("#bar").innerHTML=BARES.map(b=>`<option>${b[0]}</option>`).join(""); $("#bar").value="Soho";
$("#hora").innerHTML=["17:00","18:00","19:00","20:00","21:00","22:00","23:00"].map(h=>`<option>${h}</option>`).join(""); $("#hora").value="20:00";
$("#dia").min=$("#dia").value=local(new Date());
const cuando=()=>{const v=$("#dia").value;if(!v)return"Elegí un día";const [a,m,d]=v.split("-").map(Number);return new Intl.DateTimeFormat("es-AR",{weekday:"long",day:"numeric",month:"long"}).format(new Date(a,m-1,d))+", "+$("#hora").value;};
function ticket(){$("#tPlan").textContent=plan;$("#tBar").textContent=$("#bar").value;$("#tCuando").textContent=cuando();$("#tCuantos").textContent=personas+(personas===1?" persona":" personas");$("#tBirra").textContent=birra.n;$("#personas").textContent=personas;}
chips($("#cPlanes"),PLANES,plan,p=>{plan=p;ticket();});
$("#fPlan").addEventListener("input",ticket);
$(".paso").onclick=e=>{const b=e.target.closest("[data-p]");if(b){personas=Math.max(1,Math.min(30,personas+ +b.dataset.p));ticket();}};
$("#fPlan").onsubmit=e=>{e.preventDefault();$("#txt").textContent=`Hola, Temple. Quiero reservar en ${$("#bar").value}.\n\nPlan: ${plan}\nCuándo: ${cuando()}\nCuántos: ${personas}\nPrimera ronda: ${birra.n}`;$("#mensaje").showModal();};
$("#cerrar").onclick=()=>$("#mensaje").close();

const carta=f=>$("#carta").innerHTML=COMIDA.filter(c=>f==="Todo"||c.g.includes(f)).map(c=>`<li><h3>${c.n}</h3><b>${plata(c.p)}</b><p>${c.t}</p></li>`).join("");
chips($("#filtros"),["Todo","Carne","Pollo","Veggie","Para compartir","Pica un poco"],"Todo",carta); carta("Todo");

let zona="Todos", todos=false; const norma=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function bares(){const q=norma($("#busca").value.trim()),l=BARES.filter(b=>(zona==="Todos"||b[2]===zona)&&norma(b.join(" ")).includes(q));
  const corta=!todos&&!q&&zona==="Todos";$("#mas").hidden=!corta;$("#lista").innerHTML=(corta?l.slice(0,6):l).map(b=>`<li><div style="display:block;margin:0"><h3>${b[0]}</h3><p>${b[1]}</p></div><div><a href="#plan" data-bar="${b[0]}">Reservar acá</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Temple Bar "+b[1]+(b[2]==="CABA"?", Buenos Aires":""))}">Cómo llegar</a></div></li>`).join("");$("#nada").hidden=!!l.length;}
chips($("#zonas"),["Todos","CABA","Buenos Aires","Interior"],zona,z=>{zona=z;bares();}); $("#busca").oninput=bares; $("#mas").onclick=()=>{todos=true;bares();$("#lista li:nth-child(7) a").focus();}; bares();
$("#lista").onclick=e=>{const a=e.target.closest("[data-bar]");if(a){$("#bar").value=a.dataset.bar;ticket();}};
$("#faq").innerHTML=PREGUNTAS.map(p=>`<details><summary>${p[0]}</summary><p>${p[1]}</p></details>`).join("");
elegir(0);

let mayor=false; try{mayor=localStorage.getItem("mayor")==="si";}catch{}
const edad=$("#edad"); edad.oncancel=e=>e.preventDefault(); if(!mayor) edad.showModal();
$("#si").onclick=()=>{try{localStorage.setItem("mayor","si");}catch{} edad.close();};
$("#no").onclick=()=>{$("#hEdad").textContent="Te esperamos más adelante";$("#tEdad").textContent="Este sitio es solo para mayores de 18.";edad.querySelector(".dos").hidden=true;};
}
