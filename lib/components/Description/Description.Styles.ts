export const styles = {
  base: `grid border-b border-cu-black-100 py-3 md:py-4`,
  baseMeta: `last:border-none first:pt-0 first:md:pt-0`,
  term: `font-semibold not-prose`,
  desc: `!p-0 md:p-0 mt-0 md:mt-0`,
}

export const accordionStyles = {
  default: {
    base: `accordion grid border-b border-cu-black-100 py-3 md:py-4 first:border-t`,
    expanded: '',
    term: `font-semibold not-prose`,
    desc: `!p-0 md:p-0 mt-0 md:mt-0`,
  },
  card: {
    base: `accordion grid rounded-lg border border-cu-black-100 bg-cu-black-50 px-6 py-4 mb-3`,
    expanded: `bg-white border-l-8 border-l-cu-red`,
    term: `font-semibold not-prose`,
    desc: `!p-0 md:p-0 mt-0 md:mt-0`,
  },
}

export type AccordionStyleType = keyof typeof accordionStyles
