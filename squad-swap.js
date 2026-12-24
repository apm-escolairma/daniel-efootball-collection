/* Troca direta de jogadores entre titulares e banco, sem alterar a base de cartas. */
(() => {
  const layout = document.querySelector('#page-elenco .squad-layout');
  if (!layout) return;
  let selected = null;
  const info = el => ({
    kind: el.hasAttribute('data-slot') ? 'squad' : 'bench',
    index: Number(el.hasAttribute('data-slot') ? el.dataset.slot : el.dataset.bench)
  });
  const clearMark = () => layout.querySelectorAll('.swap-selected').forEach(el => el.classList.remove('swap-selected'));
  const swap = (a, b) => {
    if (!a || !b || (a.kind === b.kind && a.index === b.index)) return;
    const first = state[a.kind][a.index], second = state[b.kind][b.index];
    state[a.kind][a.index] = second;
    state[b.kind][b.index] = first;
    selected = null;
    clearMark();
    saveState();
    renderSquad();
  };
  const refreshDraggable = () => {
    layout.querySelectorAll('[data-slot],[data-bench]').forEach(el => {
      const p = el.hasAttribute('data-slot') ? state.squad[Number(el.dataset.slot)] : state.bench[Number(el.dataset.bench)];
      el.draggable = Boolean(p);
    });
  };
  const observer = new MutationObserver(refreshDraggable);
  ['#pitch-slots','#bench-slots'].forEach(sel => {
    const el = document.querySelector(sel);
    if (el) observer.observe(el, {childList:true,subtree:true});
  });
  refreshDraggable();

  layout.addEventListener('dragstart', e => {
    const el = e.target.closest('[data-slot],[data-bench]');
    if (!el) return;
    const source = info(el);
    if (!state[source.kind][source.index]) { e.preventDefault(); return; }
    e.dataTransfer.setData('application/x-efootball-swap', JSON.stringify(source));
    e.dataTransfer.effectAllowed = 'move';
  });
  layout.addEventListener('dragover', e => {
    if (e.dataTransfer.types.includes('application/x-efootball-swap') && e.target.closest('[data-slot],[data-bench]')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    }
  });
  layout.addEventListener('drop', e => {
    const target = e.target.closest('[data-slot],[data-bench]');
    const raw = e.dataTransfer.getData('application/x-efootball-swap');
    if (!target || !raw) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    try { swap(JSON.parse(raw), info(target)); } catch (err) { console.warn('Falha ao trocar jogadores:', err); }
  }, true);

  layout.addEventListener('click', e => {
    const target = e.target.closest('[data-slot],[data-bench]');
    if (!target || e.target.closest('[data-clear-slot],[data-clear-bench]')) return;
    const dest = info(target);
    if (selected) {
      if (selected.kind === dest.kind && selected.index === dest.index) {
        selected = null;
        clearMark();
        e.stopImmediatePropagation();
        return;
      }
      e.stopImmediatePropagation();
      swap(selected, dest);
      return;
    }
    const libraryHint = document.querySelector('#lib-count');
    if (libraryHint && libraryHint.textContent.startsWith('Selecionado:')) return;
    if (state[dest.kind][dest.index]) {
      selected = dest;
      clearMark();
      target.classList.add('swap-selected');
      const hint = document.querySelector('#lib-count');
      if (hint) hint.textContent = 'Jogador selecionado. Toque em outra vaga para trocar.';
      e.stopImmediatePropagation();
    }
  }, true);

  const style = document.createElement('style');
  style.textContent = '.pitch-slot.swap-selected,.bench-slot.swap-selected{outline:3px solid #50d7ed!important;outline-offset:3px;filter:brightness(1.25)}.pitch-slot[draggable=true],.bench-slot[draggable=true]{cursor:grab}.pitch-slot[draggable=true]:active,.bench-slot[draggable=true]:active{cursor:grabbing}';
  document.head.appendChild(style);
})();
