(() => {
  if (location.origin !== 'https://peikuang.github.io') return;
  const pages = new Set(['/', '/index.html', '/research.html', '/publications.html', '/research-by-topic.html', '/vassem-seminar.html', '/event-organization.html', '/miscellaneous.html']);
  if (!pages.has(location.pathname)) return;
  fetch('https://peikuang-visit-log.p-kuang1.workers.dev/visit', {
    method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({page: location.pathname})
  }).catch(() => { /* A logging failure must never affect the website. */ });
})();
