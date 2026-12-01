export const styles = {
  base: `grid border-b border-cu-black-100 py-3 md:py-4`,
  baseMeta: `last:border-none first:pt-0 first:md:pt-0`,
  term: `font-semibold not-prose`,
  desc: `!p-0 md:p-0 mt-0 md:mt-0`,
}

export type AccordionStyleType = 'default' | 'card'

export interface AccordionIconLayer {
  name: string
  color: string
  className: string
}

export interface AccordionStyle {
  type: AccordionStyleType
  base: string
  expanded: string
  header: string
  term: string
  desc: string
  icons: AccordionIconLayer[]
}

export const accordionStyles: AccordionStyle[] = [
  {
    type: 'default',
    base: `accordion grid border-b border-cu-black-100 py-3 md:py-4 first:border-t`,
    expanded: '',
    header: '',
    term: `font-semibold not-prose`,
    desc: `!p-0 md:p-0 mt-0 md:mt-0`,
    icons: [
      {
        name: 'chevron-right',
        color: '#808080',
        className:
          'transition-transform duration-300 motion-reduce:transition-none group-data-[expanded=true]:rotate-90',
      },
    ],
  },
  {
    type: 'card',
    base: `accordion grid rounded-lg border border-cu-black-100 bg-cu-black-50 px-6 py-4 mb-3`,
    expanded: `bg-white border-l-[5px] border-l-cu-red`,
    header: `pb-3 mb-3 border-b border-cu-black-100`,
    term: `font-semibold not-prose`,
    desc: `!p-0 md:p-0 mt-0 md:mt-0`,
    icons: [
      {
        name: 'plus',
        color: 'currentColor',
        className:
          'text-cu-black-600 transition-opacity duration-300 motion-reduce:transition-none group-data-[expanded=true]:opacity-0',
      },
      {
        name: 'minus',
        color: 'currentColor',
        className:
          'text-cu-red opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-data-[expanded=true]:opacity-100',
      },
    ],
  },
]

export const getAccordionStyle = (styleType: AccordionStyleType) =>
  accordionStyles.find((style) => style.type === styleType) ?? accordionStyles[0]
