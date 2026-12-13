import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SplitBill Pro",
  description: "Split utility bills and collect payments with UPI.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
