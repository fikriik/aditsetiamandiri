export function Coverage() {
  const areas = [
    "Jakarta Pusat",
    "Jakarta Barat",
    "Jakarta Timur",
    "Jakarta Selatan",
    "Jakarta Utara",
    "Bodetabek (by request)",
  ]
  return (
    <section id="area" className="mx-auto max-w-6xl px-4 mt-16">
      <div className="rounded-lg border p-6 bg-secondary">
        <h2 className="text-2xl md:text-3xl font-semibold">Area Layanan</h2>
        <p className="text-muted-foreground mt-2">
          Kami melayani pengiriman cepat ke seluruh wilayah Jakarta. Untuk area di luar Jakarta, hubungi kami untuk
          ketersediaan.
        </p>
        <ul className="mt-4 grid gap-2 md:grid-cols-3">
          {areas.map((a) => (
            <li key={a} className="text-sm">
              {"• "}
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
