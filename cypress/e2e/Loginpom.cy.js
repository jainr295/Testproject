//import Login from "../Page object/Loginpage"


describe('POM', () =>{

 
//General aaproach

// cy.eyesOpen({
//     appName: 'Test visul testing',
//     testName: 'My first JavaScript test!',
//    // browser: { width: 800, height: 600 },
//   });


it('LoginTest' , () =>{
  cy.viewport('samsung-note9')

    cy.visit("https://opensource-demo.orangehrmlive.com/")
    //cy.url().should('equal' , 'https://opensource-demo.orangehrmlive.com')
     
    

    // cy.eyesCheckWindow({
    //     tag: 'Login page',
        
    //    // browser: { width: 800, height: 600 },
    //   });

    cy.get("input[placeholder='Username']").type("Admin")
    cy.get("input[placeholder='Password']").type('admin123')
    cy.get("button[type='submit']").click()
    cy.title().should('eq' , 'Dashboard')
    //cy.log('pass test')
    
    //cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('have.text' ,'12Dashboard')  
    // cy.eyesCheckWindow({
    //     tag: 'form page',
        
    //    // browser: { width: 800, height: 600 },
    //   });

      
        // appName: 'Test visul testing',
        // testName: 'My first JavaScript test!',
       // browser: { width: 800, height: 600 },
     // });
    
     cy.eyesClose()
})

// it('LoginTest' , () =>{

//     cy.visit("https://opensource-demo.orangehrmlive.com/")
    
//     cy.fixtures('orangehrm').then((data)) 
//     // cy.get("input[placeholder='Username']").type("Admin")
//     // cy.get("input[placeholder='Password']").type('admin123')
//     // cy.get("button[type='submit']").click()
//     // cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('have.text' ,'Dashboard')
    
    
    
// //using POM 
//     const ln= new Login();
    
//     ln.setUsername("username")
//     ln.setPassword("admin123")
//     ln.clicksubmit()
//     ln.verifyLogin()
    

// })

})











