import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Sewa Harian / Proyek",
    desc: "Paket fleksibel sesuai kebutuhan lapangan, tersedia rangka, tangga, catwalk.",
  },
  {
    title: "Bongkar-Pasang",
    desc: "Tim berpengalaman untuk pemasangan aman dan efisien sesuai standar K3.",
  },
  {
    title: "Pengiriman & Pickup",
    desc: "Armada siap kirim cepat ke seluruh wilayah Jakarta & sekitarnya.",
  },
]

export function ServiceCards() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 mt-16">
      <h2 className="text-2xl md:text-3xl font-semibold text-pretty">Layanan Kami</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {services.map((s) => (
          <Card key={s.title} className="bg-card">
            <CardHeader>
              <CardTitle className="text-balance">{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">{s.desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
