'use strict';
function qwizQuestionViewCompat(){return r=new ArrayBuffer(65536),n=new Int8Array(r),new Int16Array(r),new Int32Array(r),new Uint8Array(r),new Uint16Array(r),new Uint32Array(r),new Float32Array(r),new Float64Array(r),t=Math.imul,Math.fround,Math.abs,Math.clz32,Math.min,Math.max,Math.floor,Math.ceil,Math.trunc,Math.sqrt,{memory:Object.create(Object.prototype,{grow:{value:function(e){e|=0;var a=r.byteLength/65536|0,u=a+e|0;if(a<u&&u<65536){var i=new ArrayBuffer(t(u,65536));new Int8Array(i).set(n),n=new Int8Array(i),new Int16Array(i),new Int32Array(i),new Uint8Array(i),new Uint16Array(i),new Uint32Array(i),new Float32Array(i),new Float64Array(i),r=i}return a}},buffer:{get:function(){return r}}}),qp_band:function(r,n){return!!(0|(n|=0))&(r|=0)-2>>>0<3},qp_choice:function(r,n,t){return(r|=0)?0:(n|=0)?1:0|((t|=0)?2:3)},qp_field:function(r,n,t,e){return t=(13==(0|(n|=0))?4:14==(0|n)?8:0)|(8==(0|(r|=0))?16:0)|((t|=0)?32:0)|((e|=0)?64:0),n=0,r>>>0>10||(n=0,1<<r&1073&&(n=1)),t|(4==(-2&r)?2|n:n)},qp_head:function(r,n,t,e,a){return(r|=0)?1:(n|=0)?2:(t|=0)?0|((e|=0)?3:4):0|((a|=0)?5:0)},qp_memory_until:function(r,n){return+((r=+r)+1e3*(n=+n))},qp_nav:function(r,n,t,e){return n=+n,(r=+r)<=1|(((t|=0)?(0|(e|=0))>=0:r>=n)?2:0)},qp_receive:function(r,n,t,e){return!!(0|(r|=0))&!!(0|(n|=0))&!!(0|(t|=0))&!!(0|(e|=0))}};var r,n,t}
const qv=(()=>{try{const b=Uint8Array.from(atob('AGFzbQEAAAABLQZgAn9/AX9gA39/fwF/YAR/f39/AX9gBX9/f39/AX9gAnx8AXxgBHx8f38BfwMIBwABAgMEBQIFAwEAAQddCAZtZW1vcnkCAAdxcF9iYW5kAAAJcXBfY2hvaWNlAAEIcXBfZmllbGQAAgdxcF9oZWFkAAMPcXBfbWVtb3J5X3VudGlsAAQGcXBfbmF2AAUKcXBfcmVjZWl2ZQAGCpUCBxAAIABBfmpBA0kgAUEAR3ELHwACQCAARQ0AQQAPCwJAIAFFDQBBAQ8LQQJBAyACGwtlAQF/QQAhBAJAIABBCksNAEEAIQRBASAAdEGxCHFFDQBBASEEC0EEQQhBACABQQ5GGyABQQ1GG0EQQQAgAEEIRhtyQSBBACACG3JBwABBACADG3IgBEECciAEIABBfnFBBEYbcgsuAAJAIABFDQBBAQ8LAkAgAUUNAEECDwsCQCACDQBBBUEAIAQbDwtBA0EEIAMbCxEAIAAgAUQAAAAAAECPQKKgCyEAQQJBACADQX9KIAAgAWYgAhsbIABEAAAAAAAA8D9lcgsZACAAQQBHIAFBAEdxIAJBAEcgA0EAR3FxCw=='),c=>c.charCodeAt(0));return new WebAssembly.Instance(new WebAssembly.Module(b),{}).exports}catch{return qwizQuestionViewCompat()}})();
const qvFlags=['country','picker','colors','similar','symbols','fragments','errors','assemble','multiple','memory','geo'];
const qvKinds=['single','multi','boolean','poll','text','number','estimate','date','match','order','sequence','image','portrait','audio','video'];
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=window.parent!==window;
const previewHost=inline?window.parent:window.opener;
const send=message=>previewHost?.postMessage(message,location.origin);
const closePreview=()=>inline?send({type:'qwiz-preview-close'}):window.close();
let ready=false;
let memoryTimer=null;
function stripesMarkup(option){
 const o=option||{},stripes=Array.isArray(o.stripes)?o.stripes:[];
 if(!qv.qp_band(stripes.length,stripes.every(s=>/^#[0-9a-fA-F]{6}$/.test(s))))return '';
 const vertical=o.orientation==='vertical';
 return '<span class="preview-striped '+(vertical?'vertical':'horizontal')+'" role="img" aria-label="Цветные полосы, вариант ответа">'+stripes.map(color=>'<span style="background:'+esc(color)+'"></span>').join('')+'</span>';
}
function optionMarkup(option,index){
 const letter='<b class="preview-letter">'+String.fromCharCode(65+index)+'</b>';
 const layout=qv.qp_choice(typeof option==='string',!!option?.stripes,/^https:\/\//.test(option?.image_url||''));if(layout===0)return letter+'<span>'+esc(option)+'</span>';
 if(layout===1)return letter+stripesMarkup(option);
 if(layout===2)return letter+'<span class="flag-choice-with-label"><img class="preview-flag" src="'+esc(option.image_url)+'" alt="Флаг, вариант '+String.fromCharCode(65+index)+'" loading="lazy">'+(typeof option.label==='string'?'<span class="flag-choice-label">'+esc(option.label)+'</span>':'')+'</span>';
 return letter+'<span>Вариант '+String.fromCharCode(65+index)+'</span>';
}
window.addEventListener('message',e=>{
 if(!qv.qp_receive(e.origin===location.origin,e.source===previewHost,e.data?.type==='qwiz-preview-data',!!e.data?.question))return;
 const {question:q,index,total}=e.data;
 clearInterval(memoryTimer);
 const cinema=q.solution?.cinema===true,painting=q.tags?.includes('paintings:20261206');
 const music=q.kind==='audio'&&q.tags?.includes('music:20261206');

 const flags=qv.qp_field(qvFlags.indexOf(q.solution?.flag_mode),qvKinds.indexOf(q.kind),!!q.solution?.flag_assembly,!!q.solution?.flag_memory);
 const head=qv.qp_head(!!QwizStage.isLiteraturePrompt(q.prompt),!!music,!!painting,q.solution?.painting_scope==='world',cinema);
 $('previewMode').textContent=head===1?'Литература · Автор отрывка':head===2?'Музыка · 15 с':head===3?'Картина · Мир':head===4?'Картина · Россия':head===5?(QwizStage.rutubeSegment(q.solution?.media_url)?'10-секундный отрывок':'Стоп-кадр'):({country:'Страна по флагу',picker:'Флаг по названию',colors:'Цвета и полосы',symbols:'Символы и гербы',fragments:'Фрагменты и пиксели',errors:'Поиск ошибок на флагах',similar:'Похожие флаги',assemble:'Сборка флага',multiple:'Несколько правильных ответов',memory:'Задания на память',geo:'География и карты',history:'История и символика'})[q.solution?.flag_mode]||({single:'Один правильный ответ',multi:'Несколько правильных ответов',boolean:'Верно / неверно',poll:'Опрос',text:'Открытый ответ',number:'Число',estimate:'Число с погрешностью',date:'Дата',match:'Сопоставление',order:'Порядок',sequence:'Последовательность',image:'Изображение',portrait:'Портрет',audio:'Аудио',video:'Видео',map:'Карта',hotspot:'Точка на изображении',riddle:'Загадка',puzzle:'Головоломка',blitz:'Блиц'})[q.kind]||'Вопрос';
 $('previewPosition').textContent='Вопрос '+index+' из '+total;
 $('previewPrompt').innerHTML=QwizStage.promptContent(q.prompt||'Без текста');
 const isVisual=!!(flags&2);
 const media=(flags&1)?q.solution?.media_url:q.solution?.illustration_url||(!(flags&12)?q.solution?.media_url:'');
 const clip=(flags&8)?QwizStage.videoMarkup(q.solution?.media_url,'preview-video',q.solution?.illustration_url):(flags&4)?QwizStage.audioMarkup(q.solution?.media_url,'preview-audio'):'';
 $('previewMedia').innerHTML=clip||(typeof media==='string'&&/^https:\/\//.test(media)?
  (isVisual?QwizStage.flagVisualContent(media,q.solution.flag_visual,false):'<img src="'+esc(media)+'" alt="Изображение к вопросу" loading="lazy">'):'');
 QwizStage.hydrateIllustrations($('previewMedia'));
 $('previewMedia').hidden=!$('previewMedia').innerHTML;
 $('previewChoices').innerHTML=(q.options||[]).map((o,i)=>'<div class="preview-choice">'+optionMarkup(o,i)+'</div>').join('');
 $('previewChoices').removeAttribute('data-memory-answer');$('previewChoices').hidden=false;
 $('previewChoices').classList.toggle('is-assembly',!!(flags&32));
 if(flags&16)$('previewMessage').textContent='Выберите все правильные варианты. В игре выбор подтверждается одной кнопкой.';
 if(flags&32){
  const assembly={...q,flag_assembly:q.solution.flag_assembly,options:q.options.slice().sort((a,b)=>a.localeCompare(b,'ru'))};
  $('previewMedia').hidden=true;$('previewChoices').innerHTML=QwizStage.assemblyMarkup(assembly);QwizStage.hydrateAssembly($('previewChoices'),assembly);
 }
 if(flags&64){
  const memory={...q,media_url:q.solution.media_url,flag_memory:q.solution.flag_memory,memory_until:new Date(qv.qp_memory_until(Date.now(),Number(q.solution.flag_memory.seconds))).toISOString()};
  $('previewMedia').innerHTML=QwizStage.illustration(memory);$('previewMedia').hidden=false;$('previewChoices').setAttribute('data-memory-answer','');
  const tick=()=>QwizStage.updateMemory(document,{phase:'question',question:memory});tick();memoryTimer=setInterval(tick,200);
 }
 const strings=typeof index==='string'&&typeof total==='string',nav=qv.qp_nav(Number(index),Number(total),strings,strings?(index<total?-1:index>total?1:0):0);$('previewPrev').disabled=!!(nav&1);$('previewNext').disabled=!!(nav&2);
 if(!(flags&16))$('previewMessage').textContent='';
 ready=true;
});
function step(d){if(!ready)return;send({type:'qwiz-preview-step',step:d})}
$('previewPrev').onclick=()=>step(-1);$('previewNext').onclick=()=>step(1);
$('previewEdit').onclick=()=>send({type:'qwiz-preview-edit'});
$('previewClose').onclick=closePreview;
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='Escape')closePreview()});
if(previewHost)send({type:'qwiz-preview-ready'});
else $('previewMessage').textContent='Откройте предпросмотр из кабинета преподавателя.';
