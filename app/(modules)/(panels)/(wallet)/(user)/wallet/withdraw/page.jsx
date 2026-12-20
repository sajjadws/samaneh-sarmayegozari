"use client";

import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import {
  Button,
  Checkbox,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  PageHeader,
} from "@/miz/themes/react";
import {
  IconAlertCircle,
  IconCashBanknoteUp,
  IconCheck,
  IconDeviceMobile,
  IconLock,
  IconPremiumRights,
  IconUser,
} from "@tabler/icons-react";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";

export default function UseWalletWithdarw() {
  const form = useForm({
    // resolver: zodResolver(loginSchema),
    defaultValues: {
      phoneNumber: "",
      password: "",
    },
    mode: "onChange",
  });
  return (
    <>
      <PageHeader className="mb-8" title={"برداشت وجه"} description={"درخواست انتقال موجودی کیف پول به حساب بانکی"} />
      <div className="d-flex flex-lg-column-reverse gap-4">
        <div className="d-flex flex-column bg-white-color radius-all-normal shadow-light w-lg-100 w-60 gap-5 p-5">
          <div className="d-flex flex-column gap-2">
            <p className="txt-size-normal text-color font-weight-medium">اطلاعات درخواست</p>
            <hr className="bw-1 border-style-solid border-color" />
          </div>
          <div>
            <form className="d-flex flex-column txt-align-center w-100 gap-8" id="form-rhf-input">
              <FieldGroup className="d-flex flex-column gap-6">
                <div className="d-flex flex-column gap-2">
                  <FieldLabel htmlFor="priceText" className="txt-size-normal text-color font-weight-medium">
                    مبلغ درخواستی:
                  </FieldLabel>
                  <Controller
                    name="price"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field className="d-flex flex-column gap-6">
                        <InputGroup className="w-100" aria-invalid={fieldState.invalid}>
                          <InputGroupInput
                            {...field}
                            id="priceText"
                            type="number"
                            placeholder="به تومان وارد کنید"
                            className="font-weight-regular txt-size-subtitle py-4"
                          />
                          <InputGroupAddon>
                            <InputGroupText>
                              <IconPremiumRights
                                size={35}
                                className="text-color bl-style-solid border-color bw-1 pl-3"
                                stroke={2}
                              />
                            </InputGroupText>
                          </InputGroupAddon>
                        </InputGroup>
                        {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                </div>

                <div className="d-flex flex-column gap-2">
                  <FieldLabel htmlFor="fullName" className="txt-size-normal text-color font-weight-medium">
                    نام صاحب کارت:
                  </FieldLabel>
                  <Controller
                    name="fullName"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field className="d-flex flex-column gap-6">
                        <InputGroup className="w-100" aria-invalid={fieldState.invalid}>
                          <InputGroupInput
                            {...field}
                            id="fullName"
                            type="text"
                            placeholder="نام و نام خانوادگی"
                            className="font-weight-regular txt-size-subtitle py-4"
                          />
                          <InputGroupAddon>
                            <InputGroupText>
                              <IconUser
                                size={35}
                                className="text-color bl-style-solid border-color bw-1 pl-3"
                                stroke={2}
                              />
                            </InputGroupText>
                          </InputGroupAddon>
                        </InputGroup>
                        {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
                      </Field>
                    )}
                  />
                </div>

                <div className="d-flex flex-column border-color radius-all-medium bg-on-primary-color bw-1 border-style-solid gap-4 p-5">
                  <div className="d-flex flex-column gap-2">
                    <p className="txt-size-normal text-color font-weight-bold txt-align-start">خلاصه درخواست</p>
                    <hr className="bw-1 border-style-solid border-color" />
                  </div>
                  <ul className="d-flex flex-column w-100 gap-4">
                    <li className="d-flex justify-content-space-between w-100">
                      <span className="txt-size-subtitle text-color">مبلغ قابل پرداخت:</span>
                      <span className="txt-size-subtitle secondary-text-color">5/000/000تومان</span>
                    </li>
                    <li className="d-flex justify-content-space-between w-100">
                      <span className="txt-size-subtitle text-color">کارمزد:</span>
                      <span className="txt-size-subtitle secondary-text-color">0تومان</span>
                    </li>
                    <li className="last-price radius-all-large bg-primary-light-color d-flex justify-content-space-between w-100 px-2 py-3">
                      <span className="txt-size-normal primary-color font-weight-medium">مبلغ نهایی قابل پرداخت:</span>
                      <span className="txt-size-normal primary-color font-weight-medium">5/000/000تومان</span>
                    </li>
                  </ul>
                  <Button>ثبت درخواست</Button>
                </div>
              </FieldGroup>
            </form>
          </div>
        </div>
        <div className="d-flex flex-column w-lg-100 w-40 gap-4">
          <div className="wrapper-count bg-surface-color secondary-border-right shadow-light radius-all-normal d-flex align-items-center justify-content-space-between w-100 px-3 py-8">
            <div className="d-flex flex-column gap-1">
              <span className="secondary-text-color txt-size-small font-weight-regular">موجودی قابل برداشت</span>
              <span className="txt-size-title font-weight-semi-bold">25/000/000 تومان</span>
            </div>
            <div className="wrapper-icon-count d-flex align-items-center justify-content-center radius-all-normal bg-warning-light-color warning-dark-color p-2">
              <IconCashBanknoteUp size={28} stroke={1.2} />
            </div>
          </div>
          <div className="d-flex flex-column shadow-light radius-all-normal bg-primary-light-color primary-border-right gap-2 px-5 py-3">
            <div className="d-flex align-items-center primary-color gap-2">
              <IconAlertCircle stroke={2} />
              <p className="txt-size-normal title-text-color font-weight-medium">نکات مهم</p>
            </div>
            <ul className="d-flex flex-column gap-2">
              <li className="d-flex gap-3">
                <IconCheck stroke={1.4} />
                <p className="txt-size-subtitle text-color">شماره کارت باید متعلق به صاحب حساب باشد</p>
              </li>
              <li className="d-flex gap-3">
                <IconCheck stroke={1.4} />
                <p className="txt-size-subtitle text-color">
                  پس از ثبت درخواست، مبلغ مورد نظر از موجودی قابل برداشت کیف پول شما کسر میشود.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
