describe('Feature Panel', () => {
  it('shows the leading border and positions the action beside the text without an image', () => {
    cy.viewport(1440, 900)
    cy.visit('/iframe.html?id=components-feature-panel--without-image')
    cy.get('.cu-feature-panel').should('have.css', 'max-width', '1280px').and('have.css', 'border-left-width', '8px')
    cy.get('.cu-feature-panel').should('have.class', 'bg-cu-black').and('have.prop', 'offsetWidth', 1280)
    cy.get('.cu-feature-panel img').should('not.exist')
    cy.get('.cu-feature-panel-content').then(($content) => {
      cy.get('.cu-feature-panel-actions').should(($actions) => {
        expect($actions[0].getBoundingClientRect().left).to.be.greaterThan($content[0].getBoundingClientRect().right)
      })
    })
    cy.viewport(375, 812)
    cy.get('.cu-feature-panel-content').then(($content) => {
      cy.get('.cu-feature-panel-actions').should(($actions) => {
        expect($actions[0].getBoundingClientRect().top).to.be.greaterThan($content[0].getBoundingClientRect().bottom)
      })
    })
  })

  it('shows an image without a leading border and stacks on small screens', () => {
    cy.viewport(1440, 900)
    cy.visit('/iframe.html?id=components-feature-panel--with-image')
    cy.get('.cu-feature-panel').should('have.css', 'max-width', '1024px').and('have.css', 'border-left-width', '0px')
    cy.get('.cu-feature-panel').should('have.class', 'bg-cu-black-50').and('have.prop', 'offsetWidth', 1024)
    cy.get('.cu-feature-panel img').should('have.attr', 'alt', 'Aerial view of Carleton University').and('be.visible')
    cy.get('.cu-feature-panel-actions').then(($actions) => {
      cy.get('.cu-feature-panel img').should(($image) => {
        expect($image[0].getBoundingClientRect().left).to.be.greaterThan($actions[0].getBoundingClientRect().left)
      })
    })
    cy.viewport(375, 812)
    cy.get('.cu-feature-panel-actions').then(($actions) => {
      cy.get('.cu-feature-panel img').should(($image) => {
        expect($image[0].getBoundingClientRect().top).to.be.greaterThan($actions[0].getBoundingClientRect().bottom)
      })
    })
  })
})
