"use client";

// import { useState } from "react";
// import { IconTrash } from "@tabler/icons-react";
// import { PublicLoader } from "../public-loader/public-loader";

// import { Modal } from "../modal/modal";

// export default function DeleteModal({
//   deleteFunction,
//   id,
//   title,
//   open,
//   close,
//   showCloseButton = false,
//   onConfirm,
//   loading,
// }) {
//   const [loading, setLoading] = useState(false);
//   const [isMounted, setIsmounted] = useState(false);

//   useEffect(() => {
//     setIsmounted(true);
//   }, []);

//   if (!isMounted) {
//     return null;
//   }

//   // const handleDelete = async () => {
//   //   try {
//   //     setLoading(true);
//   //     await deleteFunction(id);
//   //     close(false);
//   //   } catch (error) {
//   //     console.error("خطا در حذف:", error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   return (
//     <Modal open={open} close={close} showHeader={showHeader} showCloseButton={showCloseButton} hasContent={hasContent}>
//       <div className="delete-modal" dir="rtl">
//         <div className="delete-icon">
//           <IconTrash size={42} stroke={1.7} />
//         </div>

//         <h2 className="delete-title">حذف {title}؟</h2>

//         <p className="delete-description">آیا از حذف {title} اطمینان دارید؟ این عملیات قابل بازگشت نیست.</p>

//         <div className="delete-actions">
//           <Button disabled={loading} variant="outline" onClick={close} className="h-9">
//             لغو
//           </Button>

//           <Button
//             disabled={loading}
//             variant="destructive"
//             onClick={onConfirm}
//             className="flex h-9 items-center justify-center gap-2"
//           >
//             <span>حذف</span>
//             {loading && (
//               <span className="animate-spin">
//                 <LoaderCircle size={18} strokeWidth={2} />
//               </span>
//             )}
//           </Button>
//         </div>
//       </div>
//     </Modal>
//   );
// }
///////////////////////////////////////////////////////////////////////////////////////////////

// const DeleteModal = ({ isOpen, onClose, onConfirm, loading, title, description }) => {
// const [isMounted, setIsmounted] = useState(false);

// useEffect(() => {
//   setIsmounted(true);
// }, []);

// if (!isMounted) {
//   return null;
// }

// return (
//   <Modal
//     title={title}
//     description={`آیا از حذف ${description} مورد نظر مطمئن هستید؟`}
// isOpen={isOpen}
// onClose={onClose}
// >
{
  /* <div className="mr-2 flex w-full items-center justify-start gap-3 space-x-2 pt-6"> */
}
{
  /* <Button disabled={loading} variant="outline" onClick={onClose} className="h-9">
          لغو
        </Button> */
}
{
  /* <Button
          disabled={loading}
          variant="destructive"
          onClick={onConfirm}
          className="flex h-9 items-center justify-center gap-2"
        >
          <span>حذف</span>
          {loading && (
            <span className="animate-spin">
              <LoaderCircle size={18} strokeWidth={2} />
            </span>
          )}
        </Button> */
}
{
  /* </div>
    </Modal>
  );
};

export default DeleteModal; */
}
/////////////////////////////////////////////////////////////////////////////////////////////

import { useState } from "react";
import { IconTrash } from "@tabler/icons-react";

import { PublicLoader } from "../public-loader/public-loader";
import { Button } from "@/miz/themes/react/button/button";
import { Modal } from "../modal/modal";

export default function DeleteModal({ deleteFunction, id, title, isOpen, onClose, showCloseButton = false }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      await deleteFunction(id);

      onClose();
    } catch (error) {
      console.error("خطا در حذف:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} showCloseButton={showCloseButton} empty="">
      <div className="delete-modal" dir="rtl">
        <div className="delete-icon">
          <IconTrash size={42} stroke={1.7} />
        </div>

        <h2 className="delete-title">حذف {title}؟</h2>

        <p className="delete-description">آیا از حذف {title} اطمینان دارید؟ این عملیات قابل بازگشت نیست.</p>

        <div className="delete-actions">
          <Button disabled={loading} variant="outline" onClick={() => onClose(false)} className="h-9">
            لغو
          </Button>

          <Button
            disabled={loading}
            variant="destructive"
            onClick={handleDelete}
            className="flex h-9 items-center justify-center gap-2"
          >
            <span>حذف</span>

            {loading && (
              <span className="animate-spin">
                <PublicLoader size={18} strokeWidth={2} />
              </span>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
