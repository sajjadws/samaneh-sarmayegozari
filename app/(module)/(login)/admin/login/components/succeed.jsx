import { Button } from "@/miz/themes/react/components/button/page";
import Buttons from "react-multi-date-picker/components/button";



export default function Succeed({ userData, handleChangeStep }) {
    // const {
    //   handleSubmit,
    //   control,
    //   formState: { isSubmitting },
    // } = useForm({
    //   resolver: zodResolver(verifyCodeSchema),
    //   defaultValues: {
    //     code: "",
    //   },
    // });

  	return (
        <div className="w-100 d-flex flex-column gap-8" >
          <div className="d-flex flex-column align-items-center justify-content-center gap-3">
              <h1 className="txt-size-big-title primary-color font-weight-semi-bold">احراز هویت شما انجام شد!</h1>
              <p className="txt-size-normal text-color ">اطلاعات شما با موفقیت ثبت شده و در انتظار بررسی توسط کارشناسان پشتیبانی است.</p>
          </div>
          <div className="d-flex alifn-items-center justify-content-space-between px-10">
            <p>وضعیت:</p>
            <Buttons className="bg-secondary-color radius-all-full txt-size-small specific-color">در حال بررسی</Buttons>
          </div>
          <Button className="py-2">بازگشت به پنل کاربری</Button>
        </div>
    );
}
