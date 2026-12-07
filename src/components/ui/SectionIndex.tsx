/**
 * Swiss-style section opener: Latin index name (with brand period) in the left
 * column, Japanese heading + lead in the content column.
 */
export function SectionIndex({
  name,
  title,
  lead,
  id,
}: {
  name: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  id: string;
}) {
  return (
    <div className="grid-12 gap-y-5">
      <p aria-hidden className="latin col-span-12 text-[15px] font-medium md:col-span-3 md:pt-3">
        {name}
        <span className="period" />
      </p>
      <div className="col-span-12 md:col-span-9">
        <h2 id={id} className="text-[clamp(1.75rem,4.2vw,3rem)] font-bold">
          {title}
        </h2>
        {lead && (
          <p className="mt-5 max-w-[38em] text-[15px] leading-[1.95] opacity-75 md:text-base">
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}
