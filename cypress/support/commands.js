// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


//Custom command for Login

// Cypress.command.add("Loginapp" , (email, password)=>{

// cy.visit("#Email").type(email)
// cy.visit("Password").type(password)
// cy.visit(".button-1 login-button").click()


// })


// cypress.command.add("login" , (email , password)=>

// {

// cy.visit('https://naveenautomationlabs.com/opencart/index.php?route=account/login')
// cy.get('[id="input-email"]').type("email")
// cy.get('["id=input-password"]').type("password")
// cy.get('[type="submit"]').eq(0).click();





// })




