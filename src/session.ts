import { defineStore } from 'pinia'
import type { AdminRole } from './access'

export const useSession = defineStore('session', {
  state: () => ({ role: null as AdminRole | null }),
})
