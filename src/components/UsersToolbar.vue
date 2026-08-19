<template>
  <div class="toolbar">
    <UiSearchInput
      v-model="search"
      class="toolbar__search"
      placeholder="Search by name or email"
    />
    <UiSegmentedControl v-model="status" :options="STATUS_OPTIONS" aria-label="Filter by status" />
  </div>
</template>

<script setup>
import UiSearchInput from './ui/UiSearchInput.vue'
import UiSegmentedControl from './ui/UiSegmentedControl.vue'

const search = defineModel('search', { type: String, default: '' })
const status = defineModel('status', { type: String, default: 'all' })

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]
</script>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.toolbar__search {
  flex: 1;
  min-width: 220px;
}
</style>
