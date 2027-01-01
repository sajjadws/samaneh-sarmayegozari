import { Separator } from "@/miz/themes/react";

export default function Team({ team = [] }) {
  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color gap-3 p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        تیم مجری
      </h3>

      {team.length === 0 ? (
        <p className="secondary-text-color txt-size-normal">
          عضوی برای تیم مجری ثبت نشده است.
        </p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {team.map((member, index) => (
            <div key={member.id} className="d-flex flex-column gap-3">
              <div className="d-flex justify-content-space-between align-items-center flex-sm-column gap-3">
                <div className="d-flex flex-column flex-sm-row justify-content-sm-space-between w-sm-100 gap-2 p-1">
                  <p className="txt-size-normal secondary-text-color">
                    نام و نام خانوادگی:
                  </p>

                  <p className="text-color txt-size-subtitle">
                    {member.user?.name || "نامشخص"}
                  </p>
                </div>

                <div className="d-flex flex-column flex-sm-row justify-content-sm-space-between w-sm-100 gap-2 p-1">
                  <p className="txt-size-normal secondary-text-color">
                    سمت / نقش:
                  </p>

                  <p className="text-color txt-size-subtitle">
                    {member.post}
                  </p>
                </div>
              </div>

              {member.expertise && (
                <div className="d-flex flex-column gap-2 p-1">
                  <p className="txt-size-normal secondary-text-color">
                    تخصص:
                  </p>

                  <p className="text-color txt-size-subtitle">
                    {member.expertise}
                  </p>
                </div>
              )}

              {member.descriptionResponsibility && (
                <div className="d-flex flex-column gap-2 p-1">
                  <p className="txt-size-normal secondary-text-color">
                    شرح مسئولیت:
                  </p>

                  <p className="text-color txt-size-subtitle">
                    {member.descriptionResponsibility}
                  </p>
                </div>
              )}

              {index !== team.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}