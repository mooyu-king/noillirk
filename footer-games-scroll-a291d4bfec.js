(() => {
  const template = document.createElement('template');
  template.innerHTML = "<a href=\"https://problematicsubjectsgame.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Problematic Subjects (18+)</a>";
  const update = () => {
    for (const list of document.querySelectorAll('footer details.footer-games-scroll-menu .footer-games-scroll-list')) {
      if (!list.querySelector('a[href="https://problematicsubjectsgame.com/"]')) {
        list.append(template.content.firstElementChild.cloneNode(true));
      }
    }
  };
  update();
  new MutationObserver(records => {
    if (records.some(record => record.target.closest?.('footer') || [...record.addedNodes].some(n => n.nodeType === 1 && (n.matches('footer') || n.querySelector('footer'))))) update();
  }).observe(document.body, {childList: true, subtree: true});
})();
