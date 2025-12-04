<template>
  <div class="about">
    <h1>About Us</h1>
    <p>This is the About page of our Vue 3 application.</p>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'About',
});
</script>

<style scoped>
.about {
  padding: 20px;
}
</style>