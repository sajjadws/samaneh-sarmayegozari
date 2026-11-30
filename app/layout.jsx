import "/public/css/miz.min.css";
import "/public/css/style.min.css";
import "./globals.css";
import MainLayout from "@/components/layouts/main-layout";

export default function HomeLayout({ children }) {
  return (
    <html lang="fa-IR" dir="rtl">
      <body className="font-primary">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
