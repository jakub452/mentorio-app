
import styles from './handleError.module.css'
export const handleError = (ref, message) => {
  const el = ref.current
  if (!el) return

  if (message) {
    el.parentElement.querySelector(`.${styles.tip}`)?.remove()
    el.parentElement.style.position ||= 'relative'

    const tip = document.createElement('p')
    tip.className = styles.tip
    tip.textContent = message
    tip.setAttribute('role', 'alert')
    el.insertAdjacentElement('afterend', tip)

    setTimeout(() => tip.remove(), 2000)
    el.addEventListener('input', () => tip.remove(), { once: true })
  }

  if (el.classList.contains(styles.error)) return
  el.classList.add(styles.error)
  setTimeout(() => el.classList.remove(styles.error), 400)
}