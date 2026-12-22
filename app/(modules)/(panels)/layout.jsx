import MainLayout from "@/components/layouts/main-layout";
import { Toaster } from "@/miz/themes/react";

export default function HomeLayout({ children }) {
  return (
    <MainLayout>
      {children}
      <Toaster axis="z"/>
    </MainLayout>
  );
}
