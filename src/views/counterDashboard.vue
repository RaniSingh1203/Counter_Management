<script setup lang="ts">
import {ref} from 'vue'
import counterItem from '../components/counterItem.vue'
import {useCounterStore} from '../stores/counter'

const stored = useCounterStore()

const rackNo= ref('')
const name=ref('')
function addCounter() {
  if (!name.value || !rackNo.value) return
  stored.addCounter(name.value, rackNo.value)
  name.value = ''
  rackNo.value = ''
}
</script>

<template>
  <div class="dashboard">
    <h1>Counter Dashboard</h1>
    <input v-model="name" placeholder="Counter name" />
    <input v-model="rackNo" placeholder="Rack number" />
    <button @click="addCounter">Add Counter</button>
    <div class="counter-list">
      <counterItem v-for="c in stored.counters" :key="c.id" :counter="c"/>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  min-height: 100vh;
  padding: 30px;
  background: linear-gradient(
    135deg,
    #e8f5e97e,
    #c8e6c976,
    #a5d6a767
  );
  position: relative;
  overflow: hidden;
}


.dashboard::before,
.dashboard::after {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;

  border-radius: 45%;
  top: -10%;
  left: -70%;
  animation: wave 18s infinite linear;
   pointer-events: none; 
  z-index: 0;
}

.dashboard::after {
  background: rgba(107, 180, 137, 0.2);
  animation-duration: 18s;
}
.dashboard > * {
  position: relative;
  z-index: 1;
}

@keyframes wave {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

h1 {
  color: #1b5e20;
  margin-bottom: 20px;
}


input {
  padding: 10px;
  margin-right: 10px;
  border-radius: 6px;
  border: 1px solid #81c784;
  outline: none;
}

input:focus {
  border-color: #2ecc71;
  box-shadow: 0 0 5px rgba(46, 204, 113, 0.5);
}


button {
  padding: 10px 18px;
  background-color: #2ecc71;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s ease;
}

button:hover {
  background-color: #27ae60;
}


.counter-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 25px;
  position: relative;
  z-index: 1;
}

</style>
