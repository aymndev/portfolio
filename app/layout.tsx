import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

export default function RootLayout({
  children,
}:{
  children:React.ReactNode;

}){
  return (
    <html>
      <body>
        <header><Navbar/></header>
        {children}
        <footer>my footer</footer>
      </body>
    </html>

  );
}
