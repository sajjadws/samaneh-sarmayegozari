import { IconChevronLeft } from "@tabler/icons-react";

function WalletActionCard({
  title,
  description,
  icon: Icon,
  href,
  iconClassName = "",
  arrowClassName = "",
  className = "",
}) {
  return (
    <a href={href} className={className}>
      <div className="d-flex align-items-center gap-4 py-6">
        {Icon && <Icon className={iconClassName} size={45} stroke={1.4} />}

        <div className="d-flex flex-column gap-2">
          <h3 className="title-text-color txt-size-title font-weight-bold">{title}</h3>

          <p className="text-color">{description}</p>
        </div>
      </div>

      <IconChevronLeft className={`title-text-color ${arrowClassName}`} size={25} />
    </a>
  );
}

export default WalletActionCard;
