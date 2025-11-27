
import login3 from '../fixtures/Login.json'
describe('POM', () =>{
    //General aaproach
    
    it('LoginTest' , () =>{
    
        cy.login("rahul.jain54@yahoo.com" , "Newyear@123456")



    })

})




//3rd approach fixture file-----


it('LoginTest' , () =>{
    
    cy.login(login3.email , login3.password)



})



