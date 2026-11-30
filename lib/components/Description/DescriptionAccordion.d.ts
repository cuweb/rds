import { AccordionStyleType } from './Description.Styles';
export interface DescriptionAccordionProps {
    term: string;
    children: React.ReactNode;
    styleType?: AccordionStyleType;
}
export declare const DescriptionAccordion: {
    ({ term, children, styleType }: DescriptionAccordionProps): import("react/jsx-runtime").JSX.Element;
    displayName: string;
};
