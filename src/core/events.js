export function createEventBus() {
  const listeners = new Map();

  return {
    on(event, handler) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(handler);
      return () => listeners.get(event)?.delete(handler);
    },
    emit(event, payload) {
      const set = listeners.get(event);
      if (!set) return;
      for (const fn of set) fn(payload);
    },
    clear() {
      listeners.clear();
    }
  };
}

export function createActionDispatcher(root, handlers = {}) {
  const registry = new Map(Object.entries(handlers));

  function handle(event) {
    const target = event.target?.closest?.('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const fn = registry.get(action);
    if (!fn) return;
    if (target.tagName === 'A' && target.dataset.preventDefault !== 'false') {
      event.preventDefault();
    }
    fn(event, target);
  }

  root?.addEventListener?.('click', handle);

  return {
    register(name, fn) {
      registry.set(name, fn);
    },
    dispatch(name, event, target) {
      const fn = registry.get(name);
      if (fn) return fn(event, target);
      return undefined;
    },
    destroy() {
      root?.removeEventListener?.('click', handle);
    }
  };
}
