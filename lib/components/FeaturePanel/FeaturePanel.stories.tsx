import type { Meta, StoryObj } from '@storybook/react-vite'
import { FeaturePanel } from './FeaturePanel'
import { Main } from '../../layouts/Main/Main'
import { ButtonGroup } from '../ButtonGroup/ButtonGroup'
import { Button } from '../Button/Button'

const meta: Meta<typeof FeaturePanel> = {
  title: 'Components/Feature Panel',
  component: FeaturePanel,
  tags: ['autodocs'],
  parameters: {
    controls: { sort: 'requiredFirst' },
  },
}

export default meta
type Story = StoryObj<typeof FeaturePanel>

export const WithoutImage: Story = {
  args: {
    title: 'Considering the Biomedical Engineering MEng?',
    preHeader: 'Check your eligibility before you apply',
    background: 'dark',
    maxWidth: '5xl',
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
        </FeaturePanel.Content>
        <FeaturePanel.CTA>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.CTA>
      </FeaturePanel>
    </Main>
  ),
}

export const LongCTA: Story = {
  args: {
    ...WithoutImage.args,
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content>
          <p>Upload your transcript to receive preliminary feedback.</p>
        </FeaturePanel.Content>
        <FeaturePanel.CTA>
          <ButtonGroup>
            <Button
              title="Upload Your Transcript to Receive Preliminary Feedback"
              type="button"
              icon="arrow-right"
              iconPosition="right"
            />
          </ButtonGroup>
        </FeaturePanel.CTA>
      </FeaturePanel>
    </Main>
  ),
}

export const WithImage: Story = {
  args: {
    title: 'Accessibility',
    preHeader: 'Collaborative Specialization',
    background: 'dark',
    maxWidth: '5xl',
    image: {
      src: '/sample-imgs/cu-aerial.jpg',
      alt: 'Aerial view of Carleton University',
    },
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
          <p>
            Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In
            suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante.
          </p>
        </FeaturePanel.Content>
        <FeaturePanel.CTA>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.CTA>
      </FeaturePanel>
    </Main>
  ),
}

export const WithImageLeft: Story = {
  ...WithImage,
  args: {
    ...WithImage.args,
    imagePosition: 'left',
  },
}
