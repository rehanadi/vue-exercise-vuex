import { createStore } from 'vuex';

// State
const state = {
  products: [
    {
      id: 1,
      name: 'Product 1',
      price: 100,
      qty: 0
    },
    {
      id: 2,
      name: 'Product 2',
      price: 200,
      qty: 0
    },
    {
      id: 3,
      name: 'Product 3',
      price: 150,
      qty: 0
    }
  ]
};

// Getters
const getters = {
  totalPrice: (state) => {
    return state.products.reduce((total, product) => {
      return total + (product.price * product.qty);
    }, 0);
  },
  totalQty: (state) => {
    return state.products.reduce((total, product) => {
      return total + product.qty;
    }, 0);
  }
};

// Mutations
const mutations = {
  INCREMENT_QTY(state, productId) {
    const product = state.products.find(p => p.id === productId);
    if (product) {
      product.qty++;
    }
  },
  DECREMENT_QTY(state, productId) {
    const product = state.products.find(p => p.id === productId);
    if (product && product.qty > 0) {
      product.qty--;
    }
  },
  REDUCE_PRICE(state, productId) {
    const product = state.products.find(p => p.id === productId);
    if (product && product.price >= 2) {
      product.price -= 2;
    }
  }
};

// Actions
const actions = {
  incrementQty({ commit }, productId) {
    commit('INCREMENT_QTY', productId);
  },
  decrementQty({ commit }, productId) {
    commit('DECREMENT_QTY', productId);
  },
  reducePrice({ commit }, productId) {
    commit('REDUCE_PRICE', productId);
  }
};

// Create and export store
export default createStore({
  state,
  getters,
  mutations,
  actions
});