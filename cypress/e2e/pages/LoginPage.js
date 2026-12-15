
class LoginPage {

  visit() {
    cy.visit('/login');
  }

  enterEmail(email) {
    cy.get('input[name="email"]').type(email);
  }

  enterPassword(password) {
    cy.get('input[name="password"]').type(password, { log: false });
  }

  clickLogin() {
    cy.get('.btn.btn-gold').click();
  }

  login(email, password) {
    // this.visit();
    this.enterEmail(email);
    this.enterPassword(password);
    this.clickLogin();
  }
}

export default LoginPage;
