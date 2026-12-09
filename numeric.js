// Editable canonical decimal strings; grouping is presentation only.
(function(root){
const r=root.fcRegional;
const symbols=()=>{const p=new Intl.NumberFormat(r.region+'-u-nu-latn').formatToParts(1234567.8);return {dec:p.find(x=>x.type==='decimal').value,group:p.find(x=>x.type==='group').value}};
const normalize=s=>String(s).replace(/[\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\uff10-\uff19]/g,d=>String(d.charCodeAt(0)-(d.charCodeAt(0)>=0xff10?0xff10:d.charCodeAt(0)>=0x966?0x966:d.charCodeAt(0)>=0x6f0?0x6f0:0x660))).replace(/\u2212/g,'-').replace(/[\u061c\u200e\u200f]/g,'');
function fromDisplay(s){const {dec,group}=symbols();return normalize(s).split(group).join('').replace(dec,'.')}
function display(raw){const {dec}=symbols();const neg=raw.startsWith('-'),parts=raw.replace(/^-/,'').split('.');const whole=parts[0];return (neg?'-':'')+(whole?r.number(BigInt(whole),{maximumFractionDigits:0,useGrouping:true}):parts.length>1?'0':'')+(parts.length>1?dec+parts[1]:'')}
function paste(s){
 s=normalize(s).trim();
 // Arabic separators have explicit semantics, unlike ambiguous ASCII punctuation.
 if(/[\u066b\u066c]/.test(s)){
  if(!/^-?(?:\d+|\d{1,3}(?:\u066c\d{3})+)(?:\u066b\d+)?$/.test(s))return null;
  return s.replace(/\u066c/g,'').replace(/\u066b/g,'.');
 }
 const {dec,group}=symbols();
 if(/^-?\d+$/.test(s))return s;
 // Evaluate both conventional decimal conventions; reject different valid values.
 const candidates=new Set();
 function candidate(d,g,indian=false){
  let t=s.replace(/[\u00a0\u202f ]/g,g===' '?g:' ');const neg=t.startsWith('-');if(neg)t=t.slice(1);
  const a=t.split(d);if(a.length>2||!/^\d*$/.test(a[1]??''))return;
  let w=a[0];if(w.includes(g)){const p=w.split(g);if(!/^\d{1,3}$/.test(p[0])||indian&&p[0].length>2||p.slice(1).some((v,i)=>!/^\d+$/.test(v)||v.length!==(indian&&i<p.length-2?2:3)))return;w=p.join('')}
  if(!/^\d*$/.test(w)||!(w+(a[1]??'')))return;
  const v=(neg?'-':'')+(w||'0')+(a.length===2?'.'+a[1]:'');candidates.add(v);
 }
 candidate(dec,group,r.region==='en-IN');if(group==='\u202f'||group==='\u00a0')candidate(dec,' ');
 candidate('.',',');candidate(',','.'); 
 const values=[...candidates];return values.length&&values.every(v=>Number(v)===Number(values[0]))?values[0]:null;
}
const valid=s=>/^-?\d*(?:\.\d*)?$/.test(s);
const states=new WeakMap();
function get(i){const old=states.get(i);return old&&old.visual===i.value?old:{visual:i.value,raw:fromDisplay(i.value),invalid:!Number.isFinite(r.parse(i.value))&&i.value!==''}}
function read(i){const s=get(i);return s.invalid||!valid(s.raw)||! /\d/.test(s.raw)?NaN:Number(s.raw)}
function edit(raw,start,end,data,type){
 if(type==='deleteContentBackward'&&start===end)start=Math.max(0,start-1);
 if(type==='deleteContentForward'&&start===end)end=Math.min(raw.length,end+1);
 let inserted=type.startsWith('delete')?'':normalize(data??'').replace(/[.,\u066b]/g,'.');
 const next=raw.slice(0,start)+inserted+raw.slice(end);
 return valid(next)?{raw:next,pos:start+inserted.length}:null;
}
function logical(s,pos){return fromDisplay(s.slice(0,pos)).length}
function visualPos(s,pos){if(pos<=0)return 0;for(let i=1;i<=s.length;i++)if(logical(s,i)>=pos)return i;return s.length}
function apply(i,raw,pos){if(raw.startsWith('.')){raw='0'+raw;pos++}if(raw.startsWith('-.')){raw='-0'+raw.slice(1);pos++}const visual=display(raw);i.value=visual;const canonical=fromDisplay(visual);states.set(i,{raw:canonical,visual});const p=visualPos(visual,pos);i.setSelectionRange(p,p);i.dispatchEvent(new Event('input',{bubbles:true}));}
const eligible=i=>i?.matches?.('input[type=text][inputmode=decimal]');
if(typeof document!=='undefined'){
 document.addEventListener('beforeinput',e=>{
  const i=e.target;if(!eligible(i)||e.isComposing||!e.cancelable||!['insertText','insertReplacementText','deleteContentBackward','deleteContentForward','deleteByCut'].includes(e.inputType))return;
  const s=get(i);if(s.invalid)return;
  const a=logical(i.value,i.selectionStart),b=logical(i.value,i.selectionEnd);
  const result=edit(s.raw,a,b,e.data,e.inputType);e.preventDefault();if(result)apply(i,result.raw,result.pos);
 });
 document.addEventListener('paste',e=>{
  const i=e.target;if(!eligible(i))return;const text=e.clipboardData?.getData('text');if(text==null)return;e.preventDefault();
  const raw=paste(text);if(raw===null){i.setCustomValidity(root.fcI18n.translate('Confira os valores.'));i.reportValidity();return}
  const s=get(i),a=logical(i.value,i.selectionStart),b=logical(i.value,i.selectionEnd),next=s.raw.slice(0,a)+raw+s.raw.slice(b);
  if(valid(next))apply(i,next,a+raw.length);else{i.setCustomValidity(root.fcI18n.translate('Confira os valores.'));i.reportValidity()}
 });
 document.addEventListener('input',e=>{
  const i=e.target;if(!eligible(i)||e.isComposing)return;i.setCustomValidity('');
  const s=states.get(i);if(s?.visual===i.value)return;
  const raw=paste(i.value);if(raw===null&&i.value!==''){states.set(i,{visual:i.value,raw:'',invalid:true});return}
  apply(i,raw??'',(raw??'').length);
 });
}
root.fcNumeric={read,edit,paste,display,fromDisplay};
})(globalThis);
