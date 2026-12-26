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
        <div className="radius-all-medium align-items-center flex-md-column container flex-row gap-3 overflow-hidden">
          <div className="flex-column w-md-100 align-items-md-center block w-52 gap-6 p-5">
            <div className="d-flex flex-column gap-4">
              <h1 className="txt-size-extra-title font-weight-bold title-text-color txt-align-md-center">
                پیوند سرمایه های کوچک مردم با فرصت های بزرگ اقتصادی
              </h1>
              <p className="txt-size-title text-color txt-align-md-center">
                صندوق قرض الحسنه «سرمایه نیکان» با هدف تجمیع سرمایه‌های خرد مردمی و هدایت آن‌ها به سوی فعالیت های
                اقتصادی مولد و ارزش‌آفرین شکل گرفته است. ما با شناسایی، ارزیابی و تأمین مالی کسب‌وکارهای دارای توجیه فنی
                و مالی، زمینه‌ای فراهم می‌کنیم تا افراد با هر مقدار سرمایه بتوانند از فرصت‌های سرمایه‌گذاری با سود بالا
                بهره‌مند شوند و در عین حال، نقشی مؤثر در توسعه کسب‌وکارها، رونق تولید، ایجاد اشتغال و رشد اقتصاد کشور
                ایفا کنند. شفافیت، امانت‌داری، مدیریت حرفه‌ای و کنترل ریسک، اصول بنیادین فعالیت ماست؛ چراکه معتقدیم
                پیوند سرمایه‌های کوچک در کنار یکدیگر می‌تواند منشأ تحولات بزرگ اقتصادی باشد.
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
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">+18</span>
              <span className="txt-size-normal secondary-text-color">ظرح سرمایه گذاری شده</span>
            </div>
          </div>
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconUserCheck className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">+30 نفر</span>
              <span className="txt-size-normal secondary-text-color">سرمایه گذار فعال</span>
            </div>
          </div>
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconCoin className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">+33 میلیارد تومان</span>
              <span className="txt-size-normal secondary-text-color">سرمایه گذاری انجام شده</span>
            </div>
          </div>
          <div className="info align-items-center border-color border-style-solid bw-1 radius-all-medium bg-card-color col-lg-4 col-md-6 col-sm-12 col-3 block gap-6 px-4 py-2">
            <div className="radius-all-full bg-secondary-light-color d-flex p-2">
              <IconCoin className="secondary-color" size={24} stroke={2} />
            </div>
            <div className="d-flex flex-column gap-2">
              <span className="txt-size-mid-title font-weight-semi-bold title-text-color">+%46</span>
              <span className="txt-size-normal secondary-text-color">متوسط سود پرداختی</span>
            </div>
          </div>
        </div>
      </section>
      <section id="step" className="section">
        <div className="align-items-center container w-100 gap-10">
          <h2 className="section-title txt-size-mid-title section-title-text-color font-weight-bold">
            شروع سرمایه گذاری، در سه قدم ساده
          </h2>
          <div className="d-flex align-items-center flex-lg-column gap-7">
            <div className="d-flex flex-column align-items-center gap-2">
              <div className="d-flex flex-column align-items-center justify-content-center shadow-1 gradient-light-primary aspect-ratio-1x1 radius-all-full p-4">
                <Image width={70} height={70} alt="icon" src="/media/images/user-plus-2 1.svg" />
              </div>
              <span className="txt-size-title title-text-color">ثبت نام</span>
              <span className="txt-size-normal secondary-text-color">ایجاد حساب کاربری در سامانه</span>
            </div>
            <Image className="d-lg-none" width={214} height={15} alt="arrow" src="/media/images/Vector 1.svg" />
            <Image
              className="d-none d-lg-inline-block"
              width={32}
              height={160}
              alt="arrow"
              src="/media/images/Vector 1 horizontal.svg"
            />
            <div className="d-flex flex-column align-items-center gap-2">
              <div className="d-flex flex-column align-items-center justify-content-center shadow-1 gradient-light-primary aspect-ratio-1x1 radius-all-full p-4">
                <Image width={70} height={70} alt="icon" src="/media/images/file-search-2 1.svg" />
              </div>
              <span className="txt-size-title title-text-color">انتخاب طرح</span>
              <span className="txt-size-normal secondary-text-color">بررسی فرصت ها و انتخاب طرح مناسب</span>
            </div>
            <Image className="d-lg-none" width={214} height={15} alt="arrow" src="/media/images/Vector 1.svg" />
            <Image
              className="d-none d-lg-inline-block"
              width={32}
              height={160}
              alt="arrow"
              src="/media/images/Vector 1 horizontal.svg"
            />
            <div className="d-flex flex-column align-items-center gap-2">
              <div className="d-flex flex-column align-items-center justify-content-center shadow-1 gradient-light-primary aspect-ratio-1x1 radius-all-full p-4">
                <Image width={70} height={70} alt="icon" src="/media/images/chart-line (1) 1.svg" />
              </div>
              <span className="txt-size-title title-text-color">سرمایه گذاری</span>
              <span className="txt-size-normal secondary-text-color">تعیین مبلغ و شروع سرمایه گذاری</span>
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
        <div className="align-items-center flex-lg-column container w-100 flex-row gap-6">
          <div className="d-flex align-items-center order-lg-2">
            {/* <div className="flex-column block w-67 gap-6"> */}
            <div className="flex-column txt-align-justify align-items-lg-center w-lg-100 block w-85 gap-6">
              <h2 className="section-title-secondary txt-size-high-title section-title-text-color font-weight-bold">
                درباره ما
              </h2>
              <p className="text-color txt-size-title">
                صندوق «سرمایه نیکان» به منظور مشارکت عمومی در تولید از طریق هدایت سرمایه های مردمی به طرح های مولد
                اقتصادی راه اندازی شده است؛ شرکت های متقاضی جذب سرمایه که در فرایند ارزیابی تأیید شوند، طرح آنها جهت
                تأمین مالی منتشر می شود. از سوی دیگر اشخاصی که قصد سرمایه‌گذاری در طرح ها را دارند، پس از بررسی شرایط هر
                طرح می توانند نسبت به سرمایه گذاری در آن اقدام کنند. تأمین مالی با استفاده از سرمایه های خرد، یکی از روش
                های نوین تأمین مالی کسب و کارها شناخته می شود که در سال های اخیر رشد فزاینده ای در کشور داشته است. صدها
                میلیارد سرمایه گذاری خرد مردمی در طی دو سال اخیر بدون حتی یک مورد شکست در بازپرداخت اصل یا سود سرمایه،
                نشان دهنده اعتماد سرمایه گذاران و توان عملیاتی صندوق می باشد.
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
            className="w-md-100 radius-all-medium order-lg-1 object-cover"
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
              <AccordionTrigger>نیکان کیست و چگونه فعالیت می کند؟</AccordionTrigger>
              <AccordionContent>
                صندوق قرض الحسنه سرمایه نیکان ثبت شده در استان کرمان دارای حداقل دو سال سابقه در تأمین مالی شرکت های
                تولیدی و کسب و کارها با استفاده از سرمایه های خرد مردمی می باشد. در این صندوق افراد مختلف می توانند با
                پرداخت مبلغ دلخواه به عضویت صندوق درآیند و از مزایای آن بهره مند شوند. عضویت افراد در صندوق منوط به حضور
                ایشان در یکی از طرح هاست و بعد از خروج سرمایه، عضو صندوق محسوب نمی شوند.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>امنیت سرمایه گذاری در صندوق نیکان چگونه است؟</AccordionTrigger>
              <AccordionContent>
                صندوق نیکان پل ارتباطی میان کسب و کارها و سرمایه گذاران است و به‌ عنوان ارزیاب، تسهیلگر و ناظر طرح عمل
                کرده و ریسک سرمایه‌گذاری را از طریق اقدامات زیر مدیریت می‌کند:
                <ul className="txt-list-type-decimal pis-3">
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">ارزیابی موشکافانه طرح ها:</span> کلیه طرح ها از منظر سابقه فروش،
                    بازار آتی، اعتبار بانکی (چک برگشتی و اقساط معوق)، توانایی فنی و مدیریتی، مجوزات حقوقی و ریسک ها
                    ارزیابی می شوند و تنها در صورت عدم وجود مشکل در هیچ کدام از این موارد، تایید خواهند شد.
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">دریافت چک صیادی معتبر:</span> به منظور دریافت اصل و سود علی
                    الحساب از سرمایه پذیر چک‌های صیادی جداگانه ای دریافت می شود که عدم پرداخت هر کدام از آنها، منجر به
                    چک برگشتی، کاهش رتبه اعتباری بانکی و مسدود شدن حساب های متقاضی می گردد.
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">دریافت تضامین:</span> علاوه بر چک های صیادی، تضامین و تعهدات رسمی
                    متناسب با ریسک سرمایه‌گذاری (مانند ترهین ملک و...) به‌ منظور تضمین اصل سرمایه دریافت می شود.
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">عقد قرارداد رسمی:</span> قرارداد حقوقی شفاف و الزام آور با سرمایه
                    پذیر تنظیم می شود که در آن مبلغ سرمایه گذاری، تاریخ دوره های پرداخت سود، مبلغ سود علی الحساب و کلیه
                    موارد لازم ذکر گردیده و توسط صاحبان امضای مجاز به صورت فیزیکی امضا و مبادله می شود.
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">پایش مستمر:</span> نحوه هزینه کرد سرمایه دریافتی، مدیریت و پیگیری
                    واریزی‌های سود و اصل سرمایه و نیز پیگیری مطالبات سرمایه‌گذاران در صورت تأخیر در پرداخت تحت نظارت و
                    پایش مستمر قرار می گیرد.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>اصل پول و سود در سرمایه گذاری ضمانت می شود؟</AccordionTrigger>
              <AccordionContent>
                اصل سرمایه تضمین می شود اما تضمین سود از منظر شرعی صحیح نیست. لکن با توجه به ارزیابی صندوق نیکان، تنها
                طرح هایی تایید می شوند که توانایی مالی آنها در بازپرداخت اصل و سود پول تایید شده باشد. ضمن آنکه ضمانت
                معتبر جهت تضمین اصل سرمایه در کنار قرارداد حقوقی معتبر، ریسک طرح ها را به حداقل می رساند.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>ارزیابی صندوق نیکان چگونه است؟</AccordionTrigger>
              <AccordionContent>
                تمامی شرکت هایی که جهت جذب سرمایه مراجعه می کنند، قبل از معرفی و انتشار فراخوان آنها به عنوان فرصت
                سرمایه گذاری، بایستی در فرایند ارزیابی طرح تایید شوند که به طور کلی شامل مراحل زیر می باشد:
                <ul className="txt-list-type-decimal pis-3">
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">بررسی کلیات:</span> شامل سوابق فعالیت، اعضای شرکت، مجوزها
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">بررسی فنی:</span> کاربردها و فناوری محصول، فرایند تولید و برنامه
                    عملیاتی طرح
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">بررسی بازار:</span> مشتریان، رقبا، سهم قابل کسب از بازار
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">بررسی مالی:</span> درآمدها، هزینه ها، سود و زیان، اعتبارسنجی،
                    شاخص های مالی
                  </li>
                  <li className="txt-list-type-decimal">
                    <span className="font-weight-bold">بررسی ریسک:</span> ریسک های حقوقی، بازار، نرخ ارز و ...
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>مدل سرمایه‌گذاری در صندوق نیکان چگونه است؟</AccordionTrigger>
              <AccordionContent>
                شرکت های متقاضی جذب سرمایه که در فرایند ارزیابی از منظر سابقه فروش، بازار آتی، اعتبار بانکی (چک برگشتی و
                اقساط معوق)، توانایی فنی و مدیریتی، مجوزات حقوقی و ریسک ها تأیید شوند، طرح آنها جهت تأمین مالی منتشر می
                شود و سرمایه گذاران می توانند پس از بررسی شرایط هر طرح نسبت به سرمایه گذاری در آن اقدام کنند.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>حداقل مقدار سرمایه گذاری چقدر است؟</AccordionTrigger>
              <AccordionContent>
                حداقل میزان مشارکت در طرح ها مبلغ 10 میلیون تومان بوده و با ضریب یک میلیون تومان قابل افزایش است.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger>اصل پول و سود آن چه زمانی پرداخت می شود؟</AccordionTrigger>
              <AccordionContent>
                به طور معمول، بازپرداخت اصل پول در تمامی طرح ها، به صورت یکجا در پایان طرح خواهد بود اما سود آن به صورت
                دوره ای پرداخت می شود. دوره های پرداخت سود بسته به طرح متفاوت است و می تواند ماهانه، دو ماه یکبار و یا
                سه ماه یکبار باشد.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger>تعیین سود در طرح از نظر شرعی اشکال ندارد؟</AccordionTrigger>
              <AccordionContent>
                سود قراردادها به صورت علی الحساب مشخص گردیده و به هیچ عنوان در تعهد به سرمایه گذاران تضمین نمی شود. گرچه
                ممکن است در پایان مدت قرارداد سرمایه گذاری و پس از حسابرسی طرح مبلغی به صورت مازاد پرداخت گردد اما در
                غیر این صورت نیز با توجه به نوع قرارداد منعقد شده و صلح طرفین قرارداد، مشکلی از نظر شرعی وجود نخواهد
                داشت.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9">
              <AccordionTrigger>
                آیا در طول دوره سرمایه گذاری امکان انصراف و پس گرفتن سرمایه‌ وجود دارد؟
              </AccordionTrigger>
              <AccordionContent>
                با توجه به اینکه سرمایه جذب شده در فرایند مصرف سرمایه پذیر قرار می گیرد و ممکن است در دسترس نباشد، امکان
                پس گرفتن فوری وجود ندارد. اما با پیش بینی های انجام شده در قرارداد، امکان پس گرفتن مبلغ سرمایه گذاری در
                صورتی تایید سرمایه پذیر وجود خواهد داشت.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10">
              <AccordionTrigger>آیا سقف مشخصی برای سرمایه گذاری در هر طرح وجود دارد؟</AccordionTrigger>
              <AccordionContent>
                کف مبلغ سرمایه گذاری 10 میلیون تومان بوده و با ضریب یک میلیون تومان افزایش می یابد اما به طور معمول،
                سقفی برای مبلغ سرمایه گذاری در طرح وجود ندارد و یک شخص به تنهایی نیز می تواند کل مبلغ یک طرح را تأمین
                کند.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-11">
              <AccordionTrigger>واریز مبلغ سرمایه گذاری چگونه است؟</AccordionTrigger>
              <AccordionContent>
                {` واریز مبلغ می تواند به صورت آنلاین (که در حال حاضر موقتاً غیرفعال است) یا به صورت بارگذاری فیش واریزی
                صورت گیرد. در صورت بارگذاری فیش واریزی لازم است علاوه بر ورود اطلاعات واریزی اعم از مبلغ، تاریخ، شماره
                حساب و شماره مرجع، رسید واریز نیز به پیوست بارگذاری گردد. در این صورت فرایند سرمایه گذاری در وضعیت "در
                انتظار تایید" قرار می گیرد و ظرف مدت 24 ساعت و پس از بررسی تایید خواهد شد.`}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-12">
              <AccordionTrigger>
                در صورت عدم تکمیل وجه طرح در زمان مشخص شده، به مبالغ واریز شده چگونه عمل می شود؟
              </AccordionTrigger>
              <AccordionContent>
                در صورت تایید سرمایه پذیر، طرح با مجموع مبالغ جمع آوری شده بسته خواهد شد. در غیر اینصورت وجه مورد نظر در
                کیف پول سرمایه گذار شارژ خواهد شد و امکان برداشت آنها فراهم خواهد شد. لازم به ذکر است درخواست‌های برداشت
                وجه از کیف پول، در روز کاری بعد پردازش شده و مبلغ درخواستی به حساب بانکی سرمایه‌گذار واریز می‌شود.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
}
