import React from 'react'
import { PageHeader } from '../PageHeader/PageHeader'
import { FeaturePanelContext } from './FeaturePanel'

export interface FeaturePanelContentProps {
  children?: React.ReactNode
  title: string
  preHeader?: string
}

export const FeaturePanelContent = ({ children, title, preHeader }: FeaturePanelContentProps) => {
  const { isDark } = React.useContext(FeaturePanelContext)

  return (
    <div className="cu-feature-panel-content cu-prose-first-last min-w-0 flex-1 p-6 text-sm md:p-12 md:text-base">
      <PageHeader as="h2" header={title} preHeader={preHeader} size="md" noUnderline isWhite={isDark} />
      {children}
    </div>
  )
}

FeaturePanelContent.displayName = 'FeaturePanel.Content'
