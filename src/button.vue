<!-- Button.vue -->
<template>
  <div>
  <button
    :class="[
      'btn',
      `btn-${type}`,
      `btn-${size}`,
      { 'btn-disabled': disabled }
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <!-- 默认插槽 -->
    <slot>
      按钮
    </slot>
    {{ fn() }}
  </button>
  <input />
  </div>
</template>

<script>
import { defineComponent } from 'vue';

const C = defineComponent({
  name: 'MyButton',
  props: {
    type: {
      type: String,
      default: 'primary'
    },
    size: {
      type: String,
      default: 'medium'
    },
    fn: {
      type: Function,
      default: () => {}
    },
    disabled: Boolean
  },
  emits: ['click'],
  setup(props, { emit }) {
    const handleClick = (event) => {
      if (!props.disabled) {
        emit('click', event);
      }
    };

    return {
      handleClick
    };
  }
});

C.aa = (v) => {
  console.log(v)
}

export default C
</script>

<style scoped>
.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover:not(.btn-disabled) {
  background-color: #0056b3;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover:not(.btn-disabled) {
  background-color: #545b62;
}

.btn-small {
  padding: 4px 8px;
  font-size: 12px;
}

.btn-medium {
  padding: 8px 16px;
  font-size: 14px;
}

.btn-large {
  padding: 12px 24px;
  font-size: 16px;
}

.btn-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
