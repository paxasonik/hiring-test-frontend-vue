<template>
  <div class="search">
    <input
      ref="input"
      v-model="model"
      type="search"
      class="search__field"
      :placeholder="placeholder"
    />
    <button
      v-if="model"
      type="button"
      class="search__clear"
      aria-label="Clear search"
      @click="clear"
    >
      &times;
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const model = defineModel({ type: String, default: '' })

defineProps({
  placeholder: {
    type: String,
    default: 'Search…',
  },
})

const input = ref(null)

function clear() {
  model.value = ''
  input.value?.focus()
}
</script>

<style scoped>
.search {
  position: relative;
  display: flex;
}

.search__field {
  width: 100%;
  padding: 8px 34px 8px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  background: #fff;
  color: #333;
  font-family: inherit;
  font-size: 14px;
}

.search__field::placeholder {
  color: #999;
}

.search__field:focus {
  outline: none;
  border-color: #1976d2;
  box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.15);
}

.search__field::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.search__clear {
  position: absolute;
  top: 50%;
  right: 6px;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #999;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.search__clear:hover {
  background: #f0f0f0;
  color: #555;
}

.search__clear:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 1px;
}
</style>
