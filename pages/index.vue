<template>
  <div class="container" style="margin-top:12px; margin-bottom:80px;">
    <div class="row" style="gap:12px; margin-bottom:12px;">
      <FiltrarContadores class="col" />
      <BuscadorContadores class="col" />
    </div>

    <transition name="fade" mode="out-in">
      <div v-if="!hasCounters" key="empty" class="card empty">
        <p>No hay contadores. Crea el primero con “+ Agregar”.</p>
        <button class="btn btn--primary" @click="openAdd">Crear contador</button>
      </div>
      <div v-else key="list" class="card card--list">
        <ListadorDeContadores />
      </div>
    </transition>

    <ModalAgregarContador v-if="showAdd" @close="showAdd=false" />
  </div>
</template>

<script>
import FiltrarContadores from '@/components/FiltrarContadores.vue'
import ListadorDeContadores from '@/components/ListadorDeContadores.vue'
import ModalAgregarContador from '@/components/ModalAgregarContador.vue'
import BuscadorContadores from '@/components/BuscadorContadores.vue'

export default {
  components: { FiltrarContadores, ListadorDeContadores, ModalAgregarContador, BuscadorContadores },
  data(){ return { showAdd:false } },
  computed: {
    hasCounters(){ return this.$store.state.counters.length > 0 }
  },
  mounted(){
    this.$root.$on('open-add', () => this.showAdd = true)
  },
  methods: {
    openAdd(){ this.showAdd = true }
  }
}
</script>
