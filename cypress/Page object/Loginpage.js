

class Login
{


txtUsername= "input[placeholder='Username']";
txtPassword=  "input[placeholder='Password']";
btnsubmit  =  "button[type='submit']";
lblmsg= '.oxd-topbar-header-breadcrumb > .oxd-text';



setUsername(Username)
{

    cy.get(this.txtUsername).type("Admin")

}

setPassword(Password)
{
    cy.get( this.txtPassword).type('admin123')

}

clicksubmit()

{
    cy.get(this.btnsubmit).click()

}

verifyLogin()

{

    cy.get(this.lblmsg).should('have.text' ,'Dashboard')

}



}

export default Login;