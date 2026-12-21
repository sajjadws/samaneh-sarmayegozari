import { routes } from "@/lib/routes/routes";
import { Button } from "@/miz/themes/react";
import Link from "next/link";

export default function EmptyDataTable({ headerTitle, title, description, buttonContent, imageSrc }) {
  return (
    <div className="d-flex flex-column bg-card-color radius-all-normal shadow-light gap-4 p-4">
      <h2 className="txt-size-title primary-color font-weight-semi-bold">{headerTitle}</h2>
      <div className="d-flex align-items-center flex-md-column gap-4">
        <img src={imageSrc} alt="" />
        <div className="d-flex flex-column align-items-md-center gap-2">
          <h3 className="primary-color txt-size-title font-weight-semi-bold">{title}</h3>
          <p className="secondary-text-color txt-size-normal">{description}</p>
          {buttonContent && (
            <Link href={routes.landing.investments.root}>
              <Button className="w-fit-content">{buttonContent}</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
