export const applyScreenScale = () => {
  const root = document.documentElement
  const screenWidth = 1920
  const screenHeight = 1080
  const currentWidth = window.innerWidth
  const currentHeight = window.innerHeight
  const scale = Math.min(currentWidth / screenWidth, currentHeight / screenHeight)

  root.style.setProperty('--screen-scale', scale.toString())
  root.style.setProperty('--screen-width', `${screenWidth}px`)
  root.style.setProperty('--screen-height', `${screenHeight}px`)
}

export const bindResize = () => {
  window.addEventListener('resize', applyScreenScale)
  applyScreenScale()
}
