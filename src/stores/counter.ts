import { defineStore } from 'pinia'

export interface Counter {
  id: number
  name: string
  count: number
  min: number
  max: number
  rackNo: string
}

export const useCounterStore = defineStore('counter', {
  state: () => ({
    counters: [] as Counter[]
  }),

  actions: {
    addCounter(name: string, rackNo: string) {
      this.counters.push({
        id: Date.now(),
        name,
        count: 0,
        min: 0,
        max: 10,
        rackNo
      })
    },

    increment(id: number) {
      const item = this.counters.find(i => i.id === id)
      if (!item || item.count >= item.max) return
      item.count++
    },

    decrement(id: number) {
      const item = this.counters.find(i => i.id === id)
      if (!item || item.count <= item.min) return
      item.count--
    },

    resetCounter(id: number) {
      const item = this.counters.find(i => i.id === id)
      if (!item) return
      item.count = 0
    }
  },

  persist: {
    key: 'counter-store',
    storage: localStorage,
    paths: ['counters'] 
  }
})
