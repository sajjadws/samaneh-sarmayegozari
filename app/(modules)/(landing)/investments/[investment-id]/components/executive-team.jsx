// import { IconUserCircle } from "@tabler/icons-react";

// const teamMembers = [
//   {
//     id: 1,
//     name: "علی رضایی",
//     position: "مدیریت اجرایی شرکت",
//     experience: "خلاصه ای از سوابق",
//   },
//   {
//     id: 2,
//     name: "علی رضایی",
//     position: "مدیریت اجرایی شرکت",
//     experience: "خلاصه ای از سوابق",
//   },
//   {
//     id: 3,
//     name: "علی رضایی",
//     position: "مدیریت اجرایی شرکت",
//     experience: "خلاصه ای از سوابق",
//   },
// ];

// export default function ExecutiveTeam() {
//   return (
//     <div className="executive-team d-flex flex-column gap-6" dir="rtl">
//       <div className="executive-team-header d-flex flex-column gap-2">
//         <h2 className="primary-color font-weight-bold">تیم مجری</h2>
//         <p className="secondary-text-color font-weight-bold txt-size-title">مشخصات و سمت های اعضای تیم</p>
//       </div>

//       <div className="executive-team-grid d-grid grid-4 grid-lg-3 grid-md-2 grid-sm-1 w-100 gap-4">
//         {teamMembers.map((member) => (
//           <div
//             className="executive-team-card bg-specific-color radius-all-medium d-flex flex-column align-items-center gap-3 p-2"
//             key={member.id}
//           >
//             <IconUserCircle className="executive-team-avatar title-text-color" size={90} stroke={1.5} />

//             <h3 className="font-weight-bold secondary-dark-color">{member.name}</h3>

//             <p className="executive-team-position text-color">{member.position}</p>

//             <div className="executive-team-experience bw-1 border-style-solid d-flex flex-column align-items-start border-secondary-color radius-all-small w-100 gap-3 p-6">
//               <span className="text-color">سوابق</span>
//               <p className="secondary-text-color">{member.experience}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }









import { IconUserCircle } from "@tabler/icons-react";

export default function ExecutiveTeam({ project }) {
  const teamMembers = project?.team ?? [];

  return (
    <div className="executive-team d-flex flex-column gap-6" dir="rtl">
      <div className="executive-team-header d-flex flex-column gap-2">
        <h2 className="primary-color font-weight-bold">تیم مجری</h2>

        <p className="secondary-text-color font-weight-bold txt-size-title">
          مشخصات و سمت‌های اعضای تیم
        </p>
      </div>

      <div className="executive-team-grid d-grid grid-4 grid-lg-3 grid-md-2 grid-sm-1 w-100 gap-4">
        {teamMembers.map((member) => (
          <div
            className="executive-team-card bg-specific-color radius-all-medium d-flex flex-column align-items-center gap-3 p-2"
            key={member.id}
          >
            <IconUserCircle
              className="executive-team-avatar title-text-color"
              size={90}
              stroke={1.5}
            />

            <h3 className="font-weight-bold secondary-dark-color">
              {member.user?.name}
            </h3>

            <p className="executive-team-position text-color">
              {member.post}
            </p>

            <div className="executive-team-experience bw-1 border-style-solid d-flex flex-column align-items-start border-secondary-color radius-all-small w-100 gap-3 p-6">
              <span className="text-color">سوابق</span>

              <p className="secondary-text-color">
                {member.user?.userInformation?.history || "سوابقی ثبت نشده است."}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}