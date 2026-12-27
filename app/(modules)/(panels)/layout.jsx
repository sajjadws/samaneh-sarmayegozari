import MainLayout from "@/components/layouts/main-layout";
import { AuthProvider } from "@/providers/auth-provider";

export default function HomeLayout({ children }) {
  return (
    <AuthProvider>
      <MainLayout>{children}</MainLayout>
    </AuthProvider>
  );
}
