const openImageInNewTab = (event) => {
  const container = event.target.closest('div._aagu');
  if (!container) {
    return;
  }

  const link = container.closest('a[role="link"]');

  if (link) {
    return;
  }

  const image = container.querySelector('img');

  if (image && image.src) {
    event.preventDefault();
    event.stopPropagation();

    window.open(image.src, '_blank');
  }
};

document.body.addEventListener('click', openImageInNewTab, true);