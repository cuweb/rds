import { AccordionStyleType } from './Description.Styles';
export interface DescriptionAccordionProps {
    term: React.ReactNode;
    /** Override the panel ID when the term is editable or is not plain text. */
    contentId?: string;
    children: React.ReactNode;
    styleType?: AccordionStyleType;
}
export declare const DescriptionAccordion: {
    ({ term, children, contentId, styleType, }: DescriptionAccordionProps): import("react/jsx-runtime").JSX.Element;
    displayName: string;
};
