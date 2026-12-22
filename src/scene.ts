// Native shared-element transitions: a puzzle piece grows into its workspace.
// No runtime library or network dependency; reduced-motion opens immediately.
export function changeScene(update: () => void, source: HTMLElement | null, findTarget: () => HTMLElement | null, returning = false) {
  if (!source || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  if (!document.startViewTransition) {
    const from = source.getBoundingClientRect();
    update();
    const target = findTarget();
    if (target && !returning) {
      const to = target.getBoundingClientRect();
      target.animate([
        { transform: `translate(${from.left-to.left}px, ${from.top-to.top}px) scale(${from.width/to.width}, ${from.height/to.height})`, opacity: .4 },
        { transform: 'none', opacity: 1 },
      ], { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    return;
  }
  let target: HTMLElement | null = null;
  source.style.viewTransitionName = 'puzzle-scene';
  const transition = document.startViewTransition(() => {
    source.style.viewTransitionName = '';
    update();
    target = findTarget();
    if (target) target.style.viewTransitionName = 'puzzle-scene';
  });
  // A second interaction can legitimately skip an animation, not the action.
  void transition.ready.catch(() => {});
  const cleanup = () => {
    source.style.viewTransitionName = '';
    if (target) target.style.viewTransitionName = '';
  };
  void transition.finished.then(cleanup, cleanup);
}
