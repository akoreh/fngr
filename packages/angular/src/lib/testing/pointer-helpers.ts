export function fire(el: Element, type: string, opts: PointerEventInit & { timeStamp?: number } = {}): void {
  const event = new PointerEvent(type, {
    pointerId: opts.pointerId ?? 1,
    clientX: opts.clientX ?? 0,
    clientY: opts.clientY ?? 0,
    pointerType: opts.pointerType ?? 'touch',
    isPrimary: opts.isPrimary ?? (opts.pointerId === 1 || opts.pointerId === undefined),
    button: opts.button ?? 0,
    buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1,
    bubbles: true,
    cancelable: true,
  });
  if (opts.timeStamp !== undefined) {
    Object.defineProperty(event, 'timeStamp', { value: opts.timeStamp });
  }
  el.dispatchEvent(event);
}
