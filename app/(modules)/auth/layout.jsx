import { LoginProvider } from "@/providers/login-provider";
import "/public/css/miz.min.css";
import "/public/css/style.min.css";

export default function HomeLayout({ children }) {
  return <LoginProvider>{children}</LoginProvider>;
}
