(() => {
  // Optional IP logging is enabled only after this visitor explicitly allows it.
  if (location.origin !== 'https://peikuang.github.io') return;
  const endpoint = 'https://peikuang-visit-log.p-kuang1.workers.dev/visit';
  const key = 'peikuang-visit-logging-consent-v1';
  const allowedPages = new Set(['/', '/index.html', '/research.html', '/publications.html', '/research-by-topic.html', '/vassem-seminar.html', '/event-organization.html', '/miscellaneous.html']);
  let sent = false;
  let choice = null;
  try { choice = localStorage.getItem(key); } catch { /* Keep the choice in memory if storage is unavailable. */ }
  const notice = document.querySelector('#visit-logging-notice');
  const preferences = document.querySelector('#visit-logging-preferences');
  if (!notice || !preferences) return;
  const logVisit = () => {
    if (sent || choice !== 'allow' || !allowedPages.has(location.pathname)) return;
    sent = true;
    fetch(endpoint, {method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
      headers: {'Content-Type': 'application/json'}, body: JSON.stringify({page: location.pathname, consent: true})
    }).catch(() => { /* A logging failure must never affect the website. */ });
  };
  const setChoice = next => {
    choice = next;
    try { localStorage.setItem(key, choice); } catch { /* Session-only choice. */ }
    notice.hidden = true;
    if (choice === 'allow') logVisit();
    preferences.focus();
  };
  notice.querySelector('[data-visit-choice="allow"]').addEventListener('click', () => setChoice('allow'));
  notice.querySelector('[data-visit-choice="decline"]').addEventListener('click', () => setChoice('decline'));
  preferences.addEventListener('click', () => {
    notice.hidden = false;
    notice.querySelector('[data-visit-choice="decline"]').focus();
  });
  preferences.hidden = false;
  notice.hidden = choice === 'allow' || choice === 'decline';
  logVisit();
})();
