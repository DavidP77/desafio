<template>
  <div>
    <div class="topbar">
      <div class="container">
        <Toolbar />
      </div>
    </div>
    <Nuxt />
    <div class="bottombar">
      <div class="container bottombar__content">
        <div class="bottombar__sigma">Σ</div>
        <div class="bottombar__sum">{{ total }}</div>
        <button class="bottombar__btn" :disabled="isMax" @click="$root.$emit('open-add')">+ Agregar</button>
      </div>
    </div>
  </div>
</template>

<script>
import Toolbar from '@/components/Toolbar.vue'
export default {
  components: { Toolbar },
  computed: {
    total(){ return this.$store.getters.totalSum },
    isMax(){ return this.$store.getters.isMax }
  }
}
</script>
