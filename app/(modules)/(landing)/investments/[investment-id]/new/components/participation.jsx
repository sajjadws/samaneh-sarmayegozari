"use client";

import { routes } from "@/lib/routes/routes";
import { Button, Field, FieldError, FieldLabel, Input } from "@/miz/themes/react";
import { IconWallet } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";

export default function Participation({ onContinue }) {
  const form = useForm({
    defaultValues: {
      amount: "",
      shares: "",
    },
    mode: "onChange",
  });

  return (
    <>
      <section className="section align-items-start bg-color gap-9">
        <h1 className="txt-size-high-title primary-color font-weight-bold">
          مرحله اول) انتخاب فاز، مبلغ سرمایه‌گذاری و سهم
        </h1>
        <div className="d-flex align-items-center bg-white-color shadow-light radius-all-small gap-10 px-8 py-5">
          <div className="d-flex flex-column w-60 gap-5">
            <p className="txt-size-high-title title-text-color font-weight-bold">طرح توسعه مجموعه مسکونی</p>
            <p className="txt-size-title secondary-text-color font-weight-semi-bold">مجری طرح : شرکت نمونه</p>

            <p className="txt-size-title text-color font-weight-semi-bold txt-align-justify">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و
              متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است،
            </p>
          </div>
          <Image
            className="h-fit-content aspect-ratio-2x1 radius-all-normal w-40 object-cover"
            src="/media/images/images (1) 1.png"
            alt="project image"
            width={128}
            height={108}
          />
        </div>
      </section>
      <section className="section align-items-start bg-color gap-9">
        <div className="bg-white-color shadow-light radius-all-normal container w-100 gap-8 px-5 py-8">
          <div className="d-flex justify-content-space-between align-items-center bg-primary-light-color radius-all-small shadow-light w-100 px-8 py-5">
            <div className="d-flex align-items-center gap-6">
              <div className="bg-on-primary-color radius-all-full aspect-ratio-1x1 h-fit-content overflow-hidden p-4">
                <IconWallet size={40} stroke={1.4} />
              </div>
              <div className="d-flex flex-column gap-2">
                <p className="primary-color txt-size-mid-title font-weight-bold">موجودی کیف پول</p>
                <p className="text-color txt-size-mid-title font-weight-bold">30/000/000 تومان</p>
              </div>
            </div>
            <Link href={routes.panels.user.wallet.root}>
              <Button>افزایش موجودی</Button>
            </Link>
          </div>
          <form
            className="d-flex flex-column w-100 gap-8"
            onSubmit={form.handleSubmit((values) =>
              onContinue({
                amount: Number(values.amount),
                shares: Number(values.shares),
              }),
            )}
          >
            <ul className="d-flex flex-column w-100 gap-6">
              <li className="d-flex flex-column w-100 gap-1">
                <Controller
                  name="amount"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <>
                      <FieldLabel htmlFor="amount" className="text-color txt-size-title font-weight-semi-bold">
                        مبلغ سرمایه گذاری (تومان) :
                      </FieldLabel>
                      <Field className="d-flex flex-column gap-6">
                        <Input
                          id="amount"
                          {...field}
                          type="number"
                          className="font-weight-regular txt-size-subtitle shadow-1 py-4"
                        />
                        {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
                      </Field>
                    </>
                  )}
                />
                <div className="d-flex justify-content-space-between">
                  <span className="secondary-text-color txt-size-normal">حداقل: 5/000/000 تومان</span>
                  <span className="secondary-text-color txt-size-normal">حداقل: 50/000/000 تومان</span>
                </div>
              </li>
              <li className="d-flex flex-column w-100 gap-1">
                <Controller
                  name="shares"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <>
                      <FieldLabel htmlFor="shares" className="text-color txt-size-title font-weight-semi-bold">
                        تعداد سهم :
                      </FieldLabel>
                      <Field className="d-flex flex-column gap-6">
                        <Input
                          id="shares"
                          {...field}
                          type="number"
                          className="font-weight-regular txt-size-subtitle shadow-1 py-4"
                        />
                        {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
                      </Field>
                    </>
                  )}
                />
                <div className="d-flex justify-content-space-between">
                  <span className="secondary-text-color txt-size-normal">حداقل : 50 سهم</span>
                  <span className="secondary-text-color txt-size-normal">حداقل : 500 سهم</span>
                </div>
              </li>
            </ul>
            <Button type="submit" className="w-100">
              ادامه
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
