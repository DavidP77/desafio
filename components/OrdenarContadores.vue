<template>
  <div class="card">
    <div class="row">
      <strong style="margin-right:8px;">Ordenar por</strong>
      <select class="select" v-model="by">
        <option value="name">Nombre</option>
        <option value="value">Valor</option>
      </select>
      <select class="select" v-model="dir">
        <option value="asc">Ascendente</option>
        <option value="desc">Descendente</option>
      </select>
      <button class="btn btn--ghost" @click="apply">Aplicar</button>
    </div>
  </div>
</template>

<script>
export default {
  data(){ return { by: this.$store.state.sort.by, dir: this.$store.state.sort.dir } },
  methods: {
    apply(){ this.$store.dispatch('setSort', { by: this.by, dir: this.dir }) }
  }
}
</script>
