"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { profile, labels } from "./content"
import { Mark, Icon } from "./icons"

export function Decode({ children }: { children: string }) {
  const [text, setText] = useState("")
  const timer = useRef(0)
  useEffect(() => () => window.clearInterval(timer.current), [])
  function animate() {
    if (document.documentElement.dataset.motion !== "on") return
    window.clearInterval(timer.current)
    const symbols = "01<>+=#/"
    let frame = 0
    const tick = () => {
      if (++frame >= 10 || document.documentElement.dataset.motion !== "on") {
        window.clearInterval(timer.current)
        setText("")
        return
      }
      const end = Math.floor(children.length * frame / 10)
      setText(Array.from(children, (c, i) => i < end || c === " " ? c : symbols[(frame * 3 + i * 5) % symbols.length]).join(""))
    }
    tick()
    timer.current = window.setInterval(tick, 39)
  }
  return <span className="decode" onPointerEnter={animate}>
    <span style={{ opacity: text ? 0 : 1 }}>{children}</span>
    {text && <span aria-hidden="true">{text}</span>}
  </span>
}

export function Scene({ name, children }: { name: string, children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  return <div className={name} ref={ref} data-playing={visible} onPointerMove={name === "portrait" ? e => {
    if (e.pointerType !== "mouse" || document.documentElement.dataset.motion !== "on") return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) * 1320 / box.width
    const y = (e.clientY - box.top) * 1280 / box.height
    e.currentTarget.style.setProperty("--spot", `translate(${x}px, ${y}px)`)
  } : undefined}>{children}</div>
}

export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { once: true, margin: "0px 0px -4% 0px" })
  return <div ref={ref} className={visible ? "reveal" : ""}>{children}</div>
}

export function Header() {
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)
  const [reduced, setReduced] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)

  function motion(value: boolean) {
    setReduced(value)
    if (value) delete document.documentElement.dataset.intro
    document.documentElement.dataset.motion = value ? "off" : "on"
  }

  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      let setting = null
      try { setting = localStorage.getItem("motion") } catch {}
      motion(setting ? setting === "off" : pref.matches)
    }
    const sections = Array.from(document.querySelectorAll("main > section"))
    function track() {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
      const current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * .35).at(-1)
      setActive(end ? "contact" : current?.id || "home")
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        if (menu.current?.getAttribute("aria-expanded") === "true") menu.current.focus()
      }
    }
    sync()
    track()
    pref.addEventListener("change", sync)
    window.addEventListener("scroll", track, { passive: true })
    window.addEventListener("resize", track)
    window.addEventListener("keydown", escape)
    return () => {
      pref.removeEventListener("change", sync)
      window.removeEventListener("scroll", track)
      window.removeEventListener("resize", track)
      window.removeEventListener("keydown", escape)
    }
  }, [])

  return <header onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
    <div className="wrap nav flex items-center justify-between">
      <a href="#home" className="mark" aria-label={profile.name} onClick={() => setOpen(false)}><Mark /></a>
      <div className="actions flex items-center">
        <button className="motion" aria-label={labels.motion} title={labels.motion} aria-pressed={reduced} onClick={() => {
          motion(!reduced)
          try { localStorage.setItem("motion", reduced ? "on" : "off") } catch {}
        }}>
          {[10,18,12,20,9].map(h => <i key={h} style={{height: h}} />)}
        </button>
        <a className="button resume" href={profile.resume} download={profile.resume.slice(1)}><Icon name="resume" size={17}/><Decode>{labels.resume}</Decode></a>
        <button ref={menu} className="menu" aria-expanded={open} aria-label={labels.menu} aria-controls="nav" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={24}/></button>
      </div>
      <nav id="nav" data-open={open}>
        {profile.navigation.map(label => <a key={label} href={"#" + label.toLowerCase()} aria-current={active === label.toLowerCase() ? "location" : undefined} onClick={() => setOpen(false)}><Decode>{label}</Decode></a>)}
      </nav>
    </div>
  </header>
}

export function CopyEmail() {
  const [message, setMessage] = useState("")
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(""), 2600)
    return () => clearTimeout(timer)
  }, [message])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage(labels.copied)
    } catch {
      const address = document.getElementById("address")
      if (address) window.getSelection()?.selectAllChildren(address)
      setMessage(labels.fallback)
    }
  }
  return <button className="copy" onClick={copy} aria-label={labels.copy} title={labels.copy}>
    <Icon name={message === labels.copied ? "check" : "copy"} />
    <span role="status">{message}</span>
  </button>
}

