const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

header.classList.add('enhanced');
menu.hidden = false;

function setMenu(expanded) {
  menu.setAttribute('aria-expanded', String(expanded));
  menu.querySelector('span').textContent = expanded ? '−' : '+';
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function initializeTabs(list, panels, labels, onSelect = () => {}) {
  const buttons = panels.map((panel, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = panel.id + '-tab';
    button.textContent = labels[index];
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.tabIndex = 0;
    list.append(button);
    return button;
  });

  function select(index) {
    buttons.forEach((button, buttonIndex) => {
      const selected = index === buttonIndex;
      button.tabIndex = selected ? 0 : -1;
      button.setAttribute('aria-selected', String(selected));
      panels[buttonIndex].hidden = !selected;
    });
    onSelect(panels[index]);
  }

  list.setAttribute('role', 'tablist');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', (event) => {
      const destinations = {
        ArrowLeft: (index + buttons.length - 1) % buttons.length,
        ArrowRight: (index + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1,
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      const next = destinations[event.key];
      select(next);
      buttons[next].focus();
    });
  });
  select(0);
}

const architecture = document.querySelector('#architecture-panels');
const nodes = document.querySelectorAll('[data-node]');
architecture.classList.add('enhanced');
initializeTabs(
  document.querySelector('#architecture-tabs'),
  Array.from(architecture.children),
  ['Environment', 'CrossDL', 'WalkerDRL'],
  (panel) => nodes.forEach((node) => node.classList.toggle('is-active', node.dataset.node === panel.id)),
);

const resultsLink = document.querySelector('.metrics-source a');
initializeTabs(
  document.querySelector('#metric-tabs'),
  Array.from(document.querySelector('#metric-panels').children),
  ['2D', '3D'],
  (panel) => {
    resultsLink.hash = panel.id === 'metric-3d' ? '3d-example-results' : '2d-example-results';
  },
);
