"use client";

import ProjectsFilters from "./components/fillters";
import { Suspense, useEffect, useState } from "react";

import {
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
import Image from "next/image";
import { IconArrowLeft, IconTarget, IconUsersGroup } from "@tabler/icons-react";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";
import { getProjectsWithFilter } from "./actions/get-projects";
import { BadgeStatus } from "@/components/badge-status";
import { formatNumber } from "@/lib/helpers/format-number";

export default function ExplorerPage() {
  const [data, setData] = useState([]);

  const projectStatusOptions = {
    DRAFT: { label: "پیش نویس", variant: "disabled" },
    PENDING: { label: "در حال بررسی", variant: "warning" },
    REJECTED: { label: "رد شده", variant: "danger" },
    APPROVED: { label: "تایید شده", variant: "success" },

    IN_PROGRESS: { label: "در حال اجرا", variant: "warning" },
    FUNDRAISING: { label: "در حال جذب سرمایه", variant: "warning" },
    COMPLETED: { label: "به پایان رسیده", variant: "success" },

    UPCOMING: { label: "بزودی", variant: "warning" },
    FUNDRAISING_FAILED: { label: "عدم موفقیت در جمع آوری سرمایه", variant: "danger" },
    SETTLED: { label: "تسویه شده", variant: "success" },
  };

  useEffect(() => {
    const getData = async () => {
      const res = await getProjectsWithFilter("");

      if (res?.ok) {
        setData(res.data);
      }
    };

    getData();
  }, []);
  console.log("data :>> ", data);

  return (
    <>
      <section className="explorer-banner h-50vh position-relative align-items-center d-flex flex-column justify-content-end w-100 px-0">
        <h1 className="on-primary-color font-weight-bold txt-size-extra-title">فرصت هایی بینظیر برای سرمایه گذاری</h1>
        <Suspense>
          <ProjectsFilters />
        </Suspense>
      </section>
      <section>
        <div className="explorer-projects d-grid grid-3 grid-xl-2 grid-md-1 gap-6 px-14 py-20">
          {/* <Card className="flex-column radius-all-large shadow-1 gap-4 p-5">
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
                <Link href={routes.landing.investments.details("test")}>
                  <CardTitle className="txt-size-high-title title-text-color">عنوان طرح</CardTitle>
                </Link>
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
          </Card> */}
          {data.map((project) => (
            <Card key={project.id} className="flex-column radius-all-large shadow-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Link
                  className="aspect-ratio-2x1 w-100"
                  href={routes.landing.investments.details(project?.id)}
                >
                  <Image
                    className="w-100 h-100 radius-all-normal object-cover"
                    alt={project?.title}
                    src={project?.files[0]?.url ?? "/"}
                    width={371}
                    height={188}
                  />
                </Link>
                <BadgeStatus options={projectStatusOptions} status={project.status} />
              </CardHeader>
              <CardContent className="d-flex flex-column gap-4">
                <div className="d-flex flex-column gap-2">
                  <Link className="w-fit-content" href={routes.landing.investments.details(project?.id)}>
                    <CardTitle className="txt-size-high-title title-text-color">{project?.title}</CardTitle>
                  </Link>
                  <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                    {project?.description}
                  </CardDescription>
                </div>
                <div className="d-flex align-items-center justify-content-space-between bg-primary-light-color radius-all-large w-100 p-4">
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ هدف:</span>
                    <span className="txt-size-subtitle text-color">{formatNumber(project?.targetAmount)} تومان</span>
                  </div>
                  <div className="divider bw-1 border-color border-style-solid h-100"></div>
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ تامین شده:</span>
                    <span className="txt-size-subtitle text-color">{formatNumber(project?.fundedAmount)} تومان</span>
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
                <Link href={routes.landing.investments.details(project?.id)} className="w-100">
                  <Button className="w-100">
                    <span>مشاهده جزئیات</span>
                    <IconArrowLeft />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
