import type { AccordionStyleType } from '../../Description/Description.Styles'

export interface DescriptionLoaderAccordionProps {
  rows: number
  styleType?: AccordionStyleType
}

export const DescriptionLoaderAccordion = ({ rows, styleType = 'default' }: DescriptionLoaderAccordionProps) => {
  const isCard = styleType === 'card'
  const rowClass = isCard
    ? 'accordion grid rounded-lg border border-cu-black-100 bg-cu-black-50 px-6 py-4 mb-3'
    : 'accordion grid border-b border-cu-black-100 pt-4 pb-3 md:pt-6 md:pb-5 first:border-t'

  return (
    <div className="cu-description cu-block-spacing">
      {Array.from({ length: rows }, (_, rowsIndex) => (
        <div key={rowsIndex} className={rowClass}>
          <span className={`animate-pulse block w-full h-8 my-2 rounded-md bg-cu-black-100`}></span>
        </div>
      ))}
    </div>
  )
}

DescriptionLoaderAccordion.displayName = 'DescriptionLoaderAccordion.Accordion'
