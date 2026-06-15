/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
      cy.visit('../../app/index.html')
    })
    it('should display the hello world message', () => {
        cy.get('p').should('have.text', 'Hello World')
    })
})