"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/miz/themes/react";

import { IconPlayerPlay, IconFileDescription, IconFilePlus } from "@tabler/icons-react";

import Image from "next/image";

export default function ProjectMedia({ projectId, project }) {
  const files = project?.files ?? [];

  const projectImages = files
    .filter((file) => file.type === "GALLERY" && file.url)
    .map((file) => ({
      id: file.id,
      src: file.url,
      alt: file.name,
    }));

  const projectMedia = files
    .filter((file) => (file.type === "VIDEO" || file.type === "DOCUMENT") && file.url)
    .map((file) => ({
      id: file.id,
      title: file.name,
      description: file.description || (file.type === "VIDEO" ? "مشاهده ویدیو" : "دریافت فایل"),
      icon: file.type === "VIDEO" ? IconPlayerPlay : IconFileDescription,
      href: file.url,
    }));

  return (
    <section className="section project-media d-grid align-items-center w-100 gap-6" dir="rtl">
      <div className="project-media-content d-flex flex-column w-100 gap-10">
        <h2 className="project-media-title primary-color font-weight-bold txt-size-mid-title">رسانه‌های طرح</h2>

        <div className="project-media-list d-flex flex-column gap-3">
          {projectMedia.map((media) => {
            const Icon = media.icon;

            return (
              <a
                href={media.href}
                key={media.id}
                className="project-media-item d-flex align-items-center justify-content-space-between bg-specific-color bw-1 border-style-solid border-color radius-all-small w-100 gap-3 px-3 py-2"
              >
                <div className="project-media-item-info d-flex align-items-center gap-3">
                  <div className="project-media-icon d-flex align-items-center justify-content-center primary-color bg-information-light-color radius-all-small p-4">
                    <Icon size={30} stroke={1.7} />
                  </div>

                  <div className="project-media-item-text d-flex flex-column gap-1">
                    <span className="project-media-item-title primary-color txt-size-normal font-weight-bold title-text-color">
                      {media.title}
                    </span>

                    <span className="project-media-item-description secondary-text-color txt-size-small">
                      {media.description}
                    </span>
                  </div>
                </div>

                <IconFilePlus size={20} stroke={1.5} className="project-media-download primary-color" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="project-media-slider">
        <Carousel
          opts={{
            loop: true,
            direction: "rtl",
            align: "start",
          }}
          className="project-media-carousel position-relative w-100"
        >
          <CarouselContent className="project-media-carousel-content d-flex aspect-ratio-3x2 m-0 flex-row">
            {projectImages.map((image) => (
              <CarouselItem key={image.id} className="project-media-carousel-item p-0">
                <div className="project-media-image radius-all-normal w-100 overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={500}
                    height={300}
                    unoptimized
                    className="d-block aspect-ratio-3x2 radius-all-normal h-100 w-100 object-contain"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious />

          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
