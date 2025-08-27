<template>
  <div class="row" style="justify-content:space-between; width:100%;">
    <div class="col">
      <h2 style="margin:0;">Panel</h2>
      <div class="helper">Administra, ordena y filtra tus contadores</div>
    </div>
    <div class="row">
      <button class="btn btn--primary" :disabled="isMax" @click="$root.$emit('open-add')">+ Nuevo</button>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    isMax(){ return this.$store.getters.isMax }
  }
}
</script>
