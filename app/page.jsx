
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/miz/themes/react/components/modal/page";

import { Button } from "@/miz/themes/react/components/button/page";


export default async function HomePage() {

  // شبیه‌سازی تأخیر دریافت اطلاعات
  // await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <main className="p-10">
      {/* <h1 className="text-2xl font-bold">
        صفحه اصلی
      </h1>

      <p>صفحه با موفقیت بارگذاری شد.</p> */}


              <Dialog>
        <DialogTrigger>
          <Button>Open Dialog</Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Hello World!
            </DialogTitle>

            <DialogDescription>
              This is my first Dialog component.
            </DialogDescription>
          </DialogHeader>

          <p>
            Welcome to my application.
          </p>
        </DialogContent>
      </Dialog>
    </main>
  );
}
