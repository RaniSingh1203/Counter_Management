<script setup lang="ts">
</script>

<template>
  <div class="about-page">
    <h1>About This WebApp</h1>
    <br>

    <p>
      Welcome to <strong>Counter Manager</strong>! This app allows you to:
    </p>

    <ul>
      <li>Track counts of items with min/max limits</li>
      <li>Restock alerts when count is low</li>
      <li>Reset counters individually</li>
      <li>Persist your data across sessions</li>
    </ul>

    <p>
      This app is built using <strong>Vue 3</strong> and <strong>Pinia</strong> for state management, 
      with <strong>localStorage</strong> persistence for your counters.
    </p>

    <p>
      It's perfect for inventory management and  tracking small collections!
    </p>
    <br>
    <footer>
      <p>© 2026 Counter Manager. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
.about-page {
  max-width: 100%;
  margin: 40px auto;
  padding: 20px 25px;
  border-radius: 16px;
  background: linear-gradient(145deg, #ffffff, #f1f8f3);
  box-shadow: 0 8px 20px rgba(46, 125, 50, 0.15);
  font-family: 'Segoe UI', sans-serif;
  color: #1b5e20;
}

.about-page h1 {
  font-size: 2rem;
  text-align: center;
  margin-bottom: 20px;
}

.about-page p {
  line-height: 1.6;
  margin-bottom: 15px;
}

.about-page ul {
  margin: 15px 0;
  padding-left: 20px;
}

.about-page li {
  margin-bottom: 8px;
  font-weight: 500;
}

.about-page footer {
  margin-top: 25px;
  text-align: center;
  font-size: 0.9rem;
  color: #388e3c;
}
</style>
