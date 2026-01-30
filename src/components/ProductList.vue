<template>
  <div class="product-list-container">
    <div class="product-list-card">
      <h2 class="title">Product List</h2>
      
      <div class="products-horizontal">
        <div v-for="product in products" :key="product.id" class="product-item">
          <span class="product-label">**{{ product.name }}**</span>
          <span class="product-price">${{ product.price }}</span>
        </div>
      </div>
      
      <button class="btn-reduce-price" @click="reduceAllPrices">
        Reduce Price
      </button>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';

export default {
  name: 'ProductList',
  
  computed: {
    ...mapState(['products'])
  },
  
  methods: {
    ...mapActions(['reducePrice']),
    
    reduceAllPrices() {
      // Reduce price by $2 for all products
      this.products.forEach(product => {
        this.reducePrice(product.id);
      });
    }
  }
};
</script>

<style scoped>
.product-list-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  padding: 40px 20px;
}

.product-list-card {
  background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
  border-radius: 12px;
  padding: 30px 40px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  max-width: 600px;
  width: 100%;
}

.title {
  margin: 0 0 25px 0;
  color: #2c3e50;
  font-size: 22px;
  font-weight: 600;
}

.products-horizontal {
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
  flex-wrap: wrap;
}

.product-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.product-label {
  font-size: 14px;
  color: #2c3e50;
  font-weight: 500;
}

.product-price {
  font-size: 18px;
  color: #d63031;
  font-weight: 700;
}

.btn-reduce-price {
  padding: 10px 25px;
  border: 2px solid #0984e3;
  border-radius: 6px;
  background-color: white;
  color: #0984e3;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn-reduce-price:hover {
  background-color: #0984e3;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-reduce-price:active {
  transform: translateY(0);
}

/* Responsive Design */
@media (max-width: 768px) {
  .product-list-card {
    padding: 20px;
  }
  
  .products-horizontal {
    flex-direction: column;
    gap: 15px;
  }
  
  .title {
    font-size: 20px;
    text-align: center;
  }
}
</style>