const fontPreview = document.querySelector('#font-preview');
const fontNames = new Set(Array.from(fontPreview.options, (option) => option.value));
function previewFont(name) {
  if (fontNames.has(name)) {
    fontPreview.value = name;
    document.documentElement.style.setProperty('--display', '"' + name + '", Georgia, serif');
  }
}
try { previewFont(localStorage.getItem('libros-fuente-titulos')); } catch {}
fontPreview.addEventListener('change', () => {
  previewFont(fontPreview.value);
  try { localStorage.setItem('libros-fuente-titulos', fontPreview.value); } catch {}
});
const form = document.querySelector('#consulta');
const service = form.elements.servicio;
for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => { service.value = link.dataset.service; });
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.nombre.value.trim();
  const story = form.elements.historia.value.trim();
  if (!name || !story) {
    const field = name ? form.elements.historia : form.elements.nombre;
    field.setCustomValidity('Completá este campo.');
    field.reportValidity();
    field.addEventListener('input', () => field.setCustomValidity(''), { once: true });
    return;
  }
  const subject = encodeURIComponent('Libros de familia — ' + service.value);
  const body = encodeURIComponent('Hola, equipo:\n\nSoy ' + name + '. Me interesa: ' + service.value + '.\n\n' + story + '\n\nGracias,\n' + name);
  window.location.href = 'mailto:javiersinay@gmail.com?subject=' + subject + '&body=' + body;
});
