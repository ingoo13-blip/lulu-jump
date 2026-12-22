/* 처음 열 때 게임 전체를 저장해 두고, 그다음부터는 인터넷 없이도 열어요.
   파일을 고치면 VERSION을 바꿔야 새 버전이 내려가요. */
const VERSION='lulu3d-ec73d178f9';
const FILES=["./", "index.html", "three.min.js", "fonts.css", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/jua-58-400-normal.woff2", "fonts/jua-103-400-normal.woff2", "fonts/jua-106-400-normal.woff2", "fonts/jua-107-400-normal.woff2", "fonts/jua-109-400-normal.woff2", "fonts/jua-110-400-normal.woff2", "fonts/jua-111-400-normal.woff2", "fonts/jua-112-400-normal.woff2", "fonts/jua-113-400-normal.woff2", "fonts/jua-114-400-normal.woff2", "fonts/jua-115-400-normal.woff2", "fonts/jua-116-400-normal.woff2", "fonts/jua-117-400-normal.woff2", "fonts/jua-118-400-normal.woff2", "fonts/jua-119-400-normal.woff2", "fonts/jua-latin-400-normal.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lulu3d-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
