export default {
  head: {
    title: 'Contadores',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'App de contadores con Nuxt + Vuex' }
    ]
  },
  css: ['@/assets/main.css'],
  plugins: [{ src: '@/plugins/persist.client.js', mode: 'client' }],
  buildModules: [],
  modules: [],
  build: { }
}
