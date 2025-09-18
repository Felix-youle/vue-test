import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createApp, h, reactive, ref, watch } from 'vue'

const VueCom = (props) => {
  const containerRef = useRef(null)
  const reactiveRef = useRef(null)

  useEffect(() => {
    if (reactiveRef.current) {
      reactiveRef.current.value = props
    }
  }, [props])

  useEffect(() => {
    let unmount: () => void

    // import('./button.vue').then((module) => {
    import('./input.vue').then((module) => {
      const VueComponent = module.default

      reactiveRef.current = ref(props)

      const app = createApp({
        render() {
          return h(VueComponent, {
            type: reactiveRef.current.value.type,
            vModelValue: reactiveRef.current.value.value,
            onClick: (event) => {
              // reactiveRef.current.value.type = 'primary'
            },
          }, {
            default: () => `按钮${reactiveRef.current.value.count}`
          })
        }
      })

      app.mount(containerRef.current)
      unmount = () => app.unmount()
    })

    return () => {
      unmount?.()
    }
  }, []);

  return (
    <div ref={containerRef} />
  )
}

const App = () => {
  const [vueProps, setVueProps] = useState({
    type: 'secondary',
    count: 1,
    value: 0,
  })

  return (
    <>
      <button onClick={() => {
        setVueProps({ type: vueProps.type === 'secondary' ? 'primary' : 'secondary', count: vueProps.count + 1, value: vueProps.value + 1 })
      }}>click</button>
      <VueCom {...vueProps} />
    </>
  )
}

createRoot(document.querySelector('#app') as Element).render(<App />)
