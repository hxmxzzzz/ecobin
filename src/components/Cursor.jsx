import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top = `${e.clientY}px`
      }
    }

    const over = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        ringRef.current?.classList.add('cursor-hover')
      }
    }
    const out = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        ringRef.current?.classList.remove('cursor-hover')
      }
    }

    let raf
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.16
      ring.current.y += (pos.current.y - ring.current.y) * 0.16
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`
        ringRef.current.style.top = `${ring.current.y}px`
      }
      raf = requestAnimationFrame(tick)
    }
    tick()

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          '--hover-w': '54px',
        }}
      />
      <style>{`
        .cursor-ring.cursor-hover {
          width: 54px;
          height: 54px;
          border-color: rgba(0,229,255,0.7);
          background: rgba(0,229,255,0.06);
        }
      `}</style>
    </>
  )
}
