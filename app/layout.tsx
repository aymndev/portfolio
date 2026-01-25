import "./globals.css";
import Navbar from "./components/Navbar";
// (fonts are included via <link> in head)
import Image from "next/image";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // theme is set on the document element by the inline script; components will read it
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Noto+Sans&family=Zalando+Sans+Expanded&display=swap"
          rel="stylesheet"
        />

        {/* Prevent theme flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try{
                  var t = localStorage.getItem('theme');
                  if(t){
                    document.documentElement.setAttribute('data-theme', t);
                  } else if(window.matchMedia('(prefers-color-scheme: dark)').matches){
                    document.documentElement.setAttribute('data-theme','dark');
                  } else {
                    document.documentElement.setAttribute('data-theme','light');
                  }
                }catch(e){}
              })();
            `,
          }}
        />
      </head>

      <body>
        <header>
          <Navbar />
        </header>

        {children}

        <footer>
          <div id="my-logos">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Image src="/instagram.png" alt="Instagram" width={30} height={30} />
            </a>

            <a href="/contact">
              <Image src="/communication.png" alt="Contact" width={30} height={30} />
            </a>

            <a href="/projects">
              <Image src="/social.png" alt="Social" width={30} height={30} />
            </a>

          </div>
          

        </footer>
      </body>
    </html>
  );
}

