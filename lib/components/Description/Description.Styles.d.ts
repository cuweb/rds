export declare const styles: {
    base: string;
    baseMeta: string;
    term: string;
    desc: string;
};
export type AccordionStyleType = 'default' | 'card';
export interface AccordionIconLayer {
    name: string;
    color: string;
    className: string;
}
export interface AccordionStyle {
    type: AccordionStyleType;
    base: string;
    expanded: string;
    header: string;
    term: string;
    desc: string;
    icons: AccordionIconLayer[];
}
export declare const accordionStyles: AccordionStyle[];
export declare const getAccordionStyle: (styleType: AccordionStyleType) => AccordionStyle;
