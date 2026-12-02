/* Formulário próprio: mostra as perguntas do Google Forms (forms-config.js) com o visual da página
   e envia as respostas direto para o Google Forms. Nada passa por outro servidor. */
window.KF=(()=>{
  const root=document.getElementById('kf');
  if(!root||!window.KYB_FORMS)return null;
  const FORMS=window.KYB_FORMS,NAMES={alliance:'Alliance',urban:'Urban'},OTHER={alliance:'urban',urban:'alliance'};
  const $=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
  const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const key=q=>q.type==='grid'?'g'+q.rows[0].entry:'e'+q.entry;
  const state={};let brand=null,S=null;

  const PRIV={alliance:'https://alliance.com.br/politica-de-privacidade/',urban:'https://vivaurban.com.br/lgpd'};
  /* justificativa opcional das notas: pergunta de texto logo depois da grade (o corretor escreve embaixo de cada nota de 0 a 3) */
  const isJust=q=>q.type==='paragraph'&&/^justificativa das notas/i.test(q.title);
  const low=v=>v!=null&&v!==''&&Number(v)<=3;
  function justFor(q){const Q=FORMS[brand].questions,n=Q[Q.indexOf(q)+1];return q.type==='grid'&&n&&isJust(n)?n:null}
  const isNA=v=>/^n[ãa]o se aplica$/i.test(String(v).trim());
  const naTip=q=>/dificuldade/i.test(q.title)?'Ao marcar, você confirma que não tem dificuldade para vender a '+NAMES[brand]+'.':'Ao marcar, você confirma que nenhuma das opções desta pergunta se aplica ao seu caso.';
  const citeN=q=>{const m=String(q.title).match(/^cite\s+(\d+)/i);return m?Math.min(+m[1],10):0};
  const isPhone=q=>q.type==='text'&&/whats|telefone|celular/i.test(q.title);
  function fmtPhone(v){const d=String(v||'').replace(/\D/g,'').slice(0,11);if(!d)return '';if(d.length<3)return '('+d;const dd=d.slice(0,2),r=d.slice(2);if(r.length<=4)return '('+dd+') '+r;return d.length===11?'('+dd+') '+r.slice(0,5)+'-'+r.slice(5):'('+dd+') '+r.slice(0,4)+'-'+r.slice(4)}
  function sections(){const out=[];FORMS[brand].questions.forEach(q=>{if(q.section&&!out.includes(q.section))out.push(q.section)});return out}
  function st(b){return state[b]||(state[b]={step:0,ans:{},done:false,seen:false})}

  function steps(){return FORMS[brand].questions.map((q,i)=>({q,i})).filter(x=>!isJust(x.q))}
  function load(b){
    brand=b;S=st(b);
    render();
  }
  function blank(q){return q.type==='checkbox'?{list:[],other:''}:q.type==='grid'?{rows:{}}:{v:'',other:''}}
  function val(q){return S.ans[key(q)]||(S.ans[key(q)]=blank(q))}
  function check(q){
    const a=val(q);
    if(q.type==='grid'){
      if(q.required&&q.rows.some(r=>a.rows[r.entry]==null))return 'Dê uma nota para todos os itens.';
      return '';
    }
    if(q.type==='checkbox'){
      const n=a.list.length;
      if(q.required&&!n)return 'Escolha pelo menos uma opção.';
      if(n&&q.max&&n>q.max)return q.limitMsg||('Marque no máximo '+q.max+'.');
      if(n&&q.exact&&n!==q.exact)return q.limitMsg||('Marque exatamente '+q.exact+'.');
      if(n&&q.min&&n<q.min)return q.limitMsg||('Marque pelo menos '+q.min+'.');
      if(a.list.includes('__other__')&&!a.other.trim())return 'Escreva sua resposta no campo "Outro".';
      return '';
    }
    const v=String(a.v).trim();
    if(q.required&&!v)return 'Esta pergunta é obrigatória.';
    if(v&&isPhone(q)){const n=v.replace(/\D/g,'').length;if(n<10||n>11)return 'Digite o número completo com DDD, ex.: (83) 99999-9999.'}
    if(v&&q.pattern&&v!=='__other__'){try{if(!new RegExp(q.pattern).test(v))return q.patternMsg||'Formato inválido.'}catch(e){}}
    if(a.v==='__other__'&&!a.other.trim())return 'Escreva sua resposta no campo "Outro".';
    return '';
  }
  function bar(p){const b=$('div','kf-bar','<i></i>');root.append(b);requestAnimationFrame(()=>b.firstChild.style.width=p+'%')}
  function nav(onNext,label,showBack){
    const n=$('div','kf-nav');
    const back=$('button','kf-back','← Voltar');back.type='button';back.hidden=!showBack;back.onclick=()=>{clearTimeout(AT);S.step--;render();focus()};
    const next=$('button','btn btn-ink',label+' <span class="arr">→</span>');next.type='button';next.onclick=()=>onNext(next);
    n.append(back,next);return n;
  }
  function render(){
    root.innerHTML='';
    if(S.done)return renderDone();
    const list=steps();if(S.step>=list.length)S.step=list.length-1;
    const cur=list[S.step],last=S.step===list.length-1,other=OTHER[brand];
    bar(S.step/list.length*100);
    const q=cur.q,k=key(q),sig=brand+':'+S.step,stp=$('div','kf-step'+(S._last!==sig?' enter':''));S._last=sig;
    const secs=sections(),si=secs.indexOf(q.section)+1;
    const top=$('div','kf-top');top.append($('span','label acc',esc(q.section||'Pesquisa '+NAMES[brand])));
    if(si>0)top.append($('span','kf-count','Seção '+si+'/'+secs.length));
    stp.append(top);
    const h=$('h3','',esc(q.title||'Sem título')+(q.required?'<span class="req" aria-hidden="true">*</span>':''));h.tabIndex=-1;stp.append(h);
    if(q.help)stp.append($('p','kf-help',esc(q.help)));
    const a=val(q);
    if(q.type==='radio'||q.type==='checkbox'){
      const box=$('div','kf-opts');box.setAttribute('role',q.type==='radio'?'radiogroup':'group');
      const opts=q.options.map(o=>[o,o]);if(q.other)opts.push(['__other__','Outro']);
      opts.forEach(([v,label],j)=>{
        const sel=q.type==='radio'?a.v===v:a.list.includes(v);
        const b=$('button','kf-opt '+q.type+(sel?' sel':''),'<span class="key">'+String.fromCharCode(65+j)+'</span><span class="txt">'+esc(label)+'</span>'+(isNA(v)?'<span class="kf-info" tabindex="0" role="note" aria-label="'+esc(naTip(q))+'" data-tip="'+esc(naTip(q))+'">i</span>':''));
        const info=b.querySelector('.kf-info');if(info)info.addEventListener('click',e=>{e.stopPropagation();info.classList.toggle('show')});
        b.type='button';b.setAttribute('aria-pressed',sel);
        b.onclick=()=>{
          if(q.type==='radio'){a.v=a.v===v&&!q.required?'':v}
          else{const i=a.list.indexOf(v);if(i<0){if(isNA(v)){a.list=[v];a.other=''}else{a.list=a.list.filter(x=>!isNA(x));const lim=q.exact||q.max;if(lim&&a.list.length>=lim){err.textContent=q.limitMsg||('Marque no máximo '+lim+'.');return}a.list.push(v)}}else a.list.splice(i,1)}
          render();if(v==='__other__'){const inp=root.querySelector('.kf-other input');if(inp)inp.focus();return}
          if(q.type==='radio'&&a.v===v)autoNext(q);
          if(q.type==='checkbox'&&isNA(v)&&a.list.includes(v)){autoNext(q);return}
          if(q.type==='checkbox'&&!a.list.includes('__other__')){const lim=q.exact||q.max;if(lim&&a.list.length===lim)autoNext(q)}
        };
        box.append(b);
        if(v==='__other__'){
          const show=q.type==='radio'?a.v==='__other__':a.list.includes('__other__');
          const o=$('div','kf-other'+(show?' show':''));const inp=$('input');inp.placeholder='Escreva aqui';inp.value=a.other;inp.oninput=()=>a.other=inp.value;o.append(inp);box.append(o);
        }
      });
      stp.append(box);
    }else if(q.type==='select'){
      const sel=$('select','kf-select');sel.innerHTML='<option value="">Selecione…</option>'+q.options.map(o=>'<option'+(a.v===o?' selected':'')+'>'+esc(o)+'</option>').join('');
      sel.onchange=()=>{a.v=sel.value;if(a.v)autoNext(q)};stp.append(sel);
    }else if(q.type==='grid'){
      const jq=justFor(q);if(jq&&!a.just)a.just={};
      const g=$('div','kf-grid');g.style.setProperty('--n',q.cols.length);
      q.rows.forEach(r=>{
        const row=$('div','kf-grid-row');row.append($('span','lbl',esc(r.label)));
        let jw=null;
        if(jq){jw=$('div','kf-just'+(low(a.rows[r.entry])?' show':''));const ji=$('input','kf-just-in');ji.placeholder='Por que essa nota? (opcional)';ji.setAttribute('aria-label','Justificativa da nota: '+r.label);ji.value=a.just[r.entry]||'';ji.oninput=()=>a.just[r.entry]=ji.value;jw.append(ji)}
        q.cols.forEach(c=>{const b=$('button',a.rows[r.entry]===c?'sel':'',esc(c));b.type='button';b.setAttribute('aria-label',r.label+': '+c);b.onclick=()=>{a.rows[r.entry]=c;row.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));row.classList.remove('miss');if(jw)jw.classList.toggle('show',low(c));if(q.rows.every(x=>a.rows[x.entry]!=null)&&!(jq&&q.rows.some(x=>low(a.rows[x.entry]))))autoNext(q)};row.append(b)});
        if(jw)row.append(jw);
        g.append(row);
      });
      stp.append(g);
    }else if(q.type==='paragraph'&&citeN(q)){
      const n=citeN(q),box=$('div','kf-cites');
      if(!a.parts)a.parts=String(a.v||'').split('\n').map(x=>x.replace(/^\d+\.\s*/,'')).filter(Boolean);
      for(let j=0;j<n;j++){
        const row=$('label','','<span>'+(j+1)+'</span>');const inp=$('input','kf-input kf-cite');inp.placeholder=(j+1)+'º ponto';inp.value=a.parts[j]||'';
        inp.oninput=()=>{a.parts[j]=inp.value;a.v=a.parts.map(x=>(x||'').trim()).filter(Boolean).map((x,i)=>(i+1)+'. '+x).join('\n')};
        row.append(inp);box.append(row);
      }
      stp.append(box);
    }else if(q.type==='paragraph'||q.type==='text'){
      const inp=$(q.type==='paragraph'?'textarea':'input','kf-input');inp.placeholder='Sua resposta';inp.value=a.v;inp.oninput=()=>a.v=inp.value;
      if(isPhone(q)){inp.type='tel';inp.inputMode='tel';inp.maxLength=15;inp.placeholder='(83) 99999-9999';inp.value=fmtPhone(a.v);inp.oninput=()=>{const f=fmtPhone(inp.value);if(f!==inp.value)inp.value=f;a.v=inp.value}}
      const w=$('div');w.style.marginTop='22px';w.append(inp);stp.append(w);
    }else if(q.type==='date'||q.type==='time'){
      const inp=$('input','kf-date');inp.type=q.type;inp.value=a.v;inp.oninput=()=>a.v=inp.value;inp.style.marginTop='22px';stp.append(inp);
    }
    if(/autorizo|lgpd/i.test(q.title))stp.append($('p','kf-lgpd','Leia as políticas de privacidade da <a href="'+PRIV.alliance+'" target="_blank" rel="noopener">Alliance</a> e da <a href="'+PRIV.urban+'" target="_blank" rel="noopener">Urban</a> para saber como seus dados são tratados e como exercer seus direitos.'));
    const err=$('p','kf-err');stp.append(err);
    root.append(stp);
    root.append(nav(btn=>{
      const e=check(q);
      if(e){err.textContent=e;if(q.type==='grid'){const rows=root.querySelectorAll('.kf-grid-row');q.rows.forEach((r,j)=>{if(a.rows[r.entry]==null)rows[j].classList.add('miss')})}return}
      if(last)send(btn,err);else{S.step++;render();focus()}
    },last?'Enviar respostas':'Continuar',S.step>0));
  }
  /* avança sozinho depois de uma resposta completa; nunca envia sozinho (última pergunta) */
  let AT=null;
  function autoNext(q){clearTimeout(AT);if(S.step>=steps().length-1||check(q))return;const at=S.step,b=brand;AT=setTimeout(()=>{if(S.step===at&&brand===b&&!S.done){S.step++;render();focus()}},480)}
  function focus(){const h=root.querySelector('h3');if(h)h.focus({preventScroll:true})}
  function body(){
    const F=FORMS[brand],p=new URLSearchParams();
    F.questions.forEach(q=>{
      const a=S.ans[key(q)];if(!a)return;
      if(q.type==='grid'){q.rows.forEach(r=>{const v=a.rows[r.entry];if(v!=null)p.append('entry.'+r.entry,v)});
        const jq=justFor(q);if(jq&&a.just){const t=q.rows.filter(r=>low(a.rows[r.entry])&&String(a.just[r.entry]||'').trim()).map(r=>r.label+' (nota '+a.rows[r.entry]+'): '+String(a.just[r.entry]).trim()).join('\n');if(t)p.append('entry.'+jq.entry,t)}
        return}
      const k='entry.'+q.entry;
      if(q.type==='checkbox'){a.list.forEach(v=>p.append(k,v==='__other__'?'__other_option__':v));if(a.list.includes('__other__'))p.append(k+'.other_option_response',a.other.trim());return}
      if(!String(a.v).trim())return;
      if(q.type==='date'){const [y,m,d]=a.v.split('-');p.append(k+'_year',y);p.append(k+'_month',m);p.append(k+'_day',d);return}
      if(q.type==='time'){const [hh,mm]=a.v.split(':');p.append(k+'_hour',hh);p.append(k+'_minute',mm);return}
      if(a.v==='__other__'){p.append(k,'__other_option__');p.append(k+'.other_option_response',a.other.trim());return}
      p.append(k,String(a.v).trim());
    });
    p.append('fvv','1');p.append('pageHistory',Array.from({length:F.pages},(_,i)=>i).join(','));
    return p;
  }
  function send(btn,err){
    btn.disabled=true;btn.innerHTML='Enviando…';err.textContent='';
    fetch('https://docs.google.com/forms/d/e/'+FORMS[brand].id+'/formResponse',{method:'POST',mode:'no-cors',body:body()})
      .then(()=>{S.done=true;render()})
      .catch(()=>{btn.disabled=false;btn.innerHTML='Tentar de novo <span class="arr">→</span>';err.textContent='Não foi possível enviar. Verifique sua conexão e tente de novo.'});
  }
  function renderDone(){
    bar(100);
    const other=OTHER[brand],o=state[other],otherDone=o&&o.done;
    const d=$('div','kf-done','<span class="ok">✓</span><span class="label acc">Resposta enviada</span><h3>Obrigado por falar com a gente.</h3><p class="small">'+(otherDone?'Suas respostas chegaram para os times da Alliance e da Urban.':'Sua resposta chegou para o time da '+NAMES[brand]+'. Se você também trabalha com a '+NAMES[other]+', responda a pesquisa da outra marca.')+'</p>');
    if(!otherDone){const row=$('div','row');const b1=$('button','btn btn-ink','Responder para a '+NAMES[other]+' <span class="arr">→</span>');b1.type='button';b1.onclick=()=>{load(other);setBrand(other,true);document.getElementById('responder').scrollIntoView({behavior:'smooth'})};row.append(b1);d.append(row)}
    root.append(d);
  }
  root.addEventListener('keydown',e=>{
    if(!S||S.done||e.ctrlKey||e.metaKey||e.altKey)return;
    const tag=e.target.tagName;
    if(e.key==='Enter'&&e.target.classList.contains('kf-cite')){e.preventDefault();const all=[...root.querySelectorAll('.kf-cite')],i=all.indexOf(e.target);if(i<all.length-1){all[i+1].focus();return}}
    if(e.key==='Enter'&&tag!=='TEXTAREA'&&tag!=='BUTTON'){e.preventDefault();const n=root.querySelector('.kf-nav .btn');if(n)n.click();return}
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
    const k=e.key.length===1?e.key.toUpperCase().charCodeAt(0)-65:-1,opts=root.querySelectorAll('.kf-opt');
    if(k>=0&&k<opts.length){e.preventDefault();opts[k].click()}
  });
  return {load,brand:()=>brand};
})();

/* Troca de marca */
const sw=document.getElementById('switch'),frame=document.getElementById('formFrame');
function setBrand(b,user){
  BRAND=b;document.documentElement.dataset.brand=b;const B=BRANDS[b];
  const go=document.getElementById('formGo');if(go)go.href=B.form;
  if(frame){const src=B.form+'?embedded=true';if(frame.src!==src)frame.src=src}
  if(window.KF&&KF.brand()!==b)KF.load(b);
  markSwitch();
  if(user){try{history.replaceState(null,'','#'+b)}catch(e){}}
}
function markSwitch(){
  const m=BRAND;
  sw.querySelectorAll('button').forEach(x=>{const on=x.dataset.b===m;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
  document.getElementById('formTitle').textContent='Pesquisa '+BRANDS[BRAND].nome;
}
sw.querySelectorAll('button').forEach(x=>x.addEventListener('click',()=>setBrand(x.dataset.b,true)));
addEventListener('hashchange',()=>setBrand(pick(),false));
setBrand(BRAND,false);

/* Barra de progresso */
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
