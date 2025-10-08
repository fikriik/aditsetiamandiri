"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const nav = [
    { href: "#layanan", label: "Layanan" },
    { href: "#harga", label: "Harga" },
    { href: "#galeri", label: "Galeri" },
    { href: "#area", label: "Area" },
    { href: "#kontak", label: "Kontak" },
  ]

  return (
    <header className="w-full border-b bg-background sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          <span className="sr-only">{"Beranda"}</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-6 w-6 rounded-md bg-primary" aria-hidden />
            <span>ADIT SETIA MANDIRI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm hover:text-primary transition-colors">
              {n.label}
            </a>
          ))}
          <Button asChild>
            <a
              href="https://wa.me/6281212345678?text=Halo%20Jakarta%20Scaffolding%2C%20saya%20ingin%20sewa%20scaffolding."
              aria-label="Hubungi via WhatsApp"
            >
              Hubungi Kami
            </a>
          </Button>
        </nav>

        <button
          className="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu"
          aria-expanded={open}
        >
          <span className="h-4 w-4 bg-foreground/80" />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-3">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="py-1" onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <Button asChild className={cn("w-full")}>
              <a
                href="https://wa.me/6281212345678?text=Halo%20Jakarta%20Scaffolding%2C%20saya%20ingin%20sewa%20scaffolding."
                aria-label="Hubungi via WhatsApp"
              >
                Hubungi Kami
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
