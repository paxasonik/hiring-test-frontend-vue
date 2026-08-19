<template>
  <div class="segmented" role="group">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="segmented__item"
      :class="{ 'segmented__item--active': option.value === model }"
      :aria-pressed="option.value === model"
      @click="model = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup>
const model = defineModel({ type: String, required: true })

defineProps({
  options: {
    type: Array,
    required: true,
    validator: (options) =>
      options.every((option) => typeof option.value === 'string' && typeof option.label === 'string'),
  },
})
</script>

<style scoped>
.segmented {
  display: flex;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  background: #fff;
}

.segmented__item {
  padding: 8px 16px;
  border: none;
  background: transparent;
  color: #666;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}

.segmented__item + .segmented__item {
  border-left: 1px solid #e0e0e0;
}

.segmented__item:hover {
  background: #f5f5f5;
}

.segmented__item--active,
.segmented__item--active:hover {
  background: #e3f2fd;
  color: #1976d2;
}

.segmented__item:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: -2px;
}
</style>
