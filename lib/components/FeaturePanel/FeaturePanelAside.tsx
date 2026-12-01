import React from 'react'
import { FeaturePanelContext } from './FeaturePanel'

export interface FeaturePanelAsideProps {
  children?: React.ReactNode
}

export const FeaturePanelAside = ({ children }: FeaturePanelAsideProps) => {
  const { hasImage, reverse } = React.useContext(FeaturePanelContext)
  const asideClass = hasImage
    ? 'relative hidden md:block md:w-1/2'
    : `flex items-center p-6 pt-0 md:w-1/4 md:p-12 ${reverse ? 'md:pr-0' : 'md:pl-0'}`

  return <div className={`cu-feature-panel-aside min-w-0 md:flex-none ${asideClass}`}>{children}</div>
}
FeaturePanelAside.displayName = 'FeaturePanel.Aside'
