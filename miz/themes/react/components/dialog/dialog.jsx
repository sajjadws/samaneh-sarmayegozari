// import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
// import { cn } from "cn";

// function Dialog(props) {
//   return <DialogPrimitive.Root data-slot="dialog" {...props} />;
// }

// function DialogTrigger(props) {
//   return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
// }

// function DialogPortal(props) {
//   return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
// }

// function DialogClose(props) {
//   return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
// }

// function DialogOverlay({ className, ...props }) {
//   return <DialogPrimitive.Backdrop data-slot="dialog-overlay" className={cn("dialog-overlay", className)} {...props} />;
// }

// function DialogContent({ className, children, showCloseButton = true, ...props }) {
//   return (
//     <DialogPortal>
//       <DialogOverlay />

//       <DialogPrimitive.Viewport className="dialog-viewport">
//         <DialogPrimitive.Popup data-slot="dialog-content" className={cn("dialog-content", className)} {...props}>
//           {children}

//           {showCloseButton && (
//             <DialogPrimitive.Close data-slot="dialog-close" aria-label="Close dialog" className="dialog-close">
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 aria-hidden="true"
//               >
//                 <path d="M18 6 6 18M6 6l12 12" />
//               </svg>
//             </DialogPrimitive.Close>
//           )}
//         </DialogPrimitive.Popup>
//       </DialogPrimitive.Viewport>
//     </DialogPortal>
//   );
// }

// function DialogHeader({ className, ...props }) {
//   return <div data-slot="dialog-header" className={cn("dialog-header", className)} {...props} />;
// }

// function DialogFooter({ className, children, showCloseButton = false, ...props }) {
//   return (
//     <div data-slot="dialog-footer" className={cn("dialog-footer", className)} {...props}>
//       {children}

//       {showCloseButton && <DialogPrimitive.Close className="dialog-footer-close">Close</DialogPrimitive.Close>}
//     </div>
//   );
// }

// function DialogTitle({ className, ...props }) {
//   return <DialogPrimitive.Title data-slot="dialog-title" className={cn("dialog-title", className)} {...props} />;
// }

// function DialogDescription({ className, ...props }) {
//   return (
//     <DialogPrimitive.Description
//       data-slot="dialog-description"
//       className={cn("dialog-description", className)}
//       {...props}
//     />
//   );
// }

// export {
//   Dialog,
//   DialogTrigger,
//   DialogPortal,
//   DialogClose,
//   DialogContent,
//   DialogOverlay,
//   DialogHeader,
//   DialogFooter,
//   DialogTitle,
//   DialogDescription,
// };


















"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "@/miz/themes/react/button/button"
import { XCircle, XCircleIcon } from "lucide-react"


function Dialog({ ...props }) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({ ...props }) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({ className, ...props }) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn("dialog-overlay", className)}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn("dialog-content", className)}
        {...props}
      >
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                className="dialog-close"
                size={10}
              />
            }
          >
            <XCircle className="txt-size-high-title" />

          </DialogPrimitive.Close>
        )}

        {children}




      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("dialog-header", className)}
      {...props}
    >

    </div>
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("dialog-footer", className)}
      {...props}
    >
      {children}

    </div>
  )
}

function DialogTitle({ className, ...props }) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("dialog-title", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("cn-dialog-description", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}