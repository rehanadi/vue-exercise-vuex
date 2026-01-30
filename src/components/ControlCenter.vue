<template>
  <button @click="inc">Increment</button>
  <button @click="dec">Decrement</button>
</template>

<script>
  import { defineComponent } from "vue";
  import { useStore } from "vuex";

  export default defineComponent({
    setup() {
      const store = useStore();

      // hit langsung mutation bukan action, karena action buat async api call
      const inc = () => {
        store.commit("increment");
      };

      const dec = () => {
        store.commit("decrement");
      };

      return {
        inc,
        dec,
      };
    }
  });
</script>