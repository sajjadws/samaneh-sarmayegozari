import { Badge } from "@/miz/themes/react/badge/badge";
import { Avatar, AvatarImage } from "@/miz/themes/react/avatar/avatar";
import { Button } from "@/miz/themes/react/button/button";
import { IconLogout } from "@tabler/icons-react";
import { useState } from "react";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";
import { cn } from "cn";

export default function InsideCard({ setStep, step }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="profile-card bg-specific-color radius-all-normal d-flex flex-column gap-4 px-6 py-6">
      <div className="d-flex justify-content-space-between bw-1 bb-style-solid border-color align-items-center flex-xl-column-reverse gap-8 px-4 py-6">
        <div className="d-flex flex-column d-xl-grid grid-xl-3 d-md-flex w-md-fit-content w-xl-100 align-items-end gap-2">
          <p className="font-weight-bold txt-align-xl-start txt-size-mid-title primary-color white-space-nowrap title-text-color">
            علی رضایی
          </p>
          <span className="txt-size-title font-weight-bold secondary-text-color txt-align-xl-center">کاربر</span>
          <div className="d-flex align-items-center justify-content-xl-end text-color txt-size-normal gap-2">
            <span className="white-space-nowrap">وضعیت حساب :</span>
            <Badge variant="success">فعال</Badge>
          </div>
        </div>
        <Avatar size="profile" className="shadow-light d-flex align-items-center justify-content-center p-1">
          <AvatarImage src="/media/images/profile.png" alt="profile" className="radius-all-full h-100 w-100" />
        </Avatar>
      </div>
      <div className="d-flex flex-column title-text-color font-weight-semi-bold txt-size-title gap-5 px-6 py-2">
        <div
          onClick={() => setStep(1)}
          className={cn("step p-3 radius-all-normal justify-content-start txt-size-title title-text-color w-100 cursor-pointer", (step == 1) ? "bg-primary-light-color bw-3 border-success-regular-color bis-style-solid" : "")}
        >
          اطلاعات شخصی
        </div>
        <div
          onClick={() => setStep(2)}
          className={cn("step p-3 radius-all-normal justify-content-start txt-size-title title-text-color w-100 cursor-pointer", (step == 2) ? "bg-primary-light-color bw-3 border-success-regular-color bis-style-solid" : "")}
        >
          اطلاعات حساب
        </div>
        <div
          onClick={() => setStep(3)}
          className={cn("step p-3 radius-all-normal justify-content-start txt-size-title title-text-color w-100 cursor-pointer", (step == 3) ? "bg-primary-light-color bw-3 border-success-regular-color bis-style-solid" : "")}
        >
          اطلاعات بانکی
        </div>
        <Button
          onClick={() => setIsOpen(true)}
          className="log-out border-danger radius-all-small d-flex align-items-center danger-regular-color txt-size-title secondary-color mt-2 gap-2 py-2"
        >
          <IconLogout className="txt-size-title" size={35} />
          خروج از حساب کاربری
        </Button>
      </div>
      <DeleteModal isOpen={isOpen} onClose={() => setIsOpen(false)}></DeleteModal>
    </div>
  );
}
