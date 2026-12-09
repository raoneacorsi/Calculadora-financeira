(function(g){
const message='Resultado fora do limite de precisão monetária. Reduza os valores, a taxa ou o prazo.';
const digits=()=>g.fcRegional?.digits()??2;
const limit=(d=digits())=>1e13/10**d;
function reject(){const e=new RangeError(message);e.code='PRECISION_LIMIT';throw e}
function guard(x,d=digits()){if(!Number.isFinite(x)||Math.abs(x)>limit(d))reject();return x}
function minor(x,d=digits()){guard(x,d); // exact decimal rounding of the shortest decimal representation, half away from zero
 const [m,e='0']=Math.abs(x).toString().split('e');const [whole,frac='']=m.split('.');const shift=Number(e)+d-frac.length;let n=BigInt(whole+frac);
 if(shift>=0)n*=10n**BigInt(shift);else{const q=10n**BigInt(-shift);n=(n+q/2n)/q}
 return Number(x<0?-n:n);
}
g.fcPrecision={message,digits,limit,guard,minor,reject};
})(globalThis);
