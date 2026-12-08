"use client";

import { PublicLoader } from "../public-loader/public-loader";
import { Button } from "../button/button";

export default function SubmitButton({ title, disabled, from, type = "submit", ...props }, loading) {
  return (
    <Button {...props} type={type} disabled={disabled} from={from}>
      <span>{title}</span>
      {loading && <PublicLoader />}
    </Button>
  );
}
