import { routes } from "@/lib/routes/routes";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
  ProgressIndicator,
  ProgressTrack,
  ProgressValue,
} from "@/miz/themes/react";
import { IconArrowLeft, IconCoin, IconTarget, IconUserCheck, IconUsersGroup } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section id="hero" className="section">
        <div className="radius-all-normal align-items-center flex-md-column container flex-row gap-3 overflow-hidden">
          <div className="flex-column order-md-2 w-md-100 align-items-md-center block w-52 gap-6 p-5">
            <div className="d-flex flex-column gap-4">
              <h1 className="txt-size-extra-title font-weight-bold title-text-color txt-align-md-center">
                حمایت از ایده ها،
                <br /> سرمایه گذاری برای آینده
              </h1>
              <p className="txt-size-title text-color txt-align-md-center">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و
                کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده،
                شناخت فراوان جامعه و متخصصان را می طلبد.
              </p>
            </div>
            <Link href={routes.landing.investments.root}>
              <Button className="radius-all-full">
                <span>مشاهده طرح ها</span>
                <IconArrowLeft />
              </Button>
            </Link>
          </div>
          <Image
            className="w-md-100 w-64 object-cover"
            src="/media/images/sarmayeh.png"
            alt="hero image"
            width={640}
            height={480}
          />
        </div>
      </section>
      <section id="informations" className="section">
        <div className="row justify-content-center g-6 container w-100">
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconUsersGroup className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">+125</span>
              <span className="txt-size-normal secondary-text-color">ظرح سرمایه گذاری شده</span>
            </div>
          </div>
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconUserCheck className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">540 نفر</span>
              <span className="txt-size-normal secondary-text-color">سرمایه گذار فعال</span>
            </div>
          </div>
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconCoin className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">18 میلیارد تومان</span>
              <span className="txt-size-normal secondary-text-color">سرمایه گذاری انجام شده</span>
            </div>
          </div>
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconCoin className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">90 طرح</span>
              <span className="txt-size-normal secondary-text-color">طرح‌های موفق</span>
            </div>
          </div>
        </div>
      </section>
      <section id="step" className="section">
        <div className="align-items-center container w-100 gap-10">
          <h2 className="section-title txt-size-mid-title section-title-text-color font-weight-bold">
            شروع سرمایه گذاری، در سه قدم ساده
          </h2>
          <div className="d-flex align-items-center gap-7 flex-lg-column">
            <div className="d-flex flex-column align-items-center gap-2">
              <div className="d-flex flex-column align-items-center justify-content-center shadow-1 gradient-light-primary aspect-ratio-1x1 radius-all-full p-4">
                <Image width={70} height={70} alt="icon" src="/media/images/user-plus-2 1.svg" />
              </div>
              <span className="txt-size-title title-text-color">ثبت نام</span>
              <span className="txt-size-normal secondary-text-color">ایجاد حساب کاربری در سامانه</span>
            </div>
            <Image className="d-lg-none" width={214} height={15} alt="arrow" src="/media/images/Vector 1.svg" />
            <Image className="d-none d-lg-inline-block" width={32} height={160} alt="arrow" src="/media/images/Vector 1 horizontal.svg" />
            <div className="d-flex flex-column align-items-center gap-2">
              <div className="d-flex flex-column align-items-center justify-content-center shadow-1 gradient-light-primary aspect-ratio-1x1 radius-all-full p-4">
                <Image width={70} height={70} alt="icon" src="/media/images/file-search-2 1.svg" />
              </div>
              <span className="txt-size-title title-text-color">انتخاب طرح</span>
              <span className="txt-size-normal secondary-text-color">بررسی فرصت ها و انتخاب طرح مناسب</span>
            </div>
            <Image className="d-lg-none" width={214} height={15} alt="arrow" src="/media/images/Vector 1.svg" />
            <Image className="d-none d-lg-inline-block" width={32} height={160} alt="arrow" src="/media/images/Vector 1 horizontal.svg" />
            <div className="d-flex flex-column align-items-center gap-2">
              <div className="d-flex flex-column align-items-center justify-content-center shadow-1 gradient-light-primary aspect-ratio-1x1 radius-all-full p-4">
                <Image width={70} height={70} alt="icon" src="/media/images/chart-line (1) 1.svg" />
              </div>
              <span className="txt-size-title title-text-color">سرمایه گذاری</span>
              <span className="txt-size-normal secondary-text-color">تعیین تعداد سهم و مبلغ و شروع سرمایه گذاری</span>
            </div>
          </div>
        </div>
      </section>
      <section id="capital-raising" className="section">
        <div className="align-items-center container w-100 gap-4">
          <h2 className="section-title txt-size-mid-title section-title-text-color font-weight-bold">
            فراخوان‌های جذب سرمایه
          </h2>
          <div className="d-grid grid-3 grid-lg-2 grid-md-1 gap-6">
            <Card className="flex-column radius-all-large shadow-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Image
                  className="aspect-ratio-2x1 radius-all-normal w-100 object-cover"
                  alt="card image"
                  src="/media/images/images (1) 2.png"
                  width={371}
                  height={188}
                />
                <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant="disabled">
                  <IconTarget size={16} />
                  <span>وضعیت طرح</span>
                </Badge>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح</CardTitle>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ .لورم ایپسوم متن ساختگی با تولید سادگی
                    نامفهوم از صنعت چاپ
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-primary-light-color radius-all-large w-100 p-4">
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">50/000/000/000 تومان</span>
                  </div>
                  <div className="divider bw-1 border-color border-style-solid h-100"></div>
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">50/000/000/000 تومان</span>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-space-between radius-all-large w-100 p-4">
                  <div className="p-1">
                    <span className="txt-size-subtitle text-color">
                      حداقل / حداکثر سرمایه گذاری:
                      <br /> 10/000/000 - 50/000/000 تومان
                    </span>
                  </div>
                  <div className="d-flex flex-column">
                    <div className="d-flex align-items-center gap-2">
                      <span className="txt-size-normal text-color">124</span>
                      <IconUsersGroup size={20} />
                    </div>
                    <span className="txt-size-subtitle text-color">سرمایه گذار</span>
                  </div>
                </div>
                <Progress className="d-flex gap-2 px-1" value={65} max={100}>
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                  <ProgressValue className="text-color txt-size-normal font-weight-medium" />
                </Progress>
                <Link href={routes.landing.investments.details("test")} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="flex-column radius-all-large shadow-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Image
                  className="aspect-ratio-2x1 radius-all-normal w-100 object-cover"
                  alt="card image"
                  src="/media/images/images (1) 2.png"
                  width={371}
                  height={188}
                />
                <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant="disabled">
                  <IconTarget size={16} />
                  <span>وضعیت طرح</span>
                </Badge>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح</CardTitle>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ .لورم ایپسوم متن ساختگی با تولید سادگی
                    نامفهوم از صنعت چاپ
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-primary-light-color radius-all-large w-100 p-4">
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">50/000/000/000 تومان</span>
                  </div>
                  <div className="divider bw-1 border-color border-style-solid h-100"></div>
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">50/000/000/000 تومان</span>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-space-between radius-all-large w-100 p-4">
                  <div className="p-1">
                    <span className="txt-size-subtitle text-color">
                      حداقل / حداکثر سرمایه گذاری:
                      <br /> 10/000/000 - 50/000/000 تومان
                    </span>
                  </div>
                  <div className="d-flex flex-column">
                    <div className="d-flex align-items-center gap-2">
                      <span className="txt-size-normal text-color">124</span>
                      <IconUsersGroup size={20} />
                    </div>
                    <span className="txt-size-subtitle text-color">سرمایه گذار</span>
                  </div>
                </div>
                <Progress className="d-flex gap-2 px-1" value={65} max={100}>
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                  <ProgressValue className="text-color txt-size-normal font-weight-medium" />
                </Progress>
                <Link href={routes.landing.investments.details("test")} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="flex-column radius-all-large shadow-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Image
                  className="aspect-ratio-2x1 radius-all-normal w-100 object-cover"
                  alt="card image"
                  src="/media/images/images (1) 2.png"
                  width={371}
                  height={188}
                />
                <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant="disabled">
                  <IconTarget size={16} />
                  <span>وضعیت طرح</span>
                </Badge>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح</CardTitle>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ .لورم ایپسوم متن ساختگی با تولید سادگی
                    نامفهوم از صنعت چاپ
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-primary-light-color radius-all-large w-100 p-4">
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">50/000/000/000 تومان</span>
                  </div>
                  <div className="divider bw-1 border-color border-style-solid h-100"></div>
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">50/000/000/000 تومان</span>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-space-between radius-all-large w-100 p-4">
                  <div className="p-1">
                    <span className="txt-size-subtitle text-color">
                      حداقل / حداکثر سرمایه گذاری:
                      <br /> 10/000/000 - 50/000/000 تومان
                    </span>
                  </div>
                  <div className="d-flex flex-column">
                    <div className="d-flex align-items-center gap-2">
                      <span className="txt-size-normal text-color">124</span>
                      <IconUsersGroup size={20} />
                    </div>
                    <span className="txt-size-subtitle text-color">سرمایه گذار</span>
                  </div>
                </div>
                <Progress className="d-flex gap-2 px-1" value={65} max={100}>
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                  <ProgressValue className="text-color txt-size-normal font-weight-medium" />
                </Progress>
                <Link href={routes.landing.investments.details("test")} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
          <Link href={routes.landing.investments.root}>
            <Button variant="ghost">
              <span>مشاهده همه</span>
              <IconArrowLeft />
            </Button>
          </Link>
        </div>
      </section>
      <section id="successful-projects" className="section">
        <div className="align-items-center container w-100 gap-4">
          <h2 className="section-title txt-size-mid-title section-title-text-color font-weight-bold">طرح های موفق</h2>
          <div className="d-grid grid-3 grid-lg-2 grid-md-1 gap-6">
            <Card className="flex-column shadow-1 radius-all-normal border-color border-style-solid bw-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Image
                  className="aspect-ratio-2x1 radius-all-normal w-100 object-cover"
                  alt="card image"
                  src="/media/images/images (1) 2.png"
                  width={371}
                  height={188}
                />
                <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant="success">
                  <IconTarget size={16} />
                  <span>موفق</span>
                </Badge>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح موفق</CardTitle>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ .لورم ایپسوم متن ساختگی با تولید سادگی
                    نامفهوم از صنعت چاپ
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-success-regular-color radius-all-normal w-100 p-4">
                  <span className="on-primary-color txt-size-subtitle">مبلغ جذب شده:</span>
                  <span className="on-primary-color txt-size-subtitle">25/000/000/0000 تومان</span>
                </div>
                <Link href={routes.landing.investments.details("test")} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="flex-column shadow-1 radius-all-normal border-color border-style-solid bw-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Image
                  className="aspect-ratio-2x1 radius-all-normal w-100 object-cover"
                  alt="card image"
                  src="/media/images/images (1) 2.png"
                  width={371}
                  height={188}
                />
                <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant="success">
                  <IconTarget size={16} />
                  <span>موفق</span>
                </Badge>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح موفق</CardTitle>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ .لورم ایپسوم متن ساختگی با تولید سادگی
                    نامفهوم از صنعت چاپ
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-success-regular-color radius-all-normal w-100 p-4">
                  <span className="on-primary-color txt-size-subtitle">مبلغ جذب شده:</span>
                  <span className="on-primary-color txt-size-subtitle">25/000/000/0000 تومان</span>
                </div>
                <Link href={routes.landing.investments.details("test")} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="flex-column shadow-1 radius-all-normal border-color border-style-solid bw-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Image
                  className="aspect-ratio-2x1 radius-all-normal w-100 object-cover"
                  alt="card image"
                  src="/media/images/images (1) 2.png"
                  width={371}
                  height={188}
                />
                <Badge className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8" variant="success">
                  <IconTarget size={16} />
                  <span>موفق</span>
                </Badge>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح موفق</CardTitle>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ .لورم ایپسوم متن ساختگی با تولید سادگی
                    نامفهوم از صنعت چاپ
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-success-regular-color radius-all-normal w-100 p-4">
                  <span className="on-primary-color txt-size-subtitle">مبلغ جذب شده:</span>
                  <span className="on-primary-color txt-size-subtitle">25/000/000/0000 تومان</span>
                </div>
                <Link href={routes.landing.investments.details("test")} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
          <Link href={routes.landing.investments.root}>
            <Button variant="ghost">
              <span>مشاهده همه</span>
              <IconArrowLeft />
            </Button>
          </Link>
        </div>
      </section>
      <section id="about-us" className="section bg-surface-color">
        <div className="align-items-center container w-100 flex-row flex-lg-column gap-6">
          <div className="d-flex align-items-center order-lg-2">
            {/* <div className="flex-column block w-67 gap-6"> */}
            <div className="flex-column txt-align-justify align-items-lg-center block w-85 w-lg-100 gap-6">
              <h2 className="section-title-secondary txt-size-high-title section-title-text-color font-weight-bold">
                درباره ما
              </h2>
              <p className="text-color txt-size-title">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و
                کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده،
                شناخت فراوان جامعه و متخصصان را می طلبد.
              </p>
              <Link href={routes.landing.root}>
                <Button className="radius-all-full w-100">
                  <span>بیشتر بدانید</span>
                  <IconArrowLeft />
                </Button>
              </Link>
            </div>
          </div>
          <Image
            className="w-md-100 w-64 object-cover radius-all-medium object-cover order-lg-1"
            width={520}
            height={431}
            alt="about-us"
            src="/media/images/images (2) 2.png"
          />
        </div>
      </section>
      <section id="faq" className="section">
        <div className="container w-100 gap-6">
          <div className="align-items-center flex-column block w-100 gap-3">
            <h2 className="section-title txt-size-mid-title section-title-text-color font-weight-bold">
              سوالات متداول
            </h2>
            <p className="text-color txt-size-title font-weight-semi-bold">
              پاسخ پرسش‌های رایج شما درباره سرمایه‌گذاری و نحوه مشارکت در طرح‌ها
            </p>
          </div>
          <Accordion>
            <AccordionItem value="item-1">
              <AccordionTrigger>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است؟</AccordionTrigger>

              <AccordionContent>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است؟</AccordionTrigger>

              <AccordionContent>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است؟</AccordionTrigger>

              <AccordionContent>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است؟</AccordionTrigger>

              <AccordionContent>
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
                متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
}
