(() => {
 const messages={
 pt:['Instalar Simvyo','Instale pelo menu do navegador (no iPhone/iPad, Safari → Compartilhar → Adicionar à Tela de Início).','Disponível offline após o primeiro carregamento completo.','Sem conexão. Os simuladores continuam disponíveis; dados online podem estar desatualizados.','Nova versão pronta. Feche todas as abas do Simvyo e abra novamente para atualizar.','Modo offline indisponível neste navegador.','Aplicativo instalado.'],
 en:['Install Simvyo','Install from the browser menu (on iPhone/iPad, Safari → Share → Add to Home Screen).','Available offline after the first complete load.','Offline. Calculators remain available; online data may be outdated.','Update ready. Close all Simvyo tabs and reopen to update.','Offline mode is unavailable in this browser.','App installed.'],
 es:['Instalar Simvyo','Instala desde el menú del navegador (en iPhone/iPad, Safari → Compartir → Añadir a pantalla de inicio).','Disponible sin conexión tras la primera carga completa.','Sin conexión. Los simuladores siguen disponibles; los datos en línea pueden estar desactualizados.','Actualización lista. Cierra todas las pestañas de Simvyo y vuelve a abrirlo.','Modo sin conexión no disponible en este navegador.','Aplicación instalada.'],
 fr:['Installer Simvyo','Installez via le menu du navigateur (iPhone/iPad : Safari → Partager → Sur l’écran d’accueil).','Disponible hors ligne après le premier chargement complet.','Hors ligne. Les simulateurs restent disponibles ; les données en ligne peuvent être anciennes.','Mise à jour prête. Fermez tous les onglets Simvyo puis rouvrez-les.','Mode hors ligne indisponible dans ce navigateur.','Application installée.'],
 de:['Simvyo installieren','Über das Browsermenü installieren (iPhone/iPad: Safari → Teilen → Zum Home-Bildschirm).','Nach dem ersten vollständigen Laden offline verfügbar.','Offline. Rechner bleiben verfügbar; Onlinedaten können veraltet sein.','Update bereit. Alle Simvyo-Tabs schließen und erneut öffnen.','Offline-Modus in diesem Browser nicht verfügbar.','App installiert.'],
 it:['Installa Simvyo','Installa dal menu del browser (iPhone/iPad: Safari → Condividi → Aggiungi alla schermata Home).','Disponibile offline dopo il primo caricamento completo.','Offline. I simulatori restano disponibili; i dati online potrebbero essere obsoleti.','Aggiornamento pronto. Chiudi tutte le schede Simvyo e riaprilo.','Modalità offline non disponibile in questo browser.','App installata.'],
 ar:['تثبيت Simvyo','ثبّت التطبيق من قائمة المتصفح (على iPhone/iPad: Safari ← مشاركة ← إضافة إلى الشاشة الرئيسية).','متاح دون اتصال بعد اكتمال التحميل الأول.','لا يوجد اتصال. تبقى الحاسبات متاحة وقد تكون البيانات قديمة.','التحديث جاهز. أغلق جميع علامات تبويب Simvyo ثم افتحه مجدداً.','وضع عدم الاتصال غير متاح في هذا المتصفح.','تم تثبيت التطبيق.'],
 hi:['Simvyo इंस्टॉल करें','ब्राउज़र मेनू से इंस्टॉल करें (iPhone/iPad: Safari → शेयर → होम स्क्रीन पर जोड़ें)।','पहली बार पूरा लोड होने के बाद ऑफ़लाइन उपलब्ध।','ऑफ़लाइन। कैलकुलेटर उपलब्ध हैं; ऑनलाइन डेटा पुराना हो सकता है।','अपडेट तैयार है। सभी Simvyo टैब बंद करके फिर खोलें।','इस ब्राउज़र में ऑफ़लाइन मोड उपलब्ध नहीं है।','ऐप इंस्टॉल हो गया।'],
 zh:['安装 Simvyo','从浏览器菜单安装（iPhone/iPad：Safari → 分享 → 添加到主屏幕）。','首次完整加载后可离线使用。','已离线。计算器仍可使用；在线数据可能已过时。','更新已就绪。关闭所有 Simvyo 标签页后重新打开。','此浏览器不支持离线模式。','应用已安装。'],
 ja:['Simvyoをインストール','ブラウザメニューからインストール（iPhone/iPad：Safari → 共有 → ホーム画面に追加）。','初回の完全読み込み後はオフラインで利用できます。','オフラインです。計算機は利用できますが、オンラインデータは古い場合があります。','更新準備完了。Simvyoの全タブを閉じて開き直してください。','このブラウザではオフラインモードを利用できません。','アプリをインストールしました。'],
 ko:['Simvyo 설치','브라우저 메뉴에서 설치하세요 (iPhone/iPad: Safari → 공유 → 홈 화면에 추가).','첫 전체 로딩 후 오프라인에서 사용 가능합니다.','오프라인입니다. 계산기는 사용 가능하나 온라인 데이터는 오래되었을 수 있습니다.','업데이트 준비 완료. 모든 Simvyo 탭을 닫고 다시 여세요.','이 브라우저에서는 오프라인 모드를 지원하지 않습니다.','앱이 설치되었습니다.'],
 ru:['Установить Simvyo','Установите через меню браузера (iPhone/iPad: Safari → Поделиться → На экран «Домой»).','Доступно офлайн после первой полной загрузки.','Нет сети. Калькуляторы доступны, но онлайн-данные могут устареть.','Обновление готово. Закройте все вкладки Simvyo и откройте снова.','Офлайн-режим недоступен в этом браузере.','Приложение установлено.']
 };
 const m=messages[fcI18n.language]||messages.en;
 const status=document.getElementById('pwa-status'),help=document.getElementById('pwa-help'),button=document.getElementById('pwa-install');
 const mobile=document.getElementById('mobile-install'),wrap=document.getElementById('mobile-install-wrap'),guide=document.getElementById('install-dialog');
 const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Mac/i.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
 const handheld=ios||/Android|Mobile/i.test(navigator.userAgent)||navigator.userAgentData?.mobile;
 let trigger=null;
 let prompt=null,ready=false,waiting=false,failed=false,installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const update=()=>{
  button.hidden=installed;wrap.hidden=installed||!handheld;
  help.textContent=[installed?m[6]:m[1],ready?m[2]:failed?m[5]:''].filter(Boolean).join(' ');
  status.textContent=[!navigator.onLine?m[3]:'',waiting?m[4]:''].filter(Boolean).join(' ');status.hidden=!status.textContent;
 };
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;update()});
 const showGuide=()=>{document.getElementById('ios-guide').hidden=!ios;document.getElementById('other-guide').hidden=ios;if(!guide.open)guide.showModal()};
 const install=async e=>{if(installed)return;trigger=e.currentTarget;const p=prompt;if(!p){showGuide();return}prompt=null;update();try{await p.prompt();await p.userChoice}catch{showGuide()}};
 button.addEventListener('click',install);mobile.addEventListener('click',install);
 document.getElementById('install-close').addEventListener('click',()=>guide.close());
 guide.addEventListener('close',()=>trigger?.focus());
 addEventListener('appinstalled',()=>{installed=true;prompt=null;update()});
 addEventListener('offline',update);addEventListener('online',update);
 update();
 if(!('serviceWorker' in navigator)){failed=true;update();return}
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  const check=()=>{waiting=!!reg.waiting;update()};check();
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w?.addEventListener('statechange',()=>{check();if(w.state==='redundant'&&!ready){failed=true;update()}})});
  navigator.serviceWorker.ready.then(()=>{ready=true;failed=false;update()});
  addEventListener('online',()=>reg.update().catch(()=>{}));
 }).catch(()=>{failed=true;update()});
})();
