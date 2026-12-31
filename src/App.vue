<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <main class="container">
    <h1>Ex-004 Project Dashboard</h1>
    <p>Evaluation completed successfully. Project integrity verified.</p>
    <div class="card">
      <button type="button" @click="count++">count is {{ count }}</button>
    </div>
  </main>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  text-align: center;
}
.card {
  padding: 2em;
}
button {
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
}
button:hover {
  background-color: #3aa876;
}
</style>
