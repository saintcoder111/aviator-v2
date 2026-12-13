const gallery = document.querySelector('#gallery');
const photo = gallery.querySelector('img');
const controls = gallery.querySelector('.controls');
const slides = [
  ['room', 'гостиная', photo.alt],
  ['corner', 'зона отдыха', 'Диван у углового окна с деревянным столиком'],
  ['dining', 'столовая', 'Обеденный стол рядом с лестницей и кухней']
];
let current = 0;
function show(index) {
  current = (index + slides.length) % slides.length;
  const [file, label, alt] = slides[current];
  photo.src = 'images/' + file + '.webp';
  photo.alt = alt;
  gallery.querySelector('#caption').textContent = '0' + (current + 1) + ' / 03　Пример: ' + label;
}
controls.hidden = false;
controls.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', () => show(current + (i ? 1 : -1)));
});
show(0);
const form = document.querySelector('form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const body = Array.from(new FormData(form), ([key, value]) => key + ': ' + value.trim()).join('\r\n');
  location.href = form.action + '?subject=' + encodeURIComponent('Заявка на ремонт квартиры') + '&body=' + encodeURIComponent(body);
});
