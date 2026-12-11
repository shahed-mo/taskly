import { Link } from "react-router";
import Arrow from "../../icon/arrow.svg?react";
import type { ReactNode } from "react";

type BreadcrumbItem = {
  label: string;
  to?: string;
};

type HeaderActionProps = {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
};

const HeaderAction = ({
  title,
  subtitle,
  breadcrumbs = [],
  actions,
  className = "",
  // لو بعتّ قيمة، بتستبدل الافتراضي بالكامل
  titleClassName = "text-h1-2 leading-10 tracking-[-0.5px] text-primary-dark",
  subtitleClassName = "text-body-lg text-secondary",
}: HeaderActionProps) => {
  return (
    <div className={`flex w-full flex-row items-start justify-between gap-4 ${className}`}>
      <div className="flex min-w-0 flex-col gap-4">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;

                return (
                  <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                    {item.to && !isLast ? (
                      <Link
                        to={item.to}
                        className="text-label-md-2 leading-4 text-palette-008/60 hover:text-primary-dark"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="text-label-md-2 leading-4 text-primary-dark"
                      >
                        {item.label}
                      </span>
                    )}

                    {!isLast && (
                      <Arrow aria-hidden="true" className="h-1.5 w-[3.7px] shrink-0 text-palette-028/40" />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="flex flex-col gap-1">
          <h1 className={titleClassName}>{title}</h1>
          {subtitle && <p className={subtitleClassName}>{subtitle}</p>}
        </div>
      </div>

      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
};

export default HeaderAction;