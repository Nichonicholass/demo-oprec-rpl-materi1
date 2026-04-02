import clsxm from '../../lib/clsxm'

export default function InfoBoxChallenge({
  header,
  subtitle,
  value,
  valueClassName,
  className,
}) {
  return (
    <article
      className={clsxm(
        'rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200',
        className,
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{header}</p>
      <h3 className="mt-2 text-sm text-slate-600">{subtitle}</h3>
      <p className={clsxm('mt-4 text-3xl font-bold text-slate-900', valueClassName)}>
        {value}
      </p>
    </article>
  )
}
