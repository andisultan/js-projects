
<script setup lang="ts">
import { computed } from 'vue';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger';

type ButtonSize = 'sm' | 'md' | 'lg';

interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  block?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  block: false,
});

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 cursor-pointer',
  'font-medium rounded-lg transition-colors',
  'focus-visible:outline-2 focus-visible:outline-offset-2',
  'disabled:pointer-events-none disabled:opacity-50',
  {
    'bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600':
      props.variant === 'primary',

    'bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:outline-gray-500':
      props.variant === 'secondary',

    'border border-gray-300 text-gray-700 hover:bg-gray-100 focus-visible:outline-gray-500':
      props.variant === 'outline',

    'text-gray-700 hover:bg-gray-100 focus-visible:outline-gray-500':
      props.variant === 'ghost',

    'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600':
      props.variant === 'danger',
  },
  {
    'px-3 py-1.5 text-sm': props.size === 'sm',
    'px-4 py-2 text-sm': props.size === 'md',
    'px-5 py-3 text-base': props.size === 'lg',
    'w-full': props.block,
  },
]);
</script>

<template>
  <button
    :class="classes"
    :disabled="disabled || loading"
    :aria-busy="loading"
    v-bind="$attrs"
  >
    <span
      v-if="loading"
      class="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
      aria-hidden="true"
    />

    <slot />
  </button>
</template>
