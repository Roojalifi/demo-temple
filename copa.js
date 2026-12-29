// Copa 3D: vidrio, birra que sube, espuma, burbujas y gotas de frío. Todo generado por código.
function estudio(r){
  const T=THREE;
  const e=new T.Scene(), caja=new T.BoxGeometry(), panel=(c,k,p,q)=>{const m=new T.Mesh(caja,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(...p);m.scale.set(...q);e.add(m);};
  panel("#fff",.45,[0,0,0],[20,20,20]);panel("#fff",9,[-7,2,3],[.1,9,2]);panel("#fff",6,[7,3,2],[.1,7,1.4]);panel("#fff",5,[0,9,0],[6,.1,6]);
  const pm=new T.PMREMGenerator(r); return pm.fromScene(e,.02).texture;
}
function crearCopa(canvas){
  const T=THREE, quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true}); r.setPixelRatio(Math.min(devicePixelRatio,1.75)); r.toneMapping=T.LinearToneMapping; r.toneMappingExposure=1;
  const s=new T.Scene(), cam=new T.PerspectiveCamera(26,1,.1,60), g=new T.Group(); s.add(g);
  s.environment=estudio(r); const sol=new T.DirectionalLight("#fff",2); sol.position.set(-3,6,6); s.add(sol);
  const pts=[[.6,.13],[.72,.5],[.95,.9],[1.35,1.15],[1.75,1.18],[2.2,1.06],[2.65,.94],[3.0,.93],[3.35,.99]];
  const curva=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[1],p[0],0))), muestras=curva.getPoints(120);
  const R=y=>{for(let i=1;i<muestras.length;i++) if(muestras[i].y>=y){const a=muestras[i-1],b=muestras[i];return a.x+(b.x-a.x)*(y-a.y)/((b.y-a.y)||1);}return muestras.at(-1).x;};
  const h=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x);};
  const vidrio=new T.MeshPhysicalMaterial({color:"#fff",roughness:.03,transparent:true,opacity:.09,side:T.DoubleSide,depthWrite:false,clearcoat:.6,envMapIntensity:.8});
  const perfil=[[0,0],[.86,0],[.88,.05],[.5,.1],[.16,.18],[.11,.35],[.12,.52]].map(p=>new T.Vector2(...p)).concat(muestras.map(m=>new T.Vector2(m.x,m.y)));
  const cuerpo=new T.Mesh(new T.LatheGeometry(perfil,96),vidrio); cuerpo.renderOrder=5; g.add(cuerpo);
  const borde=new T.Mesh(new T.TorusGeometry(.99,.022,10,96).rotateX(Math.PI/2),new T.MeshPhysicalMaterial({color:"#fff",roughness:.05,transparent:true,opacity:.6})); borde.position.y=3.35; borde.renderOrder=6; g.add(borde);
  const mBirra=new T.MeshPhysicalMaterial({color:"#f39a12",emissive:"#f39a12",emissiveIntensity:.38,roughness:.25,clearcoat:.35,envMapIntensity:.3}), mEsp=new T.MeshStandardMaterial({color:"#fff7e4",roughness:.95,emissive:"#fff1d2",emissiveIntensity:.1,envMapIntensity:.7});
  const birra=new T.Mesh(new T.BufferGeometry(),mBirra), espuma=new T.Mesh(new T.BufferGeometry(),mEsp); g.add(birra,espuma);
  function llenar(n,f){ birra.geometry.dispose(); espuma.geometry.dispose(); const a=[new T.Vector2(0,.68)]; for(let i=0;i<=36;i++){const y=.68+(n-.68)*i/36;a.push(new T.Vector2(R(y)*.955,y));} a.push(new T.Vector2(0,n)); birra.geometry=new T.LatheGeometry(a,72);
    const b=[]; for(let i=0;i<=14;i++){const y=n+f*i/14;b.push(new T.Vector2(R(Math.min(y,3.35))*.957,y));} for(let i=1;i<=14;i++){const k=1-i/14;b.push(new T.Vector2(R(Math.min(n+f,3.35))*.957*k,n+f+.17*Math.sqrt(1-k*k)));}
    const q=new T.LatheGeometry(b,72),p=q.attributes.position; for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i); if(y>n+f*.98) p.setY(i,y+.03*Math.sin(x*7+1)*Math.cos(z*6)); } q.computeVertexNormals(); espuma.geometry=q; }
  // Marca impresa en el vidrio
  const c=document.createElement("canvas"); c.width=1024;c.height=256; const x=c.getContext("2d"), marca=new T.CanvasTexture(c); marca.colorSpace=T.SRGBColorSpace; marca.anisotropy=8;
  const letra=()=>{x.clearRect(0,0,1024,256);x.fillStyle="#fff";x.font="800 178px Outfit, sans-serif";x.textAlign="center";x.textBaseline="middle";[..."TEMPLE"].forEach((l,i)=>x.fillText(l,112+i*160,132));marca.needsUpdate=true;}; letra(); document.fonts?.load("800 178px Outfit").then(letra);
  const tira=[]; for(let i=0;i<=10;i++){const y=1.5+.44*i/10;tira.push(new T.Vector2(R(y)+.012,y));}
  const impresa=new T.Mesh(new T.LatheGeometry(tira,40,-.72,1.44),new T.MeshBasicMaterial({map:marca,transparent:true,side:T.DoubleSide,depthWrite:false,toneMapped:false})); impresa.renderOrder=7; g.add(impresa);
  const inst=(n,geo,m,o)=>{const k=new T.InstancedMesh(geo,m,n);k.renderOrder=o;k.frustumCulled=false;g.add(k);return k;}, o=new T.Object3D();
  const NB=90, burb=inst(NB,new T.SphereGeometry(.022,8,6),new T.MeshBasicMaterial({color:"#fff3cf",transparent:true,opacity:.75}),4);
  const NG=190, gotas=inst(NG,new T.SphereGeometry(.03,10,8),new T.MeshPhysicalMaterial({color:"#fff",roughness:.02,transparent:true,opacity:.5,clearcoat:1}),8);
  for(let i=0;i<NG;i++){const y=.95+h(i,1)*1.95,a=h(i,2)*6.283,q=R(y)+.008;o.position.set(Math.sin(a)*q,y,Math.cos(a)*q);o.rotation.set(0,a,0);const k=.3+h(i,3)**3*1.5;o.scale.set(k,k*1.25,k*.5);if(Math.abs(((a+3.1416)%6.2832)-3.1416)<.75&&y>1.45&&y<2)o.scale.setScalar(0);o.updateMatrix();gotas.setMatrixAt(i,o.matrix);}
  let nivel=.75, inicio=0, giro=0, vel=0, toca=false, px; const meta=new T.Color("#f39a12");
  canvas.onpointerdown=v=>{toca=true;px=v.clientX;canvas.setPointerCapture(v.pointerId);}; canvas.onpointermove=v=>{if(toca){vel=(v.clientX-px)*.009;giro+=vel;px=v.clientX;}}; canvas.onpointerup=canvas.onpointercancel=()=>toca=false;
  let antes=0, listo=-1;
  function cuadro(ms){ requestAnimationFrame(cuadro); const w=canvas.clientWidth,H=canvas.clientHeight,b=canvas.getBoundingClientRect(); if(!w||!H||b.bottom<0||b.top>innerHeight) return;
    const t=ms/1000,dt=Math.min(.04,t-antes); antes=t; const z=r.getSize(new T.Vector2()); if(z.x!==w||z.y!==H){r.setSize(w,H,false);cam.aspect=w/H;cam.updateProjectionMatrix();const d=Math.max(4.25,2.9/cam.aspect)/2/Math.tan(cam.fov*Math.PI/360);cam.position.set(0,.55+d*.12,d);cam.lookAt(0,0,0);}
    if(!inicio) inicio=t; const p=quieto?1:Math.min(1,(t-inicio)/1.7), k=1-(1-p)**3; if(listo!==p){nivel=.75+k*2;llenar(nivel,.03+.6*k);listo=p;}
    mBirra.color.copy(meta); mBirra.emissive.copy(meta);
    if(!quieto||p!==cuadro.p){for(let i=0;i<NB;i++){const y=.8+((h(i,4)+t*(.05+h(i,5)*.12))%1)*(nivel-.8),a=h(i,6)*6.283+Math.sin(t*2+i)*.02,q=R(y)*.965;o.position.set(Math.sin(a)*q,y,Math.cos(a)*q);o.rotation.set(0,0,0);o.scale.setScalar(.4+h(i,7)*.8);o.updateMatrix();burb.setMatrixAt(i,o.matrix);}burb.instanceMatrix.needsUpdate=true;cuadro.p=p;}
    if(!toca){vel*=Math.exp(-dt*3);giro+=vel;giro+=(Math.round(giro/6.2832)*6.2832-giro)*(1-Math.exp(-dt*.9));}
    g.rotation.y=giro+(quieto?0:Math.sin(t*.7)*.3); g.rotation.z=quieto?-.05:-.05+Math.sin(t*.9)*.025; g.position.y=-1.78+(quieto?0:Math.sin(t*1.2)*.04); r.render(s,cam); }
  requestAnimationFrame(cuadro);
  return color=>{meta.set(color);inicio=0;listo=-1;};
}
