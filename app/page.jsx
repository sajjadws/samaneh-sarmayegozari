import Link from "next/link";
import { Button } from "@/miz/themes/react";

export default function HomePage() {
  return (
    <div>
      <Button>
        <Link href={"/admin/login"}>لاگین ادمین</Link>
      </Button>
      <Button>
        <Link href={"/admin/dashboard"}>داشبورد ادمین</Link>
      </Button>
      <Button>
        <Link href={"/user/dashboard"}>داشبورد کاربر</Link>
      </Button>
    </div>
  );
}
