# Contadores (Nuxt 2 + Vuex)

App para administrar una lista de contadores con orden, filtro, búsqueda y persistencia en `localStorage`/`sessionStorage`.

## Reglas clave
- Máx. 20 contadores. Botones de *agregar* deshabilitados al llegar al tope.
- El valor de cada contador está acotado entre 0 y 20.
- El total del *footer* siempre muestra la suma de **todos** los contadores (sin considerar filtros).
- Preferencias (orden, filtros, búsqueda) se guardan en `sessionStorage`.
- Lista de contadores se guarda en `localStorage`.
- Sin frameworks de estilo.

## Ejecutar
```bash
npm install
npm run dev
# abrir http://localhost:3000
```

## Estructura
- `layouts/default.vue` — Header + Footer (suma total)
- `pages/index.vue` — Home con panel de ordenar/filtrar/buscar + lista
- `components/*` — Componentes solicitados
- `store/index.js` — Vuex (state, getters, mutations, actions)
- `plugins/persist.client.js` — Carga/guarda en storages
- `assets/main.css` — Estilos básicos
