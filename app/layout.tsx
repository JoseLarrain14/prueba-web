import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Biofixion - Cuidamos tu inversión',
  description: 'Asesoría integral y personalizada en gestión de ventas, administración de arriendos y creación de nuevos inversionistas.',
  keywords: 'bienes raíces, inmobiliaria, arriendo, venta, inversión, propiedades, Santiago, Chile',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

