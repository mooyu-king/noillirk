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

;(() => {
  const additions = document.createElement('template');
  additions.innerHTML = "<a href=\"https://blackheadgames.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Blackhead Games</a><a href=\"https://puzzletorture.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Block Puzzle Torture</a><a href=\"https://colormatching.games/\" target=\"_blank\" rel=\"noopener noreferrer\">Color Matching</a><a href=\"https://doomsdayquiz.games/\" target=\"_blank\" rel=\"noopener noreferrer\">Doomsday Quiz</a>";

  const apply = () => {
    for (const list of document.querySelectorAll('footer details.footer-games-scroll-menu .footer-games-scroll-list')) {
      for (const item of additions.content.children) {
        if (![...list.querySelectorAll('a')].some(a => a.href === item.href)) list.append(item.cloneNode(true));
      }
    }
  };
  apply();
  new MutationObserver(records => {
    if (records.some(r => r.target.closest?.('footer') || [...r.addedNodes].some(n => n.nodeType===1 && (n.matches('footer') || n.querySelector('footer'))))) apply();
  }).observe(document.body, {childList:true,subtree:true});
})();

;(() => {
  const additions = document.createElement('template');
  additions.innerHTML = "<a href=\"https://swingversegame.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Swingverse</a>";

  const apply = () => {
    for (const list of document.querySelectorAll('footer details.footer-games-scroll-menu .footer-games-scroll-list')) {
      for (const item of additions.content.children) {
        if (![...list.querySelectorAll('a')].some(a => a.href === item.href)) list.append(item.cloneNode(true));
      }
    }
  };
  apply();
  new MutationObserver(records => {
    if (records.some(r => r.target.closest?.('footer') || [...r.addedNodes].some(n => n.nodeType===1 && (n.matches('footer') || n.querySelector('footer'))))) apply();
  }).observe(document.body, {childList:true,subtree:true});
})();
