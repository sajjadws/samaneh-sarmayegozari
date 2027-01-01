"use client";

import { CardHeader, CardTitle, CardDescription, Card, CardContent } from "@/miz/themes/react/card/card";

import { IconPremiumRights, IconStopwatch, IconUsersGroup, IconWallet } from "@tabler/icons-react";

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
import { getDuration } from "@/lib/helpers/get-duration";
import { formatNumber } from "@/lib/helpers/format-number";

export default function ProjectSection({ projectId, project }) {
  const targetAmount = BigInt(project?.targetAmount ?? 0);
  const fundedAmount = BigInt(project?.fundedAmount ?? 0);

  const remainingAmount =
    targetAmount > fundedAmount
      ? targetAmount - fundedAmount
      : 0n;

  const progress =
    targetAmount > 0n
      ? fundedAmount >= targetAmount
        ? 100
        : fundedAmount <= 0n
          ? 0
          : Number((fundedAmount * 100n + targetAmount / 2n) / targetAmount)
      : 0;

  const featuredImage = project?.files?.find((file) => file.type === "FEATURED_IMAGE")?.url || "/";

  const duration = getDuration(project?.startDate, project?.endDate);

  return (
    <section id="project-card" className="section">
      <Card className="flex-column radius-all-large shadow-1 p-sm-1 w-100 gap-4 p-5">
        <div className="d-grid grid-2 grid-lg-1 gap-4">
          <CardHeader className="position-relative">
            <Image
              className="aspect-ratio-1x1 radius-all-normal d-lg-flex position-relative w-100 object-cover"
              alt={project?.title}
              src={featuredImage}
              width={600}
              height={500}
              unoptimized
            />
          </CardHeader>

          <CardContent className="d-flex flex-column justify-content-space-between font-weight-semi-bold gap-md-4 gap-5 py-8">
            <div className="d-flex flex-column gap-6">
              <CardTitle className="txt-size-high-title title-text-color lh-10">{project?.title}</CardTitle>

              <CardDescription className="txt-size-normal secondary-text-color font-weight-medium">
                {project?.description}
              </CardDescription>
            </div>

            <div className="d-flex align-items-center justify-content-space-between radius-all-large flex-md-column p-md-0 align-items-md-start w-70 gap-2 py-4">
              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle">
                  <IconPremiumRights size={20} />
                  <span>مبلغ کل:</span>
                </div>

                <span className="txt-size-title text-color">{formatNumber(targetAmount)} تومان</span>
              </div>

              <div className="divider bw-1 border-color border-style-solid h-100"></div>

              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle">
                  <IconWallet size={20} />
                  <span>مبلغ مورد نیاز تامین مالی:</span>
                </div>

                <span className="txt-size-title text-color">{formatNumber(remainingAmount)} تومان</span>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-space-between radius-all-large flex-md-column p-md-0 align-items-md-start w-70 gap-2 py-4">
              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle gap-1">
                  <IconUsersGroup size={20} />
                  <span>تعداد سرمایه گذاران:</span>
                </div>

                <span className="txt-size-title text-color">{formatNumber(project?.participationCount ?? 0)} نفر</span>
              </div>

              <div className="divider bw-1 border-color border-style-solid h-100"></div>

              <div className="d-flex flex-column">
                <div className="d-flex align-items-center secondary-text-color txt-size-subtitle">
                  <IconStopwatch size={20} />
                  <span>مدت زمان اجرای طرح:</span>
                </div>

                <span className="txt-size-title text-color">{duration}</span>
              </div>
            </div>

            <Progress className="d-flex px-1" value={progress} max={100}>
              <ProgressLabel className="txt-wrap-nowrap mie-10 secondary-text-color">درصد پیشرفت سرمایه:</ProgressLabel>

              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>

              <ProgressValue className="text-color txt-size-normal font-weight-medium" />
            </Progress>
          </CardContent>
        </div>

        <Link href={routes.landing.investments.new(projectId)} className="w-100">
          <Button className="w-100">مشارکت در سرمایه گذاری</Button>
        </Link>
      </Card>
    </section>
  );
}
