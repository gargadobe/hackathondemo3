/**
 * Adds layout hooks and a navigation landmark to authored section links.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('forms-intro-row');
    [...row.children].forEach((cell) => {
      cell.classList.add('forms-intro-cell');
      if (cell.querySelector('ul a') && !cell.querySelector('nav')) {
        const nav = document.createElement('nav');
        nav.setAttribute('aria-label', 'On this page');
        nav.append(...cell.childNodes);
        cell.append(nav);
      }
    });
  });
}
