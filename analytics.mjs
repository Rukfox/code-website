export function analyticsScript(measurementId) {
  const id = measurementId?.trim();
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return '/* Analytics is disabled. */\n';

  return `(() => {
  const id = ${JSON.stringify(id)};
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(script);
})();\n`;
}
