const menuButton=document.querySelector('.menu');const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));

const translations = {
  fr: {
    '.section-heading h2': ["Évaluations de sécurité<br><span>adaptées à vos risques.</span>", "Une méthode claire.<br><span>Sans surprise.</span>", "Des références reconnues<br><span>pour guider les tests.</span>"],
    '.section-heading > p': [
      "Des missions ciblées, avec un périmètre clair, des constats étayés et des recommandations pratiques.",
      "Chaque mission commence par une autorisation et une compréhension commune du périmètre des tests.",
      "Les références sont choisies selon la cible, les objectifs et le périmètre convenu. Elles constituent des guides, pas une revendication de certification ou de conformité."
    ],
    '.card h3': ["Test d’intrusion<br>applications web", "Tests de sécurité<br>réseau", "Évaluation des<br>vulnérabilités"],
    '.card p': [
      "Évaluer les applications web et API : authentification, contrôle d’accès, gestion des sessions, validation des entrées et logique métier.",
      "Examiner les actifs et services réseau convenus afin d’identifier les services exposés, configurations faibles, défauts de segmentation et chemins d’attaque validés.",
      "Identifier, vérifier et prioriser les vulnérabilités des systèmes convenus, avec contexte de risque et recommandations de correction concrètes."
    ],
    '.steps h3': ["Définir et autoriser", "Évaluer et valider", "Rapporter et expliquer", "Corriger et retester"],
    '.steps p': [
      "Confirmer la propriété, l’autorisation écrite, les cibles, exclusions, le calendrier et les règles d’engagement.",
      "Utiliser des techniques manuelles et automatisées adaptées, dans les limites convenues.",
      "Documenter les preuves, la gravité, l’impact métier, les limites et les constats reproductibles.",
      "Fournir des conseils de correction pratiques et, si convenu, vérifier les correctifs par un nouveau test."
    ],
    '.references span': [
      "Guide de tests de sécurité des applications web ↗",
      "Exigences de vérification de la sécurité applicative ↗",
      "Guide technique des tests et évaluations de sécurité ↗",
      "Phases d’exécution d’un test d’intrusion ↗"
    ],
    '.about h2': ["Indépendant.<br><span>Fondé sur les preuves.</span>"],
    '.about > div:last-child p': [
      "Je suis Haytham CHRIFI, praticien indépendant en cybersécurité, proposant des services d’évaluation de sécurité à distance à des clients internationaux. Je privilégie une communication claire, des tests responsables et des constats qui aident les équipes à améliorer leur sécurité.",
      "Avant publication, ajoutez uniquement des qualifications, certifications, projets de laboratoire et expériences vérifiables. Ne mentionnez aucun titre que vous ne détenez pas."
    ],
    '.contact h2': ["Un système à évaluer ?"],
    '.contact > p:not(.eyebrow):not(.micro)': [
      "Présentez brièvement votre environnement et vos objectifs. Nous pourrons discuter du périmètre, des autorisations nécessaires et d’une approche adaptée."
    ],
    '.contact .micro': ["Aucun test ne commence avant l’autorisation écrite et l’accord sur le périmètre."]
  }
};

let lang='en';
const original = new Map();
function applyLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en][data-fr]').forEach(el => el.innerHTML = el.dataset[lang]);
  for (const [selector, values] of Object.entries(translations.fr)) {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((node, index) => {
      if (!original.has(node)) original.set(node, node.innerHTML);
      node.innerHTML = lang === 'fr' ? (values[index] ?? original.get(node)) : original.get(node);
    });
  }
  document.querySelector('#language').textContent = lang === 'en' ? 'FR' : 'EN';
}
document.querySelector('#language')?.addEventListener('click',()=>applyLanguage(lang==='en'?'fr':'en'));
document.querySelector('#year').textContent=new Date().getFullYear();
