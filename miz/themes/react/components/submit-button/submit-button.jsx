"use client";

import { PublicLoader } from "../public-loader/public-loader";
import { Button } from "../button/button";

export default function SubmitButton({ loading, disabled, type = "submit", children, ...props }) {
  return (
    <Button {...props} type={type} disabled={loading || disabled}>
      <span>{children}</span>
      {loading && <PublicLoader />}
    </Button>
  );
}
