document.addEventListener('DOMContentLoaded', function () {
  
  // 1. Fallback local do Bootstrap caso esteja offline
  if (typeof bootstrap === 'undefined') {
    document.write('<script src="./vendor/bootstrap/js/bootstrap.bundle.min.js"><\/script>');
  }

  // 2. Função para Expandir/Recolher todos os Accordions
  window.toggleAllAccordions = function(expand) {
    if (typeof bootstrap === 'undefined') return;
    const items = document.querySelectorAll('#accordionCurriculo .accordion-collapse');
    items.forEach(el => {
      const bsCollapse = bootstrap.Collapse.getOrCreateInstance(el, { toggle: false });
      if (expand) {
        bsCollapse.show();
      } else {
        bsCollapse.hide();
      }
    });
  };

  // 3. Pausa o áudio quando o accordion da história é fechado
  const collapseTwoEl = document.getElementById('collapseTwo');
  if (collapseTwoEl) {
    collapseTwoEl.addEventListener('hidden.bs.collapse', function () {
      const audio = collapseTwoEl.querySelector('audio');
      if (audio) { audio.pause(); }
    });
  }

  // 4. Accordion exclusivo: fecha as outras seções ao abrir uma
  const accordion = document.getElementById('accordionCurriculo');
  if (accordion) {
    accordion.querySelectorAll('.accordion-collapse').forEach(function (el) {
      el.addEventListener('show.bs.collapse', function () {
        accordion.querySelectorAll('.accordion-collapse.show').forEach(function (openEl) {
          if (openEl !== el) {
            bootstrap.Collapse.getOrCreateInstance(openEl, { toggle: false }).hide();
          }
        });
      });
    });
  }
});