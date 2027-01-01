import type { Metadata } from "next"
import localFont from "next/font/local"
import { profile } from "./content"
import "./globals.css"

const geist = localFont({ src: "../public/fonts/geist-latin.woff2", weight: "100 900", variable: "--sans" })
const mono = localFont({ src: "../public/fonts/geist-mono-latin.woff2", weight: "100 900", variable: "--mono" })

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.headline.join(" ")}`,
  description: profile.aim,
  authors: [{ name: profile.name }]
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${geist.variable} ${mono.variable}`}>
    <body>{children}</body>
  </html>
}

