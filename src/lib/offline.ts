export function canRegisterOffline(hostname: string, production: boolean, framed: boolean, search: string) {
 const host=hostname.toLowerCase();
 const platform=/\.(lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(host);
 const label=host.split('.')[0];
 const preview=platform&&(/^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(label)||/^project--.+-dev$/.test(label));
 const internal=['lovableproject.com','lovableproject-dev.com','beta.lovable.dev'].some(d=>host===d||host.endsWith(`.${d}`));
 return production&&!framed&&!preview&&!internal&&new URLSearchParams(search).get('sw')!=='off';
}
/** Only published, top-level pages can register the generated app-shell worker. */
export async function registerOffline() {
 if(!('serviceWorker' in navigator))return;
 const allowed=canRegisterOffline(location.hostname,import.meta.env.PROD,window.self!==window.top,location.search);
 if(!allowed){const registrations=await navigator.serviceWorker.getRegistrations();await Promise.all(registrations.filter(r=>[r.active,r.waiting,r.installing].some(w=>w&&new URL(w.scriptURL).pathname==='/sw.js')).map(r=>r.unregister()));return;}
 const registration=await navigator.serviceWorker.register('/sw.js');
 await navigator.serviceWorker.ready;
 // Warm only public static practice pages. Never cache accounts, Cloud requests or recordings.
 const cache=await caches.open('raag-pages');
 await Promise.allSettled(['/','/practice','/practice/listen-repeat','/practice/sargam','/practice/alankar','/practice/phrase','/practice/pakad-drill','/practice/alaap','/raags'].map(path=>cache.add(path)));
 void registration.update();
}
