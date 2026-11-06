// src/features/schema/stores/schema.store.js
import { defineStore } from 'pinia'
import { ref, shallowRef, computed } from 'vue'
import { loadApiSchema } from '../../domain/ghfdb/loadAPISchema'

export const useNewSchemaStore = defineStore('schema', () => {
  // Single source of truth for loading. Derived flags are computed from it.
  const status = ref('idle') // 'idle' | 'loading' | 'ready' | 'error'
  const error = shallowRef(null)

  // shallowRef: the schema is replaced whole, never mutated, so Vue needn't proxy it deeply
  const data = shallowRef(null)
  const version = ref(null)

  // In-flight request, shared by concurrent callers
  let pending = null

  const isLoading = computed(() => status.value === 'loading')
  const isReady = computed(() => status.value === 'ready')

  function load(url) {
    if (status.value === 'ready') return Promise.resolve(data.value)
    if (pending) return pending

    status.value = 'loading'
    error.value = null

    pending = loadApiSchema(url)
      .then((measurement) => {
        data.value = measurement
        status.value = 'ready'
        console.log(data.value)
        return measurement
      })
      .catch((err) => {
        error.value = err
        status.value = 'error'
        console.error('[schema] failed to load API schema:', err)
        return null
      })
      .finally(() => {
        pending = null
      })

    return pending
  }

  return {
    status,
    error,
    data,
    version,
    isLoading,
    isReady,
    load
  }
})
