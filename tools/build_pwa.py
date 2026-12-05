"""Build the installable web app (PWA) into docs/ for GitHub Pages.

    python tools/build_pwa.py

docs/ gets index.html, manifest.webmanifest, sw.js, icons/ and .nojekyll.
"""
import hashlib, json, re
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parent.parent
out = root / "docs"
(out / "icons").mkdir(parents=True, exist_ok=True)

CREAM, PEACH, CORAL, INK = (253, 244, 235), (248, 212, 176), (255, 77, 45), (31, 27, 24)

# ---------- page ----------
src = (root / "src.html").read_text(encoding="utf-8")
corgi = (root / "corgi.json").read_text(encoding="utf-8")
assert src.count("__CORGI__") == 1 and src.count("__PLAN__") == 1
# the public app always ships the placeholder plan, never plan/personal.js
src = src.replace("__PLAN__", (root / "plan" / "sample.js").read_text(encoding="utf-8").strip())
html = src.replace("__CORGI__", corgi)
html, n = re.subn(r'<script type="application/json" id="claude-artifacts-manifest">.*?</script>\n?', '', html)
assert n == 1
head = '''<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#fdf4eb">
<meta name="description" content="A calm pomodoro timer and planner. Works offline; your data stays on your device.">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Focus Desk">
<script>window.FD_PWA=true;addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.__bip=e})</script>
'''
assert html.count("<title>Focus Desk</title>") == 1
html = html.replace("<title>Focus Desk</title>", "<title>Focus Desk</title>\n" + head)
sw_reg = "<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>\n</body>"
assert html.count("</body>") == 1
html = html.replace("</body>", sw_reg)
(out / "index.html").write_text(html, encoding="utf-8")

# ---------- icons ----------
def icon(size, maskable=False, rounded=True):
    S = size * 4  # supersample
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if maskable or not rounded:
        d.rectangle([0, 0, S, S], fill=CREAM)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=CREAM)
    scale = 0.62 if maskable else 0.78  # maskable keeps the mark in the safe zone
    r = S * scale / 2
    w = int(S * (0.075 if maskable else 0.095))
    c = S / 2
    box = [c - r + w / 2, c - r + w / 2, c + r - w / 2, c + r - w / 2]
    d.ellipse(box, outline=PEACH, width=w)
    d.arc(box, start=-90, end=150, fill=CORAL, width=w)
    # round caps
    import math
    rr = r - w  # PIL draws the stroke inward from the box edge
    for a in (-90, 150):
        x, y = c + rr * math.cos(math.radians(a)), c + rr * math.sin(math.radians(a))
        d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=CORAL)
    dot = S * 0.06
    d.ellipse([c - dot, c - dot, c + dot, c + dot], fill=INK)
    return im.resize((size, size), Image.LANCZOS)

icon(192).save(out / "icons/icon-192.png")
icon(512).save(out / "icons/icon-512.png")
icon(512, maskable=True).save(out / "icons/maskable-512.png")
icon(180, rounded=False).convert("RGB").save(out / "icons/apple-touch-icon.png")

# ---------- manifest ----------
manifest = {
    "name": "Focus Desk",
    "short_name": "Focus Desk",
    "description": "A calm pomodoro timer and planner. Works offline; your data stays on your device.",
    "start_url": "./",
    "scope": "./",
    "display": "standalone",
    "orientation": "any",
    "background_color": "#fdf4eb",
    "theme_color": "#fdf4eb",
    "icons": [
        {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
        {"src": "icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ],
}
(out / "manifest.webmanifest").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

# ---------- service worker ----------
ver = hashlib.sha1((html + json.dumps(manifest)).encode()).hexdigest()[:10]
sw = """const V='fd-%s',SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('/index.html'))){
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 if(u.origin===location.origin||/cdnjs\\.cloudflare\\.com|fonts\\.gstatic\\.com|fonts\\.googleapis\\.com/.test(u.host)){
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}))}
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs)if('focus' in c)return c.focus();return self.clients.openWindow('./')}))});
""" % ver
(out / "sw.js").write_text(sw, encoding="utf-8")
(out / ".nojekyll").write_text("", encoding="utf-8")
print("built docs/ version", ver)
