const P={home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',search:'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM21 21l-5-5',vid:'M4 4h16v16H4zM10 8.5l6 3.5-6 3.5z',com:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c.5-3.5 3-5 6-5s5.5 1.5 6 5M17 6a3 3 0 0 1 0 5M19 15c1.5.6 2.5 2 3 5',msg:'M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.4-4.6A8 8 0 1 1 21 12z',bell:'M6 17V11a6 6 0 1 1 12 0v6l2 2H4zM10 21h4',studio:'M4 20 14 10M14 10l4-4 2 2-4 4M5 5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',user:'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.5 21c.7-4 3.6-6 7.5-6s6.8 2 7.5 6',gear:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',heart:'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.7A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',send:'M21 3 10 14M21 3l-7 18-4-7-7-4z',bm:'M6 3h12v18l-6-4-6 4z',plus:'M12 5v14M5 12h14',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01',smile:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM8.5 14c1 1.5 2 2 3.5 2s2.5-.5 3.5-2M9 9.5h.01M15 9.5h.01',back:'M15 5l-7 7 7 7',x:'M6 6l12 12M18 6 6 18',more:'M5 12h.01M12 12h.01M19 12h.01',play:'M7 4l13 8-13 8z',ck:'M5 12.5l4.5 4.5L19 7',ck2:'M2 12.5l4.5 4.5L15 8M10 15l1.5 1.5L21 7',share:'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13',clip:'M20 11l-8 8a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7-7'};
const ic=(n,s=20,x='')=>`<svg class="ic ${x}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hm=()=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const AL={land:'Paisagem de colinas',build:'Vila de madeira',cave:'Caverna com lava',art:'Arte em lilás',sea:'Barco no oceano',nether:'Portal do Nether'};
const SC=Object.keys(AL);
const sc=(id,cls='',st='')=>`<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" class="px ${cls}" style="${st}" role="img" aria-label="${AL[id]}"><use href="#s-${id}" width="160" height="100"/></svg>`;
const U={bia:{n:'Bia Thumbs',c:'#e8c670',h:'biathumbs'},lobo:{n:'Lobo das Cavernas',c:'#9fc4d4',h:'lobodascavernas'},reino:{n:'Equipe Reino de Pedra',c:'#a9c28f',h:'reinodepedra'},mare:{n:'Estúdio Maré',c:'#8fc8e8',h:'estudiomare'},cubo:{n:'Oficina Cubo',c:'#c4a8f0',h:'oficinacubo'},pixel:{n:'Pixelmar',c:'#e8a0a8',h:'pixelmar'}};
const av=(u,s=40)=>`<svg viewBox="0 0 8 8" width="${s}" height="${s}" class="px" style="color:${U[u].c};border-radius:8px;flex:none;background:#202020" role="img" aria-label="Avatar de ${esc(U[u].n)}"><use href="#s-av"/></svg>`;
const LOGO=`<svg viewBox="0 0 9 7" width="28" height="22" class="px" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="5" height="5"/><rect y="1" width="2" height="1"/><rect y="3" width="2" height="1"/><rect x="7" y="1" width="2" height="1"/><rect x="7" y="3" width="2" height="1"/><rect x="3" y="2" width="1" height="1" style="fill:var(--bg)"/><rect x="5" y="2" width="1" height="1" style="fill:var(--bg)"/><rect x="4" y="4" width="1" height="1" style="fill:var(--bg)"/></svg>`;
const POSTS=[
{id:1,u:'lobo',s:'cave',cat:'Construções',t:'Primeira expedição na caverna nova do servidor. A lava no fundo quase me pegou, mas o veio de ouro valeu.',h:'há 2 h',l:842,c:[['reino','Esse veio de ouro está enorme!'],['mare','Qual a seed?']]},
{id:2,u:'reino',s:'build',cat:'Construções',t:'Vila medieval do Reino de Pedra, versão final. Seis semanas de obra, quatro builders e zero creepers.',h:'há 5 h',l:2310,c:[['lobo','Ficou lindo demais.']]},
{id:3,u:'mare',s:'sea',cat:'Comunidade',t:'Mutirão de domingo: quem entra para explorar o oceano novo? Saída às 20h no servidor.',h:'há 8 h',l:391,c:[]},
{id:4,u:'cubo',s:'art',cat:'Artes',t:'Pixel art de hoje: criatura de fim de tarde. Paleta de cinco cores, feito no Aseprite.',h:'ontem',l:1204,c:[['pixel','Amei a paleta.']]},
{id:5,u:'pixel',s:'nether',cat:'Construções',t:'Hub do Nether finalizado: túneis de gelo, portais nomeados e 40 mil blocos de viagem a menos.',h:'ontem',l:677,c:[]},
{id:6,u:'lobo',s:'land',cat:'Artes',t:'Screenshot com shaders leves ao nascer do sol. Sem mods de câmera, só paciência.',h:'2 d',l:958,c:[]}];
const VIDS=[{u:'lobo',s:'cave',t:'Sobrevivi 24 horas dentro de uma caverna',tg:['#survival','#cavernas'],l:'12,4 mil'},{u:'reino',s:'build',t:'Time-lapse da vila medieval em 60 segundos',tg:['#construção','#timelapse'],l:'8,1 mil'},{u:'pixel',s:'nether',t:'Como montar um hub do Nether sem se perder',tg:['#nether','#tutorial'],l:'5,6 mil'},{u:'mare',s:'sea',t:'Primeira viagem de barco até o fim do mapa',tg:['#oceano','#aventura'],l:'3,2 mil'}];
const COMS=[{id:'redstone',n:'Redstone',d:'Circuitos, fazendas automáticas e engenhocas.',m:'18,2 mil',s:'cave',p:34},{id:'construcoes',n:'Construções',d:'Do cottage ao castelo. Mostre sua obra.',m:'42,9 mil',s:'build',p:120},{id:'pvp',n:'PvP',d:'Treinos, torneios e análise de combate.',m:'9,7 mil',s:'nether',p:18},{id:'survival',n:'Survival',d:'Séries, seeds e histórias de sobrevivência.',m:'31,4 mil',s:'land',p:96},{id:'mods',n:'Mods e plugins',d:'Desenvolvimento, builds e compatibilidade.',m:'12,8 mil',s:'art',p:41},{id:'design',n:'Design e Studio',d:'Thumbnails, skins, banners e identidade.',m:'7,3 mil',s:'sea',p:27}];
const NOTI=[{g:'Hoje',u:'lobo',k:'follow',t:'começou a seguir você',h:'12 min',n:1},{g:'Hoje',u:'reino',k:'like',t:'e outras 38 pessoas curtiram sua publicação',h:'1 h',n:1},{g:'Hoje',u:'mare',k:'comment',t:'comentou: “Esse contraste ficou ótimo.”',h:'2 h',n:1},{g:'Hoje',u:'cubo',k:'studio',t:'pediu orçamento do Pacote mensal no seu Studio',h:'3 h',n:1},{g:'Esta semana',u:'pixel',k:'reply',t:'respondeu seu comentário',h:'2 d'},{g:'Esta semana',u:'lobo',k:'msg',t:'enviou uma mensagem',h:'3 d'},{g:'Esta semana',u:'reino',k:'follow',t:'começou a seguir você',h:'5 d'}];
const KI={follow:'user',like:'heart',comment:'msg',reply:'msg',msg:'send',studio:'studio'};
const EMO=['😀','😂','😍','🥹','😎','🤔','😮','😭','👍','🔥','💎','⛏️','🧱','🌲','🐸','🎉'];
const AC=['#e8a0a8','#8fc8e8','#a9d28f','#e8c670','#c4a8f0','#ffffff'];
const REPL=['Fechado! Te mando o briefing amanhã.','Ficou ótimo, gostei da paleta.','Boa! Posso ver mais referências?','Combinado, fico no aguardo.','Haha, essa eu não esperava. 😂'];
const D={lk:{},sv:{},fo:{lobo:1,reino:1},cart:{},jn:{redstone:1},ac:AC[0],mine:[],tab:'pubs',
pf:{name:'Bia Thumbs',user:'biathumbs',site:'biathumbs.art',head:'Thumbnails que fazem o clique acontecer.',bio:'Designer de thumbnails e identidade visual para canais de Minecraft. Café, pixels e contraste.',st:0,pr:['R$ 60','R$ 400','Sob consulta']},
chats:[{u:'lobo',on:1,un:0,m:[{t:'Oi, Bia! A thumb do episódio 8 ficou ótima.',h:'20:41'},{me:1,t:'Que bom! Quer a mesma paleta no próximo?',h:'20:43'},{t:'Pode ser. Mando o briefing amanhã.',h:'20:46'}]},
{u:'reino',on:0,un:2,m:[{t:'Bia, pode fazer o banner do servidor?',h:'ontem'},{t:'Precisamos até sexta.',h:'ontem'}]},
{u:'mare',on:1,un:0,m:[{me:1,t:'Segue a proposta do pacote mensal.',h:'seg'},{t:'Recebi, vou ver com o time.',h:'seg'}]},
{u:'cubo',on:0,un:1,m:[{t:'Vi seu Studio. Os overlays em lilás são lindos.',h:'dom'}]}],
nt:0};
try{Object.assign(D,JSON.parse(localStorage.getItem('axolot-v4')||localStorage.getItem('axolot-v3')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('axolot-v4',JSON.stringify(D));return 1}catch(e){return 0}};
let R='inicio',ff='Para você',q='',open=null,cm={},pop=null,tmr=null,rd=D.nt;
const NAV=[['inicio','home','Início'],['explorar','search','Explorar'],['videos','vid','Vídeos'],['comunidades','com','Comunidades'],['mensagens','msg','Mensagens'],['notificacoes','bell','Notificações'],['studio','studio','Studio'],['perfil','user','Perfil'],['config','gear','Configurações']];
const MOB=['inicio','explorar','videos','mensagens','perfil'];
const unread=()=>D.chats.reduce((a,c)=>a+c.un,0),nun=()=>NOTI.filter(n=>n.n&&!rd).length;
function nav(){let h=`<a href="#/inicio" class="logo" aria-label="Axolot, página inicial">${LOGO}axolot</a>`;
NAV.forEach(([k,i,l])=>{const b=k==='mensagens'?unread():k==='notificacoes'?nun():0;h+=`<a href="#/${k}" class="nv ${R===k?'on':''} ${MOB.includes(k)?'':'x'}" aria-label="${l}" ${R===k?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${b?`<b class="dot">${b}</b>`:''}</a>`});
h+=`<button class="nv mo" data-a="more" aria-label="Mais">${ic('more')}</button><button class="bt p cr" data-a="new" style="margin-top:14px">${ic('plus')}Criar publicação</button>`;$('#nav').innerHTML=h}
function go(){const h=(location.hash.replace('#/','')||'inicio');R=NAV.some(n=>n[0]===h)?h:'inicio';pop=null;render();scrollTo(0,0)}
function render(){nav();const m=$('#main');const f={inicio:feed,explorar:explore,videos:videos,comunidades:comms,mensagens:chat,notificacoes:notis,studio:()=>profile('studio'),perfil:()=>ARG&&ARG!=='bia'&&U[ARG]?otherProfile(ARG):profile(),config:config}[R];
m.className=(R==='mensagens'||R==='videos')?'fit':'';m.innerHTML=`<div class="bar">${LOGO}axolot</div>`+f();after()}
function after(){if(R==='videos'){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('play',e.isIntersecting&&e.intersectionRatio>.6&&!e.target.dataset.p)),{threshold:[.6]});document.querySelectorAll('.vid').forEach(v=>io.observe(v))}
if(R==='mensagens'){const s=$('.msgs');if(s)s.scrollTop=s.scrollHeight}}
function postCard(p){const L=D.lk[p.id],S=D.sv[p.id],n=p.l+(L?1:0),cs=(p.c||[]).concat(cm[p.id]||[]);
return `<article class="box post"><div class="hd">${av(p.u)}<div style="min-width:0"><b>${esc(U[p.u].n)}</b><div class="mut sm">@${U[p.u].h} · ${p.h}</div></div>${p.u!=='bia'?`<button class="bt sm ${D.fo[p.u]?'on':''}" style="margin-left:auto" data-a="fo" data-i="${p.u}" aria-pressed="${!!D.fo[p.u]}">${D.fo[p.u]?'Seguindo':'Seguir'}</button>`:''}</div>
${p.src?`<img class="sc" src="${p.src}" alt="">`:sc(p.s,'sc')}
<div style="padding:6px 8px 0;display:flex;gap:2px"><button class="act ${L?'on':''}" data-a="lk" data-i="${p.id}" aria-pressed="${!!L}" aria-label="Curtir">${ic('heart',22)}${n.toLocaleString('pt-BR')}</button><button class="act" data-a="cm" data-i="${p.id}" aria-expanded="${open===p.id}" aria-label="Comentar">${ic('msg',22)}${cs.length}</button><button class="act" data-a="shp" data-i="${p.id}" aria-label="Compartilhar">${ic('share',22)}</button><button class="act ${S?'on':''}" style="margin-left:auto" data-a="sv" data-i="${p.id}" aria-pressed="${!!S}" aria-label="Salvar">${ic('bm',22)}</button></div>
<p style="margin:2px 16px 14px">${esc(p.t)}</p>
${open===p.id?`<div style="padding:0 16px 16px;border-top:1px solid var(--bd)"><div style="padding-top:12px;display:flex;flex-direction:column;gap:10px">${cs.map(c=>`<div class="row" style="align-items:flex-start;gap:10px">${av(c[0],28)}<div><b class="sm">${esc(U[c[0]].n)}</b><div style="font-size:14px">${mfmt(c[1])}</div></div></div>`).join('')||'<div class="mut sm">Seja a primeira pessoa a comentar.</div>'}</div><form data-f="cm" data-i="${p.id}" class="row" style="margin-top:12px"><input class="inp" name="t" placeholder="Escreva um comentário" aria-label="Comentário" autocomplete="off"><button class="bt p">Enviar</button></form></div>`:''}</article>`}
var FLT=0;
Object.assign(P,{sl:'M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M7 14v4',video:'M4 7h11v10H4zM15 11l5-3v8l-5-3',repost:'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3'});
function feed(){
const TB=['Para você','Seguindo','Explorar','Comunidade'].concat(isBiz()?[]:['Marketplace']);
const l=feedFiltered(D.mine.filter(p=>!p.short).concat(POSTS,genRange(FEEDN)));
const hd=`<header class="feedhd row" style="justify-content:space-between;padding:4px 2px 16px"><div class="row" style="gap:10px">${LOGO.replace('width="28" height="22"','width="34" height="27"')}<b style="font:400 20px 'Silkscreen',monospace;letter-spacing:.02em">AXOLOT</b></div><div class="row" style="gap:2px"><a class="act" href="#/explorar" aria-label="Buscar" style="padding:0 8px">${ic('search',22)}</a><a class="act" href="#/notificacoes" aria-label="Notificações" style="padding:0 8px;position:relative">${ic('bell',22)}${nun()?`<b class="dot" style="position:absolute;top:6px;right:4px;margin:0">${nun()}</b>`:''}</a><a href="#/perfil" aria-label="Seu perfil" style="margin-left:4px">${avP(D.pf,38)}</a></div></header>`;
const tabs=`<div class="row" role="tablist" style="gap:8px;overflow-x:auto;padding:0 0 12px;scrollbar-width:none">${TB.map(t=>t==='Explorar'?`<a class="pill" href="#/explorar">Explorar</a>`:`<button class="pill ${ff===t?'on':''}" role="tab" aria-selected="${ff===t}" data-a="ff" data-i="${t}">${t}</button>`).join('')}<button class="pill ${FLT?'on':''}" data-a="flt" aria-expanded="${!!FLT}" aria-label="Filtrar por categoria" style="width:42px;padding:0;justify-content:center">${ic('sl',20)}</button></div>`;
const chips=FLT?`<div class="row" style="gap:8px;overflow-x:auto;padding-bottom:14px;scrollbar-width:none">${['Construções','Artes'].map(c=>`<button class="pill sm ${ff===c?'on':''}" data-a="ff" data-i="${c}">${c}</button>`).join('')}</div>`:'';
const comp=`<div class="box" style="display:flex;align-items:center;gap:6px;padding:8px 8px 8px 10px;border-radius:16px;margin-bottom:18px"><a href="#/perfil" aria-label="Seu perfil" style="flex:none">${avP(D.pf,40)}</a><button data-a="new" style="flex:1;min-width:0;min-height:44px;text-align:left;color:var(--mut);padding:0 6px;background:none;border:0;font:inherit">O que você está pensando?</button><button class="act" data-a="new" aria-label="Foto" style="padding:0 8px">${ic('img',22)}</button><button class="act" data-a="new" aria-label="Vídeo" style="padding:0 8px">${ic('video',22)}</button><a class="act" href="#/resultados" aria-label="Estatísticas" style="padding:0 8px">${ic('chart',22)}</a></div>`;
const list=ff==='Marketplace'?mktGrid():l.length?l.map(postCard).join(''):`<div class="empty box"><b style="color:var(--tx)">Nada por aqui ainda</b><p>Siga criadores para ver as publicações deles nesta aba.</p><button class="bt p" data-a="ff" data-i="Para você">Ver Para você</button></div>`;
const rail=`<aside class="rail"><div class="box"><h3 style="font-size:18px;margin-bottom:12px">Criadores para seguir</h3>${['mare','cubo','pixel'].map(u=>`<div class="row" style="margin-bottom:12px">${av(u,36)}<div style="min-width:0;flex:1"><b class="sm">${esc(U[u].n)}</b><div class="mut sm">@${U[u].h}</div></div><button class="bt sm ${D.fo[u]?'on':''}" data-a="fo" data-i="${u}">${D.fo[u]?'Seguindo':'Seguir'}</button></div>`).join('')}</div><div class="box"><h3 style="font-size:18px;margin-bottom:10px">Hashtags</h3>${['#redstone','#vilamedieval','#shaders','#speedrun'].map(t=>`<a class="chip" style="margin:0 6px 6px 0" href="#/explorar">${t}</a>`).join('')}</div></aside>`;
return `<div class="layout"><div class="col">${hd}${tabs}${chips}${ff==="Marketplace"?"":comp}<div id="flist">${list}</div><div id="fsent" style="min-height:1px"></div></div>${rail}</div>`}
function explore(){const all=D.mine.concat(POSTS);const hs=[150,110,130,170,120,150,110,140,160,120,130,150];const items=hs.map((h,i)=>({s:SC[(i*5+1)%6],h,t:AL[SC[(i*5+1)%6]],u:Object.keys(U)[i%6]})).filter(x=>!q||(x.t+U[x.u].n).toLowerCase().includes(q.toLowerCase()));
return `<div class="wrap"><label class="row" style="position:relative;display:block"><span class="mut" style="position:absolute;left:14px;top:12px">${ic('search')}</span><input class="inp" id="qi" style="padding-left:44px" placeholder="Buscar construções, criadores e artes" value="${esc(q)}" aria-label="Buscar"></label>
<div class="tabs" style="padding-top:14px">${['Tudo','Construções','Artes','Thumbnails','Skins','Mapas','Plugins'].map((c,i)=>`<button class="chip ${i?'':'on'}">${c}</button>`).join('')}</div>
<h2 style="font-size:22px;margin:6px 0 12px">Criadores em destaque</h2><div class="tabs">${['lobo','reino','mare','cubo','pixel'].map(u=>`<div class="box row hov" style="flex:none;padding:14px;gap:12px">${av(u,44)}<div><b>${esc(U[u].n)}</b><div class="mut sm">${(Math.random()*20+3).toFixed(1).replace('.',',')} mil seguidores</div></div></div>`).join('')}</div>
<h2 style="font-size:22px;margin:14px 0 12px">Popular agora</h2>${items.length?`<div class="mosaic">${items.map(x=>`<button class="tile hov" style="height:${x.h}px;padding:0" data-a="tl" data-i="${x.s}" aria-label="${x.t}">${sc(x.s,'',`width:100%;height:100%`)}</button>`).join('')}</div>`:`<div class="empty">Nenhum resultado para “${esc(q)}”. Tente outro termo.</div>`}</div>`}
function videos(){return `<div class="vwrap" tabindex="0" aria-label="Vídeos">${VIDS.map((v,i)=>`<section class="vid ${i?'':'play'}" data-i="${i}" data-dz="v${i}"><button class="bgs" data-a="pp" style="padding:0">${sc(v.s,'',`width:100%;height:100%`)}</button><div class="shade" style="pointer-events:none"></div><div class="pp" style="pointer-events:none"><div style="width:64px;height:64px;border-radius:50%;background:rgba(9,9,9,.7);display:flex;align-items:center;justify-content:center">${ic('play',28)}</div></div>
<div class="side"><button class="act ${D.lk['v'+i]?'on':''}" data-a="lk" data-i="v${i}" aria-label="Curtir">${ic('heart',26)}<span>${v.l}</span></button><button class="act" data-a="vc" aria-label="Comentar">${ic('msg',26)}<span>412</span></button><button class="act ${D.sv['v'+i]?'on':''}" data-a="sv" data-i="v${i}" aria-label="Salvar">${ic('bm',26)}</button><button class="act" data-a="duet" data-i="${k}" aria-label="Responder com dueto">${ic('repost',26)}</button><button class="act" data-a="toast" data-i="Link do vídeo copiado" aria-label="Compartilhar">${ic('share',26)}</button></div>
<div class="info"><div class="row" style="margin-bottom:8px">${av(v.u,36)}<b>@${U[v.u].h}</b><button class="bt sm ${D.fo[v.u]?'on':''}" data-a="fo" data-i="${v.u}">${D.fo[v.u]?'Seguindo':'Seguir'}</button></div><div>${esc(v.t)}</div><div class="mut sm">${v.tg.join(' ')}</div></div><div class="pg"><i></i></div></section>`).join('')}</div>`}
function comms(){return `<div class="wrap"><h1 style="font-size:34px;margin-bottom:6px">Comunidades</h1><p class="mut" style="margin:0 0 20px">Entre em grupos por tema e converse com quem joga como você.</p><a class="bt p" href="#/criarcom" style="margin:-8px 0 20px">${ic('plus')}<span class="sr">Criar comunidade</span></a><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px">${COMS.concat(D.coms||[]).map(c=>{const j=D.jn[c.id];return `<article class="box hov" style="padding:0;overflow:hidden"><a href="#/comunidade/${c.id}">${sc(c.s,'',`width:100%;height:110px;border-bottom:1px solid var(--bd)`)}</a><div style="padding:16px"><a href="#/comunidade/${c.id}" style="text-decoration:none"><h3 style="font-size:20px">${c.n}</h3></a><p class="mut sm" style="margin:4px 0 12px">${c.d}</p><div class="row sm mut" style="margin-bottom:14px"><span>${c.m}${c.custom?'':' membros'}</span><span>${c.p} discussões hoje</span></div><button class="bt ${j?'on':'p'}" style="width:100%" data-a="jn" data-i="${c.id}" aria-pressed="${!!j}">${j?'Participando':'Participar'}</button></div></article>`}).join('')}</div></div>`}
function chat(){const c=D.chats.find(x=>x.u===open)||null;
const list=D.chats.map(x=>{const l=x.m[x.m.length-1];return `<button class="cli ${open===x.u?'on':''}" data-a="oc" data-i="${x.u}"><span style="position:relative">${av(x.u,44)}${x.on?`<i style="position:absolute;right:-2px;bottom:-2px;width:11px;height:11px;background:#a9d28f;border:2px solid var(--c2)"></i>`:''}</span><span style="min-width:0;flex:1"><span class="row" style="justify-content:space-between;gap:6px"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(U[x.u].n)}</b><span class="sm mut">${l.h}</span></span><span class="row" style="gap:6px"><span class="mut sm" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;${x.un?'color:var(--tx)':''}">${l.me?'Você: ':''}${l.k==='post'?'Publicação compartilhada':l.k==='img'?'Imagem':esc(l.t)}</span>${x.un?`<b class="dot" style="margin:0">${x.un}</b>`:''}</span></span></button>`}).join('');
return `<div class="mw ${c?'open':''}"><section class="cl" aria-label="Conversas"><div style="padding:16px"><h1 style="font-size:24px;margin-bottom:12px">Mensagens</h1><input class="inp" placeholder="Buscar conversas" aria-label="Buscar conversas"></div>${instRow()}<div style="overflow-y:auto;flex:1">${list}</div></section><section class="th" id="th" aria-label="Conversa">${c?thread(c):`<div class="empty" style="margin:auto"><div style="display:flex;justify-content:center;margin-bottom:12px">${LOGO}</div><b style="color:var(--tx)">Escolha uma conversa</b><p>Envie texto, imagens e publicações para quem você segue.</p></div>`}</section></div>`}
function thread(c){return `<header class="row" style="padding:12px 16px;border-bottom:1px solid var(--bd);background:var(--c1)"><button class="act back" data-a="bk" aria-label="Voltar">${ic('back')}</button>${av(c.u,40)}<div style="min-width:0"><b>${esc(U[c.u].n)}</b><div class="sm mut">${c.on?'Online agora':'Visto hoje'}</div></div></header>
<div class="msgs" id="ms" role="log" aria-live="polite"><div class="day">Hoje</div>${c.m.map((m,i)=>bubble(m,i)).join('')}${c.ty?`<div class="b typing" aria-label="Digitando"><i></i><i></i><i></i></div>`:''}</div>
<form class="comp" data-f="sd">${pop?popup(c):''}<button type="button" class="act" data-a="pe" aria-label="Emojis">${ic('smile',22)}</button><button type="button" class="act" data-a="pi" aria-label="Enviar imagem">${ic('img',22)}</button><button type="button" class="act" data-a="pp2" aria-label="Compartilhar publicação">${ic('share',22)}</button><input type="file" id="fi" accept="image/*" hidden><textarea class="inp" id="ta" rows="1" placeholder="Mensagem" aria-label="Mensagem"></textarea><button class="bt p" aria-label="Enviar">${ic('send')}</button></form>`}
function popup(c){if(pop==='e')return `<div class="pop"><div class="emo">${EMO.map(e=>`<button type="button" data-a="em" data-i="${e}">${e}</button>`).join('')}</div></div>`;
if(pop==='i')return `<div class="pop"><div class="sm mut" style="margin-bottom:8px">Da galeria</div><div style="display:grid;grid-template-columns:repeat(3,92px);gap:6px">${SC.map(s=>`<button type="button" class="tile" style="height:58px;padding:0" data-a="si" data-i="${s}" aria-label="${AL[s]}">${sc(s,'',`width:100%;height:100%`)}</button>`).join('')}</div><button type="button" class="bt sm" style="margin-top:10px;width:100%" data-a="fi">Escolher do dispositivo</button></div>`;
return `<div class="pop" style="width:300px"><div class="sm mut" style="margin-bottom:6px">Compartilhar publicação</div>${POSTS.slice(0,4).map(p=>`<button type="button" class="cli" style="padding:6px;border-radius:6px" data-a="sp" data-i="${p.id}">${sc(p.s,'',`width:56px;height:36px;border-radius:4px;flex:none`)}<span class="sm" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(U[p.u].n)}: ${esc(p.t)}</span></button>`).join('')}</div>`}
function push(c,m){c.m.push(Object.assign({h:hm()},m));save()}
function reply(c){c.ty=1;refreshT();clearTimeout(tmr);tmr=setTimeout(()=>{c.ty=0;c.m.forEach(m=>m.rd=1);push(c,{t:REPL[Math.floor(Math.random()*REPL.length)]});if(open!==c.u)c.un++;refreshT()},1400)}
function refreshT(){if(R!=='mensagens')return;const c=D.chats.find(x=>x.u===open);if(!c)return render();const keep=$('#ta')?$('#ta').value:'';const ms=$('#ms');const old=ms?ms.scrollTop:0;$('#th').innerHTML=thread(c);const t=$('#ta');t.value=keep;const m2=$('#ms');m2.scrollTop=m2.scrollHeight;nav()}
function notis(){const gs=['Hoje','Esta semana'];return `<div class="wrap" style="max-width:720px"><div class="row" style="justify-content:space-between;margin-bottom:14px"><h1 style="font-size:34px">Notificações</h1><button class="bt sm" data-a="rd">Marcar tudo como lido</button></div>${gs.map(g=>`<h2 style="font-size:16px;color:var(--mut);margin:18px 0 8px;font-weight:600">${g}</h2><div class="box" style="padding:4px">${NOTI.filter(n=>n.g===g).map(n=>`<div class="row" style="padding:12px;align-items:flex-start;border-bottom:1px solid var(--bd)"><span style="position:relative">${av(n.u,44)}<span style="position:absolute;right:-6px;bottom:-6px;background:var(--c2);border:1px solid var(--bd);border-radius:6px;padding:2px;color:var(--ac)">${ic(KI[n.k],14)}</span></span><div style="flex:1;min-width:0"><b>${esc(U[n.u].n)}</b> <span class="mut">${n.t}</span><div class="mut sm">${n.h}</div></div>${n.n&&!rd?`<i style="width:8px;height:8px;background:var(--ac);margin-top:8px"></i>`:''}</div>`).join('')}</div>`).join('')}</div>`}
function profile(forced){const p=D.pf,t=forced||D.tab,all=D.mine.concat(POSTS.filter(x=>x.u==='lobo'||x.u==='reino')).slice(0,9);
const tabs=[['pubs','Publicações'],['vids','Vídeos'],['metas','Conquistas'],['salvos','Salvos'],['studio','Studio']].concat(isBiz()?[['carrinho','Carrinho do Criador']]:[]);
const ST=['Aceitando projetos','Agenda cheia','Indisponível'];
let body='';
if(t==='pubs')body=pubsBody();
else if(t==='vids')body=vidsBody();else if(t==='carrinho')body=cartBody();else if(t==='metas')body=metasBody();else if(t==='salvos')body=salvosBody();
else{const pr=p.pr,sv=[['Thumbnail avulsa','Arte única no formato 1280×720.',['Entrega em 48 h','2 revisões'],pr[0]],['Pacote mensal','Oito thumbnails por mês com identidade consistente.',['Prioridade na fila','Revisões ilimitadas'],pr[1]],['Identidade de canal','Logo, banner, overlays e guia de uso.',['Briefing por chamada','Arquivos editáveis'],pr[2]]];
const pd=[['Pack de overlays',39,'art'],['Ícones de blocos',25,'build'],['Template de thumbnail',29,'land']];
body=`<section aria-label="Studio"><div class="row stg" style="gap:36px;padding:20px 0 10px;flex-wrap:wrap"><div style="flex:1 1 380px;min-width:0"><span class="ok">${ST[p.st]}</span><h2 style="font-size:clamp(32px,5vw,46px);line-height:1.04;margin:10px 0 14px;max-width:11em">${esc(p.head)}</h2><span aria-hidden="true" style="display:block;width:64px;height:4px;background:var(--ac);margin-bottom:16px"></span><p class="mut" style="max-width:34em;margin:0">Trabalho com canais de Minecraft há quatro anos. Cada peça parte de uma ideia de leitura em dois segundos: quem olha entende o vídeo antes de ler o título.</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><span class="chip">Thumbnails</span><span class="chip">Banners</span><span class="chip">Logos</span><span class="chip">Overlays</span></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:20px"><button class="bt p" data-a="ct">Pedir orçamento</button><a class="bt" href="https://biathumbs.art" target="_blank" rel="noopener" data-a="toast" data-i="Link externo simulado nesta demonstração">Portfólio externo</a></div></div><div style="flex:1 1 300px;min-width:0">${sc('art','',`width:100%;aspect-ratio:16/10;border:1px solid var(--bd);border-radius:12px`)}</div></div>
<h2 style="font-size:24px;margin:36px 0 14px">Serviços</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px">${sv.map(s=>`<div class="box" style="display:flex;flex-direction:column;gap:6px"><h3 style="font-size:20px">${s[0]}</h3><span class="sm mut">${s[1]}</span><ul class="mut" style="margin:6px 0 0;padding-left:18px;font-size:14px">${s[2].map(i=>`<li>${i}</li>`).join('')}</ul><div style="font:700 26px 'Space Grotesk',sans-serif;margin-top:auto;padding-top:14px">${esc(s[3])}</div></div>`).join('')}</div>
<h2 style="font-size:24px;margin:36px 0 14px">Projetos em destaque</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px">${[['cave','Lobo das Cavernas','Redesign completo do canal: 38% mais cliques em 60 dias.'],['build','Reino de Pedra','Série de 12 thumbnails com identidade medieval.']].map(x=>`<article class="box hov" style="padding:0;overflow:hidden">${sc(x[0],'',`width:100%;aspect-ratio:16/10;border-bottom:1px solid var(--bd)`)}<div style="padding:16px"><b>${x[1]}</b><br><span class="sm mut">${x[2]}</span></div></article>`).join('')}</div>
<h2 style="font-size:24px;margin:36px 0 14px">Galeria</h2><div class="mosaic">${[130,90,110,150,100,140,90,120].map((h,i)=>`<div class="tile" style="height:${h}px">${sc(SC[(i*3+1)%6],'',`width:100%;height:100%`)}</div>`).join('')}</div>
<h2 style="font-size:24px;margin:36px 0 14px">Produtos</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px">${pd.map((x,i)=>{const on=D.cart[i];return `<div class="box" style="padding:0;overflow:hidden">${sc(x[2],'',`width:100%;aspect-ratio:16/10`)}<div style="padding:14px"><b>${x[0]}</b><div style="font:400 18px 'Silkscreen',monospace">R$ ${x[1]}</div><button class="bt ${on?'on':''}" style="margin-top:10px" data-a="cart" data-i="${i}" aria-pressed="${!!on}">${on?'No carrinho':'Comprar'}</button></div></div>`}).join('')}</div>
<div class="box" style="margin-top:40px;padding:34px;display:flex;gap:20px;justify-content:space-between;align-items:center;flex-wrap:wrap"><div><h2 style="font-size:26px">Vamos criar o próximo clique?</h2><span class="sm mut">Resposta em até 24 horas.</span></div><button class="bt p" data-a="ct">Pedir orçamento</button></div></section>`}
return `<div class="wrap">${profHeader(D.pf)}${pActs()}${forced?'':`<div class="tabs" role="tablist" style="padding-top:18px">${tabs.map(x=>`<button class="tab ${t===x[0]?'on':''}" role="tab" aria-selected="${t===x[0]}" data-a="pt" data-i="${x[0]}" title="${x[1]}" aria-label="${x[1]}">${ic(IBT_ICON[x[0]]||"img",22)}</button>`).join('')}</div>`}<div style="margin-top:${forced?14:6}px">${body}</div></div>`}
function config(){return `<div class="wrap" style="max-width:640px"><h1 style="font-size:34px;margin-bottom:18px">Configurações</h1><div class="box"><h3 style="font-size:18px;margin-bottom:4px">Cor de destaque</h3><p class="mut sm" style="margin:0 0 12px">Aparece em curtidas, abas ativas e indicadores.</p><div class="row" style="gap:8px;flex-wrap:wrap" role="group" aria-label="Cor de destaque">${AC.map(c=>`<button data-a="ac" data-i="${c}" aria-label="Cor ${c}" aria-pressed="${D.ac===c}" style="width:44px;height:44px;border-radius:8px;background:${c};border:3px solid ${D.ac===c?'#fff':'transparent'}"></button>`).join('')}</div></div>
<div class="box" style="margin-top:14px">${['Notificar novas mensagens','Notificar curtidas e comentários','Perfil visível para todos'].map((l,i)=>`<div class="row" style="justify-content:space-between;padding:10px 0;${i?'border-top:1px solid var(--bd)':''}"><span>${l}</span><button class="sw ${D['s'+i]!==0?'on':''}" data-a="sw" data-i="${i}" role="switch" aria-checked="${D['s'+i]!==0}" aria-label="${l}"></button></div>`).join('')}</div>
<button class="bt" style="margin-top:14px" data-a="rs">Restaurar dados de demonstração</button></div>`}
function modal(h){$('#layer').innerHTML=`<div class="mod" data-a="mc"><div class="box" role="dialog" aria-modal="true">${h}</div></div>`;const f=$('#layer input,#layer textarea,#layer button');f&&f.focus()}
function closeM(){$('#layer').innerHTML=''}
function toast(t){const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)}
function newPost(){modal(`<h2 style="font-size:24px;margin-bottom:14px">Criar publicação</h2><form data-f="np"><div class="sm mut" style="margin-bottom:8px">Escolha a imagem</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px" role="radiogroup">${SC.map((s,i)=>`<label style="cursor:pointer"><input type="radio" name="s" value="${s}" ${i?'':'checked'} style="position:absolute;opacity:0" onchange="document.querySelectorAll('#layer .tile').forEach(t=>t.style.borderColor='');this.nextElementSibling.style.borderColor='var(--ac)'"><span class="tile" style="height:64px;${i?'':'border-color:var(--ac)'}">${sc(s,'',`width:100%;height:100%`)}</span></label>`).join('')}</div><label class="sm mut" style="display:block;margin-bottom:6px" for="nt">Legenda</label><textarea class="inp" id="nt" name="t" rows="3" maxlength="200" placeholder="Conte sobre sua construção, arte ou vídeo" required></textarea><div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p">Publicar</button></div></form>`)}
function shareTo(id){modal(`<h2 style="font-size:22px;margin-bottom:12px">Enviar para</h2>${D.chats.map(c=>`<button class="cli" style="border-radius:6px" data-a="sto" data-i="${c.u}" data-p="${id}">${av(c.u,40)}<b>${esc(U[c.u].n)}</b></button>`).join('')}<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="bt" data-a="mx">Cancelar</button></div>`)}
const A={
ff:e=>{ff=e;render()},
lk:i=>{D.lk[i]=!D.lk[i];save();R==='videos'?document.querySelector(`[data-a=lk][data-i="${i}"]`).classList.toggle('on',D.lk[i]):render()},
sv:i=>{D.sv[i]=!D.sv[i];save();toast(D.sv[i]?'Publicação salva':'Removida dos salvos');R==='videos'?document.querySelector(`[data-a=sv][data-i="${i}"]`).classList.toggle('on',D.sv[i]):render()},
fo:i=>{D.fo[i]=!D.fo[i];save();render()},
cm:i=>{open=open===+i?null:+i;render()},
shp:i=>shareTo(+i),
sto:(i,el)=>{const c=D.chats.find(x=>x.u===i);push(c,{me:1,k:'post',p:+el.dataset.p});closeM();toast('Enviado para '+U[i].n)},
tl:s=>toast(AL[s]),
pp:(i,el)=>{const v=el.closest('.vid');v.dataset.p=v.dataset.p?'':'1';v.classList.toggle('play',!v.dataset.p)},
jn:i=>{D.jn[i]=!D.jn[i];save();toast(D.jn[i]?'Você entrou na comunidade':'Você saiu da comunidade');render()},
oc:i=>{open=i;const c=D.chats.find(x=>x.u===i);c.un=0;pop=null;save();render()},
bk:()=>{open=null;render()},
pe:()=>{pop=pop==='e'?null:'e';refreshT()},pi:()=>{pop=pop==='i'?null:'i';refreshT()},pp2:()=>{pop=pop==='p'?null:'p';refreshT()},
em:e=>{const t=$('#ta');t.value+=e;t.focus()},
si:s=>{const c=D.chats.find(x=>x.u===open);pop=null;push(c,{me:1,k:'img',s});refreshT();reply(c)},
sp:i=>{const c=D.chats.find(x=>x.u===open);pop=null;push(c,{me:1,k:'post',p:+i});refreshT();reply(c)},
fi:()=>$('#fi').click(),
rd:()=>{rd=1;D.nt=1;save();render()},
pt:i=>{D.tab=i;save();render()},
ed:()=>{const p=D.pf;modal(`<h2 style="font-size:24px;margin-bottom:14px">Editar perfil</h2><form data-f="ep"><label class="sm mut" for="en">Nome</label><input class="inp" id="en" name="name" maxlength="30" value="${esc(p.name)}" required style="margin:6px 0 14px"><label class="sm mut" for="eh">Título do Studio</label><input class="inp" id="eh" name="head" maxlength="60" value="${esc(p.head)}" style="margin:6px 0 14px"><label class="sm mut" for="eb">Biografia</label><textarea class="inp" id="eb" name="bio" rows="3" maxlength="160" style="margin:6px 0 14px">${esc(p.bio)}</textarea><div class="sm mut" style="margin-bottom:6px">Disponibilidade</div><div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${['Aceitando projetos','Agenda cheia','Indisponível'].map((s,i)=>`<label class="chip"><input type="radio" name="st" value="${i}" ${p.st===i?'checked':''} style="margin-right:8px">${s}</label>`).join('')}</div><div class="row" style="justify-content:flex-end"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p">Salvar alterações</button></div></form>`)},
ct:()=>modal(`<h2 style="font-size:24px;margin-bottom:6px">Pedir orçamento</h2><p class="mut" style="margin:0 0 14px">A mensagem vai direto para a caixa de entrada de ${esc(D.pf.name)}.</p><form data-f="ctf"><textarea class="inp" name="t" rows="4" placeholder="Conte o que você precisa e para quando" required></textarea><div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p">Enviar pedido</button></div></form>`),
cart:i=>{D.cart[i]=!D.cart[i];save();render()},
ac:c=>{D.ac=c;document.documentElement.style.setProperty('--ac',c);save();render()},
sw:i=>{D['s'+i]=D['s'+i]===0?1:0;save();render()},
rs:()=>{try{localStorage.removeItem('axolot-v3')}catch(e){}location.reload()},
new:()=>newPost(),mx:()=>closeM(),mc:(_,el,e)=>{if(e.target===el)closeM()},toast:t=>toast(t),
more:()=>modal(`<h2 style="font-size:22px;margin-bottom:10px">Mais</h2>${NAV.filter(n=>!MOB.includes(n[0])).map(n=>`<a href="#/${n[0]}" class="nv" data-a="mx">${ic(n[1])}<span style="display:inline!important">${n[2]}</span></a>`).join('')}<button class="bt p" style="width:100%;margin-top:12px" data-a="new">${ic('plus')}Criar publicação</button>`)};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(f){if(el.tagName==='A'&&el.dataset.a==='toast')e.preventDefault();f(el.dataset.i,el,e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM();if(e.target.id==='ta'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.target.form.requestSubmit()}});
document.addEventListener('input',e=>{if(e.target.id==='qi'){q=e.target.value;const p=e.target.selectionStart;render();const n=$('#qi');n.focus();n.setSelectionRange(p,p)}if(e.target.id==='ta'){e.target.style.height='auto';e.target.style.height=e.target.scrollHeight+'px'}});
document.addEventListener('change',e=>{if(e.target.id==='fi'&&e.target.files[0]){const r=new FileReader(),c=D.chats.find(x=>x.u===open);r.onload=()=>{pop=null;c.m.push({me:1,k:'img',src:r.result,h:hm()});refreshT();reply(c)};r.readAsDataURL(e.target.files[0])}});
document.addEventListener('submit',e=>{const f=e.target.dataset.f;if(!f)return;e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
if(f==='sd'){const v=d.t===undefined?$('#ta').value:d.t;const t=v.trim();if(!t)return;const c=D.chats.find(x=>x.u===open);push(c,{me:1,t});$('#ta').value='';pop=null;refreshT();reply(c)}
if(f==='cm'){const t=(d.t||'').trim();if(!t)return;const i=+e.target.dataset.i;(cm[i]=cm[i]||[]).push(['bia',t]);render()}
if(f==='np'){D.mine.unshift({id:Date.now(),u:'bia',s:d.s,cat:'Construções',t:d.t.trim(),h:'agora',l:0,c:[]});save();closeM();ff='Para você';location.hash='#/inicio';render();toast('Publicado')}
if(f==='ep'){Object.assign(D.pf,{name:d.name.trim()||D.pf.name,head:d.head.trim(),bio:d.bio.trim(),st:+d.st});save();closeM();render();toast('Alterações salvas')}
if(f==='ctf'){closeM();toast('Pedido enviado. Resposta em até 24 h')}});
/* ===== v4: Liquid Glass, vídeos, personalização, resultados, aparência ===== */
Object.assign(P,{pause:'M8 5v14M16 5v14',fs:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',vol:'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6',mute:'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',brush:'M4 20c3 0 4-1 4-3a3 3 0 0 1 3-3l8-8a2 2 0 0 0-3-3l-8 8a3 3 0 0 0-3 3c0 3-1 4-3 6z',check:'M5 12.5l4.5 4.5L19 7'});
const PFD={av:null,bn:null,avz:100,avx:50,avy:50,bnz:100,bnx:50,bny:50,pc:'#e8a0a8',font:'bric',fx:'none',frame:'none',anim:'none',decor:[],cant:0,tag:'',bs:'land',bc:null,links:[]};
D.pf=Object.assign({},PFD,D.pf);D.prefs=Object.assign({th:'dark',ac:'#f5b400',ic:'line',icc:'padrao',self:0},D.prefs||{});D.ev=D.ev||[];D.joined=D.joined||new Date().toISOString();
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const fmt=s=>{s=Math.floor(s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const isVid=p=>p.dur||p.vid,allPosts=()=>D.mine.concat(POSTS),ttl=t=>t.split(/[.:]/)[0].slice(0,90),nf=n=>n.toLocaleString('pt-BR');
const ev=(k,id)=>{D.ev.push({t:Date.now(),k,id,by:'bia'});if(D.ev.length>5000)D.ev.splice(0,500);save()};
const viewsOf=p=>(p.v||0)+D.ev.filter(e=>e.k==='view'&&e.id===p.id).length;
const lkn=id=>{const p=allPosts().find(x=>x.id===id);return nf((p?p.l:0)+(D.lk[id]?1:0))};
POSTS.forEach(p=>p.ex=1);
POSTS.splice(1,0,{id:7,u:'reino',s:'build',cat:'Construções',ex:1,t:'Castelo do Reino de Pedra do zero: do primeiro bloco à torre principal. Mostro o planejamento, a paleta de blocos e os erros que custaram horas.',h:'ontem',l:3120,c:[['lobo','Melhor episódio da série.']],dur:1325,v:48200});
POSTS.splice(4,0,{id:8,u:'lobo',s:'cave',cat:'Comunidade',ex:1,t:'Sobrevivência hardcore: 100 dias só em cavernas. Neste episódio chego ao nível da lava e monto a base.',h:'2 d',l:2210,c:[],dur:872,v:21900});
POSTS.push({id:9,u:'pixel',s:'nether',cat:'Comunidade',ex:1,t:'Tutorial completo de hub do Nether: túneis de gelo, portais nomeados e organização de coordenadas.',h:'3 d',l:1180,c:[],dur:1640,v:15300},{id:10,u:'mare',s:'sea',cat:'Comunidade',ex:1,t:'Expedição de barco até o fim do mapa. Quanto tempo leva para cruzar um oceano inteiro?',h:'4 d',l:640,c:[],dur:600,v:9400});
VIDS.forEach(v=>v.ex=1);COMS.forEach(c=>c.ex=1);
/* armazenamento de vídeos (IndexedDB) */
let DB=null;const VU={};
const idb=()=>new Promise(r=>{try{const q=indexedDB.open('axolot',1);q.onupgradeneeded=()=>q.result.createObjectStore('v');q.onsuccess=()=>{DB=q.result;r()};q.onerror=()=>r()}catch(e){r()}});
const vput=(k,b)=>new Promise(r=>{if(!DB)return r(0);const t=DB.transaction('v','readwrite');t.objectStore('v').put(b,k);t.oncomplete=()=>r(1);t.onerror=()=>r(0)});
const vall=()=>new Promise(r=>{if(!DB)return r();const q=DB.transaction('v').objectStore('v').openCursor();q.onsuccess=()=>{const c=q.result;if(c){VU[c.key]=URL.createObjectURL(c.value);c.continue()}else r()};q.onerror=()=>r()});
const rz=(f,mx)=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,mx/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.86))};i.onerror=no;i.src=r.result};r.onerror=no;r.readAsDataURL(f)});
const vmeta=f=>new Promise((ok,no)=>{const v=document.createElement('video');v.preload='metadata';v.muted=true;v.src=URL.createObjectURL(f);v.onloadedmetadata=()=>{v.currentTime=Math.min(1,(v.duration||2)/2)};v.onseeked=()=>{const c=document.createElement('canvas'),k=Math.min(1,640/v.videoWidth);c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);ok({dur:v.duration,poster:c.toDataURL('image/jpeg',.8)})};v.onerror=no});
/* aparência */
const mq=matchMedia('(prefers-color-scheme: light)');
function applyP(){const p=D.prefs,light=p.th==='light'||(p.th==='auto'&&mq.matches),h=document.documentElement;h.dataset.th=light?'light':'dark';h.dataset.ic=p.ic;let a=p.ac;if(light&&a==='#ffffff')a='#111113';h.style.setProperty('--ac',a);const n=parseInt(a.slice(1),16),l=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;h.style.setProperty('--onac',l>.6?'#090909':'#ffffff');const IC={padrao:'currentColor',tx:'var(--tx)',mut:'var(--mut)',ac:'var(--ac)'};h.style.setProperty('--icc',IC[p.icc||'padrao']||'currentColor')}
mq.addEventListener('change',applyP);
/* rotas e navegação */
const RT=['criarcom','comunidade','lista','inicio','explorar','videos','comunidades','mensagens','notificacoes','studio','perfil','config','personalizar','resultados','assistir'];
const SIDE=[['comunidades','com','Comunidades'],['notificacoes','bell','Notificações'],['studio','studio','Studio'],['resultados','chart','Resultados'],['config','gear','Configurações']];
const GB=[['inicio','home','Início'],['videos','vid','Vídeos'],['+'],['mensagens','msg','Mensagens'],['perfil','user','Perfil']];
let DR=null,lastR=null,WID=null,LK=null,FO=null,ctab='img',RG=30;
function initBar(){const g=$('#gbar');g.innerHTML='<i class="gp"></i>'+GB.map(b=>b[0]==='+'?`<button class="gi gplus" data-a="new" aria-label="Criar publicação">${ic('plus',24)}</button>`:`<a href="#/${b[0]}" class="gi" data-r="${b[0]}" aria-label="${b[2]}">${ic(b[1],24)}<b class="gb" hidden></b></a>`).join('')}
function nav(){const b=(k)=>k==='mensagens'?unread():0;$('#nav').innerHTML=`<a href="#/inicio" class="logo" aria-label="Axolot, página inicial">${LOGO}axolot</a>`+SIDE.map(([k,i,l])=>`<a href="#/${k}" class="nv ${R===k?'on':''}" ${R===k?'aria-current="page"':''}>${ic(i)}<span>${l}</span>${k==='notificacoes'&&nun()?`<b class="dot">${nun()}</b>`:''}</a>`).join('')+`<button class="bt p" data-a="new" style="margin-top:14px">${ic('plus')}Criar publicação</button>`;
const idx=GB.findIndex(x=>x[0]===R),p=document.querySelector('.gp');if(p){p.style.opacity=idx<0||GB[idx][0]==='+'?0:1;p.style.transform=`translateX(${Math.max(idx,0)*62}px)`}
document.querySelectorAll('.gi[data-r]').forEach(a=>{const on=a.dataset.r===R;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');const n=b(a.dataset.r),e=a.querySelector('.gb');e.hidden=!n;e.textContent=n})}
function go(){const[h,a]=(location.hash.replace('#/','')||'inicio').split('/');const nr=RT.includes(h)?h:'inicio';if(nr==='personalizar'&&R!=='personalizar')DR=JSON.parse(JSON.stringify(D.pf));WID=a?+a:null;ARG=a||null;for(const k in PS)PS[k].on=0;R=nr;pop=null;render();if(R!==lastR||R==='assistir')scrollTo(0,0);lastR=R}
function render(){nav();document.body.dataset.chat=(R==='mensagens'&&open)?'1':'';const m=$('#main');const f={inicio:feed,explorar:explore,videos:videos,comunidades:comms,mensagens:chat,notificacoes:notis,studio:()=>profile('studio'),perfil:()=>ARG&&ARG!=='bia'&&U[ARG]?otherProfile(ARG):profile(),config:config,personalizar:custom,resultados:results,assistir:watch,criarcom:criarCom,comunidade:()=>comDetail(ARG),lista:()=>listaBody(ARG)}[R];
m.className=((R==='mensagens'||R==='videos'||R==='assistir')?'fit ':'')+(R!==lastR?'pgx':'');
m.innerHTML=`<div class="bar">${LOGO}axolot<span class="row" style="margin-left:auto;gap:2px"><a class="act" href="#/notificacoes" aria-label="Notificações">${ic('bell',22)}${nun()?`<b class="dot" style="margin:0 0 0 -8px">${nun()}</b>`:''}</a><button class="act" data-a="more" aria-label="Menu">${ic('more',22)}</button></span></div>`+f();after()}
function after(){if(R==='videos'){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('play',e.isIntersecting&&e.intersectionRatio>.6&&!e.target.dataset.p)),{threshold:[.6]});document.querySelectorAll('.vid').forEach(v=>io.observe(v))}
if(R==='mensagens'){const s=$('.msgs');if(s)s.scrollTop=s.scrollHeight}
if(R==='assistir')attachW();
if(R==='inicio'){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);const id=+e.target.dataset.id;if(!VS.has('f'+id)){VS.add('f'+id);if(allPosts().find(p=>p.id===id&&p.u==='bia'))ev('view',id)}}}),{threshold:.6});document.querySelectorAll('.post[data-own]').forEach(p=>io.observe(p))}
if(LK){document.querySelectorAll(`[data-a=lk][data-i="${LK}"]`).forEach(b=>b.classList.add('burst'));LK=null}
if(FO){document.querySelectorAll(`[data-a=fo][data-i="${FO}"]`).forEach(b=>b.classList.add('pulse'));FO=null}
if(R==='personalizar')pv()}
const VS=new Set();
function closeM(){const m=$('#layer .mod');if(!m)return;m.classList.add('out');setTimeout(()=>{const x=$('#layer .mod');if(x&&x.classList.contains('out'))$('#layer').innerHTML=''},170)}
const skel=()=>`<div class="sk skel" aria-label="Carregando"></div>`;
/* feed */
function postCard(p){const L=D.lk[p.id],S=D.sv[p.id],n=lkn(p.id),cs=(p.c||[]).concat(cm[p.id]||[]),own=p.u==='bia',RP=!!(D.rps&&D.rps[p.id]),rc=RP?1:0;
const verif=`<svg viewBox="0 0 24 24" width="16" height="16" role="img" aria-label="Verificado" style="flex:none"><circle cx="12" cy="12" r="11" fill="var(--ac)"/><path d="M7 12.5l3 3 7-7" fill="none" stroke="var(--onac)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const flat=(s)=>p.src?`<img class="sc" src="${p.src}" alt="" style="border:0;aspect-ratio:auto;width:100%;height:100%;object-fit:cover;display:block">`:sc(p.s,'sc','border:0;aspect-ratio:auto;width:100%;height:100%;display:block');
const media=isVid(p)?`<a href="#/assistir/${p.id}" class="vpv" style="display:block;position:relative" aria-label="Assistir ao vídeo">${flat()}<span class="pbadge">${ic('play',26)}</span><span class="dur">${fmt(p.dur)}</span></a>`:flat();
const box=open===p.id?`<div style="padding:0 14px 14px;border-top:1px solid var(--bd)"><div style="padding-top:12px;display:flex;flex-direction:column;gap:10px">${cs.map(c=>`<div class="row" style="align-items:flex-start;gap:10px">${av(c[0],28)}<div><b class="sm">${esc(U[c[0]].n)}</b><div style="font-size:14px">${mfmt(c[1])}</div></div></div>`).join('')||'<div class="mut sm">Seja a primeira pessoa a comentar.</div>'}</div><form data-f="cm" data-i="${p.id}" class="row" style="margin-top:12px"><input class="inp" name="t" placeholder="Escreva um comentário" aria-label="Comentário" autocomplete="off"><button class="bt p">Enviar</button></form></div>`:'';
return `<article class="box post" data-id="${p.id}" ${own?'data-own':''} style="padding:0;margin-bottom:18px;border-radius:16px">
<div class="row" style="padding:14px 14px 0;gap:10px;align-items:flex-start">${av(p.u,44)}<div style="min-width:0;flex:1"><div class="row" style="gap:6px;flex-wrap:wrap"><a href="#/perfil/${p.u}"><b>${esc(U[p.u].n)}</b></a>${verif}${p.ex?'<span class="ex">Exemplo</span>':''}</div><div class="mut sm">@${U[p.u].h} · ${p.h}${isVid(p)?` · ${nf(viewsOf(p))} visualizações`:''}</div></div>${own?'':`<button class="bt sm ${D.fo[p.u]?'on':''}" data-a="fo" data-i="${p.u}" aria-pressed="${!!D.fo[p.u]}">${D.fo[p.u]?'Seguindo':'Seguir'}</button>`}<button class="act" data-a="pm" data-i="${p.id}" data-u="${p.u}" aria-label="Mais opções" style="padding:0 4px;min-height:36px">${ic('more',20)}</button></div>
<p style="margin:12px 14px;line-height:1.5">${mfmt(p.t)}</p>${pollHTML(p)}
${p.poll?'':`<div style="padding:0 14px"><div data-dz="${p.id}" style="position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--bd);aspect-ratio:${arOf(p)}">${media}</div></div>`}
<div class="row" style="padding:10px 10px 0;gap:2px"><button class="act ${L?'on':''}" data-a="lk" data-i="${p.id}" aria-pressed="${!!L}" aria-label="Curtir">${ic('heart',22)}${n}</button><button class="act" data-a="cm" data-i="${p.id}" aria-expanded="${open===p.id}" aria-label="Comentar">${ic('msg',22)}${cs.length}</button><button class="act ${RP?'on':''}" data-a="rp" data-i="${p.id}" aria-pressed="${RP}" aria-label="Republicar">${ic('repost',22)}${rc}</button><button class="act ${S?'on':''}" style="margin-left:auto" data-a="sv" data-i="${p.id}" aria-pressed="${!!S}" aria-label="Salvar">${ic('bm',22)}</button></div>
<div class="row" style="padding:8px 14px 14px;gap:10px">${cs.length?`<div class="row" style="gap:0">${cs.slice(0,3).map((c,i)=>`<span style="margin-left:${i?-8:0}px;display:flex;border-radius:8px;box-shadow:0 0 0 2px var(--c1)">${av(c[0],26)}</span>`).join('')}</div><span class="sm mut">${cs.length} ${cs.length>1?'comentários':'comentário'}</span>`:'<span class="sm mut">Seja a primeira pessoa a comentar</span>'}<button class="bt sm" style="margin-left:auto" data-a="cm" data-i="${p.id}">${open===p.id?'Fechar':'Comentar'}</button></div>
${box}</article>`}
/* reprodução dedicada */
const PS={};let WORD=[],WN=3,WLd=0;
const pst=id=>PS[id]||(PS[id]={t:0,on:0,dur:(allPosts().find(p=>p.id==id)||{}).dur||60,w:0,v:0});
const wroot=id=>document.querySelector(`.wi[data-id="${id}"]`);
function wItem(p){const src=VU[p.id],own=p.u==='bia';
return `<section class="wi" data-id="${p.id}"><div class="pl" data-id="${p.id}" data-dz="${p.id}">${src?`<video src="${src}" muted playsinline preload="metadata" ${p.src?`poster="${p.src}"`:''}></video>`:(p.src?`<img src="${p.src}" alt="">`:sc(p.s,'pv'))}<button class="pcv" data-a="tp" data-i="${p.id}" aria-label="Reproduzir ou pausar"></button><div class="pc"><button class="act" data-a="tp" data-i="${p.id}" data-pb aria-label="Reproduzir ou pausar">${ic('play',22)}</button><span class="tt sm">0:00 / ${fmt(p.dur)}</span><input type="range" class="rg" min="0" max="1000" value="0" aria-label="Linha do tempo" data-id="${p.id}">${src?`<button class="act" data-a="mu" data-i="${p.id}" aria-label="Som">${ic('mute',20)}</button>`:''}<button class="act qbtn" data-a="qual" data-i="${p.id}" aria-label="Qualidade do vídeo" title="Qualidade">${ic('gear',20)}<span class="qlab">…</span></button><button class="act" data-a="fs" data-i="${p.id}" aria-label="Tela cheia">${ic('fs',20)}</button></div></div>
<div class="wm"><h2 style="font-size:22px">${esc(ttl(p.t))}</h2><div class="row" style="margin:12px 0;flex-wrap:wrap">${av(p.u,44)}<div style="min-width:0"><b>${esc(U[p.u].n)}</b>${p.ex?'<span class="ex">Exemplo</span>':''}<div class="mut sm">@${U[p.u].h}</div></div>${!own?`<button class="bt sm ${D.fo[p.u]?'on':''}" data-a="fo" data-i="${p.u}">${D.fo[p.u]?'Seguindo':'Seguir'}</button>`:''}
<div class="wc" style="margin:0 0 0 auto"><button class="act ${D.lk[p.id]?'on':''}" data-a="lk" data-i="${p.id}" aria-label="Curtir">${ic('heart',22)}<span class="cnt">${lkn(p.id)}</span></button><button class="act" data-a="wc" data-i="${p.id}" aria-label="Comentários">${ic('msg',22)}<span class="cc">${(p.c||[]).length+(cm[p.id]||[]).length}</span></button><button class="act" data-a="shp" data-i="${p.id}" aria-label="Compartilhar">${ic('share',22)}</button><button class="act ${D.sv[p.id]?'on':''}" data-a="sv" data-i="${p.id}" aria-label="Salvar">${ic('bm',22)}</button></div></div>
<div class="box" style="padding:14px"><b><span class="vw">${nf(viewsOf(p))}</span> visualizações</b> <span class="mut sm">· ${p.h}</span><p style="margin:6px 0 0;color:var(--mut)">${esc(p.t)}</p></div>
<div class="wcm box" data-id="${p.id}" hidden style="margin-top:10px"><div class="wcl" style="display:flex;flex-direction:column;gap:10px;margin-bottom:10px">${(p.c||[]).concat(cm[p.id]||[]).map(c=>`<div class="row" style="align-items:flex-start;gap:10px">${av(c[0],28)}<div><b class="sm">${esc(U[c[0]].n)}</b><div style="font-size:14px">${mfmt(c[1])}</div></div></div>`).join('')||'<div class="mut sm wnone">Seja a primeira pessoa a comentar.</div>'}</div><form data-f="wcm" data-i="${p.id}" class="row"><input class="inp" name="t" placeholder="Escreva um comentário" aria-label="Comentário" autocomplete="off"><button class="bt p">Enviar</button></form></div></div></section>`}
const wend=()=>skel()||`<div class="empty box" style="margin:10px 0 30px"><b style="color:var(--tx)">Você viu tudo por enquanto</b><p>Novos vídeos aparecem aqui quando alguém publicar.</p><a class="bt p" href="#/inicio">Voltar ao feed</a></div>`;
function watch(){const L=allPosts().filter(isVid).concat(genRange(40).filter(isVid),genWatchRange(3)),cur=L.find(p=>p.id===WID)||L[0];if(!cur)return `<div class="empty">Nenhum vídeo ainda. <a class="bt p" href="#/inicio">Voltar ao feed</a></div>`;
WORD=[cur].concat(L.filter(p=>p.id!==cur.id));WN=Math.min(2,WORD.length);WLd=0;
return `<div class="wtop"><a class="act" href="#/inicio" style="display:inline-flex" aria-label="Voltar ao feed">${ic('back')}Feed</a></div><div class="ww" id="ww"><div id="wl">${WORD.slice(0,WN).map(wItem).join('')}</div><div id="wend">${wend()}</div></div>`}
let ioW=null;
function obsW(root){ioW.observe(root)}
function attachW(){ioW=new IntersectionObserver(es=>es.forEach(e=>{const id=e.target.dataset.id;if(e.isIntersecting&&e.intersectionRatio>=.5){e.target.classList.add('seen');pplay(id,1);history.replaceState(null,'','#/assistir/'+id)}else if(!e.isIntersecting||e.intersectionRatio<.2)pplay(id,0)}),{root:$('#ww'),threshold:[.2,.5]});document.querySelectorAll('.wi').forEach(obsW);
const io2=new IntersectionObserver(es=>{if(es[0].isIntersecting&&WN<WORD.length&&!WLd){WLd=1;setTimeout(()=>{if(R!=='assistir')return;const nx=WORD.slice(WN,WN+2);WN+=nx.length;$('#wl').insertAdjacentHTML('beforeend',nx.map(wItem).join(''));document.querySelectorAll('.wi:not([data-o])').forEach(w=>{w.dataset.o=1;obsW(w)});$('#wend').innerHTML=wend();WLd=0;io2.disconnect();io2.observe($('#wend'))},650)}},{root:$('#ww'),rootMargin:'200px'});io2.observe($('#wend'));document.querySelectorAll('.wi').forEach(w=>w.dataset.o=1)}
function pplay(id,on){const s=pst(id),r=wroot(id);if(!r)return;const v=r.querySelector('video');s.on=on?1:0;if(v){if(on)v.play().catch(()=>{s.on=0;wui(id)});else v.pause()}r.querySelector('.pl').classList.toggle('play',!!s.on);wui(id)}
function wui(id){const s=pst(id),r=wroot(id);if(!r)return;const v=r.querySelector('video');if(v){s.t=v.currentTime;if(isFinite(v.duration))s.dur=v.duration}const g=r.querySelector('.rg');if(document.activeElement!==g)g.value=s.dur?s.t/s.dur*1000:0;r.querySelector('.tt').textContent=fmt(s.t)+' / '+fmt(s.dur);r.querySelector('[data-pb]').innerHTML=ic(s.on?'pause':'play',22)}
setInterval(()=>{if(R!=='assistir')return;for(const id in PS){const s=PS[id];if(!s.on)continue;const r=wroot(id),v=r&&r.querySelector('video');if(!v)s.t+=.25;s.w+=.25;if(s.w>=3&&!s.v){s.v=1;ev('view',+id);const e=r&&r.querySelector('.vw');if(e)e.textContent=nf(viewsOf(allPosts().find(p=>p.id==id)))}wui(id);if(s.t>=s.dur-.3){s.t=0;if(v)v.currentTime=0;pplay(id,0);const nx=r&&r.nextElementSibling;if(nx&&nx.classList.contains('wi'))nx.scrollIntoView({behavior:'smooth'})}}},250);
/* personalização do perfil */
const FR=[['none','Sem moldura','Minimalistas'],['fina','Fina','Minimalistas'],['dupla','Dupla','Minimalistas'],['ponto','Pontilhada','Minimalistas'],['redondo','Redonda','Minimalistas'],['grama','Bloco de grama','Jogos'],['redstone','Redstone','Jogos'],['nether','Nether','Jogos'],['diamante','Diamante','Jogos'],['ouro','Ouro','Jogos'],['sakura','Sakura','Anime e fantasia'],['chama','Chama espiritual','Anime e fantasia'],['raio','Raio','Anime e fantasia'],['aurora','Aurora','Animadas'],['cosmos','Cósmica','Animadas']];
const FONTS={bric:["'Space Grotesk'",'Padrão'],pix:["'Silkscreen'",'Pixel'],ser:["'Instrument Serif'",'Serifada'],tec:["'Chakra Petch'",'Técnica'],mao:["'Caveat'",'Manuscrita']};
const FXN=[['none','Nenhum'],['glow','Brilho suave'],['grad','Gradiente'],['pxu','Sublinhado pixel'],['nether','Tema Nether'],['ender','Tema Ender'],['overworld','Tema Overworld']],ANIM=[['none','Sem animação'],['part','Partículas'],['chuva','Chuva de pixels'],['aurora','Aurora'],['brilho','Brilho deslizante']];
const DEC=['⛏️','💎','🐸','🔥','🌲','🧱','⭐','🎮','🌸','🗡️'],TAGS=['','Builder','Designer','Redstoner','Streamer','Dev de plugins','Editor de vídeo'],PCOL=['#e8a0a8','#8fc8e8','#a9d28f','#e8c670','#c4a8f0','#f0a35e','#ffffff'],BSC=['land','build','cave','art','sea','nether'];
const avP=(pf,s=104)=>`<div class="avw fr-${pf.frame}" style="width:${s}px;height:${s}px;--pa:${pf.pc}"><div class="im">${pf.av?`<div style="background:url(${pf.av}) ${pf.avx}% ${pf.avy}%/cover no-repeat;transform:scale(${pf.avz/100})"></div>`:`<svg viewBox="0 0 8 8" class="px" style="color:${U.bia.c}" aria-hidden="true"><use href="#s-av"/></svg>`}</div></div>`;
function bnH(pf){const ban=pf.bn?`<div class="bnim" style="background:url(${pf.bn}) ${pf.bnx}% ${pf.bny}%/cover no-repeat;transform:scale(${pf.bnz/100})"></div>`:pf.bc?`<div class="bnim" style="background:${pf.bc}"></div>`:sc(pf.bs,'',`position:absolute;inset:0;width:100%;height:100%`);
const pt=pf.anim==='part'||pf.anim==='chuva'?Array.from({length:16},(_,i)=>`<i style="left:${(i*41+7)%100}%;animation-delay:-${(i*.9)%6}s;animation-duration:${4+i%4}s"></i>`).join(''):'';
return `<div class="bn ${pf.cant?'cant':''}" style="--pa:${pf.pc}">${ban}<div class="an an-${pf.anim}">${pt}</div><div class="dec">${pf.decor.map(d=>`<span>${d}</span>`).join('')}</div></div>`}
let stats=()=>[[D.mine.length,'publicações'],[0,'seguidores'],[Object.values(D.fo).filter(Boolean).length,'seguindo']];
function profHeader(pf,pv){const f=FONTS[pf.font]||FONTS.bric,j=new Date(D.joined);
return `<div class="ph ${pv?'pvw':''}" style="--pa:${pf.pc}">${bnH(pf)}<div class="row" style="flex-wrap:wrap;gap:18px;align-items:flex-end;margin:-40px 0 0 20px;position:relative">${avP(pf,pv?84:104)}<div style="padding-bottom:6px;min-width:0"><h1 class="nm fx-${pf.fx}" style="font-family:${f[0]},sans-serif;font-size:${pv?24:30}px">${esc(pf.name)}</h1><span class="sm mut">@${esc(pf.user)}</span>${pf.tag?`<span class="ptag">${esc(pf.tag)}</span>`:''}</div></div><p style="padding:12px 0 0 20px;max-width:620px;margin:0;opacity:.9">${esc(pf.bio)}<br><span class="sm mut">Entrou em ${MESES[j.getMonth()]} de ${j.getFullYear()} · ${esc(pf.site)}</span></p>${serverCard(pf)}${(pf.links||[]).length?`<div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0 0 20px">${pf.links.map(l=>`<a class="lnk" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${ic("clip",14)}${esc(l.label)}</a>`).join("")}</div>`:""}<div class="row sm" style="gap:20px;margin:12px 0 0 20px;flex-wrap:wrap">${stats().map(s=>`${s[2]?`<a href="${s[2]}" style="color:inherit;text-decoration:none"><b style="font-size:15px">${s[0]}</b> <span class="mut">${s[1]}</span></a>`:`<span><b style="font-size:15px">${s[0]}</b> <span class="mut">${s[1]}</span></span>`}`).join('')}</div></div>`}
function postTiles(l,emp){return l.length?`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">${l.map(p=>`<a href="${isVid(p)?'#/assistir/'+p.id:'#/inicio'}" class="tile hov" style="aspect-ratio:${arOf(p)}">${p.src?`<img src="${p.src}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`:sc(p.s,'',`width:100%;height:100%`)}${isVid(p)?`<span class="dur">${fmt(p.dur)}</span>`:''}</a>`).join('')}</div>`:`<div class="empty box"><b style="color:var(--tx)">${emp}</b><p>Publique uma foto ou vídeo para ele aparecer aqui.</p><button class="bt p" data-a="new">${ic('plus')}Criar publicação</button></div>`}
const pubsBody=()=>postTiles(D.mine.filter(p=>!isVid(p)),'Nenhuma publicação ainda'),vidsBody=()=>postTiles(D.mine.filter(isVid),'Nenhum vídeo ainda');
function pv(){const e=$('#pv');if(!e)return;e.innerHTML=profHeader(DR,1);const d=$('#dirty');if(d)d.textContent=JSON.stringify(DR)===JSON.stringify(D.pf)?'Sem alterações':'Alterações não salvas'}
const gcard=(k,i,on,inner,l)=>`<button type="button" class="gc ${on?'on':''}" data-a="dr" data-k="${k}" data-i="${i}" aria-pressed="${on}">${inner}<span>${l}</span></button>`;
const sld=(k,l,mn,mx)=>`<label class="rgl"><span>${l}</span><input type="range" min="${mn}" max="${mx}" value="${DR[k]}" data-k="${k}" aria-label="${l}"></label>`;
function imgPanel(k,t){const has=DR[k];return `<div class="box" style="margin-bottom:14px"><b>${t}</b><div class="row" style="gap:8px;margin:12px 0;flex-wrap:wrap"><button class="bt" data-a="up" data-i="${k}">${ic('img')}${has?'Substituir imagem':'Enviar imagem'}</button>${has?`<button class="bt on" data-a="rm" data-i="${k}">Remover</button>`:''}</div>${has?`<div style="display:flex;flex-direction:column;gap:6px">${sld(k+'z','Zoom',100,300)}${sld(k+'x','Horizontal',0,100)}${sld(k+'y','Vertical',0,100)}</div>`:`<p class="mut sm" style="margin:0">${k==='av'?'Sem foto, o avatar em pixel é usado.':'Sem imagem, o banner usa uma cena ou cor lisa (aba abaixo).'}</p>`}</div>`}
function panel(){const t=ctab;
if(t==='img')return imgPanel('av','Foto de perfil')+imgPanel('bn','Banner')+`<div class="box"><b>Fundo do banner sem imagem</b><div class="gal" style="margin-top:12px">${BSC.map(s=>gcard('bs',s,!DR.bc&&DR.bs===s,sc(s,'',`width:100%;height:46px;border-radius:4px`),AL[s].split(' ')[0])).join('')}</div><label class="rgl" style="margin-top:12px"><span>Cor lisa</span><input type="color" value="${DR.bc||'#202020'}" data-k="bc" aria-label="Cor lisa do banner" style="flex:none;width:60px;height:36px"></label>${DR.bc?`<button class="bt sm on" data-a="dr" data-k="bc" data-i="">Usar cena</button>`:''}</div>`;
if(t==='cor')return `<div class="box"><b>Cor do perfil</b><p class="mut sm" style="margin:2px 0 12px">Aplicada em molduras, detalhes, partículas e título.</p><div class="row" style="gap:8px;flex-wrap:wrap">${PCOL.map(c=>`<button data-a="dr" data-k="pc" data-i="${c}" aria-label="Cor ${c}" aria-pressed="${DR.pc===c}" style="width:44px;height:44px;border-radius:8px;background:${c};border:3px solid ${DR.pc===c?'var(--tx)':'transparent'}"></button>`).join('')}<input type="color" value="${DR.pc}" data-k="pc" aria-label="Cor personalizada" style="width:44px;height:44px;border:0;background:none;padding:0"></div></div>`;
if(t==='nome')return `<div class="box"><label class="lab" style="margin-top:0" for="dn">Nome exibido</label><input class="inp" id="dn" maxlength="30" value="${esc(DR.name)}" data-k="name"><label class="lab" for="db">Biografia</label><textarea class="inp" id="db" rows="3" maxlength="160" data-k="bio">${esc(DR.bio)}</textarea><div class="lab">Estilo da fonte</div><div class="gal">${Object.entries(FONTS).map(([k,f])=>gcard('font',k,DR.font===k,`<span style="font:24px ${f[0]},sans-serif;color:var(--tx)">Aa</span>`,f[1])).join('')}</div><div class="lab">Efeito no nome</div><div class="row" style="gap:8px;flex-wrap:wrap">${FXN.map(f=>`<button class="chip ${DR.fx===f[0]?'on':''}" data-a="dr" data-k="fx" data-i="${f[0]}" aria-pressed="${DR.fx===f[0]}">${f[1]}</button>`).join('')}</div><div class="lab">Cartão de servidor</div><input class="inp" id="srv" value="${esc(DR.server||'')}" placeholder="jogar.seuservidor.net" data-k="server" aria-label="IP do servidor"><div class="lab">Links do perfil</div><div style="display:flex;flex-direction:column;gap:8px">${(DR.links||[]).map((l,i)=>`<div class="row" style="gap:8px"><span class="inp" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(l.url)}</span><button class="act" data-a="lkdel" data-i="${i}" aria-label="Remover link">${ic("x",18)}</button></div>`).join("")}<div class="row" style="gap:8px"><input class="inp" id="lu" placeholder="https://seusite.com" aria-label="Endereço do link"><button class="bt" data-a="lkadd">Adicionar</button></div><span class="sm mut">Até 3 links. Aparecem no seu perfil.</span></div><div class="lab">Título do perfil</div><div class="row" style="gap:8px;flex-wrap:wrap">${TAGS.map(f=>`<button class="chip ${DR.tag===f?'on':''}" data-a="dr" data-k="tag" data-i="${f}">${f||'Nenhum'}</button>`).join('')}</div></div>`;
if(t==='frame')return ['Minimalistas','Jogos','Anime e fantasia','Animadas'].map(g=>`<div class="box" style="margin-bottom:14px"><b>${g}</b><div class="gal" style="margin-top:12px">${FR.filter(f=>f[2]===g).map(f=>gcard('frame',f[0],DR.frame===f[0],`<div style="padding:8px">${avP(Object.assign({},DR,{frame:f[0]}),56)}</div>`,f[1])).join('')}</div></div>`).join('');
if(t==='efx')return `<div class="box"><b>Animação do banner</b><p class="mut sm" style="margin:2px 0 12px">Toque em uma opção para ver na prévia antes de salvar.</p><div class="gal">${ANIM.map(a=>gcard('anim',a[0],DR.anim===a[0],bnH(Object.assign({},DR,{anim:a[0],decor:[],cant:0})),a[1])).join('')}</div></div>`;
return `<div class="box"><b>Elementos decorativos</b><p class="mut sm" style="margin:2px 0 12px">Até 4 itens no canto do banner.</p><div class="row" style="gap:8px;flex-wrap:wrap">${DEC.map(d=>`<button class="chip ${DR.decor.includes(d)?'on':''}" style="font-size:20px" data-a="dd" data-i="${d}" aria-pressed="${DR.decor.includes(d)}">${d}</button>`).join('')}</div><div class="lab">Detalhes exclusivos</div><button class="chip ${DR.cant?'on':''}" data-a="dr" data-k="cant" data-i="${DR.cant?0:1}" aria-pressed="${!!DR.cant}">Cantos em pixel no banner</button></div>`}
function custom(){const T=[['img','Imagens'],['cor','Cores'],['nome','Nome e fonte'],['frame','Molduras'],['efx','Efeitos'],['dec','Decoração']];
return `<div class="wrap" style="max-width:1100px"><div class="row" style="flex-wrap:wrap;margin-bottom:14px"><a class="act" href="#/perfil" aria-label="Voltar ao perfil">${ic('back')}</a><div style="flex:1;min-width:180px"><h1 style="font-size:30px">Personalizar perfil</h1><span class="sm mut" id="dirty" role="status">Sem alterações</span></div><button class="bt" data-a="pdisc">Descartar</button><button class="bt p" data-a="psave" id="sv2">Salvar personalização</button></div>
<div class="cust"><div><div class="tabs" role="tablist">${T.map(x=>`<button class="tab ${ctab===x[0]?'on':''}" role="tab" aria-selected="${ctab===x[0]}" data-a="ct2" data-i="${x[0]}" title="${x[1]}" aria-label="${x[1]}">${ic(IBT_ICON[x[0]]||"img",22)}</button>`).join('')}</div><div id="pp">${panel()}</div></div><div class="cv"><div class="box" style="padding:14px"><div class="sm mut" style="margin-bottom:8px">Prévia: como outras pessoas verão</div><div id="pv"></div></div></div></div><input type="file" id="fav" accept="image/*" hidden><input type="file" id="fbn" accept="image/*" hidden></div>`}
function rf(){$('#pp').innerHTML=panel();pv()}
/* resultados */
function results(){const days=RG,now=Date.now(),a=now-days*864e5,b=a-days*864e5,ids=new Set(D.mine.map(p=>p.id)),self=D.prefs.self;
const own=D.ev.filter(e=>ids.has(e.id)&&(self||e.by!=='bia')),cur=own.filter(e=>e.t>=a),pre=own.filter(e=>e.t>=b&&e.t<a);
const val=(l,k)=>k==='reach'?new Set(l.filter(e=>e.k==='view').map(e=>e.by)).size:l.filter(e=>e.k===k).length;
const K=[['view','Visualizações'],['reach','Alcance'],['like','Curtidas'],['comment','Comentários'],['share','Compartilhamentos'],['seg','Novos seguidores']];
const dl=(k)=>{const c=val(cur,k),p=val(pre,k);return p?`${c>=p?'+':''}${Math.round((c-p)/p*100)}% vs. período anterior`:'sem base de comparação'};
const nb=days===90?13:days,st=days/nb*864e5,bk=Array.from({length:nb},(_,i)=>cur.filter(e=>e.k==='view'&&e.t>=a+i*st&&e.t<a+(i+1)*st).length),mx=Math.max(1,...bk);
const pts=bk.map((v,i)=>`${i*(600/Math.max(nb-1,1))},${170-v/mx*150}`).join(' ');
const chart=cur.some(e=>e.k==='view')?`<svg viewBox="0 0 600 180" style="width:100%;height:auto" role="img" aria-label="Evolução das visualizações"><polyline points="0,170 ${pts} 600,170" fill="var(--ac)" fill-opacity=".12" stroke="none"/><polyline points="${pts}" fill="none" stroke="var(--ac)" stroke-width="2.5" stroke-linejoin="round"/></svg>`:`<div class="empty" style="padding:30px 0">Nenhuma visualização registrada neste período.</div>`;
const eng=D.mine.map(p=>({p,v:cur.filter(e=>e.id===p.id&&e.k==='view').length,l:cur.filter(e=>e.id===p.id&&e.k==='like').length,c:cur.filter(e=>e.id===p.id&&e.k==='comment').length,s:cur.filter(e=>e.id===p.id&&e.k==='share').length}));eng.forEach(x=>x.t=x.v+x.l+x.c+x.s);
const list=(arr,key,lab)=>arr.filter(x=>x[key]>0).sort((m,n)=>n[key]-m[key]).slice(0,5);
const rows=(arr,key,lab)=>arr.length?arr.map(x=>`<div class="row" style="padding:8px 0">${x.p.src?`<img src="${x.p.src}" alt="" style="width:64px;height:40px;object-fit:cover;border-radius:4px">`:sc(x.p.s,'',`width:64px;height:40px;border-radius:4px;flex:none`)}<div style="flex:1;min-width:0"><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttl(x.p.t))}</div><div class="bar2" style="margin-top:6px"><i style="width:${x[key]/arr[0][key]*100}%"></i></div></div><b>${nf(x[key])}</b></div>`).join(''):`<div class="mut sm">Sem dados neste período.</div>`;
const mt=Math.max(1,...eng.map(x=>x.t));
return `<div class="wrap"><div class="row" style="flex-wrap:wrap;margin-bottom:6px"><h1 style="font-size:34px;flex:1">Resultados</h1><div class="row" style="gap:6px" role="group" aria-label="Período">${[7,30,90].map(d=>`<button class="chip ${RG===d?'on':''}" data-a="rg" data-i="${d}" aria-pressed="${RG===d}">${d} dias</button>`).join('')}</div></div>
<p class="mut sm" style="margin:0 0 16px;max-width:60ch">Os números vêm das interações registradas nas suas publicações. Esta versão ainda não tem servidor, então só entram interações feitas neste aparelho.</p>
<label class="row" style="margin-bottom:16px;gap:10px"><button class="sw ${self?'on':''}" data-a="self" role="switch" aria-checked="${!!self}" aria-label="Modo de teste"></button><span class="sm">Modo de teste: contar também as minhas próprias interações</span></label>
${D.mine.length?'':`<div class="empty box" style="margin-bottom:16px"><b style="color:var(--tx)">Você ainda não publicou nada</b><p>Publique uma foto ou vídeo para acompanhar os resultados.</p><button class="bt p" data-a="new">${ic('plus')}Criar publicação</button></div>`}
<div class="kp">${K.map(k=>`<div class="box"><div class="dl">${k[1]}</div><div class="kn">${k[0]==='seg'?'—':nf(val(cur,k[0]))}</div><div class="dl">${k[0]==='seg'?'depende do servidor':dl(k[0])}</div></div>`).join('')}</div>
<div class="box" style="margin-top:14px"><h3 style="font-size:20px;margin-bottom:10px">Evolução das visualizações</h3>${chart}</div>
<div class="box" style="margin-top:14px"><h3 style="font-size:20px;margin-bottom:6px">Crescimento de seguidores</h3><p class="mut sm" style="margin:0">Sem seguidores registrados. O gráfico aparece quando houver dados de seguidores.</p></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;margin-top:14px"><div class="box"><h3 style="font-size:20px">Melhor desempenho</h3>${rows(list(eng,'t'),'t')}</div><div class="box"><h3 style="font-size:20px">Vídeos mais assistidos</h3>${rows(list(eng.filter(x=>isVid(x.p)),'v'),'v')}</div><div class="box"><h3 style="font-size:20px">Mais curtidas</h3>${rows(list(eng,'l'),'l')}</div></div>
<div class="box" style="margin-top:14px"><h3 style="font-size:20px;margin-bottom:8px">Engajamento por publicação</h3>${eng.length?eng.map(x=>`<div class="row" style="padding:6px 0"><div style="flex:0 0 38%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttl(x.p.t))}</div><div class="bar2" style="flex:1"><i style="width:${x.t/mt*100}%"></i></div><span class="sm mut" style="flex:0 0 150px;text-align:right">${x.l} curt. · ${x.c} com. · ${x.s} comp.</span></div>`).join(''):'<div class="mut sm">Sem publicações.</div>'}</div></div>`}
/* explorar (dentro de Vídeos) */
function explore(){const ql=q.trim().toLowerCase(),has=(s)=>!ql||s.toLowerCase().includes(ql);
const us=Object.keys(U).filter(u=>u!=='bia'&&has(U[u].n+' '+U[u].h)),vs=VIDS.filter(v=>has(v.t+v.tg.join(' ')+U[v.u].n)),ps=allPosts().filter(p=>has(p.t+U[p.u].n)),cs=COMS.filter(c=>has(c.n+c.d)),tags=[...new Set(VIDS.flatMap(v=>v.tg).concat(['#redstone','#vilamedieval','#shaders','#speedrun','#skins','#thumbnails']))].filter(has);
const H=t=>`<h2 style="font-size:22px;margin:22px 0 12px">${t}</h2>`;
const usH=us.length?H('Criadores')+`<div class="tabs">${us.map(u=>`<button class="box row hov" style="flex:none;padding:14px;gap:12px" data-a="prof" data-i="${u}" aria-label="Ver perfil de ${esc(U[u].n)}">${av(u,44)}<div style="text-align:left"><b>${esc(U[u].n)}</b><div class="mut sm">@${U[u].h}</div></div></button>`).join('')}</div>`:'';
const vsH=vs.length?H('Vídeos')+`<div class="tabs">${vs.map(v=>`<a href="#/videos" class="tile hov" style="flex:none;width:130px;aspect-ratio:9/14">${sc(v.s,'',`width:100%;height:100%`)}<span class="dur" style="left:8px;right:auto;bottom:8px;max-width:114px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(v.t)}</span></a>`).join('')}</div>`:'';
const psH=ps.length?H(ql?'Publicações':'Publicações em alta')+`<div class="mosaic">${ps.map((p,i)=>`<a href="${isVid(p)?'#/assistir/'+p.id:'#/inicio'}" class="tile hov" style="height:${[150,110,130,170][i%4]}px">${p.src?`<img src="${p.src}" alt="" style="width:100%;height:100%;object-fit:cover">`:sc(p.s,'',`width:100%;height:100%`)}${isVid(p)?`<span class="dur">${fmt(p.dur)}</span>`:''}</a>`).join('')}</div>`:'';
const csH=cs.length?H('Comunidades')+`<div class="tabs">${cs.map(c=>`<a href="#/comunidades" class="box hov" style="flex:none;width:210px;padding:0;overflow:hidden">${sc(c.s,'',`width:100%;height:60px`)}<div style="padding:12px"><b>${c.n}</b><div class="mut sm">${c.d}</div></div></a>`).join('')}</div>`:'';
const tgH=tags.length?H('Hashtags')+`<div class="row" style="gap:8px;flex-wrap:wrap">${tags.map(t=>`<button class="chip" data-a="qs" data-i="${t}">${t}</button>`).join('')}</div>`:'';
return `<div class="wrap"><div class="row" style="margin-bottom:12px"><a class="act" href="#/videos" aria-label="Voltar aos vídeos">${ic('back')}</a><label style="position:relative;flex:1;display:block"><span class="mut" style="position:absolute;left:14px;top:10px">${ic('search')}</span><input class="inp" id="qi" style="padding-left:44px" placeholder="Buscar pessoas, vídeos, publicações e comunidades" value="${esc(q)}" aria-label="Buscar"></label></div>
<div class="tabs">${['Construções','Redstone','PvP','Survival','Mods','Design','Artes'].map(c=>`<button class="chip ${q===c?'on':''}" data-a="qs" data-i="${c}">${c}</button>`).join('')}</div>
${ql&&!(us.length||vs.length||ps.length||cs.length||tags.length)?`<div class="empty">Nenhum resultado para “${esc(q)}”. Tente outro termo.</div>`:tgH+usH+vsH+psH+csH}</div>`}
/* configurações */
const ICC=[['padrao','Automática'],['tx','Branco/preto'],['mut','Cinza'],['ac','Destaque']];
function config(){const p=D.prefs,TH=[['dark','Escuro'],['light','Claro'],['auto','Automático']],IC=[['thin','Fino'],['line','Padrão'],['bold','Marcado'],['solid','Sólido'],['pixel','Pixel']],AC7=[['#ffffff','Branco'],['#f0a35e','Laranja'],['#e8c670','Amarelo'],['#8fc8e8','Azul'],['#c4a8f0','Roxo'],['#a9d28f','Verde'],['#e8a0a8','Rosa']];
return `<div class="wrap" style="max-width:680px"><h1 style="font-size:34px;margin-bottom:18px">Configurações</h1>
<div class="box"><h2 style="font-size:22px;margin-bottom:14px">Aparência e personalização</h2><div class="lab" style="margin-top:0">Tema</div><div class="row" style="gap:8px;flex-wrap:wrap" role="group" aria-label="Tema">${TH.map(t=>`<button class="chip ${p.th===t[0]?'on':''}" data-a="pp3" data-k="th" data-i="${t[0]}" aria-pressed="${p.th===t[0]}">${t[1]}</button>`).join('')}</div>
<div class="lab">Cor de destaque</div><div class="row" style="gap:8px;flex-wrap:wrap" role="group" aria-label="Cor de destaque">${AC7.map(c=>`<button data-a="pp3" data-k="ac" data-i="${c[0]}" aria-label="${c[1]}" aria-pressed="${p.ac===c[0]}" title="${c[1]}" style="width:44px;height:44px;border-radius:8px;background:${c[0]};border:3px solid ${p.ac===c[0]?'var(--tx)':'var(--bd)'}"></button>`).join('')}</div>
<div class="lab">Conjunto de ícones</div><div class="gal" style="grid-template-columns:repeat(auto-fill,minmax(110px,1fr))">${IC.map(i=>`<button class="gc ${p.ic===i[0]?'on':''}" data-a="pp3" data-k="ic" data-i="${i[0]}" aria-pressed="${p.ic===i[0]}"><span data-ic-prev="${i[0]}" style="display:flex;gap:8px;color:var(--tx)">${ic('home',22)}${ic('msg',22)}${ic('heart',22)}</span>${i[1]}</button>`).join('')}</div><div class="lab">Cor dos ícones</div><div class="row" style="gap:8px;flex-wrap:wrap" role="group" aria-label="Cor dos ícones">${ICC.map(c=>`<button class="chip ${(D.prefs.icc||'padrao')===c[0]?'on':''}" data-a="pp3" data-k="icc" data-i="${c[0]}" aria-pressed="${(D.prefs.icc||'padrao')===c[0]}">${c[1]}</button>`).join('')}</div></div>
<div class="box" style="margin-top:14px"><div class="row" style="justify-content:space-between;flex-wrap:wrap"><div><b>Perfil</b><div class="mut sm">Foto, banner, molduras e efeitos.</div></div><a class="ibt" href="#/personalizar" title="Personalizar perfil" aria-label="Personalizar perfil" data-tip="Personalizar perfil">${ic('brush',22)}</a></div></div>
<div class="box" style="margin-top:14px">${['Notificar novas mensagens','Notificar curtidas e comentários','Perfil visível para todos'].map((l,i)=>`<div class="row" style="justify-content:space-between;padding:10px 0;${i?'border-top:1px solid var(--bd)':''}"><span>${l}</span><button class="sw ${D['s'+i]!==0?'on':''}" data-a="sw" data-i="${i}" role="switch" aria-checked="${D['s'+i]!==0}" aria-label="${l}"></button></div>`).join('')}</div>
${secBox()}<div class="box" style="margin-top:14px"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px"><div><b>Conta business</b><div class="mut sm" style="margin-top:4px;max-width:46ch">Mostra o Carrinho do Criador no seu perfil, para publicar produtos. Quem não tem conta business vê a aba Marketplace no feed.</div></div><button class="sw ${D.prefs.biz?'on':''}" data-a="biz" role="switch" aria-checked="${!!D.prefs.biz}" aria-label="Conta business"></button></div></div><div class="box" style="margin-top:14px"><b>Levar para outro dispositivo</b><p class="mut sm" style="margin:4px 0 10px">Esta versão guarda tudo neste aparelho. Para usar o mesmo tema, cor, ícones e perfil em outro, copie o código e cole lá. Fotos e vídeos não entram no código. A sincronização automática exige uma conta com servidor.</p><textarea class="inp" id="cod" rows="3" readonly aria-label="Código de personalização">${esc(exportCode())}</textarea><div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="bt" data-a="cpy">Copiar código</button><button class="bt p" data-a="imp">Importar código colado</button></div></div>
<button class="bt" style="margin-top:14px" data-a="rs">Restaurar dados de demonstração</button></div>`}
const exportCode=()=>{const pf=Object.assign({},D.pf,{av:null,bn:null});return btoa(unescape(encodeURIComponent(JSON.stringify({prefs:D.prefs,pf}))))};
function newPost(){modal(`<h2 style="font-size:24px;margin-bottom:14px">Criar publicação</h2><form data-f="np2"><div class="sm mut" style="margin-bottom:8px">Escolha uma imagem da galeria</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">${SC.map((s,i)=>`<label style="cursor:pointer"><input type="radio" name="s" value="${s}" ${i?'':'checked'} style="position:absolute;opacity:0" onchange="document.querySelectorAll('#layer .tile').forEach(t=>t.style.borderColor='');this.nextElementSibling.style.borderColor='var(--ac)'"><span class="tile" style="height:60px;${i?'':'border-color:var(--ac)'}">${sc(s,'',`width:100%;height:100%`)}</span></label>`).join('')}</div><div class="row" style="gap:10px;margin-bottom:14px;flex-wrap:wrap"><button type="button" class="bt" data-a="nfp">${ic('img')}Foto ou vídeo do dispositivo</button><span class="sm mut" id="nfn">Nenhum arquivo</span></div><input type="file" id="nf" accept="image/*,video/*" hidden><label class="sm mut" style="display:block;margin-bottom:6px" for="nt">Legenda</label><textarea class="inp" id="nt" name="t" rows="3" maxlength="300" placeholder="Conte sobre sua construção, arte ou vídeo" required></textarea><div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p">Publicar</button></div></form>`)}
/* ações novas */
Object.assign(A,{
lk:(i,el)=>{const on=D.lk[i]=!D.lk[i],n=+i;if(!isNaN(n)){if(on)ev('like',n);else D.ev=D.ev.filter(e=>!(e.k==='like'&&e.id===n))}save();if(R==='videos'||R==='assistir'){el.classList.toggle('on',on);if(on){el.classList.remove('burst');void el.offsetWidth;el.classList.add('burst')}const c=el.querySelector('.cnt');if(c)c.textContent=lkn(n)}else{LK=on?i:null;render()}},
fo:i=>{const on=D.fo[i]=!D.fo[i];save();if(R==='videos'||R==='assistir'){document.querySelectorAll(`[data-a=fo][data-i="${i}"]`).forEach(b=>{b.textContent=on?'Seguindo':'Seguir';b.classList.toggle('on',on);b.classList.remove('pulse');void b.offsetWidth;b.classList.add('pulse')})}else{FO=i;render()}},
sto:(i,el)=>{const c=D.chats.find(x=>x.u===i),p=+el.dataset.p;push(c,{me:1,k:'post',p});ev('share',p);closeM();toast('Enviado para '+U[i].n)},
sp:i=>{const c=D.chats.find(x=>x.u===open);pop=null;push(c,{me:1,k:'post',p:+i});ev('share',+i);refreshT();reply(c)},
tp:i=>{const s=pst(i);pplay(i,!s.on)},
mu:(i,el)=>{const v=wroot(i).querySelector('video');v.muted=!v.muted;el.innerHTML=ic(v.muted?'mute':'vol',20)},
fs:(i)=>{const el=wroot(i).querySelector('.pl');if(document.fullscreenElement){document.exitFullscreen();return}(el.requestFullscreen?el.requestFullscreen():Promise.reject()).catch(()=>el.classList.toggle('theater'))},
wc:i=>{const b=document.querySelector(`.wcm[data-id="${i}"]`);b.hidden=!b.hidden},
qs:t=>{q=t;render();const n=$('#qi');if(n){n.focus()}},
ct2:i=>{ctab=i;render()},
dr:(i,el)=>{const k=el.dataset.k;DR[k]=(k==='cant')?+i:(i===''?null:i);if(k==='bs')DR.bc=null;rf()},
dd:i=>{const d=DR.decor,x=d.indexOf(i);if(x>=0)d.splice(x,1);else if(d.length<4)d.push(i);else toast('Máximo de 4 elementos');rf()},
up:i=>$('#f'+i).click(),
rm:i=>{DR[i]=null;rf()},
pdisc:()=>{location.hash='#/perfil'},
psave:async(_,el)=>{D.pf=JSON.parse(JSON.stringify(DR));if(save()){el.textContent='Salvo';el.classList.add('saved');toast('Perfil atualizado');pv();setTimeout(()=>{el.textContent='Salvar personalização';el.classList.remove('saved')},1500)}else toast('Não foi possível salvar: imagem muito grande')},
rg:i=>{RG=+i;render()},
self:()=>{D.prefs.self=D.prefs.self?0:1;save();render()},
pp3:(i,el)=>{D.prefs[el.dataset.k]=i;save();applyP();render()},
cpy:()=>{const t=$('#cod');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(()=>toast('Código copiado')).catch(()=>{try{document.execCommand('copy');toast('Código copiado')}catch(e){toast('Selecione e copie o código')}})},
imp:()=>modal(`<h2 style="font-size:22px;margin-bottom:10px">Importar código</h2><form data-f="imf"><textarea class="inp" name="c" rows="4" placeholder="Cole o código aqui" required></textarea><div class="row" style="justify-content:flex-end;margin-top:14px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p">Importar</button></div></form>`),
nfp:()=>$('#nf').click(),
rs:()=>{try{localStorage.removeItem('axolot-v4');localStorage.removeItem('axolot-v3')}catch(e){}location.reload()},
more:()=>modal(`<h2 style="font-size:22px;margin-bottom:10px">Menu</h2>${SIDE.map(n=>`<a href="#/${n[0]}" class="nv" data-a="mx">${ic(n[1])}<span style="display:inline!important">${n[2]}</span></a>`).join('')}`),
new:()=>newPost(),
oc:i=>{open=i;const c=D.chats.find(x=>x.u===i);c.un=0;pop=null;save();if(R==='mensagens')render();else location.hash='#/mensagens'},
});
Object.assign(A,{
rp:i=>{D.rps=D.rps||{};D.rps[i]=!D.rps[i];save();render()},
flt:()=>{FLT=FLT?0:1;render()},
pm:(id,el)=>{const u=el.dataset.u,opts=[['sv',D.sv[id]?'Remover dos salvos':'Salvar publicação',ic('bm',20)],['shp','Enviar para uma conversa',ic('share',20)]].concat(u==='bia'?[]:[['fo',D.fo[u]?'Deixar de seguir '+U[u].n:'Seguir '+U[u].n,ic('user',20)]]);
modal(`<h2 style="font-size:20px;margin-bottom:10px">Opções</h2>${opts.map(o=>`<button class="cli" style="border-radius:6px;min-height:52px" data-a="pact" data-k="${o[0]}" data-i="${id}" data-u="${u}">${o[2]}<span>${o[1]}</span></button>`).join('')}<div class="row" style="justify-content:flex-end;margin-top:8px"><button class="bt" data-a="mx">Fechar</button></div>`)},
pact:(id,el)=>{const k=el.dataset.k,u=el.dataset.u;closeM();setTimeout(()=>{if(k==='sv')A.sv(id,el);else if(k==='shp')shareTo(+id);else if(k==='fo')A.fo(u)},180)}
});
/* ouvintes novos */
document.addEventListener('input',e=>{const t=e.target,k=t.dataset&&t.dataset.k;if(R==='personalizar'&&k){DR[k]=t.type==='range'?+t.value:t.value;pv()}
if(t.classList&&t.classList.contains('rg')){const id=t.dataset.id,s=pst(id),r=wroot(id),v=r.querySelector('video'),tm=t.value/1000*s.dur;if(v)v.currentTime=tm;s.t=tm;wui(id)}});
document.addEventListener('change',async e=>{const t=e.target;
if(t.id==='fav'||t.id==='fbn'){const k=t.id==='fav'?'av':'bn',f=t.files[0];if(!f)return;try{DR[k]=await rz(f,k==='av'?600:1600);Object.assign(DR,{[k+'z']:100,[k+'x']:50,[k+'y']:50});rf()}catch(x){toast('Não foi possível ler essa imagem')}t.value=''}
if(t.id==='nf'&&t.files[0]){$('#nfn').textContent=t.files[0].name}});
document.addEventListener('submit',async e=>{const f=e.target.dataset.f,d=Object.fromEntries(new FormData(e.target));
if(f==='wcm'){e.preventDefault();const t=(d.t||'').trim();if(!t)return;const i=+e.target.dataset.i;(cm[i]=cm[i]||[]).push(['bia',t]);ev('comment',i);const b=e.target.closest('.wcm');b.querySelector('.wnone')?.remove();b.querySelector('.wcl').insertAdjacentHTML('beforeend',`<div class="row" style="align-items:flex-start;gap:10px">${av('bia',28)}<div><b class="sm">${esc(U.bia.n)}</b><div style="font-size:14px">${esc(t)}</div></div></div>`);e.target.reset();const c=wroot(i).querySelector('.cc');c.textContent=+c.textContent+1}
if(f==='imf'){e.preventDefault();try{const o=JSON.parse(decodeURIComponent(escape(atob(d.c.trim()))));D.prefs=Object.assign(D.prefs,o.prefs);D.pf=Object.assign({},D.pf,o.pf,{av:D.pf.av,bn:D.pf.bn});save();applyP();closeM();render();toast('Personalização importada')}catch(x){toast('Código inválido')}}
if(f==='np2'){e.preventDefault();const form=e.target,file=form.querySelector('#nf').files[0],b=form.querySelector('.bt.p');b.disabled=true;b.textContent='Publicando…';const p={id:Date.now(),u:'bia',s:d.s,cat:'Construções',t:d.t.trim(),h:'agora',l:0,c:[]};
try{if(file){if(file.type.startsWith('image/'))p.src=await rz(file,1400);else if(file.type.startsWith('video/')){const m=await vmeta(file);p.dur=m.dur;p.src=m.poster;p.vid=1;p.ar=snapAR(await arFrom(m.poster));if(!(await vput(p.id,file)))throw 0;VU[p.id]=URL.createObjectURL(file)}}
D.mine.unshift(p);if(!save()){D.mine.shift();throw 1}closeM();ff='Para você';if(location.hash!=='#/inicio')location.hash='#/inicio';else render();toast(p.vid?'Vídeo publicado':'Publicado')}catch(x){b.disabled=false;b.textContent='Publicar';toast('Não foi possível publicar esse arquivo')}}});
/* inicialização */
document.querySelectorAll('.post').length;
D.cmt=D.cmt||{};cm=D.cmt;
let ARG=null;
const VLK=[12400,8100,5600,3200];
const SEEDV=[[['reino','Essa cena da lava é absurda.']],[['lobo','Quanto tempo levou?']],[['cubo','Salvei pra ver de novo.']],[['pixel','Ficou muito claro, obrigado!']]];
const FOL={lobo:8400,reino:21300,mare:3900,cubo:6100,pixel:9800},FING={lobo:124,reino:310,mare:88,cubo:207,pixel:150};
const SCENE={lobo:'cave',reino:'build',mare:'sea',cubo:'art',pixel:'nether'};
const UB={lobo:'Explorador de cavernas. Survival hardcore, lava e ouro.',reino:'Equipe de builders. Castelos e vilas medievais em série.',mare:'Exploração oceânica e mapas de aventura.',cubo:'Pixel art e overlays para criadores de Minecraft.',pixel:'Tutoriais de Nether, redstone e organização de servidores.'};
function commentsOf(k){k=String(k);const seed=/^v\d+$/.test(k)?(SEEDV[+k.slice(1)]||[]):((allPosts().find(p=>String(p.id)===k)||{}).c||[]);return seed.concat(cm[k]||[])}
const cRow=c=>`<div class="row" style="align-items:flex-start;gap:10px">${av(c[0],32)}<div style="min-width:0"><b class="sm">${esc(U[c[0]].n)}</b><div style="font-size:14px;line-height:1.4">${mfmt(c[1])}</div></div></div>`;
function sheet(k){const t=/^v\d+$/.test(k)?VIDS[+k.slice(1)].t:((allPosts().find(p=>String(p.id)===k)||{}).t||'Publicação');const l=commentsOf(k);
$('#layer').innerHTML=`<div class="mod sht" data-a="mc"><div class="box" role="dialog" aria-modal="true" aria-label="Comentários"><div class="row" style="justify-content:space-between;margin-bottom:4px"><b style="font-size:17px">${l.length} ${l.length===1?'comentário':'comentários'}</b><button class="act" data-a="mx" aria-label="Fechar" style="padding:0 8px">${ic('x',20)}</button></div><p class="mut sm" style="margin:0 0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttl(t))}</p><div class="sl">${l.length?l.map(cRow).join(''):'<div class="mut sm">Seja a primeira pessoa a comentar.</div>'}</div><div class="row" style="gap:4px;overflow-x:auto;padding-bottom:8px">${STK.map(x=>`<button type="button" class="chip" style="min-height:36px;padding:0 10px;font-size:18px" data-a="stk" data-i="${x[0]}" aria-label="${x[1]}">${x[2]}</button>`).join("")}</div><form data-f="csh" data-k="${k}" class="row" style="margin-top:12px;gap:8px"><input class="inp" name="t" placeholder="Adicionar comentário" aria-label="Comentário" autocomplete="off" required><button class="bt p">Enviar</button></form></div></div>`;
const i=$('#layer input');if(i)i.focus()}
const fl=on=>on?`${ic('ck',16)}Seguindo`:'Seguir';
function fobtn(u,sz){const on=!!D.fo[u];return `<button class="bt ${sz} ${on?'on':'p'}" data-a="fo" data-i="${u}" data-sz="${sz}" aria-pressed="${on}">${fl(on)}</button>`}
function refreshC(k){const n=commentsOf(k).length;document.querySelectorAll(`[data-a=vc][data-k="${k}"]`).forEach(b=>{const s=b.querySelector('span,.cc');if(s)s.textContent=n});const w=document.querySelector(`.wcl[data-k="${k}"]`);if(w)w.innerHTML=commentsOf(k).slice(0,3).map(cRow).join('')||'<div class="mut sm">Seja a primeira pessoa a comentar.</div>'}
document.addEventListener('submit',e=>{return;e.preventDefault();const t=(new FormData(e.target).get('t')||'').trim();if(!t)return;const k=e.target.dataset.k;(cm[k]=cm[k]||[]).push(['bia',t]);save();if(/^\d+$/.test(k))ev('comment',+k);sheet(k);refreshC(k)});
function wItem(p){const src=VU[p.id],own=p.u==='bia',k=String(p.id),cs=commentsOf(k);
return `<section class="wi" data-id="${p.id}"><div class="pl" data-id="${p.id}" data-dz="${p.id}">${src?`<video src="${src}" muted playsinline preload="metadata" ${p.src?`poster="${p.src}"`:''}></video>`:(p.src?`<img src="${p.src}" alt="">`:sc(p.s,'pv'))}<button class="pcv" data-a="tp" data-i="${p.id}" aria-label="Reproduzir ou pausar"></button><div class="pc"><button class="act" data-a="tp" data-i="${p.id}" data-pb aria-label="Reproduzir ou pausar">${ic('play',22)}</button><span class="tt sm">0:00 / ${fmt(p.dur)}</span><input type="range" class="rg" min="0" max="1000" value="0" aria-label="Linha do tempo" data-id="${p.id}">${src?`<button class="act" data-a="mu" data-i="${p.id}" aria-label="Som">${ic('mute',20)}</button>`:''}<button class="act qbtn" data-a="qual" data-i="${p.id}" aria-label="Qualidade do vídeo" title="Qualidade">${ic('gear',20)}<span class="qlab">…</span></button><button class="act" data-a="fs" data-i="${p.id}" aria-label="Tela cheia">${ic('fs',20)}</button></div></div>
<div class="wm" style="padding:16px 2px 0"><h1 style="font-size:22px;line-height:1.25;margin:0 0 6px">${esc(ttl(p.t))}</h1><div class="mut sm" style="margin-bottom:16px"><span class="vw">${nf(viewsOf(p))}</span> visualizações · ${p.h}</div>
<div class="row" style="gap:12px;align-items:center"><a href="#/perfil/${p.u}" aria-label="Ver perfil de ${esc(U[p.u].n)}">${av(p.u,48)}</a><div style="min-width:0;flex:1"><a href="#/perfil/${p.u}"><b>${esc(U[p.u].n)}</b></a>${p.ex?'<span class="ex">Exemplo</span>':''}<div class="mut sm">@${U[p.u].h}</div></div>${own?'':fobtn(p.u,'')}</div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin:16px 0"><button class="pill ${D.lk[p.id]?'on':''}" data-a="lk" data-i="${p.id}" aria-pressed="${!!D.lk[p.id]}" aria-label="Curtir">${ic('heart',18)}<span class="cnt">${lkn(p.id)}</span></button><button class="pill" data-a="vc" data-i="${k}" data-k="${k}" aria-label="Comentários">${ic('msg',18)}<span class="cc">${cs.length}</span></button><button class="pill" data-a="shp" data-i="${p.id}">${ic('share',18)}Compartilhar</button><button class="pill ${D.sv[p.id]?'on':''}" data-a="sv" data-i="${p.id}" aria-pressed="${!!D.sv[p.id]}">${ic('bm',18)}${D.sv[p.id]?'Salvo':'Salvar'}</button></div>
<div class="box" style="padding:14px"><p style="margin:0;line-height:1.55">${mfmt(p.t)}</p></div>
<div class="row" style="justify-content:space-between;margin:20px 0 10px"><h2 style="font-size:18px">Comentários</h2><button class="bt sm" data-a="vc" data-i="${k}" data-k="${k}">Ver todos</button></div>
<div class="wcl" data-k="${k}" style="display:flex;flex-direction:column;gap:12px">${cs.length?cs.slice(0,3).map(cRow).join(''):'<div class="mut sm">Seja a primeira pessoa a comentar.</div>'}</div>
<button class="inp" data-a="vc" data-i="${k}" data-k="${k}" style="margin-top:14px;text-align:left;color:var(--mut)">Adicionar comentário…</button></div></section>`}
function videos(){return `<div class="vwrap" tabindex="0" aria-label="Vídeos curtos">${VIDS.map((v,i)=>{const k='v'+i;return `<section class="vid ${i?'':'play'}" data-i="${i}" data-dz="v${i}"><button class="bgs" data-a="pp" style="padding:0">${sc(v.s,'',`width:100%;height:100%`)}</button><div class="shade" style="pointer-events:none"></div><div class="pp" style="pointer-events:none"><div style="width:64px;height:64px;border-radius:50%;background:rgba(9,9,9,.7);display:flex;align-items:center;justify-content:center">${ic('play',28)}</div></div>
<div class="side"><button class="act ${D.lk[k]?'on':''}" data-a="lk" data-i="${k}" aria-label="Curtir">${ic('heart',26)}<span class="cnt">${nf(vbase(i)+(D.lk[k]?1:0))}</span></button><button class="act" data-a="vc" data-i="${k}" data-k="${k}" aria-label="Comentários">${ic('msg',26)}<span>${commentsOf(k).length}</span></button><button class="act ${D.sv[k]?'on':''}" data-a="sv" data-i="${k}" aria-label="Salvar">${ic('bm',26)}</button><button class="act" data-a="duet" data-i="${k}" aria-label="Responder com dueto">${ic('repost',26)}</button><button class="act" data-a="toast" data-i="Link do vídeo copiado" aria-label="Compartilhar">${ic('share',26)}</button></div>
<div class="info"><div class="row" style="margin-bottom:8px;gap:10px"><a href="#/perfil/${v.u}" class="row" style="gap:8px;min-width:0">${av(v.u,36)}<b>@${U[v.u].h}</b></a>${fobtn(v.u,'sm')}</div><div>${esc(v.t)}</div><div class="mut sm">${v.tg.join(' ')}</div></div><div class="pg"><i></i></div></section>`}).join('')}</div>`}
function otherProfile(u){const n=U[u],on=!!D.fo[u],ps=allPosts().filter(p=>p.u===u),fol=(FOL[u]||0)+(on?1:0);
return `<div class="wrap pgx"><button class="act" data-a="back" style="margin-bottom:12px">${ic('back')}Voltar</button>
<div style="position:relative;height:200px;border-radius:12px;overflow:hidden;border:1px solid var(--bd);background:var(--c2)">${sc(SCENE[u]||'land','',"position:absolute;inset:0;width:100%;height:100%")}</div>
<div class="row" style="flex-wrap:wrap;gap:16px;align-items:flex-end;margin:-44px 0 0 20px;position:relative"><div style="width:104px;height:104px;border-radius:14px;border:4px solid var(--bg);background:var(--c2);overflow:hidden;flex:none">${av(u,96)}</div><div style="padding-bottom:6px;min-width:0"><h1 style="font-size:28px">${esc(n.n)}</h1><span class="sm mut">@${n.h}</span></div><div class="row" style="margin-left:auto;gap:8px;padding-bottom:6px;flex-wrap:wrap">${fobtn(u,'')}<button class="bt" data-a="oc" data-i="${u}">${ic('msg')}Enviar mensagem</button></div></div>
<p style="padding:14px 0 0 20px;margin:0;max-width:620px">${esc(UB[u]||'')}<br><span class="sm mut">Exemplo · dados de demonstração</span></p>
<div class="row sm" style="gap:20px;margin:12px 0 0 20px;flex-wrap:wrap"><span><b>${ps.length}</b> <span class="mut">publicações</span></span><span><b>${nf(fol)}</b> <span class="mut">seguidores</span></span><span><b>${nf(FING[u]||0)}</b> <span class="mut">seguindo</span></span></div>
<h2 style="font-size:20px;margin:26px 0 12px">Publicações</h2>${ps.length?postTiles(ps,''):'<div class="empty box">Nenhuma publicação ainda.</div>'}</div>`}
const _lk=A.lk;
Object.assign(A,{
lk:(i,el)=>{if(/^v\d+$/.test(i)){const on=D.lk[i]=!D.lk[i];save();el.classList.toggle('on',on);const s=el.querySelector('.cnt');if(s)s.textContent=nf(vbase(+i.slice(1))+(on?1:0));return}return _lk(i,el)},
fo:(i)=>{const on=D.fo[i]=!D.fo[i];save();if(R==='videos'||R==='assistir'){document.querySelectorAll(`[data-a=fo][data-i="${i}"]`).forEach(b=>{b.className='bt '+(b.dataset.sz||'')+' '+(on?'on':'p');b.setAttribute('aria-pressed',on);b.innerHTML=fl(on);b.classList.remove('fo-anim');void b.offsetWidth;b.classList.add('fo-anim')})}else{FO=i;render()}},
sv:(i)=>{const on=D.sv[i]=!D.sv[i];save();toast(on?'Publicação salva':'Removida dos salvos');if(R==='videos'||R==='assistir'){document.querySelectorAll(`[data-a=sv][data-i="${i}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(b.classList.contains('pill'))b.innerHTML=ic('bm',18)+(on?'Salvo':'Salvar')})}else render()},
vc:(i,el)=>sheet(el.dataset.k),
back:()=>{if(history.length>1)history.back();else location.hash='#/inicio'},
oc:i=>{let c=D.chats.find(x=>x.u===i);if(!c){c={u:i,on:0,un:0,m:[]};D.chats.push(c)}open=i;c.un=0;pop=null;save();if(R==='mensagens')render();else location.hash='#/mensagens'},
prof:i=>{location.hash='#/perfil/'+i}
});
function setupV(){const w=$('.vwrap');if(!w)return;let lock=0,y0=0;const cur=()=>Math.round(w.scrollTop/w.clientHeight);
const slide=(to)=>{const from=w.scrollTop,d=to-from,t0=performance.now(),ms=900;cancelAnimationFrame(w._a);const st=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;w.scrollTop=from+d*e;if(k<1)w._a=requestAnimationFrame(st)};w._a=requestAnimationFrame(st)};
const go2=d=>{const n=Math.max(0,Math.min(VIDS.length-1,cur()+d));slide(n*w.clientHeight)};
w.addEventListener('wheel',e=>{e.preventDefault();if(lock||Math.abs(e.deltaY)<8)return;lock=1;go2(e.deltaY>0?1:-1);setTimeout(()=>lock=0,1000)},{passive:false});


w.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();go2(1)}if(e.key==='ArrowUp'){e.preventDefault();go2(-1)}})}
const _after=after;after=function(){_after();if(R==='videos')setupV()};


/* ===== auditoria: curtir com toque duplo, coração animado ===== */
function setLike(id,on){const k=String(id),num=/^\d+$/.test(k);D.lk[k]=on;if(num){if(on)ev('like',+k);else D.ev=D.ev.filter(e=>!(e.k==='like'&&e.id===+k))}save();
document.querySelectorAll(`[data-a=lk][data-i="${k}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const n=num?lkn(+k):nf(vbase(+k.slice(1))+(on?1:0));const c=b.querySelector('.cnt');if(c)c.textContent=n;else{const sz=b.classList.contains('pill')?18:(b.closest('.side')?26:22);b.innerHTML=ic('heart',sz)+n}})}
function heartAt(x,y,z){const h=document.createElement('span');h.className='hpop';h.style.left=x+'px';h.style.top=y+'px';h.innerHTML=ic('heart',92);z.appendChild(h);setTimeout(()=>h.remove(),820)}
let dzT=0,dzX=0,dzY=0,dzN=null;
document.addEventListener('click',e=>{const z=e.target.closest('[data-dz]');if(!z||e.target.closest('.pc,.side,.info,.wm,input,.act,.bt,.pill,.wcl,form'))return;
const r=z.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,now=Date.now(),a=e.target.closest('a[href]');
if(now-dzT<350&&Math.hypot(e.clientX-dzX,e.clientY-dzY)<48){clearTimeout(dzN);dzT=0;e.preventDefault();e.stopPropagation();heartAt(x,y,z);const k=z.dataset.dz;if(!D.lk[k])setLike(k,true);const vd=z.closest('.vid');if(vd){delete vd.dataset.p;vd.classList.add('play')}else if(/^\d+$/.test(k)){const sp=pst(k);if(!sp.on)pplay(k,1)}return}
dzT=now;dzX=e.clientX;dzY=e.clientY;
if(a){e.preventDefault();clearTimeout(dzN);const h=a.getAttribute('href');dzN=setTimeout(()=>{location.hash=h.slice(1)},350)}},true);

let NPS={d:'feed',t:'img',s:'land'},NPF=null;
function newPost(keep){const cap=keep&&$('#nt')?$('#nt').value:'';if(!keep){NPS={d:'feed',t:'img',s:'land'};NPF=null}
const sh=NPS.d==='short',isV=NPS.t==='vid';
const seg=(items,cur,act)=>items.map(([v,l])=>`<button type="button" class="pill ${cur===v?'on':''}" data-a="${act}" data-i="${v}" aria-pressed="${cur===v}">${l}</button>`).join('');
modal(`<h2 style="font-size:24px;margin-bottom:14px">Criar publicação</h2><form data-f="np3">
<div class="sm mut" style="margin-bottom:8px">Onde publicar</div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">${seg([['feed','Feed'],['short','Vídeos curtos']],NPS.d,'npd')}</div>
<p class="sm mut" style="margin:0 0 16px">${sh?'Aparece na aba Vídeos, em tela cheia, com rolagem vertical.':'Aparece no feed, com foto ou vídeo.'}</p>
<div class="sm mut" style="margin-bottom:8px">Tipo de mídia</div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${sh?'<span class="pill on" aria-disabled="true">Vídeo</span><span class="sm mut" style="align-self:center">obrigatório em vídeos curtos</span>':seg([['img','Foto'],['vid','Vídeo']],NPS.t,'npt')}</div>
${!isV&&!NPF?`<div class="sm mut" style="margin-bottom:8px">Escolha a imagem</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">${SC.map(s=>`<button type="button" data-a="nps" data-i="${s}" class="tile" style="height:60px;padding:0;${NPS.s===s?'border-color:var(--ac)':''}" aria-pressed="${NPS.s===s}" aria-label="${AL[s]}">${sc(s,'',`width:100%;height:100%`)}</button>`).join('')}</div>`:''}
<div class="row" style="gap:10px;margin-bottom:14px;flex-wrap:wrap"><button type="button" class="bt" data-a="nfp">${ic(isV?'video':'img')}${NPF?'Trocar arquivo':(isV?'Escolher vídeo':'Foto do dispositivo')}</button><span class="sm mut" id="nfn">${NPF?esc(NPF.name):'Nenhum arquivo'}</span></div>
<input type="file" id="nf" accept="${isV?'video/*':'image/*'}" hidden>
<label class="sm mut" style="display:block;margin-bottom:6px" for="nt">Legenda</label><textarea class="inp" id="nt" name="t" rows="3" maxlength="300" placeholder="${sh?'Conte o que tem no vídeo':'Conte sobre sua construção, arte ou vídeo'}">${esc(cap)}</textarea>
<div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p" id="np-submit">Publicar</button></div></form>`)}
Object.assign(A,{
new:()=>newPost(),
npd:i=>{NPS.d=i;if(i==='short'){NPS.t='vid';if(NPF&&!NPF.type.startsWith('video/'))NPF=null}newPost(1)},
npt:i=>{if(NPS.d==='short')return;NPS.t=i;if(NPF&&((i==='vid')!==NPF.type.startsWith('video/')))NPF=null;newPost(1)},
nps:i=>{NPS.s=i;newPost(1)}
});
document.addEventListener('change',e=>{if(e.target.id==='nf'&&e.target.files[0]){NPF=e.target.files[0];newPost(1)}});
function videos(){const SH=D.mine.filter(p=>p.short).map(p=>({key:String(p.id),short:1,id:p.id,u:'bia',t:p.t,tg:[],src:p.src,s:p.s,duetOf:p.duetOf}));
const VV=VIDS.map((v,i)=>Object.assign({},v,{key:'v'+i,idx:i}));const L=SH.concat(VV);
if(!L.length)return `<div class="empty">Nenhum vídeo curto ainda. <button class="bt p" data-a="new">${ic('plus')}Publicar vídeo curto</button></div>`;
return `<div class="vhold"><div class="vtop"><a class="act" href="#/inicio" aria-label="Voltar ao feed">${ic("back",22)}</a><b style="font-size:16px">Vídeos</b><a class="act" href="#/explorar" aria-label="Explorar">${ic("search",22)}</a></div><div class="vwrap" tabindex="0" aria-label="Vídeos curtos">${L.map((v,n)=>{const k=v.key,sh=!!v.short,on=!!D.lk[k];
const media=sh?(VU[v.id]?`<video src="${VU[v.id]}" ${v.src?`poster="${v.src}"`:''} muted loop playsinline preload="auto" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>`:(v.src?`<img src="${v.src}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`:sc(v.s||'land','',`width:100%;height:100%`))):sc(v.s,'',`width:100%;height:100%`);
const lc=sh?lkn(v.id):nf(vbase(v.idx)+(on?1:0));
return `<section class="vid ${n?'':'play'}" data-i="${n}" data-dz="${k}"><button class="bgs" data-a="pp" style="padding:0">${media}</button><div class="shade" style="pointer-events:none"></div><div class="pp" style="pointer-events:none"><div style="width:64px;height:64px;border-radius:50%;background:rgba(9,9,9,.7);display:flex;align-items:center;justify-content:center">${ic('play',28)}</div></div>
<div class="side"><button class="act ${on?'on':''}" data-a="lk" data-i="${k}" aria-label="Curtir">${ic('heart',26)}<span class="cnt">${lc}</span></button><button class="act" data-a="vc" data-i="${k}" data-k="${k}" aria-label="Comentários">${ic('msg',26)}<span>${commentsOf(k).length}</span></button><button class="act ${D.sv[k]?'on':''}" data-a="sv" data-i="${k}" aria-label="Salvar">${ic('bm',26)}</button>${sh&&VU[v.id]?`<button class="act" data-a="vmu" aria-label="Som">${ic('mute',26)}</button>`:''}<button class="act" data-a="duet" data-i="${k}" aria-label="Responder com dueto">${ic('repost',26)}</button><button class="act" data-a="toast" data-i="Link do vídeo copiado" aria-label="Compartilhar">${ic('share',26)}</button></div>
<div class="info"><div class="row" style="margin-bottom:8px;gap:10px"><a href="#/perfil/${v.u}" class="row" style="gap:8px;min-width:0">${av(v.u,36)}<b>@${U[v.u].h}</b></a>${v.u==='bia'?'':fobtn(v.u,'sm')}</div>${v.duetOf?`<span class="ex" style="display:inline-block;margin-bottom:6px">Dueto com @${esc(v.duetOf)}</span>`:''}<div>${esc(sh?ttl(v.t):v.t)}</div>${v.tg.length?`<div class="mut sm">${v.tg.join(' ')}</div>`:''}</div><div class="pg"><i></i></div></section>`}).join('')}</div></div>`}
function syncV(){document.querySelectorAll('.vid').forEach(sec=>{const vd=sec.querySelector('video');if(!vd)return;const sync=()=>{if(sec.classList.contains('play')&&!sec.dataset.p){vd.play().catch(()=>{})}else vd.pause()};if(!sec._mo){sec._mo=new MutationObserver(sync);sec._mo.observe(sec,{attributes:true,attributeFilter:['class','data-p']})}sync()})}
const _after2=after;after=function(){_after2();if(R==='videos')syncV()};
Object.assign(A,{vmu:(k,el)=>{const vd=el.closest('.vid').querySelector('video');if(!vd)return;vd.muted=!vd.muted;el.innerHTML=ic(vd.muted?'mute':'vol',26)}});
document.addEventListener('submit',async e=>{if(e.target.dataset.f!=='np3')return;e.preventDefault();if(NPS.t==='poll'){pollPub(e.target);return}
const t=(new FormData(e.target).get('t')||'').trim(),btn=$('#np-submit'),sh=NPS.d==='short',isV=NPS.t==='vid';
if(sh&&!NPF){toast('Escolha um vídeo para publicar');return}
if(isV&&!NPF){toast('Escolha um vídeo');return}
btn.disabled=true;btn.textContent='Publicando…';const id=Date.now();
const p={id,u:'bia',cat:sh?'Vídeos':'Construções',t:t||(sh?'Vídeo curto':'Nova publicação'),h:'agora',l:0,c:[],short:sh?1:0,s:NPS.s||'land',duetOf:DUET||null};
try{if(isV){const m=await vmeta(NPF);p.dur=m.dur;p.src=m.poster;p.vid=1;p.ar=snapAR(await arFrom(m.poster));if(!(await vput(id,NPF)))throw 0;VU[id]=URL.createObjectURL(NPF)}
else if(NPF){p.src=await rz(NPF,1400);p.ar=snapAR(await arFrom(p.src))}
D.mine.unshift(p);if(!save()){D.mine.shift();throw 1}
closeM();if(sh){if(location.hash!=='#/videos')location.hash='#/videos';else render()}else{ff='Para você';if(location.hash!=='#/inicio')location.hash='#/inicio';else render()}
toast(sh?'Vídeo curto publicado':'Publicado')}
catch(x){btn.disabled=false;btn.textContent='Publicar';toast('Não foi possível publicar esse arquivo')}});

/* ===== v7: menções, links no perfil, animações, vídeos curtos em tela cheia ===== */
function mkey(h){return Object.keys(U).find(k=>U[k].h.toLowerCase()===h.toLowerCase())}
function mfmt(s){return esc(s).replace(/(^|\s)@([\w.]{2,30})/g,(m,sp,h)=>{const k=mkey(h);return k?`${sp}<a class="mn" href="#/perfil/${k}">@${h}</a>`:m})}
const MPE=document.createElement('div');MPE.id='mp';MPE.className='mpanel';MPE.hidden=true;document.body.appendChild(MPE);
document.addEventListener('input',e=>{const t=e.target;if(t.name!=='t'&&t.id!=='nt')return;const m=t.value.slice(0,t.selectionStart).match(/(^|\s)@([\w.]*)$/),mp=$('#mp');
if(!m){mp.hidden=true;return}const q=m[2].toLowerCase(),list=Object.keys(D.fo).filter(k=>D.fo[k]&&U[k]&&(U[k].h.includes(q)||U[k].n.toLowerCase().includes(q))).slice(0,6);
if(!list.length){mp.hidden=true;return}
mp.innerHTML=`<div class="sm mut" style="padding:6px 8px">Pessoas que você segue</div>`+list.map(k=>`<button type="button" class="mo2" data-a="mpick" data-i="${k}">${av(k,32)}<span><b>${esc(U[k].n)}</b><small>@${U[k].h}</small></span></button>`).join('');
mp._t=t;mp.hidden=false});
document.addEventListener('submit',()=>{$('#mp').hidden=true},true);
Object.assign(A,{
mpick:k=>{const mp=$('#mp'),t=mp._t;if(!t)return;const pos=t.selectionStart,before=t.value.slice(0,pos).replace(/@[\w.]*$/,'@'+U[k].h+' ');t.value=before+t.value.slice(pos);t.focus();t.setSelectionRange(before.length,before.length);mp.hidden=true;t.dispatchEvent(new Event('input',{bubbles:true}))},
lkadd:()=>{const i=$('#lu'),v=(i&&i.value||'').trim();if(!v)return;const u=/^https?:\/\//i.test(v)?v:'https://'+v;try{const h=new URL(u).hostname;if(!h.includes('.'))throw 0;DR.links=DR.links||[];if(DR.links.length>=3){toast('Limite de 3 links');return}DR.links.push({url:u,label:h.replace(/^www\./,'')});rf()}catch(e){toast('Link inválido')}},
lkdel:i=>{DR.links.splice(+i,1);rf()}
});
const _sv=A.sv,_fo=A.fo,_lk2=A.lk;
function burst(el,n=8){if(!el)return;const cols=['var(--ac)','#fff','var(--ac)'];for(let i=0;i<n;i++){const d=document.createElement('i');d.className='dot-b';const a=i/n*Math.PI*2,r=28+Math.random()*8;d.style.setProperty('--x',Math.cos(a)*r+'px');d.style.setProperty('--y',Math.sin(a)*r+'px');d.style.background=cols[i%3];el.appendChild(d);setTimeout(()=>d.remove(),650)}}
const nbtn=(a,i)=>document.querySelector(`[data-a=${a}][data-i="${i}"]`);
Object.assign(A,{
lk:(i,el)=>{_lk2(i,el);if(D.lk[i])burst(nbtn('lk',i))},
sv:(i,el)=>{_sv(i,el);const b=nbtn('sv',i);if(D.sv[i]&&b){b.classList.remove('bm-pop');void b.offsetWidth;b.classList.add('bm-pop')}},
fo:(i,el)=>{_fo(i,el);if(D.fo[i])burst(nbtn('fo',i)||document.querySelector(`[data-a=fo][data-i="${i}"]`))}
});
const _setLike=setLike;setLike=function(id,on){_setLike(id,on);if(on)burst(nbtn('lk',id))};
const _after3=after;after=function(){document.body.dataset.r=R;_after3();if(R==='videos')autoV()};
function autoV(){const w=$('.vwrap');if(!w||w._auto)return;w._auto=1;
document.querySelectorAll('.vid').forEach(sec=>{const vd=sec.querySelector('video');if(!vd)return;vd.addEventListener('timeupdate',()=>{const p=sec.querySelector('.pg i');if(p&&vd.duration){p.style.animation='none';p.style.transform='scaleX('+(vd.currentTime/vd.duration)+')'}})})}

const _setupV=setupV;setupV=function(){_setupV();const w=$('.vwrap');if(!w)return;const cur=()=>Math.round(w.scrollTop/w.clientHeight);w._next=()=>{const n=Math.min(VIDS.length+D.mine.filter(p=>p.short).length-1,cur()+1);if(n!==cur())w.scrollTo({top:n*w.clientHeight,behavior:'smooth'})}};

/* ===== v8: rolagem infinita (feed, vídeos curtos e reprodução) ===== */
let FEEDN=2,FLOAD=0,FEMPTY=0,FIO=null,VP=2,WPG=3;
const GCAPS=['Construí uma ponte de redstone que abre a porta com um clique.','Tour pela minha base de sobrevivência depois de 50 dias.','Pixel art da semana: paisagem noturna em cinco cores.','Achei uma seed com três vilas a 200 blocos de distância.','Como organizei o baú de recursos sem perder tempo.','Torneio de PvP no servidor: quem chega à final?','Skins de guerreiro que estou testando para o canal.','Fazenda automática de cana com redstone compacto.','Minha casa na praia ficou pronta. Quer a planta?','Reforma do castelo: antes e depois.','Mapa de aventura com 12 desafios escondidos.','Overlay novo para thumbnails de Minecraft.'];
const GUS=['lobo','reino','mare','cubo','pixel'],GSC=['land','build','cave','art','sea','nether'],GCAT=['Construções','Artes','Comunidade'];
function genBatch(k){return Array.from({length:6},(_,j)=>{const id=1000+k*10+j,vid=j%3===2;return Object.assign({id,u:GUS[(k+j)%5],s:GSC[(k*2+j)%6],cat:GCAT[(k+j)%3],t:GCAPS[(k*5+j)%GCAPS.length],h:'há '+(k*6+j+2)+' h',l:(k*97+j*41)%3000+40,c:[],ex:1},vid?{dur:(k*131+j*57)%900+120,v:(k*911+j)%40000+900}:{})})}
function genRange(n){let a=[];for(let k=0;k<n;k++)a=a.concat(genBatch(k));return a}
function genWatch(k){return Array.from({length:4},(_,j)=>({id:5000+k*10+j,u:GUS[(k+j)%5],s:GSC[(k+j*2)%6],cat:'Comunidade',t:GCAPS[(k*3+j)%GCAPS.length],h:'há '+(k+1)+' d',l:(k*211+j*73)%5000+200,c:[],ex:1,dur:(k*173+j*97)%1200+300,v:(k*1531+j)%90000+2000}))}
function genWatchRange(n){let a=[];for(let k=0;k<n;k++)a=a.concat(genWatch(k));return a}
function genVid(k){return Array.from({length:4},(_,j)=>{const idx=20000+k*10+j;return {key:'v'+idx,idx,u:GUS[(k+j)%5],s:GSC[(k+j)%6],t:GCAPS[(k+j*3)%GCAPS.length],tg:['#minecraft'],gen:1}})}
function vbase(n){return n<4?VLK[n]:((n*7919)%18000)+900}
function feedFiltered(arr){return arr.filter(p=>ff==='Para você'||(ff==='Seguindo'?(D.fo[p.u]||p.u==='bia'):ff==='Comunidade'?p.cat==='Comunidade':p.cat===ff))}
function loadFeed(){const s=$('#fsent');if(!s||FLOAD||R!=='inicio'||ff==='Marketplace')return;FLOAD=1;s.innerHTML='<div class="sk" style="height:300px;border-radius:16px;margin-bottom:18px" aria-label="Carregando mais publicações"></div>';
setTimeout(()=>{const add=feedFiltered(genBatch(FEEDN));FEEDN++;const fl=$('#flist');
if(add.length){FEMPTY=0;if(fl&&R==='inicio')fl.insertAdjacentHTML('beforeend',add.map(postCard).join(''))}else FEMPTY++;
const s2=$('#fsent');if(s2)s2.innerHTML=FEMPTY>=6?'<div class="mut sm" style="text-align:center;padding:18px">Nada mais com este filtro por enquanto. Troque a aba para ver outras publicações.</div>':'';
FLOAD=0;if(FEMPTY<6)checkFeed()},450)}
function checkFeed(){const s=$('#fsent');if(!s||FLOAD)return;if(s.getBoundingClientRect().top<innerHeight+700)loadFeed()}
function setupFeedInf(){if(!window._fi){window._fi=1;addEventListener('scroll',checkFeed,{passive:true})}checkFeed()}
const _after4=after;after=function(){_after4();if(R==='inicio'){FEMPTY=0;setupFeedInf()}};
function vidHTML(v,n){const k=v.key,sh=!!v.short,on=!!D.lk[k];
const media=sh?(VU[v.id]?`<video src="${VU[v.id]}" ${v.src?`poster="${v.src}"`:''} muted loop playsinline preload="auto" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>`:(v.src?`<img src="${v.src}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`:sc(v.s||'land','',`width:100%;height:100%`))):sc(v.s,'',`width:100%;height:100%`);
const lc=sh?lkn(v.id):nf(vbase(v.idx)+(on?1:0));
const who=v.u==='bia'?'':fobtn(v.u,'sm');
return `<section class="vid ${n?'':'play'}" data-i="${n}" data-dz="${k}"><button class="bgs" data-a="pp" style="padding:0">${media}</button><div class="shade" style="pointer-events:none"></div><div class="pp" style="pointer-events:none"><div style="width:64px;height:64px;border-radius:50%;background:rgba(9,9,9,.7);display:flex;align-items:center;justify-content:center">${ic('play',28)}</div></div>
<div class="side"><button class="act ${on?'on':''}" data-a="lk" data-i="${k}" aria-label="Curtir">${ic('heart',26)}<span class="cnt">${lc}</span></button><button class="act" data-a="vc" data-i="${k}" data-k="${k}" aria-label="Comentários">${ic('msg',26)}<span>${commentsOf(k).length}</span></button><button class="act ${D.sv[k]?'on':''}" data-a="sv" data-i="${k}" aria-label="Salvar">${ic('bm',26)}</button>${sh&&VU[v.id]?`<button class="act" data-a="vmu" aria-label="Som">${ic('mute',26)}</button>`:''}<button class="act" data-a="duet" data-i="${k}" aria-label="Responder com dueto">${ic('repost',26)}</button><button class="act" data-a="toast" data-i="Link do vídeo copiado" aria-label="Compartilhar">${ic('share',26)}</button></div>
<div class="info"><div class="row" style="margin-bottom:8px;gap:10px"><a href="#/perfil/${v.u}" class="row" style="gap:8px;min-width:0">${av(v.u,36)}<b>@${U[v.u].h}</b></a>${who}</div>${v.duetOf?`<span class="ex" style="display:inline-block;margin-bottom:6px">Dueto com @${esc(v.duetOf)}</span>`:''}<div>${esc(sh?ttl(v.t):v.t)}</div>${v.tg.length?`<div class="mut sm">${v.tg.join(' ')}</div>`:''}</div><div class="pg"><i></i></div></section>`}
videos=function(){const SH=D.mine.filter(p=>p.short).map(p=>({key:String(p.id),short:1,id:p.id,u:'bia',t:p.t,tg:[],src:p.src,s:p.s,duetOf:p.duetOf}));
const VV=VIDS.map((v,i)=>Object.assign({},v,{key:'v'+i,idx:i}));const L=SH.concat(VV,genVid(0),genVid(1));
return `<div class="vhold"><div class="vtop"><a class="act" href="#/inicio" aria-label="Voltar ao feed">${ic('back',22)}</a><b style="font-size:16px">Vídeos</b><a class="act" href="#/explorar" aria-label="Explorar">${ic('search',22)}</a></div><div class="vwrap" id="vw" tabindex="0" aria-label="Vídeos curtos">${L.map((v,n)=>vidHTML(v,n)).join('')}</div></div>`};
setupV=function(){const w=$('.vwrap');if(!w)return;let lock=0,y0=0;const cur=()=>Math.round(w.scrollTop/w.clientHeight),tot=()=>w.querySelectorAll('.vid').length;
const slide=(to)=>{const from=w.scrollTop,d=to-from,t0=performance.now(),ms=900;cancelAnimationFrame(w._a);const st=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;w.scrollTop=from+d*e;if(k<1)w._a=requestAnimationFrame(st)};w._a=requestAnimationFrame(st)};
const go2=d=>{const n=Math.max(0,Math.min(tot()-1,cur()+d));slide(n*w.clientHeight)};
w._next=()=>go2(1);
const more=()=>{if(w._ld)return;w._ld=1;setTimeout(()=>{w.insertAdjacentHTML('beforeend',genVid(VP++).map(v=>vidHTML(v,1)).join(''));w._ld=0;syncV();autoV()},300)};
w.addEventListener('scroll',()=>{if(w.scrollTop+w.clientHeight*4>w.scrollHeight)more()},{passive:true});
w.addEventListener('wheel',e=>{e.preventDefault();if(lock||Math.abs(e.deltaY)<8)return;lock=1;go2(e.deltaY>0?1:-1);setTimeout(()=>lock=0,1000)},{passive:false});


w.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();go2(1)}if(e.key==='ArrowUp'){e.preventDefault();go2(-1)}});
if(w.scrollHeight<=w.clientHeight*4)more()};
attachW=function(){ioW=new IntersectionObserver(es=>es.forEach(e=>{const id=e.target.dataset.id;if(e.isIntersecting&&e.intersectionRatio>=.5){e.target.classList.add('seen');pplay(id,1);history.replaceState(null,'','#/assistir/'+id)}else if(!e.isIntersecting||e.intersectionRatio<.2)pplay(id,0)}),{root:$('#ww'),threshold:[.2,.5]});
document.querySelectorAll('.wi').forEach(obsW);
const io2=new IntersectionObserver(es=>{if(!es[0].isIntersecting||WLd)return;WLd=1;setTimeout(()=>{if(R!=='assistir'){WLd=0;return}if(WN>=WORD.length)WORD.push(...genWatch(WPG++));const nx=WORD.slice(WN,WN+2);WN+=nx.length;$('#wl').insertAdjacentHTML('beforeend',nx.map(wItem).join(''));document.querySelectorAll('.wi:not([data-o])').forEach(w=>{w.dataset.o=1;obsW(w)});WLd=0;io2.disconnect();io2.observe($('#wend'))},500)},{root:$('#ww'),rootMargin:'500px'});
io2.observe($('#wend'));document.querySelectorAll('.wi').forEach(w=>w.dataset.o=1)};


Object.assign(A,{
lk:(i)=>{const on=!D.lk[i];setLike(i,on)},
fo:(i)=>{const on=D.fo[i]=!D.fo[i];save();
 if(['inicio','videos','assistir','explorar'].includes(R)){document.querySelectorAll(`[data-a=fo][data-i="${i}"]`).forEach(b=>{b.className='bt '+(b.dataset.sz||'sm')+' '+(on?'on':'p');b.setAttribute('aria-pressed',on);b.innerHTML=fl(on);b.classList.remove('fo-anim');void b.offsetWidth;b.classList.add('fo-anim')});
  if(on){const b=document.querySelector(`[data-a=fo][data-i="${i}"]`);burst(b)}}
 else{FO=i;render()}},
sv:(i)=>{const on=D.sv[i]=!D.sv[i];save();toast(on?'Publicação salva':'Removida dos salvos');
 if(['inicio','videos','assistir','explorar'].includes(R)){document.querySelectorAll(`[data-a=sv][data-i="${i}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(b.classList.contains('pill'))b.innerHTML=ic('bm',18)+(on?'Salvo':'Salvar');b.classList.remove('bm-pop');void b.offsetWidth;if(on)b.classList.add('bm-pop')})}
 else render()}
});

/* ===== v9: conta business, Carrinho do Criador e Marketplace ===== */
Object.assign(P,{bag:'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2'});
D.prods=D.prods||[];let PFILE=null;
const isBiz=()=>!!D.prefs.biz;
const SEEDP=[{id:'s1',u:'reino',n:'Banner de servidor personalizado',p:'R$ 120,00',d:'Banner 1920×1080 com a identidade do seu servidor.',s:'build'},{id:'s2',u:'cubo',n:'Pack de overlays lilás',p:'R$ 39,00',d:'Overlays para live e vídeo, em paleta fixa.',s:'art'},{id:'s3',u:'lobo',n:'Mapa de cavernas survival',p:'R$ 25,00',d:'Mundo pronto com cavernas, minério e lava.',s:'cave'},{id:'s4',u:'pixel',n:'Guia de hub do Nether',p:'R$ 19,00',d:'Planta e passo a passo para montar seu hub.',s:'nether'},{id:'s5',u:'mare',n:'Mapa oceânico com 10 ilhas',p:'R$ 35,00',d:'Mapa de aventura com ilhas e naufrágios.',s:'sea'}];
const pprice=v=>{const n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));return isNaN(n)?null:n};
const fmtP=n=>'R$ '+n.toFixed(2).replace('.',',');
const mktAll=()=>SEEDP.concat(D.prods);
function prodCard(p){const img=p.src?`<img src="${p.src}" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block">`:sc(p.s,'',`width:100%;aspect-ratio:4/3;display:block`);
const buy=p.link?`<a class="bt sm p" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer" style="width:100%;margin-bottom:6px">Comprar</a>`:'';
const btn=p.u==='bia'?(buy||`<button class="bt sm" style="width:100%" disabled>Seu produto</button>`):buy+`<button class="bt sm${p.link?'':' p'}" style="width:100%" data-a="oc" data-i="${p.u}">Falar com o criador</button>`;
return `<article class="box hov" style="padding:0;overflow:hidden;border-radius:14px">${img}<div style="padding:12px"><b style="font-size:15px;display:block;min-height:2.6em">${esc(p.n)}</b><div style="font:700 20px 'Space Grotesk',sans-serif;margin:4px 0 8px">${esc(p.p)}</div><div class="row sm mut" style="gap:8px;margin-bottom:10px">${av(p.u,24)}<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(U[p.u].n)}</span></div>${btn}</div></article>`}
function mktGrid(){return `<div class="row" style="justify-content:space-between;margin:6px 0 12px"><b style="font-size:18px">Marketplace</b><span class="sm mut">Produtos de criadores</span></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px">${mktAll().map(prodCard).join('')}</div><p class="mut sm" style="margin-top:14px">Produtos de exemplo, fictícios, para demonstração.</p>`}
function cartBody(){return `<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px"><div><b style="font-size:18px">Carrinho do Criador</b><div class="sm mut">${D.prods.length} ${D.prods.length===1?'produto publicado':'produtos publicados'}</div></div><button class="bt p" data-a="prodnew">${ic('plus')}Publicar produto</button></div>${D.prods.length?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px">${D.prods.map(p=>`<article class="box" style="padding:0;overflow:hidden;border-radius:14px">${p.src?`<img src="${p.src}" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block">`:sc(p.s,'',`width:100%;aspect-ratio:4/3;display:block`)}<div style="padding:12px"><b>${esc(p.n)}</b><div style="font-weight:700;margin:2px 0 4px">${esc(p.p)}</div><div class="sm mut" style="min-height:2.6em">${esc(p.d||'')}</div>${p.link?`<a class="sm" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer" style="color:var(--ac);display:block;margin-top:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.link)}</a>`:''}<button class="bt sm" style="width:100%;margin-top:8px" data-a="prdel" data-i="${p.id}">Remover</button></div></article>`).join('')}</div>`:`<div class="empty box"><b style="color:var(--tx)">Seu carrinho está vazio</b><p>Publique thumbnails, mapas, builds, overlays ou serviços.</p><button class="bt p" data-a="prodnew">${ic('plus')}Publicar produto</button></div>`}`}
function prodModal(){PFILE=null;modal(`<h2 style="font-size:22px;margin-bottom:12px">Publicar produto</h2><form data-f="prod"><label class="sm mut" for="pn">Nome do produto</label><input class="inp" id="pn" name="n" maxlength="60" required style="margin:6px 0 12px"><label class="sm mut" for="pp">Preço (ex.: 49,90)</label><input class="inp" id="pp" name="p" inputmode="decimal" maxlength="12" required style="margin:6px 0 12px"><label class="sm mut" for="pd">Descrição</label><textarea class="inp" id="pd" name="d" rows="3" maxlength="240" style="margin:6px 0 12px"></textarea><label class="sm mut" for="pl">Link do produto ou pagamento (opcional)</label><input class="inp" id="pl" name="l" placeholder="https://..." maxlength="300" style="margin:6px 0 12px"><div class="sm mut" style="margin-bottom:8px">Imagem</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">${SC.map(s=>`<button type="button" class="tile" data-a="pgal" data-i="${s}" style="height:58px;padding:0;${s==='land'?'border-color:var(--ac)':''}" aria-label="${AL[s]}">${sc(s,'',`width:100%;height:100%`)}</button>`).join('')}</div><div class="row" style="gap:10px;margin-bottom:14px;flex-wrap:wrap"><button type="button" class="bt" data-a="pfp">${ic('img')}Enviar foto</button><span class="sm mut" id="pfn">Usando imagem da galeria</span></div><input type="file" id="pf" accept="image/*" hidden><input type="hidden" name="s" id="ps" value="land"><div class="row" style="justify-content:flex-end;gap:8px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p">Publicar</button></div></form>`)}
document.addEventListener('change',e=>{if(e.target.id==='pf'&&e.target.files[0]){PFILE=e.target.files[0];$('#pfn').textContent=PFILE.name}});
document.addEventListener('submit',async e=>{if(e.target.dataset.f!=='prod')return;e.preventDefault();const f=new FormData(e.target),n=(f.get('n')||'').trim(),pr=pprice(f.get('p')),d=(f.get('d')||'').trim();
if(!n){toast('Dê um nome ao produto');return}if(pr===null||pr<=0){toast('Informe um preço válido');return}
let link=null;const lr=(f.get('l')||'').trim();if(lr){try{const u=/^https?:\/\//i.test(lr)?lr:'https://'+lr;const h=new URL(u).hostname;if(!h.includes('.'))throw 0;link=u}catch(x){toast('Link inválido');return}}
let src=null;if(PFILE){try{src=await rz(PFILE,900)}catch(x){toast('Não foi possível ler a imagem');return}}
D.prods.unshift({id:Date.now(),u:'bia',n,p:fmtP(pr),d,s:f.get('s')||'land',src,link});D.tab='carrinho';save();closeM();if(location.hash!=='#/perfil')location.hash='#/perfil';else render();toast('Produto publicado no seu carrinho')});
Object.assign(A,{
biz:()=>{D.prefs.biz=!D.prefs.biz;if(!D.prefs.biz&&D.tab==='carrinho')D.tab='pubs';if(D.prefs.biz&&ff==='Marketplace')ff='Para você';save();render();toast(D.prefs.biz?'Conta business ativada':'Conta business desativada')},
prodnew:()=>prodModal(),
prdel:i=>{D.prods=D.prods.filter(p=>String(p.id)!==String(i));save();render();toast('Produto removido')},
pgal:(s,el)=>{$('#ps').value=s;PFILE=null;$('#pfn').textContent='Usando imagem da galeria';document.querySelectorAll('#layer .tile').forEach(t=>t.style.borderColor='');el.style.borderColor='var(--ac)'},
pfp:()=>$('#pf').click()
});

/* ===== v10: recursos para adolescentes ===== */
D.st=D.st||{};D.col=D.col||{};D.cols=D.cols||['Ideias de build','Tutoriais','Geral'];D.blk=D.blk||{};D.rep=D.rep||[];D.pv=D.pv||{};D.wat=D.wat||0;D.streak=D.streak||{n:0,last:null};
const STK=[[':diamante:','Diamante','💎'],[':bloco:','Bloco','🧱'],[':creeper:','Creeper','🟩'],[':picareta:','Picareta','⛏️'],[':poção:','Poção','🧪'],[':fogo:','Fogo','🔥'],[':sapo:','Sapo','🐸'],[':porco:','Porco','🐷']];
POSTS.push({id:11,u:'lobo',s:'land',cat:'Comunidade',t:'Qual bioma vocês querem no próximo mapa do servidor?',h:'agora',l:210,c:[],ex:1,poll:{o:['Floresta','Deserto','Oceano','Nether'],v:[38,22,31,9]}});
let DUET=null;
mfmt=(function(f){return function(s){return f(s).replace(/:([a-zçãõéêíóúâ]+):/gi,m=>{const x=STK.find(t=>t[0]===m.toLowerCase());return x?x[2]:m})}})(mfmt);
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function bumpStreak(){const t=todayStr(),y=new Date(Date.now()-864e5),ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');const s=D.streak;if(s.last===t)return;s.n=s.last===ys?s.n+1:1;s.last=t;save()}
const streakN=()=>(D.streak&&D.streak.n)||0;
function teenStats(){return {posts:D.mine.length,likes:Object.keys(D.lk).filter(k=>D.lk[k]).length,comments:Object.values(cm).reduce((a,arr)=>a+arr.filter(c=>c[0]==='bia').length,0),follows:Object.values(D.fo).filter(Boolean).length,watched:D.wat||0,saved:Object.values(D.sv).filter(Boolean).length}}
const MISS=(s)=>[['Publique sua primeira publicação',s.posts,1],['Curta 10 publicações',s.likes,10],['Comente em 3 publicações',s.comments,3],['Siga 3 criadores',s.follows,3],['Assista 10 vídeos curtos',s.watched,10],['Salve 3 publicações',s.saved,3]];
const ACH=(s)=>[['Primeiro bloco',s.posts>=1],['Estrela',s.likes>=10],['Redstoner',s.comments>=1],['Explorador',s.follows>=3],['Fã de vídeo',s.watched>=10],['Colecionador',s.saved>=3],['Três dias seguidos',streakN()>=3]];
function metasBody(){const s=teenStats(),m=MISS(s),a=ACH(s);return `<div class="box" style="margin-bottom:14px"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px"><b style="font-size:18px">Sequência</b><span class="chip on">🔥 ${streakN()} ${streakN()===1?'dia seguido':'dias seguidos'}</span></div><p class="mut sm" style="margin:8px 0 0">Abra o app todo dia para manter a sequência.</p></div>
<h2 style="font-size:20px;margin:6px 0 10px">Missões</h2><div style="display:flex;flex-direction:column;gap:10px;margin-bottom:22px">${m.map(x=>{const pc=Math.min(100,Math.round(x[1]/x[2]*100));return `<div class="box"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span>${x[0]}</span><b class="sm">${Math.min(x[1],x[2])}/${x[2]}</b></div><div class="bar2"><i style="width:${pc}%"></i></div></div>`}).join('')}</div>
<h2 style="font-size:20px;margin:6px 0 10px">Conquistas</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${a.map(x=>`<div class="box" style="text-align:center;${x[1]?'':'opacity:.45'}"><div style="font-size:30px;margin-bottom:6px">${x[1]?'🏆':'🔒'}</div><b class="sm">${x[0]}</b><div class="sm mut">${x[1]?'Conquistada':'Bloqueada'}</div></div>`).join('')}<div class="icol"><button type="button" class="iring rand" data-a="irand" aria-label="Foto aleatória de Minecraft">${ic('spark',24)}</button><span class="iname">Aleatória</span></div></div>`}
function salvosBody(){const all=allPosts().concat(genRange(40));const by={};D.cols.forEach(c=>by[c]=[]);Object.keys(D.sv).filter(k=>D.sv[k]).forEach(k=>{const c=D.col[k]||'Geral';(by[c]=by[c]||[]).push(k)});
return Object.keys(by).map(c=>`<h2 style="font-size:18px;margin:14px 0 8px">${esc(c)} <span class="sm mut">${by[c].length}</span></h2>${by[c].length?`<div class="mosaic" style="columns:3 150px">${by[c].map(k=>{const p=all.find(x=>String(x.id)===k);return p?`<a href="${isVid(p)?'#/assistir/'+p.id:'#/inicio'}" class="tile hov" style="height:${[110,140,90][k.length%3]}px;margin-bottom:8px">${p.src?`<img src="${p.src}" alt="" style="width:100%;height:100%;object-fit:cover">`:sc(p.s,'',`width:100%;height:100%`)}</a>`:''}).join('')}</div>`:'<div class="mut sm">Nada salvo aqui ainda.</div>'}`).join('')+`<div style="margin-top:14px"><button class="bt" data-a="colnewm">${ic('plus')}Nova coleção</button></div>`}
function pollHTML(p){if(!p.poll)return '';const my=D.pv[p.id];const cnt=p.poll.v.map((x,i)=>x+(my===i?1:0));const tot=cnt.reduce((a,b)=>a+b,0);
return `<div style="padding:0 14px 8px;display:flex;flex-direction:column;gap:8px">${p.poll.o.map((o,i)=>{const pc=Math.round(cnt[i]/tot*100);return my==null?`<button class="bt" style="justify-content:flex-start" data-a="vote" data-i="${p.id}" data-k="${i}">${esc(o)}</button>`:`<div style="position:relative;border:1px solid ${my===i?'var(--ac)':'var(--bd)'};border-radius:10px;overflow:hidden;padding:9px 12px;display:flex;justify-content:space-between;gap:8px"><span style="position:absolute;left:0;top:0;bottom:0;width:${pc}%;background:color-mix(in srgb,var(--ac) 22%,transparent)"></span><span style="position:relative">${esc(o)}</span><b style="position:relative">${pc}%</b></div>`}).join('')}<span class="sm mut">${tot} ${tot===1?'voto':'votos'}</span></div>`}
function serverCard(pf){return pf.server?`<div class="box" style="margin:12px 0 0 20px;padding:10px 12px;display:inline-flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="sm mut">Servidor</span><b style="font-family:monospace">${esc(pf.server)}</b><button class="bt sm" data-a="cpy2" data-i="${esc(pf.server)}">Copiar IP</button></div>`:''}
let AC_=null;function blip(){try{const c=(AC_=AC_||new (window.AudioContext||window.webkitAudioContext)()),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(660,c.currentTime);o.frequency.exponentialRampToValueAtTime(1320,c.currentTime+.12);g.gain.setValueAtTime(.12,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.18);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.2)}catch(e){}}
function secBox(){const sw=(k,on,lab,desc)=>`<div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px;padding:10px 0;border-top:1px solid var(--bd)"><div><span>${lab}</span>${desc?`<div class="mut sm" style="margin-top:2px;max-width:44ch">${desc}</div>`:''}</div><button class="sw ${on?'on':''}" data-a="stg" data-k="${k}" role="switch" aria-checked="${!!on}" aria-label="${lab}"></button></div>`;
const bl=Object.keys(D.blk).filter(k=>D.blk[k]);
return `${accBox()}<div class="box" style="margin-top:14px"><h2 style="font-size:20px;margin-bottom:4px">Segurança e bem-estar</h2>${sw('msgf',D.prefs.msgf,'Mensagens só de quem eu sigo','Quem você não segue não consegue abrir conversa com você.')}${sw('priv',D.prefs.priv,'Perfil privado','Mostra o selo de privado no seu perfil.')}${sw('pause',D.prefs.pause!==false,'Lembrete de pausa','Avisa depois de 30 minutos de uso.')}${sw('night',D.prefs.night!==false,'Modo descanso à noite','Escurece a tela das 22h às 6h.')}${sw('snd',D.prefs.snd!==false,'Som ao curtir','Um pequeno som quando você curte.')}<div style="border-top:1px solid var(--bd);padding-top:12px;margin-top:6px"><b>Contas bloqueadas</b>${bl.length?bl.map(k=>`<div class="row" style="justify-content:space-between;margin-top:8px"><span>${esc(U[k].n)}</span><button class="bt sm" data-a="unblk" data-i="${k}">Desbloquear</button></div>`).join(''):'<div class="mut sm" style="margin-top:4px">Ninguém bloqueado.</div>'}</div></div>`}
function nightApply(){const h=new Date().getHours(),on=D.prefs.night!==false&&(h>=22||h<6);document.documentElement.classList.toggle('night',on)}
function svDom(i,on){if(['inicio','videos','assistir','explorar'].includes(R)){document.querySelectorAll(`[data-a=sv][data-i="${i}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(b.classList.contains('pill'))b.innerHTML=ic('bm',18)+(on?'Salvo':'Salvar');b.classList.remove('bm-pop');void b.offsetWidth;if(on)b.classList.add('bm-pop')})}else render()}
function colModal(i){modal(`<h2 style="font-size:22px;margin-bottom:12px">Salvar em coleção</h2>${D.cols.map(c=>`<button class="cli" style="border-radius:6px;min-height:50px" data-a="colpick" data-i="${i}" data-k="${esc(c)}">${ic('bm',20)}<span>${esc(c)}</span></button>`).join('')}<form data-f="colnew" data-i="${i}" class="row" style="margin-top:10px;gap:8px"><input class="inp" name="n" maxlength="30" placeholder="Nova coleção" aria-label="Nome da nova coleção" required><button class="bt p">Criar</button></form><div class="row" style="justify-content:flex-end;margin-top:8px"><button class="bt" data-a="mx">Fechar</button></div>`)}
document.addEventListener('submit',e=>{if(e.target.dataset.f!=='colnew')return;e.preventDefault();const n=(new FormData(e.target).get('n')||'').trim();if(!n)return;if(!D.cols.includes(n))D.cols.push(n);const i=e.target.dataset.i;D.sv[i]=true;D.col[i]=n;save();closeM();toast('Salvo em '+n);svDom(i,true)});
Object.assign(A,{
stk:(t)=>{const i=$('#layer input[name=t]');if(i){i.value+=t;i.focus()}},
vote:(i,el)=>{D.pv[i]=+el.dataset.k;save();render()},
duet:(k,el)=>{const h=el.closest('.vid').querySelector('.info b').textContent.replace('@','');DUET=h;NPS={d:'short',t:'vid',s:'land'};NPF=null;newPost(1)},
new:()=>{DUET=null;newPost()},
cpy2:(ip)=>{const done=()=>toast('IP copiado: '+ip);(navigator.clipboard?navigator.clipboard.writeText(ip):Promise.reject()).then(done).catch(done)},
stg:(_,el)=>{const k=el.dataset.k,on=['pause','night','snd'].includes(k)?D.prefs[k]!==false:!!D.prefs[k];D.prefs[k]=!on;save();nightApply();render()},
unblk:(i)=>{delete D.blk[i];save();render();toast('Conta desbloqueada')},
colpick:(i,el)=>{D.sv[i]=true;D.col[i]=el.dataset.k;save();closeM();toast('Salvo em '+el.dataset.k);svDom(i,true)},
colnewm:()=>colModal(null),
sv:(i)=>{if(!D.sv[i]){colModal(i);return}D.sv[i]=false;delete D.col[i];save();toast('Removida dos salvos');svDom(i,false)},
oc:(i)=>{if(D.prefs.msgf&&!D.fo[i]&&i!=='bia'){toast('Só é possível conversar com quem você segue');return}let c=D.chats.find(x=>x.u===i);if(!c){c={u:i,on:0,un:0,m:[]};D.chats.push(c)}open=i;c.un=0;pop=null;save();if(R==='mensagens')render();else location.hash='#/mensagens'},
pm:(id,el)=>{const u=el.dataset.u,own=u==='bia',opts=[['sv',D.sv[id]?'Remover dos salvos':'Salvar em coleção',ic('bm',20)],['shp','Enviar para uma conversa',ic('share',20)]];
if(!own)opts.push(['fo',D.fo[u]?'Deixar de seguir '+U[u].n:'Seguir '+U[u].n,ic('user',20)],['rep','Denunciar publicação',ic('x',20)],['blk','Bloquear '+U[u].n,ic('x',20)]);
modal(`<h2 style="font-size:20px;margin-bottom:10px">Opções</h2>${opts.map(o=>`<button class="cli" style="border-radius:6px;min-height:52px" data-a="pact" data-k="${o[0]}" data-i="${id}" data-u="${u}">${o[2]}<span>${o[1]}</span></button>`).join('')}<div class="row" style="justify-content:flex-end;margin-top:8px"><button class="bt" data-a="mx">Fechar</button></div>`)},
pact:(id,el)=>{const k=el.dataset.k,u=el.dataset.u;closeM();setTimeout(()=>{if(k==='sv')A.sv(id,el);else if(k==='shp')shareTo(+id);else if(k==='fo')A.fo(u);else if(k==='rep'){D.rep.push({id,t:Date.now()});save();toast('Denúncia enviada. Obrigado por avisar.')}else if(k==='blk'){D.blk[u]=1;save();render();toast(U[u].n+' bloqueado')}},180)},
pausa:()=>{modal(`<h2 style="font-size:22px;margin-bottom:8px">Hora de uma pausa</h2><p class="mut" style="margin:0 0 16px">Você está aqui há um tempo. Levante, beba água e volte depois.</p><div class="row" style="justify-content:flex-end;gap:8px"><button class="bt p" data-a="mx">Continuar</button></div>`)}
});
feedFiltered=(function(f){return function(arr){return f(arr).filter(p=>!D.blk[p.u])}})(feedFiltered);
const _fa=after;after=function(){document.body.dataset.r=R;_fa();nightApply();if(R==='videos'){document.querySelectorAll('.vid').forEach(sec=>{const h=sec.querySelector('a[href^="#/perfil/"]');const u=h&&h.getAttribute('href').split('/')[2];if(u&&D.blk[u])sec.remove()});const w=$('.vwrap');if(w&&!w._wt){w._wt=1;w.addEventListener('scroll',()=>{const c=Math.round(w.scrollTop/w.clientHeight);if(c!==w._c){w._c=c;D.wat=(D.wat||0)+1;save()}},{passive:true})}}};
const _setLike3=setLike;setLike=function(id,on){_setLike3(id,on);if(on&&D.prefs.snd!==false)blip()};
let T0=Date.now(),PSHOWN=0;setInterval(()=>{nightApply();if(D.prefs.pause!==false&&!PSHOWN&&Date.now()-T0>30*60e3){PSHOWN=1;A.pausa()}},60e3);

bumpStreak();nightApply();
D.coms=D.coms||[];
function criarCom(){const cats=['Redstone','Construções','PvP','Survival','Mods e plugins','Design e Studio','Artes'];return `<div class="wrap pgx" style="max-width:720px"><div class="row" style="margin-bottom:16px"><a class="act" href="#/comunidades" aria-label="Voltar">${ic('back')}</a><h1 style="font-size:28px">Criar comunidade</h1></div>
<form data-f="ncom" class="box" style="display:flex;flex-direction:column;gap:16px">
<div><label class="sm mut" for="cn">Nome da comunidade</label><input class="inp" id="cn" name="n" maxlength="40" required placeholder="Ex.: Builders de Nether" style="margin-top:6px"></div>
<div><label class="sm mut" for="cd">Descrição</label><textarea class="inp" id="cd" name="d" rows="3" maxlength="160" placeholder="Sobre o que é essa comunidade?" style="margin-top:6px"></textarea></div>
<div><div class="sm mut" style="margin-bottom:8px">Tema</div><div class="row" style="gap:8px;flex-wrap:wrap">${cats.map((c,i)=>`<label class="chip"><input type="radio" name="c" value="${c}" ${i?'':'checked'} style="margin-right:8px">${c}</label>`).join('')}</div></div>
<div><div class="sm mut" style="margin-bottom:8px">Capa</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${SC.map((s,i)=>`<label style="cursor:pointer;position:relative"><input type="radio" name="s" value="${s}" ${i?'':'checked'} style="position:absolute;opacity:0"><span class="tile" style="height:70px;display:block">${sc(s,'',`width:100%;height:100%`)}</span></label>`).join('')}</div></div>
<div><div class="sm mut" style="margin-bottom:8px">Privacidade</div><div class="row" style="gap:8px;flex-wrap:wrap"><label class="chip"><input type="radio" name="pv" value="pub" checked style="margin-right:8px">Pública</label><label class="chip"><input type="radio" name="pv" value="priv" style="margin-right:8px">Privada</label></div><span class="sm mut" style="display:block;margin-top:6px">Comunidades privadas só aparecem para quem recebe o convite.</span></div>
<div class="row" style="justify-content:flex-end;gap:8px"><a class="bt" href="#/comunidades">Cancelar</a><button class="bt p">Criar comunidade</button></div></form></div>`}
document.addEventListener('submit',e=>{if(e.target.dataset.f!=='ncom')return;e.preventDefault();const f=new FormData(e.target),n=(f.get('n')||'').trim();if(!n){toast('Dê um nome à comunidade');return}
const id='c'+Date.now();D.coms.unshift({id,n,d:(f.get('d')||'').trim()||'Comunidade nova',m:'1 membro',s:f.get('s')||'land',p:1,cat:f.get('c'),priv:f.get('pv')==='priv',custom:1});D.jn[id]=1;save();location.hash='#/comunidades';render();toast('Comunidade criada. Você já é membro')});

/* ===== v11: comentários melhorados (posts e vídeos curtos) ===== */
let SHEETK=null,CSORT='new';
D.clk=D.clk||{};
function cmRows(k){const base=commentsOf(k).map((c,i)=>({c,i,id:c[2]?'c'+c[2]:'s'+i}));
const liked=id=>!!D.clk[k+'|'+id];
const cnt=x=>(x.c[2]?0:((x.i*5+3)%7))+(liked(x.id)?1:0);
let L=base.slice();if(CSORT==='top')L.sort((a,b)=>cnt(b)-cnt(a));else L.reverse();
if(!L.length)return `<div class="cm-empty">${av('bia',56)}<b>Seja a primeira pessoa a comentar</b><span class="sm mut">Compartilhe o que achou. Use @ para marcar quem você segue.</span></div>`;
return L.map(x=>{const own=!!x.c[2],lk=liked(x.id),n=cnt(x),uu=x.c[0],key=k+'|'+x.id;
return `<div class="cm-item">${av(uu,34)}<div style="min-width:0;flex:1"><div class="row" style="gap:6px;flex-wrap:wrap"><b class="sm">${esc(U[uu].n)}</b><span class="sm mut">${own?esc(x.c[3]||'agora'):'exemplo'}</span></div><div class="cm-txt">${mfmt(x.c[1])}</div><div class="cm-acts"><button class="${lk?'on':''}" data-a="clk" data-i="${esc(key)}" aria-pressed="${lk}" aria-label="Curtir comentário">${ic('heart',16)}<span>${n||''}</span></button><button data-a="crep" data-i="${uu}">Responder</button>${own?`<button data-a="cdel" data-i="${esc(key)}">Excluir</button>`:''}</div></div></div>`}).join('')}
function refreshSheet(){const cl=$('#cl');if(!cl||SHEETK==null)return;const l=commentsOf(SHEETK);cl.innerHTML=cmRows(SHEETK);const h=$('#chd');if(h)h.textContent=l.length+(l.length===1?' comentário':' comentários');document.querySelectorAll('[data-a=csort]').forEach(b=>b.classList.toggle('on',b.dataset.i===CSORT))}
function sheet(k){SHEETK=String(k);const t=/^v\d+$/.test(k)?VIDS[+k.slice(1)].t:((allPosts().find(p=>String(p.id)===k)||{}).t||'Publicação');const n=commentsOf(k).length;
$('#layer').innerHTML=`<div class="mod sht" data-a="mc"><div class="box csh" role="dialog" aria-modal="true" aria-label="Comentários"><div class="csh-h"><i></i></div>
<div class="row" style="justify-content:space-between;margin:4px 0 2px"><b id="chd" style="font-size:17px">${n} ${n===1?'comentário':'comentários'}</b><button class="act" data-a="mx" aria-label="Fechar" style="padding:0 8px">${ic('x',20)}</button></div>
<p class="mut sm" style="margin:0 0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ttl(t))}</p>
<div class="row" style="gap:6px;margin-bottom:6px"><button class="chip ${CSORT==='new'?'on':''}" data-a="csort" data-i="new" data-k="x">Recentes</button><button class="chip ${CSORT==='top'?'on':''}" data-a="csort" data-i="top">Mais curtidos</button></div>
<div class="sl" id="cl">${cmRows(k)}</div>
<div id="cst" hidden class="row" style="gap:4px;overflow-x:auto;padding:8px 0 0">${STK.map(x=>`<button type="button" class="chip" style="min-height:36px;padding:0 10px;font-size:18px" data-a="stk" data-i="${x[0]}" aria-label="${x[1]}">${x[2]}</button>`).join('')}</div>
<form data-f="csh2" data-k="${k}" class="csh-comp"><button type="button" class="act" data-a="cstk" aria-label="Figurinhas" style="padding:0 6px">${ic('smile',22)}</button><input class="inp" name="t" placeholder="Adicione um comentário…" aria-label="Comentário" autocomplete="off" required style="border-radius:22px"><button class="bt p" aria-label="Enviar comentário" style="min-height:44px;padding:0 14px">${ic('send',18)}</button></form></div></div>`;
const i=$('#layer input[name=t]');if(i)i.focus()}
Object.assign(A,{
cm:(i)=>sheet(String(i)),
csort:(_,el)=>{CSORT=el.dataset.i;refreshSheet()},
cstk:()=>{const e=$('#cst');if(e)e.hidden=!e.hidden},
clk:(key,el)=>{D.clk[key]=!D.clk[key];save();if(D.clk[key])burst(el);refreshSheet()},
crep:(u)=>{const i=$('#layer input[name=t]');if(!i)return;const v=i.value.replace(/^@[\w.]*\s*/,'');i.value='@'+U[u].h+' '+v;i.focus();i.setSelectionRange(i.value.length,i.value.length)},
cdel:(key)=>{const [k,id]=key.split('|');const cid=id.slice(1);cm[k]=(cm[k]||[]).filter(c=>String(c[2])!==cid);delete D.clk[key];save();refreshSheet();refreshC(k);toast('Comentário excluído')}
});
document.addEventListener('submit',e=>{if(e.target.dataset.f!=='csh2')return;e.preventDefault();const k=e.target.dataset.k,t=(new FormData(e.target).get('t')||'').trim();if(!t)return;
const id=Date.now();(cm[k]=cm[k]||[]).push(['bia',t,id,hm()]);save();if(/^\d+$/.test(k))ev('comment',+k);
e.target.reset();refreshSheet();refreshC(k);const cl=$('#cl');if(cl)cl.scrollTop=0;const i=$('#layer input[name=t]');if(i)i.focus()});

/* ===== v12: página de cada comunidade (entrar, publicações, discussões) ===== */
D.disc=D.disc||{};let CTAB='pub';
const KWC={redstone:['redstone','clock','circuito','fazenda','engenh'],construcoes:['build','constru','vila','castelo','casa','torre'],pvp:['pvp','combate','torneio','arena'],survival:['survival','caverna','sobreviv','hardcore','lava'],mods:['mod','plugin','servidor'],design:['thumb','overlay','banner','skin','arte','design']};
const DSEED={redstone:[{t:'Qual o melhor componente para clock estável?',u:'lobo',r:12},{t:'Pistão pegajoso travando, alguém sabe por quê?',u:'pixel',r:4}],construcoes:[{t:'Vocês usam paleta fixa ou escolhem por bioma?',u:'reino',r:9}],pvp:[{t:'Qual kit vocês usam no torneio de domingo?',u:'lobo',r:21}],survival:[{t:'Quem já passou de 100 dias no modo hardcore?',u:'mare',r:15}],mods:[{t:'Dá para rodar o plugin de mapas em versão nova?',u:'cubo',r:6}],design:[{t:'Qual proporção vocês usam para banner de servidor?',u:'cubo',r:8}]};
const memberN=c=>{if(c.custom)return 1;const m=String(c.m).toLowerCase();const n=parseFloat(m.replace(/\./g,'').replace(',','.'));return m.includes('mil')?Math.round(n*1000):(isNaN(n)?0:n)};
const cMembers=c=>memberN(c)+(D.jn[c.id]?1:0);
const cAll=()=>COMS.concat(D.coms||[]);
function cPosts(c){const kw=KWC[c.id]||String(c.n).toLowerCase().split(/\s+/).filter(w=>w.length>=4);return allPosts().concat(genRange(8)).filter(p=>{const txt=(p.t+' '+(p.cat||'')).toLowerCase();return kw.some(k=>txt.includes(k))}).slice(0,12)}
function cThreads(c){return (D.disc[c.id]||[]).concat(DSEED[c.id]||[])}
function comDetail(id){const c=cAll().find(x=>x.id===id);if(!c)return `<div class="empty"><b style="color:var(--tx)">Comunidade não encontrada</b><p><a class="bt p" href="#/comunidades">Voltar às comunidades</a></p></div>`;
const j=!!D.jn[c.id],mem=cMembers(c),pubs=cPosts(c),th=cThreads(c);
const tabs=[['pub','Publicações'],['disc','Discussões']];
const body=CTAB==='pub'?(pubs.length?pubs.map(postCard).join(''):`<div class="empty box"><b style="color:var(--tx)">Ainda sem publicações aqui</b><p>Poste uma foto ou vídeo sobre ${esc(c.n)} para começar.</p><button class="bt p" data-a="new">${ic('plus')}Criar publicação</button></div>`)
:`${j?`<form data-f="ndisc" data-k="${c.id}" class="box" style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px"><input class="inp" name="t" maxlength="90" required placeholder="Título da discussão" aria-label="Título da discussão"><textarea class="inp" name="b" rows="2" maxlength="280" placeholder="Conte o que você quer saber" aria-label="Texto da discussão"></textarea><div class="row" style="justify-content:flex-end"><button class="bt p">Iniciar discussão</button></div></form>`:`<div class="box row" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px"><span class="mut">Entre na comunidade para participar das discussões.</span><button class="bt p" data-a="jn" data-i="${c.id}">Entrar na comunidade</button></div>`}
${th.map(x=>`<article class="box" style="margin-bottom:10px"><div class="row" style="gap:10px;align-items:flex-start">${av(x.u,36)}<div style="min-width:0;flex:1"><b>${mfmt(x.t)}</b>${x.b?`<p style="margin:6px 0 0;color:var(--mut)">${mfmt(x.b)}</p>`:''}<div class="sm mut" style="margin-top:8px">${esc(U[x.u].n)} · ${x.r||0} respostas</div></div></div></article>`).join('')}`;
return `<div class="wrap pgx"><a class="act" href="#/comunidades" style="margin-bottom:10px">${ic('back')}Comunidades</a>
<div style="position:relative;height:180px;border-radius:14px;overflow:hidden;border:1px solid var(--bd)">${sc(c.s,'',"position:absolute;inset:0;width:100%;height:100%")}</div>
<div class="row" style="flex-wrap:wrap;gap:14px;align-items:flex-end;margin:-10px 0 0 6px;position:relative"><div style="flex:1;min-width:200px"><h1 style="font-size:30px">${esc(c.n)}</h1><p class="mut" style="margin:6px 0 0;max-width:52ch">${esc(c.d)}</p></div><button class="bt ${j?'on':'p'}" data-a="jn" data-i="${c.id}" aria-pressed="${j}" style="margin-bottom:6px">${j?ic('ck',16)+'Participando':'Participar'}</button></div>
<div class="row sm" style="gap:18px;margin:14px 0 18px 6px;flex-wrap:wrap"><span><b>${mem.toLocaleString('pt-BR')}</b> <span class="mut">membros</span></span><span><b>${pubs.length}</b> <span class="mut">publicações</span></span><span><b>${th.length}</b> <span class="mut">discussões</span></span>${c.priv?'<span class="ex">Privada</span>':''}</div>
<div class="row" style="gap:8px;margin-bottom:14px" role="tablist">${tabs.map(t=>`<button class="pill ${CTAB===t[0]?'on':''}" role="tab" aria-selected="${CTAB===t[0]}" data-a="ctab" data-i="${t[0]}">${t[1]}</button>`).join('')}</div>${body}</div>`}
Object.assign(A,{
ctab:(i)=>{CTAB=i;render()},
jn:(i,el)=>{const on=D.jn[i]=!D.jn[i];save();toast(on?'Você entrou na comunidade':'Você saiu da comunidade');render();if(on){const b=document.querySelector(`[data-a=jn][data-i="${i}"]`);burst(b)}}
});
document.addEventListener('submit',e=>{if(e.target.dataset.f!=='ndisc')return;e.preventDefault();const k=e.target.dataset.k,f=new FormData(e.target),t=(f.get('t')||'').trim(),b=(f.get('b')||'').trim();if(!t)return;
(D.disc[k]=D.disc[k]||[]).unshift({t,b,u:'bia',r:0});save();CTAB='disc';render();toast('Discussão criada')});

/* ===== v13: enquetes publicadas e botões só com ícone ===== */
let NPO=['',''];
P.frame=null;Object.assign(P,{drop:'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',type:'M4 6h16M12 6v14',spark:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',trophy:'M8 4h8v5a4 4 0 0 1-8 0zM6 5H4v2a3 3 0 0 0 3 3M18 5h2v2a3 3 0 0 1-3 3M12 13v4M8 20h8',frame:'M4 4h16v16H4zM8 8h8v8H8z',pen:'M4 20h4L19 9l-4-4L4 16z'});
const IBT_ICON={pubs:'img',vids:'vid',metas:'trophy',salvos:'bm',studio:'studio',carrinho:'bag',img:'img',cor:'drop',nome:'type',frame:'frame',efx:'spark',dec:'star'};
function ibt(icon,tip,attrs,primary){return `<button type="button" class="ibt ${primary?'p':''}" data-tip="${esc(tip)}" aria-label="${esc(tip)}" title="${esc(tip)}" ${attrs}>${ic(icon,22)}</button>`}
function ibtA(icon,tip,href,primary){return `<a class="ibt ${primary?'p':''}" data-tip="${esc(tip)}" aria-label="${esc(tip)}" title="${esc(tip)}" href="${href}">${ic(icon,22)}</a>`}
const pActs=()=>`<div class="row" style="gap:10px;flex-wrap:wrap;margin:16px 0 0 20px">${ibt('sl','Editar dados','data-a="ed"')}${ibtA('brush','Personalizar perfil','#/personalizar',1)}${ibtA('chart','Resultados','#/resultados')}${isBiz()?ibt('bag','Carrinho do Criador','data-a="pt" data-i="carrinho"',1):''}</div>`;
function newPost(keep){
 const cap=keep&&$('#nt')?$('#nt').value:'';
 if(keep&&keep!==2&&NPS.t==='poll'){const els=[...document.querySelectorAll('#layer input[name=o]')];if(els.length)NPO=els.map(i=>i.value);if(NPO.length<2)NPO=['','']}
 if(!keep){NPS={d:'feed',t:'img',s:'land'};NPF=null;NPO=['',''];}
 const sh=NPS.d==='short',isV=NPS.t==='vid',isP=NPS.t==='poll';
 const seg=(items,cur,act)=>items.map(([v,l])=>`<button type="button" class="pill ${cur===v?'on':''}" data-a="${act}" data-i="${v}" aria-pressed="${cur===v}">${l}</button>`).join('');
 const gallery=`<div class="sm mut" style="margin-bottom:8px">Escolha a imagem</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px">${SC.map(s=>`<button type="button" data-a="nps" data-i="${s}" class="tile" style="height:60px;padding:0;${NPS.s===s?'border-color:var(--ac)':''}" aria-pressed="${NPS.s===s}" aria-label="${AL[s]}">${sc(s,'',`width:100%;height:100%`)}</button>`).join('')}</div>`;
 const file=`<div class="row" style="gap:10px;margin-bottom:14px;flex-wrap:wrap"><button type="button" class="bt" data-a="nfp">${ic(isV?'video':'img')}${NPF?'Trocar arquivo':(isV?'Escolher vídeo':'Foto do dispositivo')}</button><span class="sm mut" id="nfn">${NPF?esc(NPF.name):'Nenhum arquivo'}</span></div><input type="file" id="nf" accept="${isV?'video/*':'image/*'}" hidden>`;
 const polls=`<div class="sm mut" style="margin:4px 0 8px">Opções (2 a 4)</div><div style="display:flex;flex-direction:column;gap:8px;margin-bottom:8px">${NPO.map((o,i)=>`<input class="inp" name="o" maxlength="40" value="${esc(o)}" placeholder="Opção ${i+1}" aria-label="Opção ${i+1}">`).join('')}</div><div class="row" style="gap:8px;margin-bottom:14px">${NPO.length<4?`<button type="button" class="bt sm" data-a="popt">${ic('plus',16)}Adicionar opção</button>`:''}${NPO.length>2?`<button type="button" class="bt sm" data-a="pdel">${ic('x',16)}Remover última</button>`:''}</div>`;
 modal(`<h2 style="font-size:24px;margin-bottom:14px">Criar publicação</h2><form data-f="np3">
<div class="sm mut" style="margin-bottom:8px">Onde publicar</div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">${seg([['feed','Feed'],['short','Vídeos curtos']],NPS.d,'npd')}</div>
<p class="sm mut" style="margin:0 0 16px">${sh?'Aparece na aba Vídeos, em tela cheia, com rolagem vertical.':'Aparece no feed, com foto, vídeo ou enquete.'}</p>
<div class="sm mut" style="margin-bottom:8px">Tipo de mídia</div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${sh?'<span class="pill on" aria-disabled="true">Vídeo</span><span class="sm mut" style="align-self:center">obrigatório em vídeos curtos</span>':seg([['img','Foto'],['vid','Vídeo'],['poll','Enquete']],NPS.t,'npt')}</div>
${isP?polls:`${!isV&&!NPF?gallery:''}${file}`}
<label class="sm mut" style="display:block;margin-bottom:6px" for="nt">${isP?'Pergunta':'Legenda'}</label><textarea class="inp" id="nt" name="t" rows="${isP?2:3}" maxlength="${isP?140:300}" placeholder="${isP?'Ex.: Qual bioma vocês querem no próximo mapa?':(sh?'Conte o que tem no vídeo':'Conte sobre sua construção, arte ou vídeo')}">${esc(cap)}</textarea>
<div class="row" style="justify-content:flex-end;margin-top:16px"><button type="button" class="bt" data-a="mx">Cancelar</button><button class="bt p" id="np-submit">Publicar</button></div></form>`)}
function pollPub(form){const f=new FormData(form);const q=(f.get('t')||'').trim();const o=f.getAll('o').map(x=>String(x).trim()).filter(Boolean);
if(!q){toast('Escreva a pergunta da enquete');return}if(o.length<2){toast('Coloque pelo menos 2 opções');return}
const p={id:Date.now(),u:'bia',cat:'Comunidade',t:q,h:'agora',l:0,c:[],s:'land',poll:{o,v:o.map(()=>0)}};
D.mine.unshift(p);if(!save()){D.mine.shift();toast('Não foi possível publicar');return}
closeM();ff='Para você';if(location.hash!=='#/inicio')location.hash='#/inicio';else render();toast('Enquete publicada')}
Object.assign(A,{
popt:()=>{NPO=[...document.querySelectorAll('#layer input[name=o]')].map(i=>i.value);if(NPO.length<4){NPO.push('');newPost(2)}},
pdel:()=>{NPO=[...document.querySelectorAll('#layer input[name=o]')].map(i=>i.value);if(NPO.length>2){NPO.pop();newPost(2)}}
});

/* ===== v14: Instantes (fotos de visualização única) ===== */
D.inst=D.inst||[{id:'i1',u:'lobo',s:'cave',t:'agora',ex:1},{id:'i2',u:'lobo',s:'nether',t:'agora',ex:1},{id:'i3',u:'cubo',s:'art',t:'1 h',ex:1}];
D.iseen=D.iseen||{};
let IV=null,IVT=null;
const iSeenAll=u=>D.inst.filter(x=>x.u===u).every(x=>D.iseen[x.id]);
function instRow(){const users=[...new Set(D.inst.filter(x=>x.u!=='bia').map(x=>x.u))];
const mine=D.inst.filter(x=>x.u==='bia');
return `<div class="irow" aria-label="Instantes"><div class="icol"><button type="button" class="iring ${mine.length?'has':''}" data-a="icam" aria-label="Criar instante">${mine.length?`<span class="iav">${av('bia',54)}</span>`:`<span class="iadd">${ic('plus',24)}</span>`}</button><span class="iname">Você</span></div>${users.map(u=>`<div class="icol"><button type="button" class="iring ${iSeenAll(u)?'seen':'new'}" data-a="iopen" data-i="${u}" aria-label="Ver instantes de ${esc(U[u].n)}"><span class="iav">${av(u,54)}</span></button><span class="iname">${esc(U[u].h.slice(0,10))}</span></div>`).join('')}</div>`}
function camModal(){modal(`<h2 style="font-size:22px;margin-bottom:6px">Novo instante</h2><p class="mut sm" style="margin:0 0 14px">Quem receber vê o instante uma única vez.</p><div style="display:flex;flex-direction:column;gap:8px"><button class="cli" style="border-radius:10px;min-height:54px" data-a="itake">${ic('img',20)}<span>Tirar foto</span></button><button class="cli" style="border-radius:10px;min-height:54px" data-a="irand">${ic('spark',20)}<span>Foto aleatória de Minecraft</span></button></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="bt" data-a="mx">Fechar</button></div>`)}
function ensureIFile(){if(!$('#ifile')){const f=document.createElement('input');f.type='file';f.id='ifile';f.accept='image/*';f.setAttribute('capture','environment');f.hidden=true;document.body.appendChild(f)}}
ensureIFile();
document.addEventListener('change',async e=>{if(e.target.id!=='ifile'||!e.target.files[0])return;try{const src=await rz(e.target.files[0],900);D.inst.unshift({id:'m'+Date.now(),u:'bia',src,t:'agora'});save();closeM();if(R==='mensagens')render();toast('Instante publicado')}catch(x){toast('Não foi possível usar essa foto')}e.target.value=''});
function ivRender(){const L=IV.list,it=L[IV.i];if(!it)return closeIV();const own=it.u==='bia';
const segs=L.map((x,k)=>`<i class="${k<IV.i?'done':k===IV.i?'run':''}"></i>`).join('');
$('#iv').innerHTML=`<div class="iv-bar">${segs}</div><div class="iv-h">${av(it.u,40)}<div style="min-width:0"><b>${esc(U[it.u].n)}</b><div class="sm" style="opacity:.7">${esc(it.t)}</div></div><button class="act" data-a="ivx" aria-label="Fechar" style="margin-left:auto;color:#fff">${ic('x',22)}</button></div>
<div class="iv-img">${it.src?`<img src="${it.src}" alt="">`:sc(it.s||'land','',"position:absolute;inset:0;width:100%;height:100%")}</div>
<button class="iv-z l" data-a="ivp" aria-label="Instante anterior"></button><button class="iv-z r" data-a="ivn" aria-label="Próximo instante"></button>
<div class="iv-note">${own?'Seu instante':'Visualização única'}</div>`;
clearTimeout(IVT);IVT=setTimeout(ivNext,5000)}
function openIV(list){IV={list,i:0};$('#iv').hidden=false;ivMark();ivRender()}
function ivMark(){const it=IV&&IV.list[IV.i];if(it&&it.u!=='bia'){D.iseen[it.id]=true;save()}}
function ivNext(){if(!IV)return;IV.i++;if(IV.i>=IV.list.length){closeIV();if(R==='mensagens')render();return}ivMark();ivRender()}
function ivPrev(){if(!IV)return;IV.i=Math.max(0,IV.i-1);ivMark();ivRender()}
function closeIV(){clearTimeout(IVT);IVT=null;IV=null;const v=$('#iv');if(v){v.hidden=true;v.innerHTML=''}if(R==='mensagens')render()}
(function(){const v=document.createElement('div');v.id='iv';v.hidden=true;document.body.appendChild(v)})();
Object.assign(A,{
icam:()=>camModal(),
itake:()=>{closeM();$('#ifile').click()},
irand:()=>{closeM();const s=SC[Math.floor(Math.random()*SC.length)];D.inst.unshift({id:'m'+Date.now(),u:'bia',s,t:'agora'});save();if(R==='mensagens')render();toast('Instante publicado')},
iopen:(u)=>{const all=D.inst.filter(x=>x.u===u),unseen=all.filter(x=>!D.iseen[x.id]);if(!all.length){toast('Nenhum instante');return}
 if(!unseen.length){toast('Você já viu todos os instantes dessa pessoa');return}openIV(unseen)},
ivn:()=>ivNext(),ivp:()=>ivPrev(),ivx:()=>closeIV()
});
document.addEventListener('keydown',e=>{if(!IV)return;if(e.key==='ArrowRight')ivNext();if(e.key==='ArrowLeft')ivPrev();if(e.key==='Escape')closeIV()});


/* ===== v15: Instantes — câmera direta, tutorial em páginas, curtir ===== */
D.ionb=D.ionb||0;D.ilk=D.ilk||{};
const IOB=[['heart','Curta com o coração','Toque no coração para curtir o instante. Quem postou vê que você gostou.'],['spark','Toque para avançar','Toque na direita para o próximo instante e na esquerda para voltar.'],['img','Vista uma vez','Cada instante aparece só uma vez. Depois ele fica cinza na lista.'],['bm','Tire um agora','Toque no + para abrir a câmera e publicar seu instante.']];
let IOP=0;
function ivTour(){const [icon,tt,tx]=IOB[IOP],last=IOP===IOB.length-1;
return `<div class="iob" role="dialog" aria-label="Como usar os instantes"><div class="iob-card"><div class="iob-ic">${ic(icon,44)}</div><h3>${tt}</h3><p>${tx}</p><div class="iob-dots">${IOB.map((_,i)=>`<i class="${i===IOP?'on':''}"></i>`).join('')}</div><div class="row" style="justify-content:space-between;margin-top:18px"><button class="bt" data-a="iobskip">Pular</button><button class="bt p" data-a="iobnext">${last?'Começar':'Próximo'}</button></div></div></div>`}
function ivRender(){const L=IV.list,it=L[IV.i];if(!it)return closeIV();const own=it.u==='bia',lk=!!D.ilk[it.id];
const segs=L.map((x,k)=>`<i class="${k<IV.i?'done':k===IV.i?'run':''}"></i>`).join('');
$('#iv').innerHTML=`<div class="iv-bar">${segs}</div><div class="iv-h">${av(it.u,40)}<div style="min-width:0"><b>${esc(U[it.u].n)}</b><div class="sm" style="opacity:.7">${esc(it.t)}</div></div><button class="act" data-a="ivx" aria-label="Fechar" style="margin-left:auto;color:#fff">${ic('x',22)}</button></div>
<div class="iv-img">${it.src?`<img src="${it.src}" alt="">`:sc(it.s||'land','',"position:absolute;inset:0;width:100%;height:100%")}</div>
<button class="iv-z l" data-a="ivp" aria-label="Instante anterior"></button><button class="iv-z r" data-a="ivn" aria-label="Próximo instante"></button>
<div class="iv-foot">${own?'<span class="iv-own">Seu instante</span>':`<button class="ibt iv-like ${lk?'on':''}" data-a="ilk" data-i="${it.id}" aria-pressed="${lk}" aria-label="Curtir instante">${ic('heart',24)}</button>`}</div>
${D.ionb?'':ivTour()}`;
clearTimeout(IVT);if(D.ionb)IVT=setTimeout(ivNext,5000)}
Object.assign(A,{
icam:()=>{$('#ifile').click()},
irand:()=>{const s=SC[Math.floor(Math.random()*SC.length)];D.inst.unshift({id:'m'+Date.now(),u:'bia',s,t:'agora'});save();if(R==='mensagens')render();toast('Instante publicado')},
ilk:(id)=>{D.ilk[id]=!D.ilk[id];save();const b=document.querySelector('.iv-like');if(b){b.classList.toggle('on',!!D.ilk[id]);b.setAttribute('aria-pressed',!!D.ilk[id]);if(D.ilk[id]){b.classList.remove('bm-pop');void b.offsetWidth;b.classList.add('bm-pop');burst(b)}}},
iobnext:()=>{if(IOP<IOB.length-1){IOP++;ivRender();IVT=null;return}D.ionb=1;IOP=0;save();ivRender();if(IV){ivRender()}},
iobskip:()=>{D.ionb=1;IOP=0;save();if(IV)ivRender()}
});

/* ===== v16: seguidores, seguindo e visitas ===== */
D.fb=D.fb||{};D.vis=D.vis||[{u:'lobo',t:'há 1 h'},{u:'mare',t:'ontem'},{u:'pixel',t:'2 dias'}];
const FOLS_EX=['lobo','cubo','pixel','mare'];
function followersList(){return [...new Set(FOLS_EX.concat(Object.keys(D.fb).filter(k=>D.fb[k]&&k.endsWith('_n')).map(k=>k.slice(0,-2))))]}
function followingList(){return Object.keys(D.fo).filter(k=>D.fo[k]&&U[k])}
function listaRow(u,btn,meta){return `<div class="row" style="padding:12px 0;border-bottom:1px solid color-mix(in srgb,var(--bd) 60%,transparent);gap:12px"><a href="#/perfil/${u}" class="row" style="gap:12px;min-width:0;flex:1">${av(u,46)}<div style="min-width:0"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(U[u].n)}</b><div class="sm mut">@${U[u].h}${meta?' · '+esc(meta):''}</div></div></a>${btn}</div>`}
function listaBody(tab){tab=tab||'seguidores';
const tabs=[['seguidores','Seguidores'],['seguindo','Seguindo'],['visitas','Visitas']];
const head=`<div class="row" style="gap:8px;margin-bottom:14px;flex-wrap:wrap">${tabs.map(t=>`<a class="pill ${tab===t[0]?'on':''}" href="#/lista/${t[0]}" role="tab" aria-selected="${tab===t[0]}">${t[1]}</a>`).join('')}</div>`;
let body='';
if(tab==='seguidores'){const L=followersList();body=L.length?L.map(u=>listaRow(u,D.fo[u]?`<span class="sm mut">Seguindo</span>`:`<button class="bt sm p" data-a="fback" data-i="${u}">Seguir de volta</button>`,'exemplo')).join(''):'<div class="empty box"><b style="color:var(--tx)">Nenhum seguidor ainda</b><p>Publique e participe das comunidades para ser encontrada.</p></div>'}
else if(tab==='seguindo'){const L=followingList();body=L.length?L.map(u=>listaRow(u,fobtn(u,'sm'))).join(''):'<div class="empty box"><b style="color:var(--tx)">Você ainda não segue ninguém</b><p>Explore criadores e siga quem você curte.</p><a class="bt p" href="#/videos">Explorar</a></div>'}
else{body=D.vis.length?D.vis.map(v=>listaRow(v.u,'',v.t)).join('')+'<p class="mut sm" style="margin-top:14px">Visitas de exemplo. Visitas reais precisam de servidor para registrar quem abriu o seu perfil.</p>':'<div class="empty box"><b style="color:var(--tx)">Nenhuma visita</b></div>'}
return `<div class="wrap pgx" style="max-width:640px"><div class="row" style="gap:10px;margin-bottom:14px"><a class="act" href="#/perfil" aria-label="Voltar ao perfil">${ic('back')}</a><h1 style="font-size:26px">${tab==='seguidores'?'Seguidores':tab==='seguindo'?'Seguindo':'Visitas'}</h1></div>${head}${body}</div>`}
Object.assign(A,{
fback:(u)=>{D.fo[u]=true;D.fb[u+'_n']=1;save();render();toast('Agora você segue '+U[u].n)}
});
const _stats=stats;
stats=function(){return [[D.mine.length,'publicações'],[followersList().length,'seguidores','#/lista/seguidores'],[followingList().length,'seguindo','#/lista/seguindo']]};

/* ===== v17: conversa personalizável, reações, editar e excluir mensagens ===== */
D.ct=D.ct||{};let EDIT=null;const REAC=['❤️','😂','😮','😢','🔥','👍'];
const CBG=[['','Padrão','#090909'],['linear-gradient(160deg,#2a1346,#090909 70%)','Noite roxa','#2a1346'],['linear-gradient(160deg,#0f2f47,#090909 70%)','Oceano','#0f2f47'],['linear-gradient(160deg,#3a1a08,#090909 70%)','Nether','#3a1a08'],['linear-gradient(160deg,#143318,#090909 70%)','Floresta','#143318'],['linear-gradient(160deg,#3d2c06,#090909 70%)','Dourado','#3d2c06']];
const CBUB=[['','Padrão','#f5b400'],['#ffffff','Branco','#ffffff'],['#c4a8f0','Roxo','#c4a8f0'],['#8fc8e8','Azul','#8fc8e8'],['#a9d28f','Verde','#a9d28f'],['#e8a0a8','Rosa','#e8a0a8']];
const cKey=()=>open;
function thSet(u){D.ct[u]=D.ct[u]||{bg:'',bub:''};return D.ct[u]}
function thStyle(u){const t=D.ct[u]||{};const bub=t.bub||'';return `--chat-bg:${t.bg||'transparent'};${bub?`--bub-me:${bub};--bub-you:color-mix(in srgb,${bub} 14%,var(--c1));`:''}`}
function bubble(m,i){const t=`<span class="tm">${m.h}${m.me?ic(m.rd?'ck2':'ck',13):''}</span>`;
const body=m.k==='img'?`<div class="b media ${m.me?'me':''}">${m.src?`<img src="${m.src}" alt="Imagem enviada">`:sc(m.s)}${t}</div>`:m.k==='post'?(()=>{const p=POSTS.concat(D.mine).find(x=>x.id===m.p)||{s:'land',u:'bia',t:''};return `<div class="b media ${m.me?'me':''}" style="width:270px">${p.src?`<img src="${p.src}" alt="">`:sc(p.s)}<div style="padding:8px 8px 2px;font-size:14px"><b>${esc(U[p.u].n)}</b><div class="${m.me?'':'mut'} sm" style="color:${m.me?'#444':''}">${esc((p.t||'').slice(0,70))}…</div></div>${t}</div>`})():`<div class="b ${m.me?'me':''}">${m.ed?'<span class="sm" style="opacity:.6;margin-right:6px">editada</span>':''}${esc(m.t)}${t}</div>`;
const rc=m.r?`<span class="rch">${m.r}</span>`:'';
return body.replace('<div class="b','<div data-mi="'+i+'" class="b').replace(/<\/div>$/,rc+'</div>')}
const _thread=thread;
thread=function(c){return _thread(c).replace('<div class="msgs" id="ms" role="log" aria-live="polite">',`<div class="msgs" id="ms" role="log" aria-live="polite" style="${thStyle(c.u)}">`).replace(c.m.map(bubble).join(''),c.m.map((m,i)=>bubble(m,i)).join('')).replace('<button class="act" data-a="bk"','<button class="act" data-a="bk"').replace(/<\/header>/,`<button class="act" data-a="cthm" aria-label="Personalizar conversa" style="margin-left:auto">${ic('brush',22)}</button></header>`)};
function curChat(){return D.chats.find(x=>x.u===open)}
function msgSheet(i){const c=curChat(),m=c&&c.m[i];if(!m)return;
const reac=`<div class="row" style="gap:6px;justify-content:center;margin-bottom:12px">${REAC.map(e=>`<button class="chip ${m.r===e?'on':''}" style="font-size:24px;min-height:50px;padding:0 12px" data-a="mrx" data-i="${i}" data-k="${e}" aria-label="Reagir com ${e}">${e}</button>`).join('')}</div>`;
const own=m.me?`<button class="cli" style="border-radius:10px;min-height:50px" data-a="medit" data-i="${i}">${ic('pen',20)}<span>Editar mensagem</span></button><button class="cli" style="border-radius:10px;min-height:50px;color:#ff5a6a" data-a="mdel" data-i="${i}">${ic('x',20)}<span>Excluir mensagem</span></button>`:'';
modal(`${reac}<div style="display:flex;flex-direction:column;gap:6px">${own}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="bt" data-a="mx">Fechar</button></div>`)}
function themeSheet(u){const t=D.ct[u]||{bg:'',bub:''};
modal(`<h2 style="font-size:22px;margin-bottom:12px">Personalizar conversa</h2><div class="sm mut" style="margin-bottom:8px">Fundo</div><div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${CBG.map(x=>`<button type="button" class="tile" data-a="cbg" data-i="${esc(x[0])}" data-u="${u}" style="width:64px;height:64px;padding:0;background:${x[0]||'#090909'};border:2px solid ${(t.bg||'')===x[0]?'var(--ac)':'var(--bd)'};border-radius:14px;font-size:11px;color:#fff;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px" aria-label="${x[1]}">${x[1]==='Padrão'?'':x[1]}</button>`).join('')}</div><div class="sm mut" style="margin-bottom:8px">Cor das mensagens que você envia</div><div class="row" style="gap:8px;flex-wrap:wrap">${CBUB.map(x=>`<button type="button" data-a="cbub" data-i="${x[0]}" data-u="${u}" aria-label="${x[1]}" style="width:44px;height:44px;border-radius:12px;background:${x[2]};border:3px solid ${(t.bub||'')===x[0]?'var(--tx)':'transparent'}"></button>`).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="bt p" data-a="mx">Pronto</button></div>`)}
document.addEventListener('submit',e=>{if(e.target.dataset.f!=='sd'||!EDIT)return;e.preventDefault();e.stopImmediatePropagation();
const c=curChat(),v=($('#ta')||{}).value||'';const t=v.trim();if(!t){toast('Escreva a mensagem');return}
const m=c.m[EDIT];if(m){m.t=t;m.ed=1;save()}EDIT=null;render();toast('Mensagem editada')},true);
let LPT=null,LPM=null;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('#ms .b[data-mi]');if(!b)return;LPM={x:e.clientX,y:e.clientY};clearTimeout(LPT);LPT=setTimeout(()=>{LPT=null;if(navigator.vibrate)navigator.vibrate(12);msgSheet(+b.dataset.mi)},450)});
document.addEventListener('pointermove',e=>{if(LPT&&LPM&&Math.hypot(e.clientX-LPM.x,e.clientY-LPM.y)>10){clearTimeout(LPT);LPT=null}});
document.addEventListener('pointerup',()=>{clearTimeout(LPT);LPT=null});
document.addEventListener('contextmenu',e=>{if(e.target.closest('#ms .b[data-mi]'))e.preventDefault()});
Object.assign(A,{
cthm:()=>themeSheet(open),
cbg:(v,el)=>{thSet(el.dataset.u).bg=v;save();themeSheet(el.dataset.u);render()},
cbub:(v,el)=>{thSet(el.dataset.u).bub=v;save();themeSheet(el.dataset.u);render()},
mrx:(i,el)=>{const c=curChat(),m=c&&c.m[+i];if(!m)return;const e=el.dataset.k;m.r=m.r===e?null:e;save();closeM();render()},
medit:(i)=>{const c=curChat(),m=c&&c.m[+i];if(!m)return;closeM();EDIT=+i;render();const ta=$('#ta');if(ta){ta.value=m.t;ta.focus();ta.placeholder='Editando mensagem. Envie para salvar.';ta.dispatchEvent(new Event('input',{bubbles:true}))}},
mdel:(i)=>{const c=curChat();if(!c||!c.m[+i])return;c.m.splice(+i,1);if(EDIT!==null&&EDIT>=+i)EDIT=null;save();closeM();render();toast('Mensagem excluída')}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&EDIT!==null){EDIT=null;render()}});

/* ===== v18: entrada na conta (primeira ação pede login) ===== */
let PEND=null,LGM='login',LGR='';
const loggedIn=()=>!!(D.acc&&D.acc.in);
const PASS_ITERATIONS=600000;
const hexBytes=b=>[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
const unhex=s=>Uint8Array.from(s.match(/.{2}/g)||[],x=>parseInt(x,16));
const sameHash=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
async function derivePass(pass,salt,iterations){if(!globalThis.crypto||!crypto.subtle)throw new Error('Web Crypto unavailable');const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations},k,256))}
async function hashPass(pass){const salt=crypto.getRandomValues(new Uint8Array(16)),hash=await derivePass(pass,salt,PASS_ITERATIONS);return `pbkdf2-sha256$${PASS_ITERATIONS}$${hexBytes(salt)}$${hexBytes(hash)}`}
async function verifyPass(user,pass){const stored=D.acc&&D.acc.ph;if(stored){const [alg,roundsText,salt,expected]=stored.split('$'),rounds=Number(roundsText);if(alg!=='pbkdf2-sha256'||!Number.isInteger(rounds)||rounds<100000||rounds>1000000||!/^[a-f0-9]{32}$/i.test(salt)||!/^[a-f0-9]{64}$/i.test(expected))return false;return sameHash(hexBytes(await derivePass(pass,unhex(salt),rounds)),expected.toLowerCase())}
 const legacy=D.acc&&D.acc.h;if(typeof legacy!=='string'||!/^[a-f0-9]{64}$/i.test(legacy))return false;if(!crypto.subtle)throw new Error('Web Crypto unavailable');const raw=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('axolot:'+user+':'+pass));if(!sameHash(hexBytes(new Uint8Array(raw)),legacy.toLowerCase()))return false;D.acc.ph=await hashPass(pass);delete D.acc.h;save();return true}
const ageOf=d=>{const b=new Date(d+'T00:00:00'),n=new Date();let a=n.getFullYear()-b.getFullYear();const m=n.getMonth()-b.getMonth();if(m<0||(m===0&&n.getDate()<b.getDate()))a--;return a};
function lgSheet(){const su=LGM==='signup';
$('#layer').innerHTML=`<div class="mod" data-a="mc"><div class="box lgcard" role="dialog" aria-modal="true" aria-label="Entrar no Axolot">
<div class="lg-top"><div class="lg-logo">${LOGO}</div><h2>${su?'Crie sua conta':'Entre no Axolot'}</h2><p class="mut sm">${esc(LGR||'Entre para continuar.')}</p></div>
<div class="row lg-tabs" role="tablist"><button class="pill ${su?'':'on'}" role="tab" data-a="lgt" data-i="login">Entrar</button><button class="pill ${su?'on':''}" role="tab" data-a="lgt" data-i="signup">Criar conta</button></div>
<form data-f="lgform" class="lg-form">
${su?`<label class="sm mut" for="lgn">Nome de exibição</label><input class="inp" id="lgn" name="name" maxlength="30" required placeholder="Como quer aparecer">`:''}
<label class="sm mut" for="lgu">Usuário</label><div class="row" style="gap:0"><span class="lg-at">@</span><input class="inp" id="lgu" name="user" maxlength="20" required placeholder="seu.usuario" autocomplete="username" style="border-radius:0 8px 8px 0"></div>
${su?`<label class="sm mut" for="lgb">Data de nascimento</label><input class="inp" id="lgb" name="birth" type="date" required>`:''}
<label class="sm mut" for="lgp">Senha</label><input class="inp" id="lgp" name="pass" type="password" minlength="6" required placeholder="Mínimo de 6 caracteres" autocomplete="${su?'new-password':'current-password'}">
<p class="lg-err" id="lgerr" role="alert"></p>
<button class="bt p lg-main">${su?'Criar conta':'Entrar'}</button>
</form>
<p class="sm mut lg-foot">${su?'Conta de demonstração somente neste aparelho; não use senha real ou reutilizada. Menores de 18 anos recebem proteções locais adicionais.':'Conta local de demonstração; não use uma senha real ou reutilizada.'}</p>
<button class="bt lg-later" data-a="lgx">Agora não</button></div></div>`;
const f=$('#lgu');if(f)f.focus()}
function gate(reason,next){PEND=next||null;LGR=reason||'';LGM='login';lgSheet()}
function gateA(key,reason){const o=A[key];A[key]=(...a)=>{if(loggedIn())return o(...a);gate(reason,()=>A[key](...a))}}
async function lgSubmit(form){const d=Object.fromEntries(new FormData(form));const err=(m)=>{const e=$('#lgerr');if(e)e.textContent=m};err('');
const user=String(d.user||'').trim().toLowerCase();const pass=String(d.pass||'');
if(!/^[a-z0-9._]{3,20}$/.test(user)){err('Use de 3 a 20 letras, números, ponto ou _.');return}
if(pass.length<6){err('A senha precisa ter pelo menos 6 caracteres.');return}
if(LGM==='login'){if(!D.acc||D.acc.user!==user){err('Não existe conta com esse usuário. Crie uma conta.');return}
 let valid=false;try{valid=await verifyPass(user,pass)}catch(e){err('Não foi possível verificar a senha neste navegador seguro.');return}if(!valid){err('Senha incorreta.');return}D.acc.in=1;save();lgDone('Bem-vinda(o) de volta!');return}
const name=String(d.name||'').trim();if(name.length<2){err('Coloque um nome de exibição.');return}
if(!d.birth){err('Informe sua data de nascimento.');return}
const age=ageOf(d.birth);if(isNaN(age)||age<13){err('Você precisa ter 13 anos ou mais para criar uma conta.');return}
if(D.acc){err('Já existe uma conta neste aparelho. Entre com ela.');return}
let ph;try{ph=await hashPass(pass)}catch(e){err('Não foi possível proteger a senha neste ambiente. Abra o app por HTTPS.');return}
D.acc={user,name,birth:d.birth,teen:age<18,ph,in:1};D.pf.name=name;D.pf.user=user;
if(age<18){D.prefs.msgf=true;D.prefs.priv=true;D.prefs.pause=true}
save();lgDone(age<18?'Conta criada. Ela já vem com mais proteção para você.':'Conta criada! Bem-vinda(o) ao Axolot.')}
function lgDone(msg){closeM();toast(msg);const n=PEND;PEND=null;render();if(n)setTimeout(n,50)}
Object.assign(A,{
lgt:(i)=>{LGM=i;lgSheet()},
lgx:()=>{PEND=null;closeM()},
logout:()=>{if(D.acc)D.acc.in=0;save();toast('Você saiu da conta');render()},
login:()=>{LGR='';LGM='login';lgSheet()}
});
document.addEventListener('submit',e=>{if(e.target.dataset.f==='lgform'){e.preventDefault();lgSubmit(e.target);return}
 const GATED={csh2:'Entre para comentar',np3:'Entre para publicar',ncom:'Entre para criar uma comunidade',ndisc:'Entre para participar das discussões',prod:'Entre para publicar produtos',colnew:'Entre para salvar publicações',sd:'Entre para enviar mensagens'};
 const f=e.target.dataset.f;if(GATED[f]&&!loggedIn()){e.preventDefault();e.stopImmediatePropagation();gate(GATED[f],null)}},true);
['fo','fback','sv','colpick','jn','oc','icam','irand','ilk','vote','rp','prodnew','biz','duet','clk','mrx'].forEach(k=>{if(A[k])gateA(k,({fo:'Entre para seguir criadores',fback:'Entre para seguir de volta',sv:'Entre para salvar publicações',colpick:'Entre para salvar publicações',jn:'Entre para participar de comunidades',oc:'Entre para enviar mensagens',icam:'Entre para criar instantes',irand:'Entre para criar instantes',ilk:'Entre para curtir instantes',vote:'Entre para votar nas enquetes',rp:'Entre para republicar',prodnew:'Entre para publicar produtos',biz:'Entre para ativar a conta business',duet:'Entre para responder com dueto',clk:'Entre para curtir comentários',mrx:'Entre para reagir às mensagens'})[k])});
const _sl2=setLike;setLike=function(id,on){if(on&&!loggedIn()){gate('Entre para curtir',()=>setLike(id,on));return}_sl2(id,on)};
function accBox(){if(loggedIn())return `<div class="box" style="margin-top:14px"><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><div class="row" style="gap:12px">${av('bia',46)}<div><b>${esc(D.acc.name)}</b><div class="sm mut">@${esc(D.acc.user)}${D.acc.teen?' · conta de adolescente':''}</div></div></div><button class="bt" data-a="logout">Sair da conta</button></div></div>`;
return `<div class="box" style="margin-top:14px"><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><div><b>Sua conta</b><div class="mut sm">Entre para curtir, seguir, comentar e publicar.</div></div><button class="bt p" data-a="login">Entrar ou criar conta</button></div></div>`}


/* ===== v19: qualidade do vídeo longo (mostra só o que o arquivo tem) ===== */
function vidH(id){const r=wroot(id),v=r&&r.querySelector('video');return v?v.videoHeight:0}
function labelQual(){document.querySelectorAll('.wi').forEach(w=>{const v=w.querySelector('video'),l=w.querySelector('.qlab');if(!l)return;const ap=()=>{const h=v?v.videoHeight:0;l.textContent=!v?'Exemplo':(h>=1440?'2K':h+'p')};if(!v||v.readyState>=1)ap();else v.addEventListener('loadedmetadata',ap,{once:true})})}
const _after5=after;after=function(){_after5();if(R==='assistir')setTimeout(labelQual,0)};
Object.assign(A,{qual:(id)=>{const h=vidH(id),none=!h;
const opts=[['Original',h?(h>=1440?'2K':h+'p'):'—',true],['720p',720],['1080p',1080],['2K (1440p)',1440]];
const rows=[['Original',h?(h>=1440?'2K':h+'p')+' (arquivo enviado)':'Exemplo sem vídeo real',!none]].concat([[ '720p','720p',h>=720],['1080p','1080p',h>=1080],['2K (1440p)','2K',h>=1440]].map(x=>[x[0],x[1]+(x[2]?' · disponível':' · indisponível neste arquivo'),x[2]]));
modal(`<h2 style="font-size:22px;margin-bottom:6px">Qualidade do vídeo</h2><p class="mut sm" style="margin:0 0 14px">Este app reproduz o arquivo que foi enviado. Só aparecem as resoluções que ele tem de verdade.</p>
<div style="display:flex;flex-direction:column;gap:8px">${rows.map(r=>`<div class="cli" style="border-radius:10px;min-height:52px;opacity:${r[2]?1:.45};cursor:${r[2]?'default':'not-allowed'}"><span style="flex:1"><b>${r[0]}</b><div class="sm mut">${r[1]}</div></span>${r[2]?ic('ck',20):''}</div>`).join('')}</div>
<p class="sm mut" style="margin:14px 0 0">Para ver em 2K, envie o vídeo em 2K. Versões em outras resoluções precisam de processamento no servidor, que ainda não existe neste protótipo.</p>
<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="bt" data-a="mx">Fechar</button></div>`)}});

/* ===== v20: formatos de publicação conforme o tamanho ===== */
const FMTS=[{k:'Quadrado',r:1},{k:'Retrato',r:.8},{k:'Paisagem',r:16/9},{k:'Vertical',r:9/16}];
const snapAR=r=>FMTS.map(f=>f.r).reduce((a,b)=>Math.abs(b-r)<Math.abs(a-r)?b:a);
function arFrom(src){return new Promise(res=>{const i=new Image();i.onload=()=>res((i.naturalWidth/i.naturalHeight)||1);i.onerror=()=>res(1);i.src=src})}
const arOf=p=>p.ar||FMTS[Math.abs(Number(p.id))%4].r;
const fmtName=p=>(FMTS.find(f=>Math.abs(f.r-arOf(p))<.01)||{k:'Personalizado'}).k;

applyP();initBar();addEventListener('hashchange',go);idb().then(vall).then(go);go();
