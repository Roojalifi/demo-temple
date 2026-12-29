// Contenido tomado de temple.com.ar el 29/12/2026. Los colores son de la propuesta.
const BIRRAS = [
  {n:"Wolf IPA", t:"Cítrica, frutal y con mucho lúpulo. Equilibra aroma, sabor y amargor.", tags:["Cítrica","Frutal","Lupulada"], fondo:"#d31367", tinta:"#fff", birra:"#f39a12"},
  {n:"Wolf Ártica", t:"El lúpulo de la Wolf con la frescura de una lager. Nació en TEMPLE-LAB.", tags:["Fresca","Lupulada"], fondo:"#a9e0f2", tinta:"#17090f", birra:"#f3b32c"},
  {n:"Flow APA", t:"Dorada y ligera, con notas a limón y pomelo. Va perfecto con el after.", tags:["Ligera","Cítrica","Poco amarga"], fondo:"#0a6b61", tinta:"#fff", birra:"#f6b01e"},
  {n:"Honey", t:"Con miel orgánica del Delta del Paraná. Dulce, suave y casi sin amargor.", tags:["Dulce","Suave"], fondo:"#ffd02e", tinta:"#17090f", birra:"#d9780c"},
  {n:"Scottish", t:"Cobriza, maltosa y elegante. Para bajar un cambio.", tags:["Maltosa","Suave"], fondo:"#ffb3cb", tinta:"#17090f", birra:"#8c3210"},
  {n:"Neipa", t:"Muy lupulada, frutal y sedosa, con un aroma intenso.", tags:["Frutal","Sedosa","Lupulada"], fondo:"#ff6b1a", tinta:"#17090f", birra:"#ffc13d"},
  {n:"Black Soul Stout", t:"Oscura y con cuerpo, con aroma a chocolate y café.", tags:["Chocolate","Café"], fondo:"#67cdbb", tinta:"#17090f", birra:"#210c05"},
  {n:"Indie Golden", t:"Refrescante, dorada y muy fácil de tomar.", tags:["Refrescante","Poco amarga"], fondo:"#2447d6", tinta:"#fff", birra:"#ffc933"},
  {n:"Wolf IPA sin alcohol", t:"El sabor y el aroma de la IPA, sin alcohol.", tags:["Sin alcohol","Lupulada"], fondo:"#ffffff", tinta:"#17090f", birra:"#f0a01c"}
];
const COMIDA = [
  {n:"House Special", p:19500, t:"180 g de carne, mimolette, confitura de cebolla y panceta, alioli y sriracha casera.", g:["Carne","Pica un poco"]},
  {n:"Bronx", p:19500, t:"180 g de carne, mimolette, cebolla morada, pickles, mostaza casera y salsa Temple.", g:["Carne"]},
  {n:"Mila Session", p:23800, t:"Milanesa de bife de chorizo en pebete, con mayonesa ahumada.", g:["Carne"]},
  {n:"Bondiolita Costanera", p:18500, t:"Bondiola a la plancha, alioli de limón, chucrut y pickles en baguetín.", g:["Carne"]},
  {n:"Temple Club", p:17000, t:"Pollo desmenuzado, honey mustard, sriracha y panceta crispy en pan shokupan.", g:["Pollo","Pica un poco"]},
  {n:"Pollo Frito", p:17000, t:"Marinado en soja y jengibre, con lechuga, cebolla morada y ranch.", g:["Pollo"]},
  {n:"Crispy Chicken", p:15000, t:"Bocados crocantes con sweet chili, ranch y barbacoa casera.", g:["Pollo","Para compartir"]},
  {n:"Papas de la Crew", p:14000, t:"Papas crinkle con mimolette y ciboulette.", g:["Para compartir"]},
  {n:"Veggie Crunch", p:16500, t:"Medallón vegetariano con coleslaw, en pan de hamburguesa.", g:["Veggie"]}
];
const BARES = [
  ["TEMPLE-LAB","Gorriti 4346","CABA"],["Soho","Costa Rica 4699","CABA"],["Casa Temple","Costa Rica 4677","CABA"],["Hollywood","Honduras 5602","CABA"],["Recoleta","Vicente López 2102","CABA"],["Puerto Madero","Juana Manuela Gorriti 867","CABA"],["Monroe","Av. Monroe 1845","CABA"],["Barrio Chino","Echeverría 1664","CABA"],["Club Temple","Av. Corrientes 1660, local 8","CABA"],["Caminito","Magallanes 855","CABA"],
  ["Maschwitz","Mendoza 1731, Ingeniero Maschwitz","Buenos Aires"],["Rosario","Alvear 122, Rosario","Interior"],["Córdoba","Belgrano 838, Córdoba","Interior"],["Salta","Av. Belgrano 213, Salta","Interior"],["Santiago del Estero","Av. Roca Sur 861, Santiago del Estero","Interior"],["Bariloche","Carlos Bustos, San Carlos de Bariloche","Interior"],["Comodoro Rivadavia","Rawson 666, Comodoro Rivadavia","Interior"],["Río Gallegos","9 de Julio 102, Río Gallegos","Interior"]
];
const PLANES = ["After","Cita","Cumple","Juntada","Picada con el perro"];
const PREGUNTAS = [
  ["¿Hace falta reservar?","No, podés venir directo. Conviene reservar si son muchos o festejan algo."],
  ["¿Y si llego tarde?","Hay 15 minutos de tolerancia. Si venís más tarde, avisale al bar."],
  ["¿Puedo ir con mi perro o gato?","Sí, los bares son pet friendly."],
  ["¿Hay opciones veggie o sin TACC?","Sí, aunque varían según el bar. Se preparan en cocinas compartidas, así que puede haber contaminación cruzada."]
];
