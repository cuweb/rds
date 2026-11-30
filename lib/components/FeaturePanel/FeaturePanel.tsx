import React from 'react'
import { PageHeader } from '../PageHeader/PageHeader'
import { maxWidthClasses } from '../../utils/propClasses'

export interface FeaturePanelProps {
  children?: React.ReactNode
  title: string
  preHeader?: string
  background?: 'light' | 'dark'
  maxWidth?: '5xl' | '7xl'
  image?: {
    src: string
    alt: string
  }
  imagePosition?: 'left' | 'right'
}

export const FeaturePanelContent = ({ children }: { children: React.ReactNode }) => (
  <div className="cu-feature-panel-content cu-prose-first-last">{children}</div>
)

export const FeaturePanelActions = ({ children }: { children: React.ReactNode }) => (
  <div className="cu-feature-panel-actions">{children}</div>
)

const FeaturePanelWrapper = ({
  children,
  title,
  preHeader,
  background = 'light',
  maxWidth = '7xl',
  image,
  imagePosition = 'right',
}: FeaturePanelProps) => {
  const isDark = background === 'dark'
  const backgroundClass = isDark ? 'bg-cu-black-900 text-white cu-prose-light' : 'bg-cu-black-50 text-cu-black-900'
  const layoutClass = image ? 'flex flex-col' : 'cu-feature-panel-text-only grid'

  return (
    <div
      className={`cu-feature-panel mx-auto w-full ${maxWidthClasses[maxWidth]} ${backgroundClass} ${image ? '' : 'border-l-4 border-solid rounded-md fill-red-600 border-red-600 '} overflow-hidden rounded-lg md:flex ${image && imagePosition === 'left' ? 'md:flex-row-reverse' : ''}`}
    >
      <div className={`text-sm md:text-base gap-6 p-6 md:p-12 ${image ? 'md:w-1/2' : 'w-full'} ${layoutClass}`}>
        <PageHeader as="h2" header={title} preHeader={preHeader} size="md" noUnderline isWhite={isDark} />
        {children}
      </div>
      {image && (
        <div className="relative hidden md:block md:h-auto md:w-1/2">
          <img
            className="absolute inset-0 h-full w-full object-cover !rounded-none !mt-0"
            src={image.src}
            alt={image.alt}
          />
        </div>
      )}
    </div>
  )
}

export const FeaturePanel = Object.assign(FeaturePanelWrapper, {
  Content: FeaturePanelContent,
  Actions: FeaturePanelActions,
})

FeaturePanelWrapper.displayName = 'FeaturePanel'
FeaturePanelContent.displayName = 'FeaturePanel.Content'
FeaturePanelActions.displayName = 'FeaturePanel.Actions'
