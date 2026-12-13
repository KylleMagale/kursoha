export function PageHeader({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F1E38] sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-[#425066]">{description}</p>}
      </div>
      {action}
    </div>
  )
}