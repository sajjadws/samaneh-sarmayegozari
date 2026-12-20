"use client";

import { routes } from "@/lib/routes/routes";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const items = [
    {
      link: "/",
      label: "خانه",
    },
    {
      link: "/",
      label: "فرصت های سرمایه گذاری",
    },
  ];

  return (
    <footer className="footer-test bg-primary-color d-flex flex-column align-items-center w-100 gap-6 px-12 pt-17 pb-11">
      <div className="d-flex justify-content-space-between align-items-center bw-1 border-style-solid border-secondary-color radius-all-large p-5">
        <div className="d-flex align-items-start w-100">
          <Link href={routes.landing.root}>
            <Image width={220} height={40} alt="logo" src={"/media/images/Logo-dark.png"} />
          </Link>
        </div>
        <div className="w-100">
          <span className="on-primary-color txt-size-title font-weight-bold">درباره سامانه</span>
          <p className="on-primary-color txt-size-subtitle">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون
            بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع
            با هدف بهبود ابزارهای کاربردی می باشد
          </p>
        </div>
        <div className="d-flex flex-column align-items-end w-100 gap-4">
          <span className="on-primary-color txt-size-title font-weight-bold">دسترسی سریع:</span>
          <ul className="d-flex flex-column align-items-end w-100 gap-3">
            {items.map((item, index) => (
              <li className="secondary-color txt-size-normal" key={index}>
                <Link href={item.link} key={index}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="txt-size-subtitle on-primary-color">تمامی حقوق محفوظ است.</span>
    </footer>
  );
}
