const openImageInNewTab = (event) => {
  if (event.target.classList.contains('_aagw')) {
    const container = event.target.closest('div._aagu');
    const image = container.querySelector('img');

    if (image && image.src) {
      event.preventDefault();
      event.stopPropagation();

      window.open(image.src, '_blank');
    }
  }
};

document.body.addEventListener('click', openImageInNewTab, true);

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.no-follow').forEach((element) => {
    element.classList.remove('no-follow');
  });
});
