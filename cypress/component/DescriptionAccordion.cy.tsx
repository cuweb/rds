import { useState } from 'react'
import { DescriptionAccordion } from '../../lib/components/Description/DescriptionAccordion'
import type { AccordionStyleType } from '../../lib/components/Description/Description.Styles'

const EditableAccordion = ({ styleType }: { styleType: AccordionStyleType }) => {
  const [title, setTitle] = useState('')

  return (
    <dl>
      <DescriptionAccordion
        term={<input aria-label="Term" value={title} onChange={(event) => setTitle(event.target.value)} />}
        contentId="editable-panel"
        styleType={styleType}
      >
        Panel content
      </DescriptionAccordion>
    </dl>
  )
}

describe('Description accordion titles', () => {
  for (const styleType of ['default', 'card'] as const) {
    it(`supports editable titles in the ${styleType} variant`, () => {
      cy.mount(<EditableAccordion styleType={styleType} />)
      cy.get('[role="button"]').should('have.attr', 'aria-controls', 'editable-panel')
      cy.get('[role="button"]').focus().type('{enter}')
      cy.get('[role="button"]').should('have.attr', 'aria-expanded', 'true')
      cy.get('input').type('Updated title')
      cy.get('input').should('have.value', 'Updated title')
      cy.get('[role="button"]').should('have.attr', 'aria-controls', 'editable-panel')
      cy.get('#editable-panel').should('contain.text', 'Panel content')
    })
  }

  it('generates distinct linked panel IDs for React elements without an explicit ID', () => {
    cy.mount(
      <dl>
        <DescriptionAccordion term={<span>First</span>}>First content</DescriptionAccordion>
        <DescriptionAccordion term={<span>Second</span>}>Second content</DescriptionAccordion>
      </dl>,
    )
    cy.get('[role="button"]').then(($buttons) => {
      const ids = [...$buttons].map((button) => button.getAttribute('aria-controls'))
      expect(ids[0]).to.be.a('string').and.not.to.equal('')
      expect(ids[0]).not.to.equal(ids[1])
      cy.get('.accordion__content').each(($panel, index) => {
        expect($panel.attr('id')).to.equal(ids[index])
      })
    })
  })

  it('preserves panel IDs derived from plain text titles', () => {
    cy.mount(
      <dl>
        <DescriptionAccordion term="Existing Title">Content</DescriptionAccordion>
      </dl>,
    )
    cy.get('[role="button"]').should('have.attr', 'aria-controls', 'accordion-existing-title')
    cy.get('#accordion-existing-title').should('contain.text', 'Content')
  })
})
