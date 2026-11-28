import { contentFr } from './data.js';

const STORAGE_KEY = 'portfolio-language';
let currentLanguage = 'en';

const dictionary = {
  en: {
    metaTitle: 'Song Martin Ariel Eudes — Full-Stack & Mobile Developer',
    metaDescription: 'Portfolio of Song Martin Ariel Eudes: Flutter and web products, AI hackathon work, cloud and security labs, and a clear record of roles and results.',
    ogTitle: 'Song Martin Ariel Eudes — Full-Stack & Mobile Developer',
    ogDescription: 'Secure, cloud-ready products for Africa. Projects, skills, labs and journey.',
    skip: 'Skip to content',
    langLabel: 'Language',
    navLabel: 'Primary navigation',
    navHome: 'Home',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navLabs: 'Labs',
    navJourney: 'Journey',
    navContact: 'Contact',
    navOpen: 'Open navigation menu',
    navClose: 'Close navigation menu',
    heroStatus: 'Status: open to internships and collaborations',
    heroPositioning: 'Full-stack & mobile developer building secure, cloud-ready products for Africa.',
    heroViewProjects: 'View projects',
    heroContact: 'Contact me',
    heroLinkedin: 'LinkedIn',
    heroEmail: 'Email',
    heroGithubAria: 'GitHub profile',
    heroLinkedinAria: 'LinkedIn profile',
    heroEmailAria: 'Email Song Martin',
    heroWhoami: '$ whoami',
    heroRoleLine: 'full-stack & mobile',
    heroLocation: 'location:',
    heroScroll: 'scroll',
    scrollHintAria: 'Scroll to about section',
    aboutTitleA: 'About',
    aboutTitleB: 'me',
    aboutLede: 'A short, honest snapshot of what I build and where I fit.',
    education: 'Education',
    educationDegree: 'B.Tech Computer Science Engineering',
    educationYear: 'IUC Douala · 3rd year',
    coursework: 'Coursework: C programming, web technologies, databases, networks.',
    cvDownload: 'Download public CV',
    cvNote: 'Personal identifiers removed from the public version.',
    terminalRole: 'Full-stack & mobile developer · cloud & security',
    terminalLocation: 'Douala, Cameroon · open to remote',
    skillsTitleA: 'Skills',
    skillsTitleB: 'matrix',
    skillsLede: 'Evidence levels instead of percentages: Practical, Academic and Learning.',
    legendPractical: 'Practical',
    legendAcademic: 'Academic',
    legendLearning: 'Learning',
    legendHint: 'hover or focus a skill to see where it was used.',
    projectsTitleA: 'Featured',
    projectsTitleB: 'work',
    projectsLede: 'Eight projects with the role, stack, status and links I can share. Open a card for the full case note.',
    archiveTitle: 'More from the archive',
    archiveLede: 'Smaller projects and anonymised client work. Private means no code is public.',
    labsTitleA: 'Infrastructure',
    labsTitleB: '& security labs',
    labsLede: 'Hands-on environments where I practise networking, deployment and monitoring.',
    journeyTitleA: 'Experience',
    journeyTitleB: '& events',
    journeyLede: 'Internship, contests, leadership and community work in one timeline.',
    contactTitleA: "Let's build",
    contactTitleB: 'something',
    contactLede: 'Internships, freelance work and hackathon teams are welcome. Tell me what you need and I will reply as soon as I can.',
    contactEmailLabel: 'Email',
    contactGithubLabel: 'GitHub',
    contactLinkedinLabel: 'LinkedIn',
    contactLocationLabel: 'Location',
    contactLocationValue: 'Douala, Cameroon · remote',
    copyEmail: 'Copy email',
    formName: 'Name',
    formEmail: 'Email',
    formMessage: 'Message',
    formNamePlaceholder: 'Your name',
    formEmailPlaceholder: 'you@example.com',
    formMessagePlaceholder: 'What would you like to build?',
    formSubmit: 'Send message',
    sending: 'Sending…',
    formNote: 'Messages are delivered through Web3Forms when configured; otherwise your email client opens with the message ready to send.',
    footerBuilt: 'Song Martin Ariel Eudes. Built with HTML/CSS/JS, deployed on Vercel.',
    lastUpdated: 'Last updated:',
    sourceGithub: 'Source on GitHub',
    backToTop: 'Back to top',
    dialogClose: 'Close project details',
    dialogProblem: 'Problem solved',
    dialogRole: 'My role',
    dialogTeam: 'Team',
    dialogStack: 'Stack',
    dialogFeatures: 'Key features',
    dialogScreenshots: 'Screenshots',
    dialogScreenshotsText: 'Available on request for private work; public repositories show their own previews.',
    dialogViewRepo: 'View repository',
    dialogViewLive: 'Open live project',
    dialogPrivate: 'Code and demo are private — details shared on request.',
    dialogDetails: 'Open details for',
    boot1: '[ ok ] connecting to portfolio core',
    boot2: '[ ok ] loading projects, labs and journey',
    boot3: '[ ok ] access granted — welcome',
    errorName: 'Please enter your name.',
    errorEmail: 'Please enter a valid email address.',
    errorMessage: 'Please write at least 10 characters.',
    toastValidation: 'Please check the highlighted fields.',
    toastSent: 'Message sent — thank you!',
    toastCopied: 'Email copied to clipboard.',
    toastFallback: 'Your email client is opening with the message ready to send.',
    toastDirectFailed: 'Direct sending failed — your email client is opening instead.',
    noteFallback: 'Add a Web3Forms access key in js/data.js to submit directly from this page.',
    noteSent: 'Message delivered. I will reply as soon as I can.',
    noteDirectUnavailable: 'Using the email fallback while the form service is unavailable.'
  },
  fr: {
    metaTitle: 'Song Martin Ariel Eudes — Développeur full-stack & mobile',
    metaDescription: 'Portfolio de Song Martin Ariel Eudes : produits Flutter et web, projets IA, labs cloud et sécurité, et un historique clair des rôles et résultats.',
    ogTitle: 'Song Martin Ariel Eudes — Développeur full-stack & mobile',
    ogDescription: 'Des produits sécurisés et prêts pour le cloud pour l’Afrique. Projets, compétences, labs et parcours.',
    skip: 'Aller au contenu',
    langLabel: 'Langue',
    navLabel: 'Navigation principale',
    navHome: 'Accueil',
    navAbout: 'À propos',
    navSkills: 'Compétences',
    navProjects: 'Projets',
    navLabs: 'Labos',
    navJourney: 'Parcours',
    navContact: 'Contact',
    navOpen: 'Ouvrir le menu de navigation',
    navClose: 'Fermer le menu de navigation',
    heroStatus: 'Statut : ouvert aux stages et collaborations',
    heroPositioning: 'Développeur full-stack et mobile qui construit des produits sécurisés, prêts pour le cloud, pour l’Afrique.',
    heroViewProjects: 'Voir les projets',
    heroContact: 'Me contacter',
    heroLinkedin: 'LinkedIn',
    heroEmail: 'E-mail',
    heroGithubAria: 'Profil GitHub',
    heroLinkedinAria: 'Profil LinkedIn',
    heroEmailAria: 'Envoyer un e-mail à Song Martin',
    heroWhoami: '$ whoami',
    heroRoleLine: 'full-stack et mobile',
    heroLocation: 'lieu :',
    heroScroll: 'défiler',
    scrollHintAria: 'Faire défiler vers la section À propos',
    aboutTitleA: 'À propos',
    aboutTitleB: 'de moi',
    aboutLede: 'Un aperçu court et honnête de ce que je construis et de ma place.',
    education: 'Formation',
    educationDegree: 'B.Tech en génie informatique',
    educationYear: 'IUC Douala · 3e année',
    coursework: 'Cours : programmation C, technologies web, bases de données, réseaux.',
    cvDownload: 'Télécharger le CV public',
    cvNote: 'Identifiants personnels retirés de la version publique.',
    terminalRole: 'Développeur full-stack et mobile · cloud & sécurité',
    terminalLocation: 'Douala, Cameroun · ouvert au télétravail',
    skillsTitleA: 'Matrice des',
    skillsTitleB: 'compétences',
    skillsLede: 'Des niveaux de preuve au lieu de pourcentages : Pratique, Académique et En apprentissage.',
    legendPractical: 'Pratique',
    legendAcademic: 'Académique',
    legendLearning: 'En apprentissage',
    legendHint: 'survolez ou ciblez une compétence pour voir où elle a été utilisée.',
    projectsTitleA: 'Projets',
    projectsTitleB: 'à la une',
    projectsLede: 'Huit projets avec le rôle, la stack, le statut et les liens que je peux partager. Ouvrez une carte pour la note complète.',
    archiveTitle: 'Plus d’archives',
    archiveLede: 'Projets plus petits et travaux clients anonymisés. Privé signifie qu’aucun code n’est public.',
    labsTitleA: 'Labos infrastructure',
    labsTitleB: '& sécurité',
    labsLede: 'Environnements pratiques pour exercer le réseau, le déploiement et la supervision.',
    journeyTitleA: 'Expérience',
    journeyTitleB: '& événements',
    journeyLede: 'Stage, concours, leadership et engagement communautaire dans une même frise.',
    contactTitleA: 'Construisons',
    contactTitleB: 'ensemble',
    contactLede: 'Stages, missions freelance et équipes de hackathon sont bienvenus. Dites-moi ce dont vous avez besoin et je vous répondrai dès que possible.',
    contactEmailLabel: 'E-mail',
    contactGithubLabel: 'GitHub',
    contactLinkedinLabel: 'LinkedIn',
    contactLocationLabel: 'Lieu',
    contactLocationValue: 'Douala, Cameroun · à distance',
    copyEmail: 'Copier l’e-mail',
    formName: 'Nom',
    formEmail: 'E-mail',
    formMessage: 'Message',
    formNamePlaceholder: 'Votre nom',
    formEmailPlaceholder: 'vous@exemple.com',
    formMessagePlaceholder: 'Que souhaitez-vous construire ?',
    formSubmit: 'Envoyer le message',
    sending: 'Envoi…',
    formNote: 'Les messages sont envoyés via Web3Forms si le service est configuré ; sinon votre client e-mail s’ouvre avec le message prêt à envoyer.',
    footerBuilt: 'Song Martin Ariel Eudes. Construit avec HTML/CSS/JS, déployé sur Vercel.',
    lastUpdated: 'Dernière mise à jour :',
    sourceGithub: 'Code source sur GitHub',
    backToTop: 'Retour en haut',
    dialogClose: 'Fermer les détails du projet',
    dialogProblem: 'Problème résolu',
    dialogRole: 'Mon rôle',
    dialogTeam: 'Équipe',
    dialogStack: 'Stack',
    dialogFeatures: 'Fonctionnalités clés',
    dialogScreenshots: 'Captures d’écran',
    dialogScreenshotsText: 'Disponibles sur demande pour les projets privés ; les dépôts publics montrent leurs propres aperçus.',
    dialogViewRepo: 'Voir le dépôt',
    dialogViewLive: 'Ouvrir le projet en ligne',
    dialogPrivate: 'Code et démo privés — détails partagés sur demande.',
    dialogDetails: 'Ouvrir les détails de',
    boot1: '[ ok ] connexion au cœur du portfolio',
    boot2: '[ ok ] chargement des projets, labs et parcours',
    boot3: '[ ok ] accès autorisé — bienvenue',
    errorName: 'Veuillez saisir votre nom.',
    errorEmail: 'Veuillez saisir une adresse e-mail valide.',
    errorMessage: 'Veuillez écrire au moins 10 caractères.',
    toastValidation: 'Veuillez vérifier les champs signalés.',
    toastSent: 'Message envoyé — merci !',
    toastCopied: 'E-mail copié dans le presse-papiers.',
    toastFallback: 'Votre client e-mail s’ouvre avec le message prêt à envoyer.',
    toastDirectFailed: 'Envoi direct impossible — votre client e-mail s’ouvre à la place.',
    noteFallback: 'Ajoutez une clé Web3Forms dans js/data.js pour envoyer directement depuis cette page.',
    noteSent: 'Message envoyé. Je vous répondrai dès que possible.',
    noteDirectUnavailable: 'Envoi par e-mail de secours pendant l’indisponibilité du service.'
  }
};

function readStoredLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeLanguage(language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    return;
  }
}

function detectLanguage() {
  const stored = readStoredLanguage();
  if (stored === 'en' || stored === 'fr') return stored;
  const preferred = window.navigator?.language || '';
  return preferred.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function t(key) {
  return dictionary[currentLanguage]?.[key] ?? dictionary.en[key] ?? key;
}

export function getLanguage() {
  return currentLanguage;
}

export function applyI18n() {
  document.documentElement.lang = currentLanguage;
  document.title = t('metaTitle');

  const description = document.querySelector('meta[name="description"]');
  description?.setAttribute('content', t('metaDescription'));
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', t('ogTitle'));
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', t('ogDescription'));
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', t('ogTitle'));
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', t('ogDescription'));

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = t(element.dataset.i18n);
    if (value !== undefined && element.dataset.i18n in (dictionary[currentLanguage] || {})) {
      element.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = t(element.dataset.i18nAria);
    if (value !== undefined) element.setAttribute('aria-label', value);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = t(element.dataset.i18nPlaceholder);
    if (value !== undefined) element.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-en][data-fr]').forEach((element) => {
    element.textContent = currentLanguage === 'fr' ? element.dataset.fr : element.dataset.en;
  });

  document.querySelectorAll('[data-aria-en][data-aria-fr]').forEach((element) => {
    element.setAttribute('aria-label', currentLanguage === 'fr' ? element.dataset.ariaFr : element.dataset.ariaEn);
  });

  document.querySelectorAll('[data-label-en][data-label-fr]').forEach((element) => {
    element.setAttribute('aria-label', currentLanguage === 'fr' ? element.dataset.labelFr : element.dataset.labelEn);
  });

  document.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

export function setLanguage(language) {
  if (language !== 'en' && language !== 'fr') return;
  currentLanguage = language;
  storeLanguage(language);
  applyI18n();
  window.dispatchEvent(new window.CustomEvent('portfolio:languagechange', { detail: { language } }));
}

export function initI18n() {
  currentLanguage = detectLanguage();
  applyI18n();
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-lang]');
    if (button) setLanguage(button.dataset.lang);
  });
}

export { contentFr };
