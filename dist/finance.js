(function(){
function financing(o,system=o.system){
 const {price,entry,entryType=0,term,termType=0,interest,interestPeriod=0,fees=0,monthlyFee=0}=o;
 const n=term*(termType?12:1), down=entryType?price*entry/100:entry;
 if(![price,entry,term,interest,fees,monthlyFee].every(Number.isFinite)||price<=0||entry<0||down>=price||!Number.isInteger(n)||n<1||n>1200||interest<0||fees<0||monthlyFee<0)throw Error('Confira a entrada, o prazo e os valores. A entrada deve ser menor que o preço.');
 const principal=price-down, rate=interestPeriod?Math.expm1(Math.log1p(interest/100)/12):interest/100;
 const fixed=rate===0?principal/n:principal*rate/(-Math.expm1(-n*Math.log1p(rate)));
 let balance=principal, rows=[], totalInterest=0,total=0;
 for(let i=1;i<=n;i++){
  const interestValue=balance*rate, amort=i===n?balance:system===0?principal/n:Math.min(balance,Math.max(0,fixed-interestValue));
  balance=Math.max(0,balance-amort);
  const payment=amort+interestValue+monthlyFee;
  rows.push({month:i,payment,interest:interestValue,amort,balance,fee:monthlyFee});
  totalInterest+=interestValue;total+=payment;
 }
 if(!Number.isFinite(total))throw Error('Valor fora dos limites da simulação.');
 return {principal,down,rate,n,rows,totalInterest,total,acquisition:down+fees+total,fees:fees+n*monthlyFee,system};
}
globalThis.financing=financing;
})();
