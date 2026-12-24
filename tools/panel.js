/* demo only: tuning panel. Texture tools (scale, pace, position, direction) are kept per texture */
(function(){
 var P=document.createElement('div');P.id='thp';document.body.appendChild(P);var open=window.innerWidth>640,json=false,sel=0,drag=-1,sw=-1,IMG=/*THUMBS*/{};
 var BM=['normal','difference','exclusion','overlay','soft-light','hard-light','multiply','screen','darken','lighten','color-dodge','color-burn','hue','saturation','color','luminosity'];
 /* pure white or black leaves the picture unchanged in these modes, so the text would vanish */
 var NONE={w:['multiply','darken','color-burn'],b:['difference','exclusion','screen','lighten','color-dodge']};
 /* texture tools: label, min, max, step, unit, read, write */
 function pos(i){return [function(k){return (TH.ps[k]||[0,0])[i]},function(k,v){(TH.ps[k]=TH.ps[k]||[0,0])[i]=v}]}
 var X=pos(0),Y=pos(1),TOOL={
  sc:['Scale',.2,4,.05,'×',function(k){return TH.sc[k]||1},function(k,v){TH.sc[k]=v}],
  ts:['Pace',.05,5,.05,'×',function(k){return TH.ts[k]||1},function(k,v){TH.ts[k]=v}],
  px:['Position ↔',-.6,.6,.01,'',X[0],X[1]],py:['Position ↕',-.6,.6,.01,'',Y[0],Y[1]],
  rt:['Direction',-180,180,1,'°',function(k){return TH.rt[k]||0},function(k,v){TH.rt[k]=v}]};
 function pal(){return thPal()}
 function qs(p){return thQ(p.c,p.q)}
 function bg(p){var q=qs(p);return 'linear-gradient(90deg,'+p.c.map(function(x,i){return x+' '+q[i]*100+'%'}).join(',')+')'}
 function paint(){var p=pal(),b=P.querySelector('#thbar');if(!b)return;b.style.background=bg(p);var q=qs(p);[].forEach.call(b.querySelectorAll('.hn'),function(h,i){h.style.left=q[i]*100+'%';h.style.background=p.c[i]})}
 function rng(at,l,a,b,st,v,u){return '<label>'+l+'<input type="range" '+at+' min="'+a+'" max="'+b+'" step="'+st+'" value="'+v+'"><b>'+v+(u||'')+'</b></label>'}
 function sl(k,l,a,b,st){return rng('data-k="'+k+'"',l,a,b,st,TH[k])}
 function opts(list,cur){return list.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(cur)?' selected':'')+'>'+o[1]+'</option>'}).join('')}
 function line(g,n,name){var t=TH.tx[g];return '<div class="tr"><span>'+n+' '+name+'</span>'+['w','b'].map(function(c){return '<button class="wb '+c+(t['c'+n]===c?' on':'')+'" data-tc="'+g+n+c+'" title="'+(c==='w'?'white':'black')+'"></button>'}).join('')+(n>1?'<select data-tb="'+g+n+'" aria-label="'+name+' blend mode">'+opts(BM.map(function(m){return [m,m+(NONE[t['c'+n]].indexOf(m)>=0?' ∅':'')]}),t['b'+n])+'</select>':'')+'</div>'}
 function group(g,name){return '<div class="fr gp'+(thGrp(pal())===g?' now':'')+'" data-g="'+g+'"><div class="gh">'+name+'</div><div class="pre">'+TH.pals.map(function(x,i){return thGrp(x)===g?'<i role="button" tabindex="0" draggable="true" data-pal="'+i+'" title="'+esc(x.name)+'" class="'+(i===TH.pi?'on':'')+'" style="background:'+bg(x)+'"></i>':''}).join('')+'</div>'+line(g,1,'main')+line(g,2,'sub')+line(g,3,'faint')+'</div>'}
 function ui(){var p=pal(),k=TH.tex,o1=P.querySelector('.bd'),o2=P.querySelector('.tx9'),t1=o1?o1.scrollTop:0,t2=o2?o2.scrollTop:0;
  P.innerHTML='<button class="hd" data-t>Textures '+(open?'−':'+')+'</button>'+(!open?'':'<div class="bd"><div class="fr"><div class="tx9">'+Object.keys(THTEX).map(function(x){return '<button data-tex="'+x+'" class="'+(k===x?'on':'')+'" title="'+esc(THTEX[x][1])+'"><i style="background-image:url('+(IMG[x]||'')+')"></i>'+THTEX[x][0]+'</button>'}).join('')+'</div></div>'+
  '<div class="fr"><div class="gh"><span>'+THTEX[k][0]+'</span></div>'+Object.keys(TOOL).map(function(t){var d=TOOL[t];return rng('data-tool="'+t+'"',d[0],d[1],d[2],d[3],d[5](k),d[4])}).join('')+
  '<div class="row"><button class="ic'+(TH.rv[k]?' on':'')+'" data-rv>⇄ Reverse</button><button class="ic" data-r1>↺ This texture</button></div></div>'+
  '<div class="fr"><div class="gh"><span>All textures</span></div>'+sl('gr','Grain',0,2,.05)+'</div><div class="row"><button class="ic" data-copy>⧉ Copy JSON</button><button class="ic" data-reset>↺ All</button></div>'+(json?'<textarea readonly rows="6">'+esc(JSON.stringify(TH,null,1))+'</textarea>':'')+
  group('l','☀ Light')+group('d','☾ Dark')+
  '<div class="fr"><div class="row"><button class="ic" data-prev>‹</button><span>'+(TH.pi+1)+' / '+TH.pals.length+'</span><button class="ic" data-next>›</button></div>'+
  '<div class="bar" id="thbar" style="background:'+bg(p)+'">'+qs(p).map(function(x,i){return '<i class="hn'+(i===sel?' on':'')+'" data-h="'+i+'" style="left:'+x*100+'%;background:'+esc(p.c[i])+'"></i>'}).join('')+'</div>'+
  '<div class="row"><input type="color" data-sc value="'+esc(p.c[Math.min(sel,p.c.length-1)])+'"><button class="ic" data-rm title="remove colour stop (click the bar to add one, drag to move)">−</button><button class="ic" data-clone title="new palette">+</button><button class="ic" data-del title="delete palette">✕</button><button class="ic'+(TH.inv?' on':'')+'" data-inv title="reverse colours">⇄</button></div></div>'+
  '<div class="fr"><label>Auto<select data-k="cyc">'+opts([['off','off'],['smooth','smooth'],['random','random']],TH.cyc)+'</select></label>'+sl('sec','Every (s)',15,60,1)+'<div class="row"><button class="ic" data-now title="next now">▶</button></div></div>'+
  '<div class="fr">'+sl('int','Intensity',0,1,.01)+sl('soft','Soft (all)',.4,2.5,.05)+sl('speed','Pace (all)',0,1.5,.01)+'<label>Blend<select data-k="blend">'+opts(['normal','overlay','soft-light','multiply','screen','color','hue'].map(function(m){return [m,m]}),TH.blend)+'</select></label></div>'+
  '<div class="fr"><label class="ck"><input type="checkbox" data-dots'+(TH.dots?' checked':'')+'> dots</label>'+sl('dshift','Hue',-.5,.5,.02)+sl('dsize','Size',0,1.2,.05)+sl('dalpha','Opacity',.5,6,.1)+'</div></div>');
  o1=P.querySelector('.bd');if(o1)o1.scrollTop=t1;o2=P.querySelector('.tx9');if(o2)o2.scrollTop=t2}
 function redraw(){thermalApply();if(th.gl)thDraw(true);thSave()}
 /* touching a tool stops Auto on the texture in hand, so it does not change half way through */
 function hold(){if(TH.tsel==='auto'){TH.tsel=TH.tex;thStill();render(true)}}
 /* a change made in the group that is not on screen shows one of its palettes, so the change can be seen */
 function show(g){if(thGrp(pal())===g)return;for(var i=0;i<TH.pals.length;i++)if(thGrp(TH.pals[i])===g){sel=0;thJump(i);return}}
 P.addEventListener('input',function(e){var t=e.target,d=t.dataset,b=t.nextElementSibling;
  if(d.tool){hold();var o=TOOL[d.tool];o[6](TH.tex,+t.value);b.textContent=t.value+o[4];redraw();return}
  if(d.k){TH[d.k]=t.type==='range'?+t.value:t.value;if(d.k==='cyc')thJump(TH.pi);if(t.type==='range')b.textContent=t.value;else t.blur();redraw();return}
  if(d.tb){TH.tx[d.tb[0]]['b'+d.tb[1]]=t.value;t.blur();show(d.tb[0]);ui();redraw();return}
  if(d.sc!==undefined){var p=pal();p.c[Math.min(sel,p.c.length-1)]=t.value;paint();redraw()}});
 P.addEventListener('change',function(e){if(e.target.dataset.dots!==undefined){TH.dots=e.target.checked;redraw()}});
 P.addEventListener('click',function(e){var s=e.target.closest('[data-pal]');if(s){sel=0;thJump(+s.dataset.pal);ui();redraw();return}
  var t=e.target.closest('button');if(!t)return;var d=t.dataset,p=pal(),n=TH.pals.length,k=TH.tex,q;function has(x){return d[x]!==undefined}
  if(has('t')){open=!open;ui();return}
  if(d.tex){txPick(d.tex);ui();return}
  if(has('now')){if(TH.cyc==='off')TH.cyc='smooth';th.ct=TH.sec*.35;th.st=TH.sec;return}
  if(has('copy')){json=true;ui();var a=P.querySelector('textarea');a.focus();a.select();try{navigator.clipboard.writeText(a.value).catch(function(){})}catch(x){}return}
  if(d.tc){TH.tx[d.tc[0]]['c'+d.tc[1]]=d.tc[2];show(d.tc[0])}
  else if(has('rv')){hold();if(TH.rv[k])delete TH.rv[k];else TH.rv[k]=1}
  else if(has('r1')){var o=JSON.parse(THDEF);['ts','sc','ps','rt','rv'].forEach(function(m){if(o[m][k]===undefined)delete TH[m][k];else TH[m][k]=o[m][k]})}
  else if(has('inv'))TH.inv=!TH.inv;
  else if(has('prev')||has('next')){sel=0;thJump((TH.pi+(has('next')?1:n-1))%n)}
  else if(has('rm')){if(p.c.length<3)return;q=qs(p).slice();p.c.splice(sel,1);q.splice(sel,1);p.q=q;sel=0}
  else if(has('clone')){TH.pals.push({name:p.name+' 2',mode:p.mode,g:thGrp(p),c:p.c.slice(),q:qs(p).slice()});sel=0;thJump(n)}
  else if(has('del')){if(n<2)return;TH.pals.splice(TH.pi,1);sel=0;thJump(Math.min(TH.pi,n-2))}
  else if(has('reset')){var r=JSON.parse(THDEF);Object.keys(r).forEach(function(m){TH[m]=r[m]});thJump(0);txNext();render(true)}
  else return;ui();redraw()});
 /* a click in the panel is not a click on empty space */
 P.addEventListener('click',function(e){e.stopPropagation()});
 P.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.dataset.pal)e.target.click()});
 /* drag a palette into the other frame to move it to that group */
 function over(e){return sw>=0&&e.target.closest?e.target.closest('[data-g]'):null}
 function mark(f){[].forEach.call(P.querySelectorAll('.gp'),function(x){x.classList.toggle('drop',x===f)})}
 P.addEventListener('dragstart',function(e){var s=e.target.closest&&e.target.closest('[data-pal]');if(!s)return;sw=+s.dataset.pal;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',s.title)});
 P.addEventListener('dragover',function(e){var f=over(e);mark(f);if(f)e.preventDefault()});
 P.addEventListener('drop',function(e){var f=over(e);if(!f)return;e.preventDefault();TH.pals[sw].g=f.dataset.g;sw=-1;ui();redraw()});
 P.addEventListener('dragend',function(){sw=-1;ui()});
 var held=false;P.addEventListener('pointerdown',function(){held=true});window.addEventListener('pointerup',function(){held=false});window.addEventListener('pointercancel',function(){held=false});
 th.onpi=function(){var a=document.activeElement;if(held||drag>=0||sw>=0||(a&&P.contains(a)&&(a.type==='color'||a.tagName==='SELECT'||a.tagName==='TEXTAREA')))return;sel=0;ui()};
 P.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('#thbar');if(!b)return;var p=pal(),r=b.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),h=e.target.closest('.hn');
  if(h){sel=+h.dataset.h;drag=sel;b.setPointerCapture(e.pointerId);[].forEach.call(b.querySelectorAll('.hn'),function(y,i){y.classList.toggle('on',i===sel)});P.querySelector('[data-sc]').value=p.c[sel];return}
  if(p.c.length<8){var q=qs(p).slice(),k=0;while(k<q.length&&q[k]<x)k++;var c=thRamp(x,p.c,p.q);p.c.splice(k,0,thHex(c));q.splice(k,0,x);p.q=q;sel=k;ui();redraw()}});
 P.addEventListener('pointermove',function(e){if(drag<0)return;var b=P.querySelector('#thbar'),p=pal(),q=qs(p).slice();if(!b||drag===0||drag===q.length-1)return;var r=b.getBoundingClientRect();
  q[drag]=Math.max(q[drag-1]+.01,Math.min(q[drag+1]-.01,(e.clientX-r.left)/r.width));p.q=q;paint();redraw()});
 P.addEventListener('pointercancel',function(){drag=-1});P.addEventListener('pointerup',function(){if(drag>=0){drag=-1;ui()}});
 ui()})();

