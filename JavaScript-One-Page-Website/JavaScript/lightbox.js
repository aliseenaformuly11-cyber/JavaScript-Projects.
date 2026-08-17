const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeButton = document.querySelector('.close-lightbox');
let lastButton;

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  if (lastButton) lastButton.focus();
}

function openLightbox(button) {
  lastButton = button;
  lightboxImage.src = button.dataset.image;
  lightboxImage.alt = button.dataset.caption;
  lightboxCaption.textContent = button.dataset.caption;
  lightbox.hidden = false;
  closeButton.focus();
}

document.querySelectorAll('.gallery-button').forEach((button) => {
  button.addEventListener('click', () => openLightbox(button));
});

closeButton.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});
