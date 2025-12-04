<template>
  <div>
    <header>
      <h1>My Application</h1>
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/about">About</router-link>
      </nav>
    </header>
    <main>
      <slot />
    </main>
    <footer>
      <p>&copy; 2023 My Application</p>
    </footer>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'DefaultLayout',
});
</script>

<style scoped>
header {
  background-color: #f5f5f5;
  padding: 1rem;
  text-align: center;
}

nav {
  margin: 1rem 0;
}

nav a {
  margin: 0 1rem;
  text-decoration: none;
  color: #42b983;
}

footer {
  text-align: center;
  padding: 1rem;
  background-color: #f5f5f5;
}
</style>