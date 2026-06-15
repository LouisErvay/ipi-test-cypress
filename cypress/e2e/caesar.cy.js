/// <reference types="cypress" />

context('Actions', () => {
    beforeEach(() => {
      cy.visit('../../app/caesar/index.html')
      // Automatiser la complétion du formulaire

      // Automatiser la validation du formulaire

      // Vérifier l'affichage du bon résultat
    })
    it('should encrypt ABC to DEF with a shift of 3', () => {
        cy.get('input[id="shift"]').type('3')
        cy.get('input[id="input"]').type('ABC')
        cy.get('button[id="encrypt"]').click()
        cy.get('p[id="output"]').should('have.text', 'DEF')
    })
    it('should decrpyt DEF to ABC with a shift of 3', () => {
        cy.get('input[id="shift"]').type('3')
        cy.get('input[id="input"]').type('DEF')
        cy.get('button[id="decrypt"]').click()
        cy.get('p[id="output"]').should('have.text', 'ABC')
    })

    it('should encrypt "Bonjour comment allez vous" to "Jwvrwcz kwuumvb ittmh dwca" with a shift of 8', () => {
        cy.get('input[id="shift"]').type('8')
        cy.get('input[id="input"]').type('Bonjour comment allez vous')
        cy.get('button[id="encrypt"]').click()
        cy.get('p[id="output"]').should('have.text', 'Jwvrwcz kwuumvb ittmh dwca')
    })

    it('should decrypt "Jwvrwcz kwuumvb ittmh dwca" to "Bonjour comment allez vous" with a shift of 8', () => {
        cy.get('input[id="shift"]').type('8')
        cy.get('input[id="input"]').type('Jwvrwcz kwuumvb ittmh dwca')
        cy.get('button[id="decrypt"]').click()
        cy.get('p[id="output"]').should('have.text', 'Bonjour comment allez vous')
    })
})