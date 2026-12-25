import { cn } from '@/lib/utils'

type Props = {
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  className?: string
  tone?: 'default' | 'light'
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, intro, className, tone = 'default', as: Tag = 'h2' }: Props) {
  const light = tone === 'light'
  return (
    <div className={cn('max-w-2xl', className)}>
      <p className={cn('eyebrow', light ? 'text-bronze' : 'text-muted-foreground')}>{eyebrow}</p>
      <Tag className={cn(Tag === 'h1' ? 'type-h1' : 'type-h2', 'mt-4 text-balance', light ? 'text-ivory' : 'text-foreground')}>
        {title}
      </Tag>
      {intro && <p className={cn('mt-5 max-w-xl text-pretty', light ? 'text-ivory/75' : 'text-muted-foreground')}>{intro}</p>}
    </div>
  )
}
