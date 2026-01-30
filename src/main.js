import './assets/main.css'

// Vuex Store
// import { createStore } from 'vuex'
import store from './store/store.js'

import { createApp } from 'vue'
import App from './App.vue'

// Initialize Vuex Store
// const store = createStore({
//   state() {
//     return {
//       counter: 0,
//     }
//   },
//   mutations: {
//     increment(state) {
//       state.counter++
//     },
//     decrement(state) {
//       state.counter--
//     },
//   },
//   actions: {
//     increment(context) {
//       context.commit('increment')
//     },
//     decrement(context) {
//       context.commit('decrement')
//     },
//   },
//   getters: {
//     counter(state) {
//       return state.counter
//     },
//   },
// })

const app = createApp(App)

// Use vuex store
app.use(store)
app.mount('#app')