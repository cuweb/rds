import React from 'react'
import { PageHeader } from '../PageHeader/PageHeader'

export interface FeaturePanelProps {
  children?: React.ReactNode
  title: string
  preHeader?: string
  background?: 'light' | 'dark'
  width?: 1024 | 1280
  image?: {
    src: string
    alt: string
  }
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
  width = 1280,
  image,
}: FeaturePanelProps) => {
  const isDark = background === 'dark'
  const widthClass = width === 1024 ? 'max-w-[1024px]' : 'max-w-[1280px]'
  const backgroundClass = isDark ? 'bg-cu-black text-white cu-prose-light' : 'bg-cu-black-50 text-cu-black-900'
  const layoutClass = image
    ? 'flex flex-col gap-6'
    : 'grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:[&>.cu-feature-panel-content]:col-start-1 md:[&>.cu-feature-panel-actions]:col-start-2 md:[&>.cu-feature-panel-actions]:row-start-1 md:[&>.cu-feature-panel-actions]:row-span-2 md:[&>.cu-feature-panel-actions]:self-center'

  return (
    <div
      className={`cu-feature-panel mx-auto w-full ${widthClass} ${backgroundClass} ${image ? '' : 'border-l-8 border-cu-red'} overflow-hidden rounded-lg md:flex`}
    >
      <div className={`min-w-0 p-6 md:p-12 ${image ? 'md:w-1/2' : 'w-full'} ${layoutClass}`}>
        <PageHeader as="h2" header={title} preHeader={preHeader} size="md" noUnderline isWhite={isDark} />
        {children}
      </div>
      {image && (
        <div className="relative h-64 md:h-auto md:w-1/2">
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
