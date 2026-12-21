/* Language switch. English is written in the page; other languages
   live here, keyed by the data-i18n attribute on each element.
   To add Malagasy: add an "mg" block with the same keys and a button
   <button data-lang="mg">MG</button> in the header. */
(function () {
  var T = { fr: {
  "nav.who": "Qui sommes-nous",
  "nav.work": "Nos actions",
  "nav.impact": "Notre impact",
  "nav.news": "Actualités et événements",
  "nav.partners": "Partenaires",
  "nav.support": "Faire un don",
  "cta.join": "Adhérer",
  "hero.slogan": "Protéger la nature,<br>éveiller les esprits,<br>unir les communautés.",
  "hero.btn": "Soutenir notre action",
  "who.lead": "L’association TAVOLO est une association de conservation basée à Ranomafana. Elle a été fondée par les Drs Andrea L. Baden et Randall E. Junge et par Mme Charline Rasoanarimalala.",
  "who.name": "TAVOLO est l’acronyme de <em lang=\"mg\">« Tontolo Arovana, Volavolaina ho Lovainjafy »</em> (un environnement protégé et façonné pour être transmis aux générations futures). Le tavolo est aussi l’un des aliments préférés du <em>Varecia</em>, le lémurien vari, ce qui souligne les liens étroits entre les gens, les animaux et l’environnement.",
  "who.office": "Notre bureau se trouve à Ravinala, à Ranomafana. Notre site de terrain est à Mangevo, à environ 35 km au sud du village de Ranomafana, dans la parcelle la plus méridionale du parc national de Ranomafana.",
  "who.mission": "Notre mission : transformer les résultats scientifiques en actions de conservation fondées sur la science et en actions auprès des communautés.",
  "work.1.t": "Science de la conservation",
  "work.1.p": "Nous suivons la démographie, le comportement et la reproduction des lémuriens vari noir et blanc.",
  "work.2.t": "Formation des étudiants",
  "work.2.p": "Nous formons des étudiants et des diplômés en classe, sur le terrain et au laboratoire. Ils transmettent ensuite ce savoir à leurs communautés et à d’autres jeunes étudiants malgaches.",
  "work.3.t": "Moyens de subsistance et bien-être des communautés",
  "work.3.p": "Protéger la forêt, c’est soutenir les familles qui en dépendent. Nous plantons des arbres, animons des ateliers communautaires et développons les compétences locales, pour que la conservation et le bien-être des communautés avancent ensemble.",
  "impact.0.t": "Infrastructures",
  "impact.0.p": "Une nouvelle école primaire à Ambinanindranofotaka, un laboratoire dans la maison du RRLP et du matériel à Mahaliana.",
  "impact.1.t": "Reboisement",
  "impact.1.p": "Guidé par les données sur l’alimentation et les hormones.",
  "impact.2.t": "La faune, pas la viande de brousse",
  "impact.2.p": "Des données sanitaires qui orientent la lutte contre le braconnage et la sensibilisation.",
  "impact.3.t": "Activités communautaires",
  "impact.3.p": "Plantation d’arbres, ateliers, recherche de terrain et analyses en laboratoire.",
  "quote": "« Parce que la vraie conservation commence avec les gens »",
  "news.wld.t": "Journée mondiale des lémuriens",
  "news.wld.s1": "<span class=\"big\" data-count=\"19\">19</span> membres de TAVOLO ont participé à la fête à Ranomafana",
  "news.wld.s2": "<span class=\"big\" data-count=\"11\">11</span> d’entre eux enseignants du primaire",
  "news.wld.cap": "Notre stand. Nous avons distribué du matériel, des banderoles et des T-shirts.",
  "news.wld.cap2": "Le groupe TAVOLO au défilé de la Journée mondiale des lémuriens.",
  "news.school.d": "Août 2026",
  "news.school.t": "Une nouvelle école à Ambinanindranofotaka",
  "news.school.p": "En 2026, TAVOLO s’est associée au zoo de Columbus et au Hunter College pour construire une nouvelle école primaire à Ambinanindranofotaka, une région défavorisée dans les collines de la région de Ranomafana. Le bâtiment blanchi à la chaux comprend deux salles de classe de 30 élèves, un local de rangement et une latrine à fosse indépendante. L’école a été inaugurée en août 2026 et accueillera près de 100 élèves de cinq villages autour de notre site de terrain.",
  "news.school.c1": "L’inauguration avec le village",
  "news.school.c2": "Les salles de classe",
  "news.school.c3": "Le nouveau bâtiment",
  "news.school.c4": "La coupe du ruban",
  "news.school.c5": "Dans une salle de classe",
  "news.school.c6": "La véranda",
  "partners.h": "Nos partenaires",
  "partners.intro": "TAVOLO travaille avec ces institutions.",
  "join.lead": "L’adhésion est ouverte à toute personne de 18 ans ou plus, sans distinction d’appartenance politique, religieuse ou ethnique. Elle est gratuite.",
  "join.p": "Les nouveaux membres rencontrent la Présidente de TAVOLO lors d’un court entretien.",
  "join.btn": "Remplir le formulaire d’adhésion",
  "support.p": "Votre organisation souhaite financer un projet, accueillir des étudiants ou travailler avec nous à Ranomafana ? <a href=\"https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=associationtavolo@gmail.com&amp;su=Partnership%20with%20TAVOLO\" target=\"_blank\" rel=\"noopener\">Écrivez-nous</a>.",
  "support.lead": "L’association TAVOLO est une association à but non lucratif, enregistrée à Madagascar conformément à l’ordonnance n° 60-133 relative aux associations. Chaque don soutient la conservation, la formation des étudiants et les projets communautaires à Ranomafana.",
  "support.tax": "Nous mettons en place, avec nos partenaires américains, un moyen pour les donateurs des États-Unis de faire des dons déductibles des impôts. En attendant, dites-nous comment vous souhaitez donner et nous vous répondrons avec les détails.",
  "support.donate": "Faire un don",
  "mvola.h": "Vous donnez depuis Madagascar ? Utilisez MVola",
  "mvola.p": "Envoyez votre don par MVola à ce numéro. Remplissez ensuite le <a href=\"https://docs.google.com/forms/d/e/1FAIpQLSdcAeGHO1TWBaXO8lwYS6MVlx16pNFT0W1lfI3EBbxowSAx7Q/viewform\" target=\"_blank\" rel=\"noopener\">formulaire de don</a> pour que nous puissions vous remercier.",
  "mvola.label": "Numéro MVola",
  "give.h": "Comment donner",
  "give.1": "<strong>Dons ponctuels et mensuels</strong> Donnez une fois, ou chaque mois.",
  "give.2": "<strong>Dons en hommage ou en mémoire</strong> Donnez en l’honneur ou en mémoire d’une personne chère.",
  "give.3": "<strong>Parrainer un lémurien</strong> Choisissez un lémurien et recevez sa photo, son empreinte et son histoire.",
  "give.4": "<strong>Donner un nom</strong> Nommez un lémurien ou un nouveau bâtiment.",
  "give.5": "<strong>Dons d’entreprises et de fondations</strong> Parrainez un projet ou un programme.",
  "give.6": "<strong>Legs et dons planifiés</strong> Pensez à TAVOLO dans votre testament ou votre succession.",
  "wish.h": "Nos priorités",
  "wish.1": "Le salaire d’un enseignant pendant un an",
  "wish.2": "Une fresque pour la nouvelle école",
  "wish.3": "Une voiture pour l’équipe",
  "wish.ask": "Nous contacter",
  "contact.address": "Ravinala, Ranomafana<br>District d’Ifanadiana, Madagascar",
  "footer.legal": "Enregistrée conformément à l’ordonnance n° 60-133 du 3 octobre 1960 relative aux associations."
} };
  var KEY = 'tavolo-lang';
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var en = new Map();
  els.forEach(function (el) { en.set(el, el.innerHTML); });

  function target(el) { return el.querySelector(':scope > .rise') || el; }

  function apply(lang) {
    if (lang !== 'en' && !T[lang]) lang = 'en';
    els.forEach(function (el) {
      var html = lang === 'en' ? en.get(el) : (T[lang][el.dataset.i18n] || en.get(el));
      if (el.classList.contains('brand-quote') && window.tavoloSplitQuote) {
        el.innerHTML = html; window.tavoloSplitQuote(el); return;
      }
      target(el).innerHTML = html;
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || 'en');
  window.tavoloLang = apply;
})();
