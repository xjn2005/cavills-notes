(() => {
  const websiteId = '46efbc8c-d8bd-4673-858e-1f404ad5dd44';
  const urls = [
    'https://stat.cavill.site/script.js',
    'https://stat.cavill.site/recorder.js',
  ];

  for (const src of urls) {
    if (document.querySelector(`script[src="${src}"][data-website-id="${websiteId}"]`)) continue;

    const script = document.createElement('script');
    script.defer = true;
    script.src = src;
    script.dataset.websiteId = websiteId;
    document.head.append(script);
  }
})();
