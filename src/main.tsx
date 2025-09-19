import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createApp, h, reactive, ref, watch } from 'vue'

const FUNCTION_TYPE_OPTIONS = [
  // 生命周期钩子（都是函数）
  'beforeCreate',
  'created',
  'beforeMount',
  'mounted',
  'beforeUpdate',
  'updated',
  'beforeUnmount',
  'unmounted',
  'errorCaptured',
  'renderTracked',
  'renderTriggered',
  'activated',
  'deactivated',

  // 组合式API
  'setup',

  // 数据相关（函数或包含函数）
  'data',        // 函数
  'computed',    // 对象，值通常是函数
  'methods',     // 对象，值都是函数
  'watch',       // 对象，值通常是函数

  // 渲染相关
  'render'       // 函数
]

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

    import('./button.vue').then((module) => {
    // import('./input.vue').then((module) => {
      const VueComponent = module.default

      console.log(VueComponent)

      reactiveRef.current = ref(props)

      const app = createApp({
        render() {
          return h(VueComponent, {
            ...reactiveRef.current.value,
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
    fn: () => {
      return ' fn '
    }
  })

  return (
    <>
      <button onClick={() => {
        setVueProps({ ...vueProps, type: vueProps.type === 'secondary' ? 'primary' : 'secondary', count: vueProps.count + 1, value: vueProps.value + 1 })
      }}>click</button>
      <VueCom {...vueProps} />
    </>
  )
}

createRoot(document.querySelector('#app') as Element).render(<App />)
