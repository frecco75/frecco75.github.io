// Choix de la langue avant le rendu pour éviter un flash : ?lang= > choix mémorisé > langue du navigateur.
(function(){
  // Ramène « zh-TW », « en-US »… à l'une des langues du site, sinon null.
  function pick(v){
    var m=/^(fr|en|zh)\b/i.exec(v||'');
    return m?m[1].toLowerCase():null;
  }
  var lang=null;
  try{ lang=pick(new URLSearchParams(location.search).get('lang')); }catch(e){}
  if(!lang){ try{ lang=pick(localStorage.getItem('lang')); }catch(e){} }
  if(!lang){
    var prefs=navigator.languages||[navigator.language||'fr'];
    for(var i=0;i<prefs.length&&!lang;i++) lang=pick(prefs[i]);
  }
  lang=lang||'en';
  document.documentElement.lang=lang==='zh'?'zh-CN':lang;
})();
