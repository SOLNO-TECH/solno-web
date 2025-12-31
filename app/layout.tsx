import "./globals.css"
import Script from "next/script"

export const metadata = {
  metadataBase: new URL('https://solno.com.mx'),
  title: {
    default: "SOLNO | Desarrollo de Software y Soluciones Tecnológicas en México",
    template: "%s | SOLNO - Soluciones Tecnológicas"
  },
  description: "SOLNO ofrece desarrollo de software a medida, aplicaciones web, sistemas empresariales, chatbots y hosting en México. Más de 10+ proyectos exitosos. Transformamos tu negocio con tecnología de vanguardia.",
  keywords: [
    "desarrollo de software",
    "desarrollo web",
    "aplicaciones web",
    "sistemas empresariales",
    "ERP",
    "CRM",
    "chatbots",
    "hosting",
    "desarrollo de software México",
    "desarrollo web Nayarit",
    "desarrollo web Jalisco",
    "software a medida",
    "automatización de procesos",
    "soluciones tecnológicas",
    "desarrollo de aplicaciones",
    "sitios web profesionales",
    "plataformas web",
    "infraestructura cloud",
    "VPS",
    "correos empresariales"
  ],
  authors: [{ name: "SOLNO" }],
  creator: "SOLNO - Soluciones Ahora",
  publisher: "SOLNO",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://solno.com.mx",
    siteName: "SOLNO - Soluciones Tecnológicas",
    title: "SOLNO | Desarrollo de Software y Soluciones Tecnológicas en México",
    description: "Desarrollo de software a medida, aplicaciones web, sistemas empresariales y soluciones tecnológicas en México. Más de 10+ proyectos exitosos.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "SOLNO - Soluciones Tecnológicas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOLNO | Desarrollo de Software y Soluciones Tecnológicas",
    description: "Desarrollo de software a medida, aplicaciones web y sistemas empresariales en México. Transformamos tu negocio con tecnología.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://solno.com.mx",
  },
  verification: {
    // Agregar cuando tengas Google Search Console
    // google: "tu-codigo-de-verificacion",
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  category: "technology",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-solno-dark text-white antialiased">
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
        {children}
      </body>
    </html>
  )
}
