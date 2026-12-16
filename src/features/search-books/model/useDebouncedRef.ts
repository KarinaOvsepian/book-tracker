import { onUnmounted, shallowRef, toValue, watch } from 'vue';
import type { MaybeRefOrGetter, Ref } from 'vue';

import { SEARCH_DEBOUNCE } from './constants';

export function useDebouncedRef<T>(
  source: MaybeRefOrGetter<T>,
  delayMs: number = SEARCH_DEBOUNCE.DEFAULT_DELAY_MS
): Readonly<Ref<T>> {
  const debounced = shallowRef<T>(toValue(source));
  let timerId: ReturnType<typeof setTimeout> | undefined;

  function clearTimer(): void {
    clearTimeout(timerId);
    timerId = undefined;
  }

  watch(
    () => toValue(source),
    (newValue) => {
      clearTimer();
      timerId = setTimeout(() => {
        debounced.value = newValue;
        timerId = undefined;
      }, delayMs);
    }
  );

  onUnmounted(clearTimer);

  return debounced;
}
