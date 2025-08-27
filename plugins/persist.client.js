export default ({ store }) => {
  // Cargar contadores desde localStorage
  const LS_KEY = 'contadores:list';
  const SS_KEY = 'contadores:prefs';

  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) store.commit('LOAD_COUNTERS', parsed);
    }
  } catch(e){ console.warn('No se pudo cargar localStorage', e); }

  try {
    const prefs = JSON.parse(sessionStorage.getItem(SS_KEY) || '{}');
    if (prefs.sortBy) store.commit('SET_SORT', { by: prefs.sortBy, dir: prefs.sortDir || 'asc' });
    if (typeof prefs.filterValue === 'number' || prefs.filterType) {
      store.commit('SET_FILTER', { type: prefs.filterType || null, value: prefs.filterValue ?? null });
    }
    if (typeof prefs.search === 'string') store.commit('SET_SEARCH', prefs.search);
  } catch(e){ console.warn('No se pudo cargar sessionStorage', e); }

  // Guardar cambios
  store.subscribe((mutation, state) => {
    const t = mutation.type;
    if (t.startsWith('ADD_') || t.startsWith('REMOVE_') || t.endsWith('_COUNTER') || t === 'LOAD_COUNTERS') {
      localStorage.setItem(LS_KEY, JSON.stringify(state.counters));
    }
    if (t.startsWith('SET_SORT') || t.startsWith('SET_FILTER') || t === 'CLEAR_FILTERS' || t === 'SET_SEARCH') {
      sessionStorage.setItem(SS_KEY, JSON.stringify({
        sortBy: state.sort.by, sortDir: state.sort.dir,
        filterType: state.filter.type, filterValue: state.filter.value,
        search: state.search
      }));
    }
  });
}
