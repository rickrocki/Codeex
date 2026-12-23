import { DownloadAppButton } from './DownloadAppButton.tsx'
import { StarButton } from './StarButton.tsx'

type Props = {
  /** 小一号（控制台那一窗）。 */
  compact?: boolean
}

export function FloatingActions({ compact = false }: Props) {
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <div className="flex items-center overflow-hidden rounded-full border border-border-muted bg-background-muted">
        <StarButton compact={compact} />
        <span className="h-4 w-px shrink-0 bg-border" aria-hidden="true" />
        <DownloadAppButton size="sm" variant="ghost" className="px-2" />
      </div>
    </div>
  )
}
