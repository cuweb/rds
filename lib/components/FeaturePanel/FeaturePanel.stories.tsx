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
    docs: {
      description: {
        component:
          'Use Content for the heading and text, and an optional Aside for media or other content. Set hasImage for an image aside (hidden on mobile), and reverse to place it on the left. The aside takes 50% of the desktop width for images and 25% otherwise. Set objectPosition on the image to control its focal point.',
      },
    },
    controls: {
      sort: 'requiredFirst',
    },
  },
}

export default meta
type Story = StoryObj<typeof FeaturePanel>

export const Primary: Story = {
  args: {
    isDark: true,
    maxWidth: '7xl',
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content title="Accessibility" preHeader="Collaborative Specialization">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
          <p>
            Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In
            suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante.
          </p>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.Content>
      </FeaturePanel>
    </Main>
  ),
}

export const ImageOnRigth: Story = {
  args: {
    isDark: true,
    maxWidth: '5xl',
    hasImage: true,
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content title="Accessibility" preHeader="Collaborative Specialization">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
          <p>
            Sed tempus, lectus et feugiat venenatis, metus metus placerat urna, at efficitur eros lacus at dui. In
            suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante.
          </p>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.Content>
        <FeaturePanel.Aside>
          <img
            src="/sample-imgs/cu-aerial.jpg"
            alt="Aerial view of Carleton University"
            style={{ objectPosition: '50% 50%' }}
          />
        </FeaturePanel.Aside>
      </FeaturePanel>
    </Main>
  ),
}

export const ImageOnLeft: Story = {
  ...ImageOnRigth,
  args: {
    ...ImageOnRigth.args,
    isDark: false,
    reverse: true,
  },
}

export const WithCallToAction: Story = {
  args: {
    isDark: false,
    maxWidth: '5xl',
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content
          title="Considering the Biomedical Engineering MEng?"
          preHeader="Check your eligibility before you apply"
        >
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi quis velit est. Quisque convallis risus sit
            amet magna auctor luctus.
          </p>
        </FeaturePanel.Content>
        <FeaturePanel.Aside>
          <ButtonGroup>
            <Button color="red" icon="arrow-right" title="Upload Your Transcript" type="button" iconPosition="right" />
          </ButtonGroup>
        </FeaturePanel.Aside>
      </FeaturePanel>
    </Main>
  ),
}

export const WithLongCallToAction: Story = {
  args: {
    ...WithCallToAction.args,
    isDark: true,
  },
  render: (args) => (
    <Main maxWidth="7xl">
      <FeaturePanel {...args}>
        <FeaturePanel.Content
          title="Considering the Biomedical Engineering MEng?"
          preHeader="Check your eligibility before you apply"
        >
          <p>Upload your transcript to receive preliminary feedback.</p>
        </FeaturePanel.Content>
        <FeaturePanel.Aside>
          <ButtonGroup>
            <Button
              title="Upload Your Transcript to Receive Preliminary Feedback"
              type="button"
              icon="arrow-right"
              iconPosition="right"
            />
          </ButtonGroup>
        </FeaturePanel.Aside>
      </FeaturePanel>
    </Main>
  ),
}
