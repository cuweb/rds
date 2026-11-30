import { useState } from 'react'
import { accordionStyles, type AccordionStyleType } from './Description.Styles'
import { Icon } from '../Icon/Icon'

export interface DescriptionAccordionProps {
  term: string
  children: React.ReactNode
  styleType?: AccordionStyleType
}

export const DescriptionAccordion = ({ term, children, styleType = 'default' }: DescriptionAccordionProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const termLabel = term && typeof term === 'string' ? 'accordion-' + term.toLowerCase().replace(/ +/g, '-') : ''
  const variant = accordionStyles[styleType] ?? accordionStyles.default
  const isCard = styleType === 'card'
  const expandedClass = isExpanded ? variant.expanded : ''

  return (
    <div className={`${variant.base} ${expandedClass}`}>
      <dt className={`${variant.term}`}>
        <div
          className={`flex items-center w-full accordion__button ${isCard && isExpanded ? 'pb-3 mb-3 border-b border-cu-black-100' : ''}`}
          aria-expanded={isExpanded}
          aria-controls={termLabel}
          role="button"
          tabIndex={0}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setIsExpanded((expanded) => !expanded)
            }
          }}
        >
          {term}
          {isCard ? (
            <Icon
              name={isExpanded ? 'minus' : 'plus'}
              size={20}
              className={`ml-auto accordion__icon ${isExpanded ? 'text-cu-red' : 'text-cu-black-600'}`}
              color="currentColor"
            />
          ) : (
            <Icon
              name="chevron-right"
              size={20}
              className={`ml-auto transition-transform ${isExpanded ? 'rotate-90' : 'rotate-0'} accordion__icon`}
              color="#808080"
            />
          )}
        </div>
      </dt>

      <dd className={`accordion__content ${variant.desc}`} hidden={!isExpanded} id={termLabel}>
        {children}
      </dd>
    </div>
  )
}

DescriptionAccordion.displayName = 'Description.Accordion'
