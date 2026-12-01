import { useId, useState } from 'react'
import { getAccordionStyle, type AccordionStyleType } from './Description.Styles'
import { Icon } from '../Icon/Icon'

export interface DescriptionAccordionProps {
  term: React.ReactNode
  /** Override the panel ID when the term is editable or is not plain text. */
  contentId?: string
  children: React.ReactNode
  styleType?: AccordionStyleType
}

const iconLayer = 'absolute left-0 top-0'

export const DescriptionAccordion = ({
  term,
  children,
  contentId,
  styleType = 'default',
}: DescriptionAccordionProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const generatedId = useId()
  const panelId =
    contentId ??
    (typeof term === 'string' && term
      ? `accordion-${term.toLowerCase().replace(/ +/g, '-')}`
      : `accordion-${generatedId}`)
  const variant = getAccordionStyle(styleType)

  const toggle = () => setIsExpanded((expanded) => !expanded)

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggle()
    }
  }

  return (
    <div className={`group ${variant.base} ${isExpanded ? variant.expanded : ''}`} data-expanded={isExpanded}>
      <dt className={variant.term}>
        <div
          className={`flex items-center w-full accordion__button ${isExpanded ? variant.header : ''}`}
          role="button"
          tabIndex={0}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={toggle}
          onKeyDown={handleKeyDown}
        >
          {term}
          <span className="relative ml-auto shrink-0 accordion__icon" style={{ width: 20, height: 20 }}>
            {variant.icons.map((icon) => (
              <Icon
                key={icon.name}
                name={icon.name}
                size={20}
                color={icon.color}
                className={`${iconLayer} ${icon.className}`}
              />
            ))}
          </span>
        </div>
      </dt>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        {...(isExpanded ? {} : { inert: '' })}
      >
        <dd className={`accordion__content min-h-0 overflow-hidden ${variant.desc}`} id={panelId}>
          {children}
        </dd>
      </div>
    </div>
  )
}

DescriptionAccordion.displayName = 'Description.Accordion'
