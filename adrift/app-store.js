if (!/^ja(?:-|$)/i.test(navigator.language || 'ja')) {
  document.querySelectorAll('.app-store-badge').forEach(badge => {
    const image = badge.querySelector('img');
    if (!image?.dataset.englishSrc) return;
    image.src = image.dataset.englishSrc;
    image.alt = `Download ${badge.dataset.appName || 'ADRIFT'} on the App Store`;
    badge.lang = 'en';
  });
}
