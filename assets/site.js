// Click a project image to enlarge it. Without JavaScript the link just opens the image.
const box = document.createElement('dialog');
box.setAttribute('aria-label', 'Enlarged image');
box.innerHTML = '<img alt=""><p></p><button type="button" autofocus>Close</button>';
document.body.append(box);

document.querySelectorAll('figure a[data-zoom]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const img = box.querySelector('img');
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    box.querySelector('p').textContent = link.parentElement.querySelector('figcaption')?.textContent ?? '';
    box.showModal();
  });
});
box.addEventListener('click', (e) => {
  if (e.target === box || e.target.tagName === 'BUTTON') box.close();
});
