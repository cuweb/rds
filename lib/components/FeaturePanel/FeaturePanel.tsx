import React from 'react'
import { maxWidthClasses } from '../../utils/propClasses'
import { FeaturePanelContent } from './FeaturePanelContent'
import { FeaturePanelAside } from './FeaturePanelAside'

export interface FeaturePanelProps {
  children?: React.ReactNode
  isDark?: boolean
  maxWidth?: '5xl' | '7xl'
  hasImage?: boolean
  reverse?: boolean
}

export const FeaturePanelContext = React.createContext({ isDark: false, hasImage: false, reverse: false })

const FeaturePanelWrapper = ({
  children,
  isDark = false,
  maxWidth = '7xl',
  hasImage = false,
  reverse = false,
}: FeaturePanelProps) => {
  const backgroundClass = isDark ? 'bg-cu-black-900 text-white cu-prose-light' : 'bg-cu-black-50 text-cu-black-900'
  const hasImageClass = hasImage ? '' : 'border-l-[5px] border-solid rounded-md border-red-600'
  const reverseClass = reverse ? 'md:flex-row-reverse' : ''

  return (
    <FeaturePanelContext.Provider value={{ isDark, hasImage, reverse }}>
      <div
        className={`cu-feature-panel mx-auto w-full overflow-hidden rounded-lg md:flex ${maxWidthClasses[maxWidth]} ${backgroundClass} ${hasImageClass} ${reverseClass}`}
      >
        {children}
      </div>
    </FeaturePanelContext.Provider>
  )
}

export const FeaturePanel = Object.assign(FeaturePanelWrapper, {
  Content: FeaturePanelContent,
  Aside: FeaturePanelAside,
})

FeaturePanelWrapper.displayName = 'FeaturePanel'
