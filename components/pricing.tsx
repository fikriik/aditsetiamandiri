import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const tiers = [
  {
    name: "Harian",
    price: "Rp18.000",
    unit: "/set/hari",
    features: ["Rangka + Bracing", "Kondisi terawat", "Minimal 20 set"],
    popular: false,
  },
  {
    name: "Mingguan",
    price: "Rp95.000",
    unit: "/set/minggu",
    features: ["Diskon 10%", "Dukungan teknis", "Prioritas pengiriman"],
    popular: true,
  },
  {
    name: "Bulanan",
    price: "Rp320.000",
    unit: "/set/bulan",
    features: ["Diskon 15%", "Cocok proyek panjang", "Penjadwalan fleksibel"],
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="harga" className="mx-auto max-w-6xl px-4 mt-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Harga Sewa</h2>
      <p className="text-muted-foreground mt-2">Harga dapat berubah sesuai jumlah unit, durasi, dan lokasi proyek.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <Card key={t.name} className={t.popular ? "border-primary" : ""} aria-label={`Paket ${t.name}`}>
            <CardHeader>
              <CardTitle className="flex items-baseline justify-between">
                <span>{t.name}</span>
                {t.popular && (
                  <span className="text-xs rounded-full bg-primary text-primary-foreground px-2 py-0.5">
                    Paling populer
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold">{t.price}</div>
              <div className="text-sm text-muted-foreground">{t.unit}</div>
              <ul className="mt-4 space-y-2">
                {t.features.map((f) => (
                  <li key={f} className="text-sm">
                    {"• "}
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <a
                  href={`https://wa.me/6281212345678?text=Halo%2C%20saya%20minat%20paket%20${encodeURIComponent(
                    t.name,
                  )}`}
                >
                  Pilih Paket
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
