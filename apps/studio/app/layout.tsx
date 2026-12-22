import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "FHAM AI Video Studio", description: "AI-powered short-form video production for FHAM English." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
