export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-semibold">Jakarta Scaffolding</div>
          <p className="text-sm text-muted-foreground mt-2">
            Sewa scaffolding tepercaya untuk proyek konstruksi di seluruh Jakarta.
          </p>
        </div>
        <div>
          <div className="font-medium mb-2">Kontak</div>
          <ul className="text-sm text-muted-foreground">
            <li>WhatsApp: 0812-1234-5678</li>
            <li>Email: admin@jakartascaffolding.co.id</li>
            <li>Jam Operasional: 08.00–17.00 WIB</li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Alamat</div>
          <p className="text-sm text-muted-foreground">Jl. Proyek Raya No. 8, Jakarta</p>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground pb-8">
        © {new Date().getFullYear()} Jakarta Scaffolding. Semua hak dilindungi.
      </div>
    </footer>
  )
}
