"use client";

import { Button, Field, FieldError, FieldLabel, Input } from "@/miz/themes/react";
import { IconWallet } from "@tabler/icons-react";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";

export default function Payment() {
  const form = useForm({
    defaultValues: {
      phoneNumber: "",
      password: "",
    },
    mode: "onChange",
  });

  return (
    <>
      <section className="section align-items-start gap-9">
        <h1 className="txt-size-high-title primary-color">مرحله دوم) پیش نمایش و پرداخت</h1>
        <div className="d-flex align-items-center justify-content-space-between bg-white-color shadow-1 radius-all-small w-100 px-10 py-5">
          {/* <div className="w-60">
            <div className="d-flex flex-column gap-4">
              <p className="txt-size-high-title title-text-color">طرح توسعه مجموعه مسکونی</p>
              <p className="txt-size-title secondary-text-color">مجری طرح : شرکت نمونه</p>
            </div>
            <p className="txt-size-title text-color">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
              متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است،
            </p>
          </div> */}
          <div className="w-100">
            <ul className="w-72">
              <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
                <span className="txt-size-title secondary-text-color">عنوان طرح</span>
                <span className="txt-size-title primary-color">توسعه مجموعه مسکونی</span>
              </li>
              <li className="d-flex justify-content-space-between align-items-center bw-1 bb-style-solid border-color w-100 p-8">
                <span className="txt-size-title secondary-text-color">مبلغ سرمایه گذاری شده</span>
                <span className="txt-size-title primary-color">10/000/000 تومان</span>
              </li>
              <li className="d-flex justify-content-space-between align-items-center w-100 p-8">
                <span className="txt-size-title secondary-text-color">تعداد سهم</span>
                <span className="txt-size-title primary-color">50 سهم</span>
              </li>
            </ul>
          </div>
          <Image
            className="h-fit-content aspect-ratio-2x1 radius-all-normal w-50 object-cover"
            src="/media/images/images (1) 1.png"
            alt="project image"
            width={128}
            height={108}
          />
        </div>
      </section>
      <section className="section align-items-start gap-9">
        <div className="bg-white-color shadow-1 radius-all-normal container w-100 gap-6 p-5">
          <p className="primary-color txt-size-high-title">روش پرداخت</p>
          <div className="d-flex align-items-center radius-all-small w-100 gap-6 px-8 py-5">
            <div className="d-flex align-items-center border-color bw-1 border-style-solid radius-all-small w-50 gap-6 p-5">
              <div className="bg-primary-light-color radius-all-full aspect-ratio-1x1 h-fit-content overflow-hidden p-4">
                <IconWallet size={24} />
              </div>
              <div className="d-flex flex-column gap-1">
                <p className="primary-color txt-size-title font-weight-semi-bold">کیف پول</p>
                <p className="secondary-text-color txt-size-normal">پرداخت از طریق موجودی کیف پول</p>
              </div>
            </div>
            <div className="d-flex align-items-center bg-disabled-light-color border-color bw-1 border-style-solid radius-all-small w-50 gap-6 p-5">
              <div className="bg-disabled-regular-color disabled-dark-color radius-all-full aspect-ratio-1x1 h-fit-content overflow-hidden p-4">
                <IconWallet size={24} />
              </div>
              <div className="d-flex flex-column gap-1">
                <p className="disabled-regular-color txt-size-title font-weight-semi-bold">کیف پول</p>
                <p className="disabled-regular-color txt-size-normal">پرداخت از طریق موجودی کیف پول</p>
              </div>
            </div>
          </div>
          <Button className="w-100">پرداخت و ثبت سرمایه گذاری</Button>
        </div>
      </section>
    </>
  );
}
