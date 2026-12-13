/* F06: native modal dialog with stable controls. Load after removing the old
   content.js lightbox function and its click/hashchange listeners. */
(() => {
  'use strict';

  let dialog, title, count, image, closeButton;
  let album = null;
  let index = 0;
  let trigger = null;

  function createDialog() {
    if (dialog) return;
    dialog = document.getElementById('photo-dialog');
    const isNew = !dialog;
    if (isNew) {
      dialog = document.createElement('dialog');
      dialog.id = 'photo-dialog';
    }
    dialog.setAttribute('aria-labelledby', 'photo-caption');
    dialog.removeAttribute('aria-label');
    // Static markup only; album text and image URLs are assigned through DOM APIs.
    dialog.innerHTML = `
      <div class="photo-dialog-head">
        <div>
          <strong id="photo-caption"></strong>
          <span data-photo-count role="status" aria-live="polite" aria-atomic="true"></span>
        </div>
        <button type="button" class="icon-button" data-photo-close autofocus aria-label="Закрыть фотографию"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
      </div>
      <div class="photo-dialog-stage">
        <button type="button" class="icon-button photo-prev" data-photo-step="-1" aria-label="Предыдущее фото"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button>
        <img alt="" decoding="async">
        <button type="button" class="icon-button photo-next" data-photo-step="1" aria-label="Следующее фото"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button>
      </div>`;
    title = dialog.querySelector('#photo-caption');
    count = dialog.querySelector('[data-photo-count]');
    image = dialog.querySelector('img');
    closeButton = dialog.querySelector('[data-photo-close]');
    dialog.addEventListener('keydown', event => {
      if (!dialog.open) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    // Native showModal provides modal focus containment and Escape/cancel.
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      const previousTrigger = trigger;
      trigger = null;
      album = null;
      if (previousTrigger?.isConnected) previousTrigger.focus({ preventScroll: true });
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) close();
    });
    if (isNew) document.body.append(dialog);
  }

  function render() {
    const photo = album.photos[index];
    image.src = photo.local;
    image.alt = `${album.address} — фото ${index + 1}`;
    title.textContent = album.address;
    count.textContent = `${index + 1} / ${album.photos.length}`;
    dialog.dataset.index = String(index);
  }

  function step(direction) {
    if (!dialog?.open || !album) return;
    index = (index + direction + album.photos.length) % album.photos.length;
    render();
  }

  function close() {
    if (dialog?.open) dialog.close();
  }

  document.addEventListener('click', event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const opener = target.closest('.venue-photo[data-photo][data-album]');
    if (opener) {
      const key = opener.dataset.album;
      const data = window.ExtraPhotos;
      const selected = key === 'network-photos'
        ? { address: 'Общие фотоматериалы сети', photos: data?.shared }
        : data?.galleries?.[key];
      const requestedIndex = Number(opener.dataset.photo);
      if (!Array.isArray(selected?.photos) || !selected.photos.length ||
          !Number.isInteger(requestedIndex) || requestedIndex < 0 ||
          requestedIndex >= selected.photos.length) return;
      event.preventDefault();
      createDialog();
      album = selected;
      index = requestedIndex;
      trigger = opener;
      dialog.dataset.album = key;
      render();
      if (!dialog.open) {
        dialog.showModal();
        closeButton.focus({ preventScroll: true });
      }
      return;
    }
    if (!dialog?.open || !dialog.contains(target)) return;
    if (target.closest('[data-photo-close]')) close();
    const control = target.closest('[data-photo-step]');
    if (control) step(Number(control.dataset.photoStep));
  });

  window.addEventListener('hashchange', close);
})();
