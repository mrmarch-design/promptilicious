/**
 * Closes a dialog once its closing transition is done. Safari takes a dialog off the top of the
 * page the moment it closes, so it has to stay open to be seen animating out. The CSS for the
 * closed state applies while `data-closing` is set.
 */
export async function dismiss(dialog: HTMLDialogElement | null) {
  if (!dialog?.open || 'closing' in dialog.dataset) return
  dialog.dataset.closing = ''
  await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished))
  // Gone if it was opened again in the meantime.
  if ('closing' in dialog.dataset) dialog.close()
  delete dialog.dataset.closing
}
