"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { profile, labels } from "./content"
import { Mark, Icon } from "./icons"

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
        <a className="button resume" href={profile.resume} download={profile.resume.slice(1)}><Icon name="resume" size={17}/>{labels.resume}</a>
        <button ref={menu} className="menu" aria-expanded={open} aria-label={labels.menu} aria-controls="nav" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={24}/></button>
      </div>
      <nav id="nav" data-open={open}>
        {profile.navigation.map(label => <a key={label} href={"#" + label.toLowerCase()} aria-current={active === label.toLowerCase() ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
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

