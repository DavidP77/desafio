<template>
  <div class="card">
    <div class="row">
      <strong style="margin-right:8px;">Filtrar</strong>
      <select class="select" v-model="type">
        <option :value="null">Sin filtro</option>
        <option value="gt">Mayores a</option>
        <option value="lt">Menores a</option>
      </select>
      <input class="input" type="number" min="0" max="20" v-model.number="value" placeholder="x (0-20)" />
      <button class="btn btn--ghost" @click="apply">Aplicar</button>
      <button class="btn" @click="clear">Borrar filtros</button>
    </div>
  </div>
</template>

<script>
export default {
  data(){ return { type: this.$store.state.filter.type, value: this.$store.state.filter.value } },
  methods: {
    apply(){
      const v = typeof this.value === 'number' ? Math.max(0, Math.min(20, this.value)) : null;
      this.$store.dispatch('setFilter', { type: this.type, value: v });
    },
    clear(){ this.$store.dispatch('clearFilters') }
  }
}
</script>
