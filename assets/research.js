(() => {
  const button = document.querySelector('.research-toggle');
  const topics = [...document.querySelectorAll('#research-list details')];
  if (!button || !topics.length) return;
  const syncButton = () => {
    const expanded = topics.every(topic => topic.open);
    button.textContent = expanded ? 'Collapse all' : 'Expand all';
    button.setAttribute('aria-expanded', String(expanded));
  };
  button.addEventListener('click', () => {
    const expand = !topics.every(topic => topic.open);
    topics.forEach(topic => { topic.open = expand; });
    syncButton();
  });
  topics.forEach(topic => topic.addEventListener('toggle', syncButton));
  syncButton();
  button.hidden = false;
})();
