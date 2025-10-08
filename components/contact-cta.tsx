import { Button } from "@/components/ui/button"

export function ContactCTA() {
  return (
    <section id="kontak" className="mx-auto max-w-6xl px-4 my-16">
      <div className="rounded-xl border p-6 md:p-8 bg-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl md:text-2xl font-semibold text-pretty">Siap bantu proyek Anda di Jakarta</h3>
          <p className="text-muted-foreground mt-1">
            Kirimkan kebutuhan unit & durasi, kami balas cepat dengan penawaran terbaik.
          </p>
        </div>
        <div className="flex gap-3">
          <Button size="lg" asChild>
            <a href="https://wa.me/6281212345678?text=Halo%2C%20saya%20butuh%20penawaran%20sewa%20scaffolding.">
              WhatsApp Sekarang
            </a>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <a href="mailto:admin@jakartascaffolding.co.id?subject=Penawaran%20Sewa%20Scaffolding">Email Kami</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
