(function(){
const m=globalThis.plan.monthly,F=globalThis.plan.future;
const money=n=>(globalThis.fcRegional?.money(n)??n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})), pct=n=>(globalThis.fcRegional?.number(n,{maximumFractionDigits:2})??n.toLocaleString('pt-BR',{maximumFractionDigits:2}))+'%';
const annual=r=>100*Math.expm1(12*Math.log1p(r));
const ann=(r,n)=>Math.abs(r)<1e-12?n:-Math.expm1(-n*Math.log1p(r))/r;
function advanced(mode,o){
 const {p=0,a=0,annual:rate=0,inflation=0,tax=0,years=1,target=0,income=0,consume=0,retire=30}=o;
 const n=Math.round(years*12), r=m(rate)*(rate>0?1-tax/100:1), i=m(inflation), rr=(r-i)/(1+i);
 if(n<1||retire<=0||!Number.isFinite(rr))throw Error('Revise os valores.');
 const realGrowth=(p,a,t)=>F(p,a,rr,t);
 const needed=()=>consume?income*ann(rr,Math.round(retire*12)):rr>0?income/rr:Infinity;
 let result,label,status,unit='money',series=[],metrics=[['Taxa anual líquida',pct(annual(r))],['Taxa anual real líquida',pct(annual(rr))]],series2=[];
 if(['future','payment','time','income','withdraw','rate'].includes(mode)){
  let q=plan.simulate({mode,p,a,annual:rate,inflation,tax,years,target});
  result=q.result;label=q.label;status=q.status;
  if(mode==='future'){metrics.push(['Poder de compra atual',money(q.real)],['Total aportado',money(p+a*n)]);series=q.series.map(x=>x[1]);series2=q.series.map(x=>x[2]);}
  if(mode==='time')unit='months';
  if(mode==='rate'){unit='percent';metrics=[['Meta nominal',money(target)]];}
  if(mode==='income')metrics.push(['Rendimento mensal real',money(p*rr)]);
  if(mode==='withdraw')metrics.push(['Prazo de retirada',years+' anos']);
 }else{
 let capital=needed();if(globalThis.fcPrecision&&consume&&mode!=='fire-rate'&&mode!=='fire-income')fcPrecision.guard(capital);
 if(mode==='capital'){result=capital;label='Patrimônio necessário (reais de hoje)';}
 if(mode==='fire-income'){result=consume?p/ann(rr,Math.round(retire*12)):Math.max(0,p*rr);label='Renda mensal real estimada';}
 if(mode==='fire-payment'){result=Math.max(0,(capital-realGrowth(p,0,n))/realGrowth(0,1,n));label='Aporte mensal real necessário';}
 if(mode==='fire-time'){let t=0;if(Number.isFinite(capital)){while(t<12000&&realGrowth(p,a,t)<capital)t++;result=realGrowth(p,a,t)>=capital?t:Infinity;}else result=Infinity;label='Prazo até a independência';unit='months';}
 if(mode==='fire-rate'){let lo=-.99,hi=1;const gap=q=>{let c=consume?income*ann(q,Math.round(retire*12)):q>0?income/q:Infinity;return F(p,a,q,n)-c};if((p===0&&a===0)||gap(hi)<0||gap(lo)>0)result=Infinity;else{for(let k=0;k<100;k++){let mid=(lo+hi)/2;if(gap(mid)<0)lo=mid;else hi=mid;}result=annual(hi); }label='Rentabilidade real líquida anual necessária';unit='percent';metrics=[];if(Number.isFinite(result)){let net=(1+hi)*(1+i)-1;metrics.push(['Rentabilidade anual nominal líquida',pct(annual(net))],['Rentabilidade anual bruta necessária',net>0&&tax>=100?'Inviável com imposto de 100%':pct(annual(net>0?net/(1-tax/100):net))]);}}
 if(mode!=='fire-income'&&mode!=='fire-rate')metrics.push(['Capital-alvo real',Number.isFinite(capital)?money(capital):'Inviável com a taxa informada']);
 }
 if(globalThis.fcPrecision){
  if(unit==='money'&&(Number.isFinite(result)||['future','income','withdraw','fire-income'].includes(mode)))fcPrecision.guard(result);
  for(const x of [...series,...series2])fcPrecision.guard(x);
 }
 return {value:result,label,status,unit,metrics,series,series2};
}
function compare(c,total,n,rate,annualRate,first){let r=annualRate?m(rate):rate/100,pay=total/n;const pv=q=>pay*ann(q,n)*(first?1+q:1);let diff=c-pv(r),balance=c,rows=[];if(first)balance-=pay;rows.push([0,balance,first?pay:0]);for(let t=1;t<=n;t++){let payment=t<=n-first?pay:0;balance=balance*(1+r)-payment;rows.push([t,balance,payment]);}let lo=-.999999,hi=1;while(pv(hi)>c&&hi<1e6)hi*=2;let eq=null;if(c>0&&pv(lo)>=c&&pv(hi)<=c){for(let j=0;j<100;j++){let mid=(lo+hi)/2;if(pv(mid)>c)lo=mid;else hi=mid;}eq=hi}
let final=diff*Math.pow(1+r,n);if(globalThis.fcPrecision){fcPrecision.guard(final);for(const row of rows)fcPrecision.guard(row[1]);}let equal=Math.abs(final)<.5/10**(globalThis.fcRegional?.digits()??2);return {value:Math.abs(final),label:equal?'Opções equivalentes':final>0?'Vale mais a pena parcelar':'Vale mais a pena pagar à vista',metrics:[['Parcela',money(pay)],['Valor presente do parcelamento',money(pv(r))],['Vantagem em valor presente',money(Math.abs(diff))],['Vantagem atual / preço à vista',pct(Math.abs(diff)/c*100)],['Taxa de equilíbrio mensal',eq===null?'Não disponível':pct(eq*100)],['Taxa de equilíbrio anual',eq===null?'Não disponível':pct(annual(eq))]],series:rows.map(x=>x[1]),series2:rows.map(()=>0),rows};}
globalThis.advanced=advanced;globalThis.compare=compare;
})();
