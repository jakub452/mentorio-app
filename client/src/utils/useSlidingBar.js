import { useLayoutEffect, useRef } from 'react'

const findItem = (list, el) => [...list.children].find((item) => item.contains(el))

const moveBar = (list, item) => {
  if (!item) {
    list.style.setProperty('--bar-o', 0)
    return
  }
  list.style.setProperty('--bar-x', `${item.offsetLeft}px`)
  list.style.setProperty('--bar-y', `${item.offsetTop}px`)
  list.style.setProperty('--bar-w', `${item.offsetWidth}px`)
  list.style.setProperty('--bar-h', `${item.offsetHeight}px`)
  list.style.setProperty('--bar-o', 1)
}

const moveToActive = (list) => {
  const active = list.querySelector('[aria-current="true"], [aria-current="page"]')
  moveBar(list, active && findItem(list, active))
}

const onEnter = (e) => {
  const item = findItem(e.currentTarget, e.target)
  if (item) moveBar(e.currentTarget, item)
}

const onLeave = (e) => moveToActive(e.currentTarget)

export const barHandlers = {
  onMouseOver: onEnter,
  onFocus: onEnter,
  onMouseLeave: onLeave,
  onBlur: onLeave,
}

export const useSlidingBar = (key) => {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const list = ref.current
    if (!list) return
    const reset = () => moveToActive(list)
    reset()
    const observer = new ResizeObserver(reset)
    observer.observe(list)
    for (const item of list.children) observer.observe(item)
    return () => observer.disconnect()
  }, [key])

  return ref
}
