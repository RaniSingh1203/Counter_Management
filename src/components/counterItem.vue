<script setup lang="ts">
import { useCounterStore } from '../stores/counter'
import type { Counter } from '../stores/counter'

const props = defineProps<{
  counter: Counter
}>()

const store = useCounterStore()
</script>

<template>
  <div class="card" :class="{ low: counter.count < 3 }">
  
    <h3>{{ counter.name }}</h3>
    <h5>Rack: {{ counter.rackNo }}</h5>

    <p v-if="counter.count < 3" class="alert">
      ⚠ Restock required
    </p>

   
    <div class="controls">
      <button
        @click="store.decrement(counter.id)"
        :disabled="counter.count <= counter.min"
      >
        −
      </button>

      <span>{{ counter.count }}</span>

      <button
        @click="store.increment(counter.id)"
        :disabled="counter.count >= counter.max"
      >
        +
      </button>
    </div>

   
    <small>
      Min: {{ counter.min }} | Max: {{ counter.max }}
    </small>

   
    <button class="reset" @click="store.resetCounter(counter.id)">
      Reset
    </button>
  </div>
</template>

<style scoped>
.card {
  width: 220px;
  padding: 18px;
  border-radius: 16px;
  background: linear-gradient(145deg, #ffffff, #f1f8f3);
  border: 1px solid #c8e6c9;
  box-shadow: 0 8px 20px rgba(46, 125, 50, 0.15);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 28px rgba(46, 125, 50, 0.25);
}


.card.low {
  background: linear-gradient(145deg, #fff5f5, #ffecec);
  border-color: #e53935;
}


.card h3 {
  margin: 0;
  color: #1b5e20;
  font-size: 1.2rem;
  font-weight: 700;
  text-align: center;
}

.card h5 {
  margin: -6px 0 4px;
  color: #4caf50;
  font-weight: 500;
}


.alert {
  color: #e53935;
  font-size: 0.9rem;
  font-weight: 700;
}

.controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.controls span {
  font-size: 1.6rem;
  font-weight: bold;
  color: #2e7d32;
  min-width: 40px;
  text-align: center;
}


button {
  padding: 6px 14px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #66bb6a, #43a047);
  transition: all 0.25s ease;
}

button:hover {
  background: linear-gradient(135deg, #43a047, #2e7d32);
  transform: scale(1.05);
}

button:disabled {
  background: #c8e6c9;
  cursor: not-allowed;
  transform: none;
}

.reset {
  margin-top: 8px;
  background: #0214da9e;
}

.reset:hover {
  background: #d32f2f;
}

small {
  font-size: 0.8rem;
  color: #388e3c;
}
</style>
