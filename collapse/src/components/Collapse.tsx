import { useId, useState, type ReactNode } from 'react'
import './Collapse.css'

type CollapseProps = {
  collapsedLabel?: string
  expandedLabel?: string
  children: ReactNode
}

const Collapse = ({
  collapsedLabel = 'Развернуть',
  expandedLabel = 'Свернуть',
  children,
}: CollapseProps) => {
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()

  const handleToggle = () => {
    setExpanded((prev) => !prev)
  }

  const label = expanded ? expandedLabel : collapsedLabel

  return (
    <div className="collapse">
      <button
        type="button"
        className="collapse__toggle"
        onClick={handleToggle}
        aria-expanded={expanded}
        aria-controls={contentId}
      >
        {label}
      </button>
      <div
        id={contentId}
        className={`collapse__body${expanded ? ' collapse__body--open' : ''}`}
      >
        <div className="collapse__inner">{children}</div>
      </div>
    </div>
  )
}

export default Collapse

