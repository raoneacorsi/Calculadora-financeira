(function(root){
 const keys=['fc-history','fc-fav','fc-ipca','fc-language','fc-regional'];
 const ids=['juros','aportes','tempo','compra','liberdade','inflacao','financiamento'];
 const fields=new Set('p a annual inflation tax years target income consume retire cash total n rate annualRate first price entry entryType term termType interest interestPeriod system fees monthlyFee'.split(' '));
 const modes=new Set('future payment time income withdraw rate capital fire-income fire-payment fire-time fire-rate'.split(' '));
 const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const finite=x=>typeof x==='number'&&Number.isFinite(x);
 let warning=false;
 function report(){warning=true;show()}
 function show(){const el=root.document?.getElementById?.('storage-status');if(el&&warning){el.hidden=false;el.textContent=root.fcI18n?.translate('Não foi possível ler ou salvar todos os dados locais. Verifique o armazenamento do navegador.')??'Não foi possível ler ou salvar todos os dados locais. Verifique o armazenamento do navegador.'}}
 function get(k){try{return localStorage.getItem(k)}catch{report();return null}}
 function set(k,v){try{localStorage.setItem(k,v);return true}catch{report();return false}}
 function json(k,fallback){const raw=get(k);if(raw===null)return fallback;try{return JSON.parse(raw)}catch{report();return fallback}}
 function save(k,v){return set(k,JSON.stringify(v))}
 function validArgs(id,a){
  if(Array.isArray(a)){const sizes={juros:3,aportes:4,tempo:3,compra:4,liberdade:2,inflacao:3};return a.length===sizes[id]&&a.every(finite)}
  return plain(a)&&plain(a.values)&&Object.keys(a.values).length<=fields.size&&Object.entries(a.values).every(([k,v])=>fields.has(k)&&finite(v))&&(a.mode===undefined||modes.has(a.mode))&&id!=='tempo';
 }
 function history(){const raw=json('fc-history',[]);if(!Array.isArray(raw)){report();return []}
 const out=raw.filter(x=>plain(x)&&ids.includes(x.id)&&finite(x.date)&&Math.abs(x.date)<=8.64e15&&validArgs(x.id,x.a)&&(x.currency===undefined||root.fcRegional.currencies.includes(x.currency)));if(out.length!==raw.length)report();return out.slice(0,100)}
 function favorites(){const raw=json('fc-fav',[]);if(!Array.isArray(raw)){report();return []}const out=raw.filter(x=>ids.includes(x));if(out.length!==raw.length)report();return [...new Set(out.map(x=>x==='aportes'?'juros':x))]}
 function ipca(){const x=json('fc-ipca',null);if(x===null)return null;if(plain(x)&&finite(x.value)&&x.value>-100&&typeof x.date==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(x.date)&&['BCB/SGS 433','IBGE/SIDRA 1737'].includes(x.source)&&finite(x.updated)&&x.updated>=0)return x;report();return null}
 function clear(){let ok=true;for(const k of ['fc-history','fc-fav','fc-ipca'])try{localStorage.removeItem(k)}catch{ok=false;report()}return ok}
 root.fcStorage={get,set,json,save,history,favorites,ipca,clear,show,report};
})(globalThis);
