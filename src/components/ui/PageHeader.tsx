export function PageHeader({
  name,
  title,
  lead,
}: {
  name: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <div className="container-x pt-14 pb-12 md:pt-24 md:pb-16">
      <div className="grid-12 gap-y-5">
        <p aria-hidden className="latin col-span-12 text-[15px] font-medium md:col-span-3 md:pt-4">
          {name}
          <span className="period" />
        </p>
        <div className="col-span-12 md:col-span-9">
          <h1 className="text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.15] font-bold tracking-[-0.03em]">
            {title}
          </h1>
          {lead && (
            <p className="mt-6 max-w-[38em] text-[15px] leading-[2] text-ink/75 md:text-base">
              {lead}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
