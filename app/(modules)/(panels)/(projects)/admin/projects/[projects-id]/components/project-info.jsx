import { Badge, Separator } from "@/miz/themes/react";

export default function ProjectInfo() {
  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        اطلاعات طرح
      </h3>
      <div className="d-flex flex-column gap-3">
        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">عنوان طرح:</p>
          <p className="text-color txt-size-subtitle">توسعه نیروگاه خورشیدی</p>
          <Separator />
        </div>

        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">توضیحات/معرفی طرح:</p>
          <p className="text-color txt-size-subtitle">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون
            بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است،
          </p>
          <Separator />
        </div>
        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">متقاضی/ مجری طرح:</p>
          <p className="text-color txt-size-subtitle">شرکت انرژی سبز</p>
          <Separator />
        </div>
        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">وضعیت طرح:</p>
          <Badge variant="information">درحال اجرا</Badge>
          <Separator />
        </div>
        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">وضعیت انتشار:</p>
          <Badge variant="success">تایید شده</Badge>
        </div>
      </div>
    </div>
  );
}
