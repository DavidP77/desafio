import { v4 as uuidv4 } from 'uuid'

export const state = () => ({
  counters: [], // { id, name, value, createdAt }
  sort: { by: 'name', dir: 'asc' }, // by: 'name' | 'value'
  filter: { type: null, value: null }, // type: 'gt' | 'lt' | null
  search: '' // busca por nombre
})

export const getters = {
  isMax: s => s.counters.length >= 20,
  totalSum: s => s.counters.reduce((acc,c) => acc + c.value, 0),
  filteredAndSorted: s => {
    let arr = [...s.counters];

    // Buscar por nombre
    if (s.search && s.search.trim() !== '') {
      const q = s.search.trim().toLowerCase();
      arr = arr.filter(c => c.name.toLowerCase().includes(q));
    }

    // Filtro por valor
    if (s.filter.type && typeof s.filter.value === 'number') {
      if (s.filter.type === 'gt') arr = arr.filter(c => c.value > s.filter.value);
      if (s.filter.type === 'lt') arr = arr.filter(c => c.value < s.filter.value);
    }

    // Orden
    const dir = s.sort.dir === 'desc' ? -1 : 1;
    if (s.sort.by === 'name') {
      arr.sort((a,b) => a.name.localeCompare(b.name) * dir);
    } else {
      arr.sort((a,b) => (a.value - b.value) * dir);
    }
    return arr;
  }
}

export const mutations = {
  LOAD_COUNTERS(state, list){ state.counters = Array.isArray(list) ? list : [] },

  ADD_COUNTER(state, { name }){
    const clean = (name || '').trim();
    if (!clean) throw new Error('Nombre vacío');
    if (clean.length > 20) throw new Error('Nombre muy largo');
    if (state.counters.length >= 20) throw new Error('Límite de contadores');
    state.counters.push({ id: uuidv4(), name: clean, value: 0, createdAt: Date.now() });
  },

  REMOVE_COUNTER(state, id){
    state.counters = state.counters.filter(c => c.id !== id);
  },

  INCREMENT_COUNTER(state, id){
    const c = state.counters.find(x => x.id === id);
    if (c) c.value = Math.min(20, c.value + 1);
  },

  DECREMENT_COUNTER(state, id){
    const c = state.counters.find(x => x.id === id);
    if (c) c.value = Math.max(0, c.value - 1);
  },

  SET_SORT(state, { by, dir }){
    state.sort.by = by === 'value' ? 'value' : 'name';
    state.sort.dir = dir === 'desc' ? 'desc' : 'asc';
  },

  SET_FILTER(state, { type, value }){
    state.filter.type = (type === 'gt' || type === 'lt') ? type : null;
    state.filter.value = (typeof value === 'number' && !isNaN(value)) ? value : null;
  },

  CLEAR_FILTERS(state){
    state.filter.type = null;
    state.filter.value = null;
    state.search = '';
  },

  SET_SEARCH(state, q){
    state.search = (q || '').toString();
  }
}

export const actions = {
  addCounter({ commit, getters }, payload){
    if (getters.isMax) throw new Error('No se pueden crear más de 20 contadores');
    commit('ADD_COUNTER', payload);
  },
  removeCounter({ commit }, id){ commit('REMOVE_COUNTER', id) },
  increment({ commit }, id){ commit('INCREMENT_COUNTER', id) },
  decrement({ commit }, id){ commit('DECREMENT_COUNTER', id) },
  setSort({ commit }, p){ commit('SET_SORT', p) },
  setFilter({ commit }, p){ commit('SET_FILTER', p) },
  clearFilters({ commit }){ commit('CLEAR_FILTERS') },
  setSearch({ commit }, q){ commit('SET_SEARCH', q) }
}
