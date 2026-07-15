import type { ReactNode } from 'react'

export interface DesktopRadioListProps<T> {
  items: T[]
  getKey: (item: T) => string
  isSelected: (item: T) => boolean
  onSelect: (item: T) => void
  renderRow: (item: T, isSelected: boolean) => ReactNode
  className?: string
}

/** 90s-OS radio-list — a white-bevel box of stacked selectable rows, each with a
 *  radio bullet (navy inset-shadow dot when selected) and a full-bleed navy
 *  selected-row highlight. Desktop medium only. Row CONTENT is fully caller-supplied
 *  via `renderRow` — this component owns only the list chrome/selection styling. */
export function DesktopRadioList<T>({ items, getKey, isSelected, onSelect, renderRow, className }: DesktopRadioListProps<T>) {
  return (
    <div
      className={className}
      style={{ background: '#fff', border: '2px solid', borderColor: '#808080 #fff #fff #808080', padding: 10 }}
    >
      {items.map(item => {
        const selected = isSelected(item)
        return (
          <button
            key={getKey(item)}
            onClick={() => onSelect(item)}
            aria-pressed={selected}
            className="w-full text-start flex items-start gap-3 px-2.5 py-2.5"
            style={{
              background: selected ? '#000080' : 'transparent',
              color: selected ? '#fff' : '#000',
              margin: '0 -2px',
              width: 'calc(100% + 4px)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                marginTop: 4,
                flexShrink: 0,
                width: 14,
                height: 14,
                borderRadius: '50%',
                border: '2px solid',
                borderColor: '#808080 #fff #fff #808080',
                background: '#fff',
                boxShadow: selected ? 'inset 0 0 0 3px #000080' : undefined,
              }}
            />
            {renderRow(item, selected)}
          </button>
        )
      })}
    </div>
  )
}
