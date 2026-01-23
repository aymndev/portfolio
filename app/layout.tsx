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
    <html lang="en">
      <head>
        {/* Inline script to set data-theme early to avoid flash of incorrect theme */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            try{
              var t = localStorage.getItem('theme');
              if(t) {
                document.documentElement.setAttribute('data-theme', t);
              } else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.documentElement.setAttribute('data-theme','dark');
              } else {
                document.documentElement.setAttribute('data-theme','light');
              }
            }catch(e){}
          })();
        `}} />
      </head>
      <body>
        <header><Navbar/></header>
        {children}
        <footer>my footer</footer>
      </body>
    </html>

  );
}
