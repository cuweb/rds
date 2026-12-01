import { mount } from 'cypress/react'
import { WideImage } from './WideImage'

describe('<WideImage />', () => {
  it('hides the header underline by default', () => {
    mount(<WideImage title="Wide image" />)

    cy.get('h2').should('not.have.class', 'after:h-px')
  })

  it('shows the header underline when noUnderline is false', () => {
    mount(<WideImage title="Wide image" noUnderline={false} />)

    cy.get('h2').should('have.class', 'after:h-px')
  })
})
