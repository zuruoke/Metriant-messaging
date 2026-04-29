import type { Metadata } from "next"
import { DM_Sans, DM_Mono } from "next/font/google"
import "@/app/globals.css"
import { ToastProvider } from "@/components/ui/ToastProvider"

const uiSans = DM_Sans({
  variable: "--font-ui-sans",
  weight: ["400", "500", "700"],
  subsets: ["latin"]
})

const uiMono = DM_Mono({
  variable: "--font-ui-mono",
  weight: ["400", "500"],
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Metriant Mock",
  description: "Metriant onboarding and pipeline mock"
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${uiSans.variable} ${uiMono.variable} antialiased`}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  )
}
