import { ref, onMounted, onUnmounted } from 'vue'

export function useTyping(words, options = {}) {
  const text = ref('')
  const speed = { type: 75, delete: 40, pause: 2000, ...options }
  let timeout, wi = 0, ci = 0, deleting = false

  function tick() {
    const word = words[wi]
    if (!deleting) {
      text.value = word.slice(0, ++ci)
      if (ci === word.length) {
        deleting = true
        timeout = setTimeout(tick, speed.pause)
        return
      }
    } else {
      text.value = word.slice(0, --ci)
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length }
    }
    timeout = setTimeout(tick, deleting ? speed.delete : speed.type)
  }

  onMounted(() => { timeout = setTimeout(tick, 800) })
  onUnmounted(() => clearTimeout(timeout))

  return { text }
}
