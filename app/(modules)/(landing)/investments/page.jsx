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
import { BadgeStatus } from "@/components/badge-status";
import { formatNumber } from "@/lib/helpers/format-number";
import { projectStatusOptions } from "@/lib/config/project-status";

export default function ExplorerPage() {
  const [data, setData] = useState([]);

  const calculateProgress = (targetAmount, fundedAmount) => {
    const target = BigInt(targetAmount ?? 0);
    const funded = BigInt(fundedAmount ?? 0);

    if (target <= 0n) return 0;

    const percentage = Number((funded * 10000n) / target) / 100;

    return Math.min(percentage, 100);
  };

  const filteredProjectStatus = Object.fromEntries(
    Object.entries(projectStatusOptions).filter(
      ([status]) => !["DRAFT", "PENDING", "REJECTED", "APPROVED"].includes(status),
    ),
  );

  return (
    <>
      <section className="explorer-banner h-50vh position-relative align-items-center d-flex flex-column justify-content-end w-100 px-0">
        <h1 className="on-primary-color font-weight-bold txt-size-extra-title">فرصت هایی بینظیر برای سرمایه گذاری</h1>
        <Suspense>
          <ProjectsFilters projectStatuses={filteredProjectStatus} setData={setData} />
        </Suspense>
      </section>
      <section>
        <div className="explorer-projects d-grid grid-3 grid-xl-2 grid-md-1 gap-6 px-14 py-20">
          {data.map((project) => (
            <Card key={project.id} className="flex-column radius-all-large shadow-1 gap-4 p-5">
              <CardHeader className="position-relative">
                <Link className="aspect-ratio-2x1 w-100" href={routes.landing.investments.details(project?.id)}>
                  <Image
                    className="radius-all-normal h-100 w-100 object-cover"
                    alt={project?.title}
                    src={project?.files[0]?.url ?? "/"}
                    width={371}
                    height={188}
                  />
                </Link>
                <BadgeStatus
                  className="position-absolute inset-start-0 top-0 mx-5 my-3 opacity-8"
                  icon={<IconTarget size={16} />}
                  options={filteredProjectStatus}
                  status={project.status}
                />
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
                    <span className="txt-size-subtitle text-color">{formatNumber(Number(project?.targetAmount ?? 0n))} تومان</span>
                  </div>
                  <div className="divider bw-1 border-color border-style-solid h-100"></div>
                  <div className="d-flex flex-column">
                    <span className="txt-size-subtitle text-color">مبلغ تامین شده:</span>
                    <span className="txt-size-subtitle text-color">{formatNumber(Number(project?.fundedAmount ?? 0n))} تومان</span>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-space-between radius-all-large w-100 p-4">
                  <div className="p-1">
                    <span className="txt-size-subtitle text-color">
                      حداقل / حداکثر سرمایه گذاری:
                      <br /> {formatNumber(project?.minInvestment)} - {formatNumber(project?.maxInvestment)} تومان
                    </span>
                  </div>
                  <div className="d-flex flex-column">
                    <div className="d-flex align-items-center gap-2">
                      <span className="txt-size-normal text-color">{project?._count?.transactions}</span>
                      <IconUsersGroup size={20} />
                    </div>
                    <span className="txt-size-subtitle text-color">سرمایه گذار</span>
                  </div>
                </div>
                <Progress
                  className="d-flex gap-2 px-1"
                  value={calculateProgress(project?.targetAmount, project?.fundedAmount)}
                  max={100}
                >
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
