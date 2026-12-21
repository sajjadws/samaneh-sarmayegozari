import { Separator } from "@/miz/themes/react";

export default function Team() {
  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color gap-3 p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        تیم مجری
      </h3>
      <div className="d-flex flex-column gap-3">
        <div className="d-flex flex-column gap-2">
          <div className="d-flex justify-content-space-between align-items-center flex-sm-column">
            <div className="d-flex flex-column flex-sm-row justify-content-sm-space-between w-sm-100 gap-2 p-1">
              <p className="txt-size-normal secondary-text-color">نام و نام خانوادگی :</p>
              <p className="text-color txt-size-subtitle">علی رضایی</p>
            </div>
            <div className="d-flex flex-column flex-sm-row justify-content-sm-space-between w-sm-100 gap-2 p-1">
              <p className="txt-size-normal secondary-text-color">سمت/نقش:</p>
              <p className="text-color txt-size-subtitle">مدیر پروژه</p>
            </div>
          </div>
          <Separator />
        </div>
        <div className="d-flex flex-column gap-2">
          <div className="d-flex justify-content-space-between align-items-center flex-sm-column">
            <div className="d-flex flex-column flex-sm-row justify-content-sm-space-between w-sm-100 gap-2 p-1">
              <p className="txt-size-normal secondary-text-color">نام و نام خانوادگی :</p>
              <p className="text-color txt-size-subtitle">صبا برتر</p>
            </div>
            <div className="d-flex flex-column flex-sm-row justify-content-sm-space-between w-sm-100 gap-2 p-1">
              <p className="txt-size-normal secondary-text-color">سمت/نقش:</p>
              <p className="text-color txt-size-subtitle">کارشناس فنی</p>
            </div>
          </div>
          <Separator />
        </div>
        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">سوابق:</p>
          <p className="text-color txt-size-subtitle">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون
            بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است،
          </p>
        </div>
      </div>
    </div>
  );
}
