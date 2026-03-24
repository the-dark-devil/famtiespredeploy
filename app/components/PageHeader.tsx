import type { ReactNode } from 'react'

export default function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <section className="page-header">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <div className="page-header-row">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {action ? <div className="page-header-action">{action}</div> : null}
      </div>
    </section>
  )
}
