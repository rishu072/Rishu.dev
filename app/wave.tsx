"use client"

import { useEffect, useRef } from "react"
import { useInView } from "framer-motion"

export function Wave() {
  const ref = useRef<HTMLCanvasElement>(null)
  const visible = useInView(ref)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!visible || !canvas || !ctx) return
    const root = document.documentElement
    let frame = 0, last = -40
    const draw = (now: number) => {
      const moving = root.dataset.motion === "on"
      if (moving) frame = requestAnimationFrame(draw)
      if (moving && now - last < 32) return
      last = now
      const t = moving ? now / 1100 : 0
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "#5af2bd"
      for (let i = 0; i < 54; i++) {
        const fade = Math.sin(Math.PI * i / 53)
        for (let j = 0; j < 17; j++) {
          const x = 450 + (i - 26.5) * (14 + j * .17)
          const wave = 28 * Math.sin(i * .14 + t + j * .12) + 16 * Math.cos(i * .24 - t - j * .12)
          const y = 48 + 7 * j + wave
          ctx.globalAlpha = fade * (.23 + j * .042)
          ctx.beginPath()
          ctx.arc(x, y, 1.4 + j * .1, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      draw(0)
    }
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["data-motion"] })
    sync()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [visible])

  return <canvas ref={ref} width="900" height="212" aria-hidden="true" className="wave" />
}
