<template>
  <div class="alert" :class="`alert--${variant}`" role="alert">
    <p v-if="title" class="alert__title">{{ title }}</p>
    <p class="alert__message">{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    required: true,
  },
  variant: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'warning', 'danger'].includes(value),
  },
  title: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.alert {
  display: grid;
  gap: 2px;
  padding: 12px 16px;
  border: 1px solid;
  border-radius: 6px;
  font-size: 14px;
  animation: alert-in 0.25s ease both;
}

@keyframes alert-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

.alert__title {
  margin: 0;
  font-weight: 600;
}

.alert__message {
  margin: 0;
}

.alert--info {
  background: #e3f2fd;
  border-color: #bbdefb;
  color: #1565c0;
}

.alert--warning {
  background: #fff8e1;
  border-color: #ffecb3;
  color: #ef6c00;
}

.alert--danger {
  background: #ffebee;
  border-color: #ffcdd2;
  color: #c62828;
}

@media (prefers-reduced-motion: reduce) {
  .alert {
    animation: none;
  }
}
</style>
