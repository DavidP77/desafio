<template>
  <div class="toolbar">
    <div class="toolbar__left">
      <!-- Orden rápido -->
      <select class="toolbar__select" v-model="by" title="Ordenar por">
        <option value="name">Nombre</option>
        <option value="value">Valor</option>
      </select>
      <select class="toolbar__select" v-model="dir" title="Dirección">
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select>
    </div>
    <div class="toolbar__right">
      <button class="toolbar__square" title="Borrar filtros" @click="clearFilters">⟲</button>
      <div class="toolbar__sum">
        Σ <span class="toolbar__sumbox">{{ total }}</span>
      </div>
      <button class="toolbar__btn" :disabled="isMax" @click="$root.$emit('open-add')">+ Agregar</button>
    </div>
  </div>
</template>

<script>
export default {
  data(){ return {
    by: this.$store.state.sort.by,
    dir: this.$store.state.sort.dir
  }},
  computed: {
    total(){ return this.$store.getters.totalSum },
    isMax(){ return this.$store.getters.isMax }
  },
  watch: {
    by(){ this.apply() }, dir(){ this.apply() }
  },
  methods: {
    apply(){ this.$store.dispatch('setSort', { by: this.by, dir: this.dir }) },
    clearFilters(){ this.$store.dispatch('clearFilters') }
  }
}
</script>
