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
  "cta.join": "Adhérer",
  "hero.slogan": "Protéger la nature,<br>éveiller les esprits,<br>unir les communautés.",
  "hero.btn": "Soutenir notre action",
  "who.lead": "L’association TAVOLO est basée à Ranomafana. Elle a été fondée par le Dr Andrea L. Baden, le Dr Randall E. Junge et Mme Charline Rasoanarimalala.",
  "who.office": "Notre bureau se trouve à Ravinala, à Ranomafana. Nos sites de terrain sont à Mangevo, à environ 35 km au sud.",
  "who.mission": "Notre mission : transformer les résultats scientifiques en actions de conservation fondées sur la science et en actions auprès des communautés.",
  "work.1.t": "Science de la conservation",
  "work.1.p": "Nous suivons la démographie, le comportement et la reproduction des lémuriens vari noir et blanc.",
  "work.2.t": "Formation des étudiants",
  "work.2.p": "Nous formons des étudiants et des diplômés en classe, sur le terrain et au laboratoire. Ils transmettent ensuite ce savoir à leurs communautés et à d’autres jeunes étudiants malgaches.",
  "work.3.t": "Moyens de subsistance et bien-être des communautés",
  "work.3.p": "Protéger la forêt, c’est soutenir les familles qui en dépendent. Nous plantons des arbres, animons des ateliers communautaires et développons les compétences locales, pour que la conservation et le bien-être des communautés avancent ensemble.",
  "impact.1.t": "Reboisement",
  "impact.1.p": "Guidé par les données sur l’alimentation et les hormones.",
  "impact.2.t": "La faune, pas la viande de brousse",
  "impact.2.p": "Des données sanitaires qui orientent la lutte contre le braconnage et la sensibilisation.",
  "impact.3.t": "Activités communautaires",
  "impact.3.p": "Plantation d’arbres, ateliers, recherche de terrain et analyses en laboratoire.",
  "quote": "« Parce que la vraie conservation commence avec les gens »",
  "news.wld.t": "Journée mondiale des lémuriens",
  "news.wld.s1": "<span class=\"big\" data-count=\"19\">19</span> membres de la communauté ont participé",
  "news.wld.s2": "<span class=\"big\" data-count=\"11\">11</span> d’entre eux enseignants du primaire",
  "news.wld.cap": "Notre stand. Nous avons distribué du matériel, des banderoles et des T-shirts.",
  "news.wld.cap2": "Le groupe TAVOLO au défilé de la Journée mondiale des lémuriens.",
  "news.school.d": "Août 2026",
  "news.school.t": "Une nouvelle école à Ambinanindranofotaka",
  "news.school.p": "Nous avons construit une nouvelle école pour les enfants d’Ambinanindranofotaka, dans les collines de la région de Ranomafana. Le bâtiment blanchi à la chaux compte plusieurs salles de classe aux portes et volets verts, un toit vert avec gouttières et une véranda couverte qui protège les entrées de la pluie et du soleil. En août 2026, le village s’est rassemblé avec nous pour l’inaugurer.",
  "news.school.c1": "L’inauguration avec le village",
  "news.school.c2": "Les salles de classe",
  "news.school.c3": "Le nouveau bâtiment",
  "partners.h": "Nos partenaires",
  "partners.intro": "TAVOLO travaille avec ces institutions.",
  "join.lead": "L’adhésion est ouverte à toute personne de 18 ans ou plus, sans distinction d’appartenance politique, religieuse ou ethnique. Elle est gratuite.",
  "join.p": "Les nouveaux membres rencontrent la Présidente lors d’un court entretien.",
  "join.btn": "Remplir le formulaire d’adhésion",
  "support.p": "Notre travail est financé par des donateurs et des institutions partenaires. Si votre organisation souhaite financer un projet, accueillir des étudiants ou travailler avec nous à Ranomafana, écrivez-nous.",
  "support.btn": "Devenir partenaire",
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
