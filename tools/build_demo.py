"""Builds both demos from index.html, so a demo always runs the app's own code.
python3 tools/build_demo.py OUT_DIR  ->  OUT_DIR/web.html (with the tuning panel) and OUT_DIR/mobile.html
Needs playwright for the small texture pictures. Nothing is read from or sent to the real Sheet."""
import sys,json,re,base64,pathlib
D=pathlib.Path(__file__).parent;out=pathlib.Path(sys.argv[1]);out.mkdir(exist_ok=True)
src=(D.parent/'index.html').read_text('utf8');ver=re.search(r'class="ver">(v[\d.]+)<',src)[1]
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
def sub(s,p,b):
    s,n=re.subn(p,lambda m:b,s,flags=re.S);assert n==1,(n,p);return s
SHIM='''var MEM={};function ld(k,d){return k in MEM?MEM[k]:d}
function sv(k,v){MEM[k]=v}
function ago(day,h,m){var d=new Date();d.setDate(d.getDate()-day);d.setHours(h,m,0,0);return d.toISOString()}
function row(day,h,m,tags,text){return {at:ago(day,h,m),tags:tags,text:text,v:2}}
MEM.dl_cfg={url:'demo',key:'demo'};MEM.dl_thermal=%s;
MEM.dl_cache=[row(0,10,40,'vrg','render xong cảnh P9, gửi file cho khách'),row(0,9,15,'vrg,ae','chỉnh timing comp P10'),
row(1,16,5,'packaging','dựng lon nước ngọt, test ánh sáng'),row(1,11,30,'packaging,quote','gửi báo giá mockup bao bì cho khách'),
row(2,15,0,'web','sửa menu Dear Diary trên web'),row(2,10,10,'merino','dựng hộp kem v1.6 https://example.com/tub')];
'''
API='''var DB=ld('dl_cache',[]).slice();function api(method,b){return new Promise(function(ok){setTimeout(function(){if(method==='GET'){ok(DB.map(function(r){return Object.assign({},r)}));return}
 if(b.action==='tags'){DB.forEach(function(r){if(r.at===b.at&&r.text===b.text)r.tags=b.tags.join(',')})}else DB.unshift({at:new Date().toISOString(),tags:b.tags.join(','),text:b.text,v:2});ok({ok:true})},250)})}
function load()'''
def base(thermal,label):
    s=sub(src,r"function ld\(k,d\).*?\nfunction sv\(k,v\).*?\n",SHIM%thermal)
    s=sub(s,r"function api\(method,body\).*?function load\(\)",API)
    s=sub(s,r"var DEF_URL='[^']*'","var DEF_URL=''")
    s=sub(s,r"if\('serviceWorker' in navigator\)[^\n]*\n","")
    s=sub(s,r"(?:<link rel=\"(?:manifest|apple-touch-icon|icon)\"[^>]*>\s*)+","")
    return rep(s,'class="ver">'+ver+'<','class="ver">'+label+'<')
def thumbs():
    from playwright.sync_api import sync_playwright
    h=rep(src,"render();if(S.cfg)flush().then(load);","window.T=[th,TH,thInit,txPal,thDraw,THTEX];S.thermal=true;")
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':480,'height':270})
        g.route('**/*',lambda r:r.fulfill(body=h,content_type='text/html') if r.request.url=='http://app.test/' else r.abort());g.goto('http://app.test/')
        # each texture on its own colours; the others on a dark blue to orange set
        g.evaluate('T[2]()');g.wait_for_function('T[0].lg')
        return g.evaluate("""()=>{var [th,TH,init,pal,draw,X]=T,o={},bad=0;var c=document.createElement('canvas');c.width=132;c.height=74;init();Object.keys(X).forEach(k=>{TH.tsel=k;TH.tex=k;TH.cyc='off';TH.pi=TH.pals.findIndex(p=>p.name==='Refracted glass');th.ci=TH.pi;pal();th.ph=k==='glow'?.1:k==='ghost'?.0875:.6;th.old=null;draw(true);if(!th.lg&&(k==='glow'||k==='ghost'))bad=1;c.getContext('2d').drawImage(th.gl.canvas,0,0,132,74);o[k]=c.toDataURL('image/jpeg',.7)});return o}""")
TITLE=r"<title>.*?</title>"
w=base('true',ver+' demo');w=sub(w,TITLE,'<title>Dear Diary demo Thermal</title>')
w=rep(w,'</style></head><body>',(D/'panel.css').read_text('utf8')+'</style></head><body>\n<div class="demo">demo · sample data</div>')
# the panel's settings are kept in this browser
w=rep(w,"(function(){var c=ld('dl_tex',null);if(c){TH.tsel=c.tsel;TH.rot=c.rot;if(c.gr>=0)TH.gr=c.gr;if(c.pc>=0)TH.pc=c.pc;if(c.ts>=5)TH.tsec=c.ts;if(c.cs>=5)TH.sec=c.cs}})();","""TH.v=11;var THDEF=JSON.stringify(TH);
(function(){var c=null,o=JSON.parse(THDEF);try{c=JSON.parse(localStorage.getItem('dl_thcfg'))}catch(e){}if(!c||!c.pals||!c.pals.length)return;
 /* settings saved before v1.20: keep them, add what is new */
 if(!(c.v>=8)){c.ts=c.ts||{};c.ts.glass=(c.ts.glass||1)*2;if(c.sc&&c.sc.glow===.65)c.sc.glow=.55;c.dots=true;c.v=8;o.pals.forEach(function(p){if(!c.pals.some(function(x){return x.name===p.name}))c.pals.push(p)})}
 if(!(c.v>=9)){if(c.sc)c.sc.glow=1;c.v=9}
 if(!(c.v>=10)){if(c.ps)delete c.ps.flare;c.pals=c.pals.filter(function(p){return !/^(Prism light|Film flare|Vice City postcard blue 2)$/.test(p.name)});o.pals.forEach(function(p){if(!c.pals.some(function(x){return x.name===p.name}))c.pals.push(p)});c.v=10}
 if(!(c.v>=11)){o.pals.forEach(function(p){if(p.name==='Ghost trail'&&!c.pals.some(function(x){return x.name===p.name}))c.pals.push(p)});if(c.sc&&!c.sc.ghost)c.sc.ghost=.64;c.v=11}
 Object.keys(c).forEach(function(k){TH[k]=c[k]});['ts','sc','ps','rt','rv'].forEach(function(k){TH[k]=TH[k]||{}})})();""")
w=rep(w,"function thSave(){sv('dl_tex',{tsel:TH.tsel,rot:TH.rot,gr:TH.gr,pc:TH.pc,ts:TH.tsec,cs:TH.sec})}","function thSave(){try{localStorage.setItem('dl_thcfg',JSON.stringify(TH))}catch(e){}}")
w=rep(w,'/* glowing dot grid:',(D/'panel.js').read_text('utf8').replace('/*THUMBS*/{}',json.dumps(thumbs()))+'/* glowing dot grid:')
(out/'web.html').write_text(w,'utf8')
m=base('false',ver+' (m) demo');m=rep(m,'</style></head>','html{scrollbar-width:none}html::-webkit-scrollbar{display:none}</style></head>')
(out/'mobile.html').write_text('''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Dear Diary demo Mobile</title>
<meta name="claude:search" content="Phone demo of a minimal Swiss-style daily log: type a line, tag it, browse by day or as a graph. Sample data only; nothing is saved.">
<style>html,body{margin:0;height:100%;background:#c9c9cb}body{display:grid;place-items:center}
iframe{display:block;border:0;width:100%;height:100vh;height:100dvh}
@media (min-width:641px){iframe{width:390px;height:min(780px,calc(100vh - 40px));border-radius:28px;outline:8px solid #111}}</style></head><body>
<iframe id="f" title="Dear Diary mobile"></iframe>
<script>document.getElementById('f').srcdoc='''+json.dumps(m).replace('</','<\\/')+'''</script></body></html>''','utf8')
print(ver,(out/'web.html').stat().st_size,(out/'mobile.html').stat().st_size)
