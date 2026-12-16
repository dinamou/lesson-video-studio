import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Lesson Video Studio", description: "Create narrated, animated learning videos." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
