import { IconChevronLeft } from "@tabler/icons-react";

function WalletActionCard({ title, description, icon: Icon, href, iconClassName = "", arrowClassName = "" }) {
  return (
    <a
      href={href}
      className="wallet-action-card bg-specific-color d-flex align-items-center justify-content-space-between radius-all-small w-100 px-6"
    >
      <div className="d-flex align-items-center gap-4 py-6">
        {Icon && <Icon className={iconClassName} size={45} />}

        <div className="d-flex flex-column gap-2">
          <h3 className="title-text-color font-weight-extra-bold">{title}</h3>

          <p className="text-color">{description}</p>
        </div>
      </div>

      <IconChevronLeft className={`title-text-color ${arrowClassName}`} size={25} />
    </a>
  );
}

export default WalletActionCard;
