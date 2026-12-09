(function(root){
const currencies=['BRL','USD','EUR','GBP','INR','JPY','CNY','KRW','CAD','AUD','CHF','MXN','ARS','CLP','RUB','AED','KWD'];
const regions={'pt-BR':'Brasil','en-US':'United States','en-GB':'United Kingdom','en-IN':'India','de-DE':'Deutschland','fr-FR':'France','es-ES':'España','it-IT':'Italia','ja-JP':'日本','zh-CN':'中国','ko-KR':'한국','ru-RU':'Россия','ar-AE':'الإمارات','pt-PT':'Portugal','en-CA':'Canada','en-AU':'Australia','de-CH':'Schweiz','es-MX':'México','es-AR':'Argentina','es-CL':'Chile','ar-KW':'الكويت'};
let saved={};try{saved=JSON.parse(localStorage.getItem('fc-regional')||'{}')||{}}catch{root.fcStorage?.report()}
const suggested=root.fcLocale?.detected||{currency:'BRL',region:'pt-BR'};
let currency=currencies.includes(saved.currency)?saved.currency:suggested.currency,region=Object.hasOwn(regions,saved.region)?saved.region:suggested.region;
// Store initial defaults without overwriting independent explicit choices.
if(root.fcLocale)try{localStorage.setItem('fc-regional',JSON.stringify({currency,region}))}catch{root.fcStorage?.report()}
const locale=()=>region+'-u-nu-latn';
const number=(v,opts={})=>new Intl.NumberFormat(locale(),opts).format(v);
const money=(v)=>{if(root.fcPrecision)root.fcPrecision.guard(v);return number(v,{style:'currency',currency})};
const digits=()=>new Intl.NumberFormat(locale(),{style:'currency',currency}).resolvedOptions().maximumFractionDigits;
function parse(value){
 const s=String(value).trim().replace(/[\u0660-\u0669\u06f0-\u06f9]/g,d=>String(d.charCodeAt(0)-(d.charCodeAt(0)>=0x6f0?0x6f0:0x660))).replace(/\u061c|\u200e|\u200f/g,'');if(!s)return NaN;
 const parts=new Intl.NumberFormat(locale()).formatToParts(123456789.1);
 const dec=parts.find(p=>p.type==='decimal').value,group=parts.find(p=>p.type==='group').value;
 let raw=s.replace(/\u066b/g,dec).replace(/\u066c/g,group).replace(/[\u00a0\u202f ]/g,group==='\u00a0'||group==='\u202f'||group===' '?group:' ');
 const sign=raw.startsWith('-')?'-':'';if(sign)raw=raw.slice(1);
 const chunks=raw.split(dec);if(chunks.length>2||!/^\d*$/.test(chunks[1]??''))return NaN;
 let whole=chunks[0];if(whole.includes(group)){
  const a=whole.split(group);const indian=region==='en-IN';
  if(!/^\d{1,3}$/.test(a[0])||(indian&&a[0].length>2)||a.slice(1).some((x,i)=>!/^\d+$/.test(x)||x.length!==(indian&&i<a.length-2?2:3)))return NaN;
  whole=a.join('');
 }
 if(!/^\d*$/.test(whole)||!(whole+(chunks[1]??'')))return NaN;
 return Number(sign+(whole||'0')+(chunks.length===2?'.'+chunks[1]:''));
}
function set(c,r){if(currencies.includes(c))currency=c;if(Object.hasOwn(regions,r))region=r;try{localStorage.setItem('fc-regional',JSON.stringify({currency,region}));return true}catch{root.fcStorage?.report();return false}}
root.fcRegional={currencies,regions,number,money,parse,digits,set,get currency(){return currency},get region(){return region},get brazil(){return region==='pt-BR'},input(v){return v===''||!Number.isFinite(Number(v))?'':number(Number(v),{maximumFractionDigits:12,useGrouping:true})}};
})(globalThis);
