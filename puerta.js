import{config}from'./config.js?v=9e885d2440';
const $=i=>document.getElementById(i),di=t=>{$('puerta-texto').textContent=t},V='https://www.gstatic.com/firebasejs/12.4.0/',MIA=new URL(import.meta.url).searchParams.get('v');
const lista=()=>typeof window.panel?.oir==='function',pon=async z=>{const s=document.createElement('script');s.textContent=await new Response(new Blob([Uint8Array.from(atob(z),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).json();if(!lista())document.body.append(s);if(!lista())throw Error('el navegador no ha aceptado el programa')};
const otra=async()=>{try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'}),v=r.ok?(await r.json()).v:null;if(!/^[0-9a-f]{10}$/.test(v)||v===MIA||Date.now()-sessionStorage.getItem('ida')<3e5)return;sessionStorage.setItem('ida',Date.now());location.replace(location.pathname+'?v='+v+'-'+Date.now().toString(36)+location.hash)}catch{}};
try{
const[{initializeApp},A,B]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-database.js')]);
B.forceWebSockets();
const app=initializeApp(config),a=A.getAuth(app),db=B.getDatabase(app);let negada=false,suelta=null,vez=0;a.languageCode='es';
$('entrar').onclick=async()=>{negada=false;$('entrar').disabled=true;try{const g=new A.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});await A.signInWithPopup(a,g)}catch(e){di(e?.code==='auth/popup-blocked'?'El navegador ha bloqueado la ventana de Google. Permítela y vuelve a tocar el botón.':'No se ha podido entrar. Vuelve a intentarlo.')}finally{$('entrar').disabled=false}};
A.onAuthStateChanged(a,u=>{suelta?.();suelta=null;const mia=++vez,yo=()=>mia===vez&&a.currentUser?.uid===u.uid;
if(!u){if(lista()){location.reload();return}$('entrar').hidden=false;if(!negada)di('Entra con tu cuenta de Google para ver los datos.');return}
$('entrar').hidden=true;di('Comprobando el permiso…');
const negado=()=>{if(!yo())return;negada=true;di('Esa cuenta no puede ver este panel.');A.signOut(a)},sigue=()=>{suelta=window.panel.oir(B,db,{di,negado,yo,fuera:()=>A.signOut(a)})};
if(lista()){sigue();return}
let puesto=false,rep=0;const deja=B.onValue(B.ref(db,'pagina_general/'+MIA),async s=>{const z=s.val()?.z;if(puesto||!yo())return;if(!z){di('El panel se está actualizando. Se abrirá solo en unos minutos.');otra();rep||=setInterval(otra,6e4);return}puesto=true;clearInterval(rep);rep=0;try{await pon(z);if(!yo())return;deja();sigue()}catch(e){puesto=false;console.error(e);di('No se ha podido cargar el panel. Recarga la página.');otra()}},negado);suelta=deja});
}catch(e){console.error(e);di('No se ha podido conectar. Comprueba la conexión y recarga la página.')}
