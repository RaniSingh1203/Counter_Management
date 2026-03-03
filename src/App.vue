<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <nav>
      <h3>Counter Management</h3>
      <div class="nav-links">
        <RouterLink to="/">Dashboard</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </div>
    </nav>
    <RouterView />
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

nav {
  display: flex;
  align-items: center;
  justify-content: space-between; 
  padding: 16px 40px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border-radius: 14px;
  margin: 20px auto;
  width: 100%;
  box-shadow: 0 8px 24px rgba(46, 125, 50, 0.2);
}

nav h3 {
  color: #1b5e20;
  font-size: 1.5rem;
  font-weight: 700;
}

.nav-links {
  display: flex;
  gap: 20px; 
}

.nav-links a {
  text-decoration: none;
  font-weight: 600;
  color: #2e7d32;
  padding: 8px 14px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.nav-links a:hover {
  background: linear-gradient(135deg, #66bb6a, #43a047);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(22, 209, 31, 0.4);
}

.router-link-active {
  background: #2e7d323c;
  color: white;
}

main,
.router-view,
RouterView {
  padding: 30px;
  margin: 20px auto;
  width: 90%;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
 
}
</style>
