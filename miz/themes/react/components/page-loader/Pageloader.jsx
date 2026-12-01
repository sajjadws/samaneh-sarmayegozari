<<<<<<< HEAD:miz/themes/react/components/page-loader/Pageloader.jsx
import { cn } from "cn"
import { IconLoader2 } from "@tabler/icons-react";
=======
import { cn } from "cn";
import { Loader2Icon } from "lucide-react";
>>>>>>> da9f5355195a398d61465b3f91993d435501f9b3:miz/themes/react/components/loader-page/loaderPage.jsx

export default function PageLoader({ className, ...props }) {
  return (
    <div class="loader-wrapper">
<<<<<<< HEAD:miz/themes/react/components/page-loader/Pageloader.jsx
      <IconLoader2
        size={45}
        role="status"
        aria-label="Loading"
        className={cn("loader-icon", className)}
        {...props}
      />
      <p className="txt-size-normal">
          در حال بارگذاری...
      </p>
=======
      <Loader2Icon size={45} role="status" aria-label="Loading" className={cn("loader-icon", className)} {...props} />
      <p className="txt-size-normal">در حال بارگذاری...</p>
>>>>>>> da9f5355195a398d61465b3f91993d435501f9b3:miz/themes/react/components/loader-page/loaderPage.jsx
    </div>
  );
}
