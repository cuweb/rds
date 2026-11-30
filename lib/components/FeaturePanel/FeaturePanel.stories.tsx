import type { Meta, StoryObj } from '@storybook/react-vite'
import { FeaturePanel } from './FeaturePanel'
import { Main } from '../../layouts/Main/Main'
import { ButtonGroup } from '../ButtonGroup/ButtonGroup'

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
    width: 1280,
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
            suscipit dui eu cursus euismod. Aliquam purus augue, tincidunt aliquet porta id, lobortis at ante. Aliquam
            iaculis, sapien id dictum porttitor, nisi orci dapibus urna, faucibus malesuada metus odio quis dolor. Donec
            feugiat turpis risus, at condimentum orci placerat lacinia. Suspendisse aliquam nisl et libero tincidunt
            vulputate. Maecenas a ipsum in elit euismod eleifend. Fusce placerat elit vel dolor vulputate, id vestibulum
            libero aliquam. Vivamus mattis nisl nec neque auctor molestie.
          </p>
        </FeaturePanel.Content>
        <FeaturePanel.Actions>
          <ButtonGroup>
            <a href="/apply" className="cu-button cu-button--red">
              Upload Your Transcript
            </a>
          </ButtonGroup>
        </FeaturePanel.Actions>
      </FeaturePanel>
    </Main>
  ),
}

export const WithImage: Story = {
  args: {
    title: 'Accessibility',
    preHeader: 'Collaborative Specialization',
    background: 'dark',
    width: 1024,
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
        <FeaturePanel.Actions>
          <ButtonGroup>
            <a href="/accessibility" className="cu-button cu-button--red">
              Explore Accessibility
            </a>
          </ButtonGroup>
        </FeaturePanel.Actions>
      </FeaturePanel>
    </Main>
  ),
}
