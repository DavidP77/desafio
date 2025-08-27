<template>
  <div>
    <transition-group name="list" tag="div" style="position:relative; min-height: 20px;">
      <div v-for="c in items" :key="c.id" class="counter">
        <div class="counter__name">{{ c.name }}</div>
        <div class="counter__value">{{ c.value }}</div>
        <div class="counter__actions">
          <button class="btn" :disabled="c.value <= 0" @click="dec(c.id)">−</button>
          <button class="btn" :disabled="c.value >= 20" @click="inc(c.id)">+</button>
        </div>
        <div class="counter__actions">
          <button class="btn btn--danger" title="Eliminar" @click="del(c.id)">🗑</button>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script>
export default {
  computed: {
    items(){ return this.$store.getters.filteredAndSorted }
  },
  methods: {
    inc(id){ this.$store.dispatch('increment', id) },
    dec(id){ this.$store.dispatch('decrement', id) },
    del(id){ this.$store.dispatch('removeCounter', id) }
  }
}
</script>
