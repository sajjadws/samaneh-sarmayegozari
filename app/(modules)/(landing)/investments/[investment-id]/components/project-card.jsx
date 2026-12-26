import { CardHeader, CardTitle, CardDescription, Card, CardContent } from "@/miz/themes/react/card/card";
import { IconArrowLeft, IconPremiumRights, IconStopwatch, IconUsersGroup, IconWallet } from "@tabler/icons-react";
import {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressValue,
  ProgressLabel,
} from "@/miz/themes/react/progress/progress";
import { Button } from "@/miz/themes/react/button/button";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";

export default function ProjectSection() {
  return (
    <section className="section project-card">
      <Card className="flex-column radius-all-large shadow-1 p-sm-1 w-100 gap-4 p-5">
        <div className="d-grid grid-2 grid-lg-1 position-relative">
          <CardHeader className="position-relative">
            <Image
              className="aspect-ratio-1x1 radius-all-normal d-lg-flex position-relative w-100 object-cover"
              alt="card image"
              src="/media/images/images (1) 2.png"
              width={600}
              height={500}
            />
          </CardHeader>
          <CardContent className="d-flex flex-column justify-content-space-between font-weight-semi-bold gap-md-4 gap-4 py-8">
            <div className="d-flex flex-column gap-6">
              <CardTitle className="txt-size-high-title title-text-color lh-10">طرح توسعه مجموعه مسکونی</CardTitle>
              <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و
                کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده،
                شناخت فراوان جامعه و متخصصان را می طلبد.
              </CardDescription>
            </div>
            <div className="d-flex align-items-center justify-content-space-around radius-all-large flex-md-column p-md-0 align-items-md-start w-100 gap-2 p-4">
              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle">
                  <IconPremiumRights size={20} />
                  <span className="">مبلغ کل:</span>
                </div>
                <span className="txt-size-title text-color">50/000/000/000 تومان</span>
              </div>
              <div className="divider bw-1 border-color border-style-solid h-100"></div>
              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle">
                  <IconWallet size={20} />
                  <span className="">مبلغ مورد نیاز تامین مالی:</span>
                </div>
                <span className="txt-size-title text-color">50/000/000/000 تومان</span>
              </div>
            </div>
            <div className="d-flex align-items-center justify-content-space-around radius-all-large flex-md-column p-md-0 align-items-md-start w-100 gap-2 p-4">
              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle gap-1">
                  <IconUsersGroup size={20} />
                  <span className="">تعداد سرمایه گذاران:</span>
                </div>
                <span className="txt-size-title text-color">142 نفر</span>
              </div>
              <div className="divider bw-1 border-color border-style-solid h-100"></div>
              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle">
                  <IconStopwatch size={20} />
                  <span className="">مدت زمان اجرای طرح:</span>
                </div>
                <span className="txt-size-title text-color">24 ماه</span>
              </div>
            </div>
            <Progress className="d-flex px-1" value={65} max={100}>
              <ProgressLabel className="txt-wrap-nowrap mie-10 secondary-text-color">
                درصد پیشرفت سرمایه :
              </ProgressLabel>
              <ProgressTrack className="">
                <ProgressIndicator />
              </ProgressTrack>
              <ProgressValue className="text-color txt-size-normal font-weight-medium" />
            </Progress>
          </CardContent>
        </div>
        <Link href={routes.landing.investments.new("test")} className="w-100">
          <Button className="w-100">مشارکت در سرمایه گذاری</Button>
        </Link>
      </Card>
    </section>
  );
}
