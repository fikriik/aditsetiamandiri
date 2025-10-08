export function Gallery() {
  const images = [
    "/pemasangan-scaffolding.jpg",
    "/scaffolding-proyek-gedung.jpg",
    "/inspeksi-scaffolding.jpg",
    "/angkutan-scaffolding.jpg",
    "/scaffolding-catwalk.jpg",
    "/scaffolding-di-jakarta.jpg",
  ]

  return (
    <section id="galeri" className="mx-auto max-w-6xl px-4 mt-16">
      <h2 className="text-2xl md:text-3xl font-semibold">Galeri Proyek</h2>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <figure key={i} className="rounded-lg overflow-hidden border">
            <img src={src || "/placeholder.svg"} alt={"Dokumentasi pekerjaan scaffolding"} className="w-full h-auto" />
          </figure>
        ))}
      </div>
    </section>
  )
}
