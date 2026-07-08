import { ref, watch, onUnmounted } from 'vue';

export function useDebouncedRef<T>(initialValue: T, delay = 300) {
  const state = ref<T>(initialValue);
  const debouncedState = ref<T>(initialValue);
  let timeoutId: any = null;

  watch(state, (newValue) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      debouncedState.value = newValue;
    }, delay);
  });

  onUnmounted(() => {
    if (timeoutId) clearTimeout(timeoutId);
  });

  return {
    value: state,
    debouncedValue: debouncedState
  };
}
