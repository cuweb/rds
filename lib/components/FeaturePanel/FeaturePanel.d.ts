import { default as React } from '../../../node_modules/react';
export interface FeaturePanelProps {
    children?: React.ReactNode;
    isDark?: boolean;
    maxWidth?: '5xl' | '7xl';
    hasImage?: boolean;
    reverse?: boolean;
}
export declare const FeaturePanelContext: React.Context<{
    isDark: boolean;
    hasImage: boolean;
    reverse: boolean;
}>;
export declare const FeaturePanel: {
    ({ children, isDark, maxWidth, hasImage, reverse, }: FeaturePanelProps): import("react/jsx-runtime").JSX.Element;
    displayName: string;
} & {
    Content: {
        ({ children, title, preHeader }: import('./FeaturePanelContent').FeaturePanelContentProps): import("react/jsx-runtime").JSX.Element;
        displayName: string;
    };
    Aside: {
        ({ children }: import('./FeaturePanelAside').FeaturePanelAsideProps): import("react/jsx-runtime").JSX.Element;
        displayName: string;
    };
};
