const badge = document.querySelector('.app-store-badge');

if (badge && !/^ja(?:-|$)/i.test(navigator.language || 'ja')) {
  const image = badge.querySelector('img');
  image.src = image.dataset.englishSrc;
  image.alt = 'Download ADRIFT on the App Store';
  badge.lang = 'en';
}
