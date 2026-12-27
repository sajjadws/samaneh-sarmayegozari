import "/public/css/miz.min.css";
import "/public/css/style.min.css";
import "./globals.css";
import { Toaster } from "@/miz/themes/react";

export default function HomeLayout({ children }) {
  return (
    <html lang="fa-IR" dir="rtl">
      <body className="font-primary bg-color h-100vh">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
