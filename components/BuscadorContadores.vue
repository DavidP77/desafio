<template>
  <div class="card">
    <div class="row">
      <strong style="margin-right:8px;">Buscar</strong>
      <input class="input" :value="q" @input="onInput" maxlength="20" placeholder="Nombre..." />
      <span class="helper">Trabaja junto al filtro</span>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    q: {
      get(){ return this.$store.state.search },
      set(v){ this.$store.dispatch('setSearch', v) }
    }
  },
  methods: {
    onInput(e){ this.$store.dispatch('setSearch', e.target.value) }
  }
}
</script>
