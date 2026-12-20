import { Badge } from "@/miz/themes/react/badge/badge";
import { Avatar, AvatarImage } from "@/miz/themes/react/avatar/avatar";
import { Button } from "@/miz/themes/react/button/button";
import { IconLogout } from "@tabler/icons-react";
import { useState } from "react";
import DeleteModal from "@/miz/themes/react/delete-modal/delete-modal";
import PageStep from "./aside-card";
export default function InsideCard({ setStep }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="profile-card bg-specific-color radius-all-normal d-flex flex-column gap-4 px-6 py-6">
      <div className="d-flex justify-content-space-between bw-1 bb-style-solid border-color align-items-center flex-xl-column-reverse gap-8 px-4 py-6">
        <div className="d-flex flex-column align-items-end gap-2">
          <p className="font-weight-bold txt-size-mid-title primary-color white-space-nowrap title-text-color">
            علی رضایی
          </p>
          <span className="txt-size-title font-weight-bold secondary-text-color">کاربر</span>
          <div className="d-flex align-items-center text-color txt-size-normal gap-2">
            <span className="white-space-nowrap">وضعیت حساب :</span>
            <Badge variant="success">فعال</Badge>
          </div>
        </div>
        <Avatar className="shadow-light d-flex align-items-center justify-content-center p-1">
          <AvatarImage src="/media/images/profile.png" alt="profile" className="radius-all-full h-100 w-100" />
        </Avatar>
      </div>
      <div className="d-flex flex-column title-text-color font-weight-semi-bold txt-size-title gap-2 px-6 py-2">
        <Button
          onClick={() => setStep(1)}
          className="step bg-on-primary-color radius-all-small justify-content-start txt-size-title title-text-color w-100"
        >
          اطلاعات شخصی
        </Button>
        <Button
          onClick={() => setStep(2)}
          className="step bg-on-primary-color radius-all-small justify-content-start txt-size-title title-text-color w-100"
        >
          اطلاعات حساب
        </Button>
        <Button
          onClick={() => setStep(3)}
          className="step bg-on-primary-color radius-all-small justify-content-start txt-size-title title-text-color w-100"
        >
          اطلاعات بانکی
        </Button>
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
