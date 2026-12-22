import MainLayout from "@/components/layouts/main-layout";

export default function HomeLayout({ children }) {
  return (
    <>
      <MainLayout>{children}</MainLayout>;
    </>
  );
}
