(() => {
  const language = document.getElementById('settings-language');
  language.value = fcI18n.language;
  language.addEventListener('change', () => {if(fcI18n.setLanguage(language.value)===false)language.value=fcI18n.language});
  const dialog = document.getElementById('settings-dialog');
  const open = document.getElementById('settings-open');
  open.addEventListener('click', () => dialog.showModal());
  for (const id of ['settings-close','settings-done']) {
    document.getElementById(id).addEventListener('click', () => dialog.close());
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => open.focus());
})();
(()=>{
 const c=document.getElementById('settings-currency'),r=document.getElementById('settings-region'),p=document.getElementById('regional-preview');
 for(const code of fcRegional.currencies)c.add(new Option(code,code));
 const regionNames=new Intl.DisplayNames([fcI18n.language],{type:'region'});
 for(const [code,label] of Object.entries(fcRegional.regions)){
  const display=regionNames.of(code.split('-').at(-1))||label;
  r.add(new Option(display,code));
 }
 c.value=fcRegional.currency;r.value=fcRegional.region;
 function sync(){c.value=fcRegional.currency;r.value=fcRegional.region;p.textContent=fcRegional.money(1234567.89)}
 sync();document.getElementById('settings-open').addEventListener('click',sync);
 let dirty=false;function change(){dirty=true;p.textContent=new Intl.NumberFormat(r.value+'-u-nu-latn',{style:'currency',currency:c.value}).format(1234567.89)}
 document.getElementById('settings-dialog').addEventListener('close',()=>{if(dirty){if(fcRegional.set(c.value,r.value)!==false)location.reload()}});
 c.addEventListener('change',change);r.addEventListener('change',change);document.getElementById('settings-language').addEventListener('change',()=>fcRegional.set(c.value,r.value),true);
})();
