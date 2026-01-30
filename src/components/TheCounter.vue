<template>
  <h2>Counter: {{ counter }}</h2>
</template>

<script>
  import { computed, defineComponent } from "vue";
  import { useStore } from "vuex";

  export default defineComponent({
    setup() {
      const store = useStore();

      // getters pakai computed untuk mengambil nilai counter dari state
      const counter = computed(function () {
        return store.state.counter;
      });

      return {
        counter,
      };
    }
  });
</script>