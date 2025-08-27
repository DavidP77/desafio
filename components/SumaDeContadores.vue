<template>
  <div class="row" style="justify-content:space-between;">
    <div class="col">
      <strong>Total de valores (todos los contadores):</strong>
    </div>
    <div class="col" style="text-align:right; font-variant-numeric: tabular-nums;">
      <span class="counter__value">{{ total }}</span>
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    total(){ return this.$store.getters.totalSum }
  }
}
</script>
