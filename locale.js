// v0.4.7: browser preferences only, no geolocation, IP lookup or network.
(function(root){
 const languages=['pt','en','es','fr','de','it','ar','hi','zh','ja','ko','ru'];
 const defaults={
  pt:['pt-BR','BRL'],en:['en-US','USD'],es:['es-ES','EUR'],
  fr:['fr-FR','EUR'],de:['de-DE','EUR'],it:['it-IT','EUR'],
  ar:['ar-AE','AED'],hi:['en-IN','INR'],zh:['zh-CN','CNY'],
  ja:['ja-JP','JPY'],ko:['ko-KR','KRW'],ru:['ru-RU','RUB']
 };
 const countries={
  BR:['pt-BR','BRL'],PT:['pt-PT','EUR'],US:['en-US','USD'],
  GB:['en-GB','GBP'],CA:['en-CA','CAD'],AU:['en-AU','AUD'],
  IN:['en-IN','INR'],DE:['de-DE','EUR'],FR:['fr-FR','EUR'],
  ES:['es-ES','EUR'],IT:['it-IT','EUR'],JP:['ja-JP','JPY'],
  CN:['zh-CN','CNY'],KR:['ko-KR','KRW'],RU:['ru-RU','RUB'],
  AE:['ar-AE','AED'],KW:['ar-KW','KWD'],CH:['de-CH','CHF'],
  MX:['es-MX','MXN'],AR:['es-AR','ARS'],CL:['es-CL','CLP']
 };
 function detect(nav={}){
  const tags=[...(Array.isArray(nav.languages)?nav.languages:[]),nav.language];
  const locales=tags.filter(x=>typeof x==='string').flatMap(x=>{
   try{return [new Intl.Locale(x)]}catch{return []}
  });
  const language=locales.find(x=>languages.includes(x.language))?.language||'en';
  // Region comes from the primary valid browser preference, independently of UI language.
  const primary=locales[0];
  const match=primary?.region?countries[primary.region]:undefined;
  const [region,currency]=match||defaults[language];
  return {language,region,currency};
 }
 const detected=detect(root.navigator);
 root.fcLocale={languages,detect,detected};
})(globalThis);
