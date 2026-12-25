
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
  nav.classList.toggle('is-open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Ouvrir le menu');
    nav.classList.remove('is-open');
  });
});

const projects = {
  sign: {
    title: 'Claw Studio',
    kicker: 'LOGO / CLAW STUDIO',
    description: '',
    images: [
      { src: 'logo.png', alt: 'Logo Claw Studio' }
    ]
  },

  cities: {
    title: 'Affiches de ville',
    kicker: 'AFFICHE / SÉRIE DE VILLES',
    description: 'Quatre affiches aux cadres colorés, réunies ici comme une série visuelle. Le contexte de projet reste à confirmer.',
    images: [
      { src: 'chamonix.jpg', alt: 'Affiche Chamonix : photographie de montagne, typographie et double cadre coloré' },
      { src: 'Barcelona.jpg', alt: 'Affiche Barcelona : vue de la ville, nom en capitales et cadre violet' },
      { src: 'Berlin.jpg', alt: 'Affiche Berlin : Fernsehturm au crépuscule, typographie et cadre multicolore' },
      { src: 'como.jpg', alt: 'Affiche Como : lac et montagnes, typographie blanche et cadre bleu' }
    ]
  },

  patagonia: {
    title: 'Patagonia',
    kicker: 'LOGO & APPLICATIONS / STATUT À CONFIRMER',
    description: 'Logotype et mises en situation fournis. Crédits et statut du projet à valider avant publication.',
    images: [
      { src: 'patagonia1.jpg', alt: 'Logotype Patagonia en bleu, orange et rose sur fond blanc' },
      { src: 'patagnia 5.jpg', alt: 'Signe Patagonia coloré sur fond noir' },
      { src: 'patagonia2.jpg', alt: 'Logotype Patagonia blanc sur fond noir' },
      { src: 'patagonia3.jpg', alt: 'Logotype Patagonia noir sur fond blanc' },
      { src: 'patagonia 4.jpg', alt: 'Veste noire avec logo Patagonia brodé en couleurs' },
      { src: 'patagonia 6.jpg', alt: 'Veste noire avec logo Patagonia brodé ton sur ton' },
      { src: 'patagonia 7.jpg', alt: 'Casquette écrue et vieux rose avec logo Patagonia brodé' }
    ]
  }
};

const dialog = document.querySelector('.project-dialog');
const dialogImage = dialog.querySelector('.dialog__image');
const dialogTitle = dialog.querySelector('#dialog-title');
const dialogKicker = dialog.querySelector('#dialog-kicker');
const dialogDescription = dialog.querySelector('.dialog__description');
const dialogCount = dialog.querySelector('.dialog__count');
const previousButton = dialog.querySelector('.dialog__step--previous');
const nextButton = dialog.querySelector('.dialog__step--next');

let activeProject;
let activeImageIndex = 0;

function showImage(index) {
  activeImageIndex = (index + activeProject.images.length) % activeProject.images.length;

  const image = activeProject.images[activeImageIndex];

  dialogImage.src = image.src;
  dialogImage.alt = image.alt;

  dialogCount.textContent = `${String(activeImageIndex + 1).padStart(2, '0')} / ${String(activeProject.images.length).padStart(2, '0')}`;
}

document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => {
    activeProject = projects[button.dataset.project];

    activeImageIndex = Number(button.dataset.imageIndex || 0);

    dialogTitle.textContent = activeProject.title;
    dialogKicker.textContent = activeProject.kicker;
    dialogDescription.textContent = activeProject.description;

    dialogDescription.hidden = !activeProject.description;

    const hasMultipleImages = activeProject.images.length > 1;

    previousButton.hidden = !hasMultipleImages;
    nextButton.hidden = !hasMultipleImages;

    showImage(activeImageIndex);

    dialog.showModal();
  });
});

previousButton.addEventListener('click', () => {
  showImage(activeImageIndex - 1);
});

nextButton.addEventListener('click', () => {
  showImage(activeImageIndex + 1);
});

dialog.querySelector('.dialog__close').addEventListener('click', () => {
  dialog.close();
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener('keydown', (event) => {
  if (!activeProject || activeProject.images.length < 2) return;

  if (event.key === 'ArrowLeft') {
    showImage(activeImageIndex - 1);
  }

  if (event.key === 'ArrowRight') {
    showImage(activeImageIndex + 1);
  }
});

dialog.addEventListener('close', () => {
  dialogImage.removeAttribute('src');
  dialogImage.alt = '';
  activeProject = null;
});
