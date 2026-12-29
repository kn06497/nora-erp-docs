import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'

// Al seleccionar una captura se abre a tamaño completo.
function openImage(source: HTMLImageElement) {
  const dialog = document.createElement('dialog')
  dialog.className = 'zoom'
  const button = document.createElement('button')
  button.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close image' : 'Cerrar imagen')
  const image = document.createElement('img')
  image.src = source.currentSrc || source.src
  image.alt = source.alt
  button.append(image)
  dialog.append(button)
  button.addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => { dialog.remove(); source.focus() })
  document.body.append(dialog)
  dialog.showModal()
}

const zoomable = (target: EventTarget | null) =>
  target instanceof HTMLImageElement && target.closest('.vp-doc') ? target : null

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (typeof document === 'undefined') return
    document.addEventListener('click', (event) => {
      const image = zoomable(event.target)
      if (image) openImage(image)
    })
    document.addEventListener('keydown', (event) => {
      const image = event.key === 'Enter' ? zoomable(event.target) : null
      if (image) openImage(image)
    })
  }
} satisfies Theme
