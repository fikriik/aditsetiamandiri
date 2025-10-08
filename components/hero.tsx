import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 md:pt-20">
      <div className="grid gap-8 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-pretty text-4xl md:text-5xl font-semibold leading-tight">Sewa Scaffolding Jakarta</h1>
          <p className="mt-4 text-muted-foreground">
            Unit lengkap, terawat, dan siap pakai. Harga transparan dengan layanan kirim cepat dan opsi bongkar-pasang
            profesional.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button size="lg" asChild>
              <a
                href="https://wa.me/6281212345678?text=Halo%20Jakarta%20Scaffolding%2C%20saya%20butuh%20penawaran%20sewa."
                aria-label="Dapatkan penawaran via WhatsApp"
              >
                Dapatkan Penawaran
              </a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="#harga">Lihat Harga</a>
            </Button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-md border p-3">
              <div className="font-medium">Kirim Cepat</div>
              <div className="text-muted-foreground">Jakarta & sekitarnya</div>
            </div>
            <div className="rounded-md border p-3">
              <div className="font-medium">Unit Terawat</div>
              <div className="text-muted-foreground">Lolos QC sebelum kirim</div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-2">
          <img
            src="/scaffolding-di-proyek-konstruksi.jpg"
            alt="Ilustrasi scaffolding di proyek konstruksi"
            className="h-auto w-full rounded-md"
          />
        </div>
      </div>
    </section>
  )
}
