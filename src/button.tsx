import { defineComponent } from 'vue';

const Button = defineComponent({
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
    disabled: Boolean
  },
  emits: ['click'],
  setup(props, { emit }) {
    const handleClick = (event: MouseEvent) => {
      if (!props.disabled) {
        emit('click', event);
      }
    };

    return () => (
      <button
        class={[
          'btn',
          `btn-${props.type}`,
          `btn-${props.size}`,
          { 'btn-disabled': props.disabled }
        ]}
        disabled={props.disabled}
        onClick={handleClick}
      >
        Button
      </button>
    );
  }
});

Button.log = async (value: string, trigger: string) => {
  await new Promise((r) => setTimeout(r, 100))
  console.log(value, trigger)
}

export default Button
