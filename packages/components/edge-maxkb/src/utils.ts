export function isMouseInElement (element: HTMLElement, e: MouseEvent): boolean {
  const rect = element.getBoundingClientRect()
  return (
    e.clientX >= rect.left
    && e.clientX <= rect.right
    && e.clientY >= rect.top
    && e.clientY <= rect.bottom
  )
}
