describe('Feature Panel image position', () => {
  for (const [story, side] of [
    ['with-image', 'right'],
    ['with-image-left', 'left'],
  ]) {
    it(`shows the image on the ${side} on desktop`, () => {
      cy.viewport(1440, 900)
      cy.visit(`/iframe.html?id=components-feature-panel--${story}`)
      cy.get('.cu-feature-panel-content').then(($content) => {
        cy.get('.cu-feature-panel img')
          .should('be.visible')
          .should(($image) => {
            const image = $image[0].getBoundingClientRect()
            const content = $content[0].getBoundingClientRect()
            if (side === 'left') {
              expect(image.right).to.be.at.most(content.left)
            } else {
              expect(image.left).to.be.at.least(content.right)
            }
          })
      })
      cy.viewport(375, 812)
      cy.get('.cu-feature-panel img').should('not.be.visible')
    })
  }
})
