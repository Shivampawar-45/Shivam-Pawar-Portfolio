import { cn } from '../../utils/cn'

/**
 * Consistent section heading: optional small uppercase eyebrow, a title,
 * and an optional supporting subtitle — all pulled from the shared type
 * scale in index.css. Used at the top of every section so heading
 * rhythm and hierarchy stay identical site-wide.
 */
function Heading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  as: Tag = 'h2',
  className = '',
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        isCentered ? 'items-center text-center' : 'items-start text-left',
        className
      )}
    >
      {eyebrow && (
        <span className="text-caption font-semibold uppercase tracking-[0.2em] text-accent-soft">
          {eyebrow}
        </span>
      )}
      <Tag className="text-heading font-bold text-text">{title}</Tag>
      {subtitle && (
        <p className={cn('max-w-2xl text-body-lg text-text-muted', isCentered && 'mx-auto')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default Heading
