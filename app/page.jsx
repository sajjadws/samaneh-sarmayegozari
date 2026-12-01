import Modal, { Dialog, DialogTrigger, DialogContent } from "@/miz/themes/react/modal/modal";

export default async function HomePage() {

  // شبیه‌سازی تأخیر دریافت اطلاعات
  // await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">
        صفحه اصلی
      </h1>

      <p>صفحه با موفقیت بارگذاری شد.</p>
      {/* 
      <Dialog>
        <DialogTrigger>
          <button>باز کردن</button>
        </DialogTrigger>

        <DialogContent
          title="صبا" />


      </Dialog> */}

      <Dialog>
        <DialogTrigger>dvdv</DialogTrigger>
        <DialogContent
          title="ثبت تیکت جدید"
          description="یک کاربر تازه وارد داریم"
        />
      </Dialog>

    </main>
  );
}
