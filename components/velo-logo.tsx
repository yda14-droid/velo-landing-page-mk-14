import { cn } from '@/lib/utils'

export function VeloLogo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5"
          aria-hidden="true"
        >
          <path
            d="M4 7l8 4 8-4-8-4-8 4z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M4 7v6l8 4 8-4V7l-8 4-8-4z"
            fill="currentColor"
            opacity="0.45"
          />
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-foreground">
        Velo
      </span>
    </div>
  )
}
