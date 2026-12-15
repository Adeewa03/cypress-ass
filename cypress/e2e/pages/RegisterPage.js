class RegisterPage {

  visit() {
    cy.visit('/')
    // cy.get('a[href="/register_client"]')

  }

  fillFullName(name) {
    cy.get('input[name="full_name"]').type(name)
  }

  fillEmail(email) {
    cy.get('input[name="email"]').type(email)
  }

  fillPhone(phone) {
    cy.get('input[name="phone_number"]').type(phone)
  }

  fillPassword(password) {
    cy.get('input[name="password"]').type(password)
  }

  submit() {
    cy.get('.btn.btn-gold').click()
  }

  register(fullName, email, phone, password) {
    // this.visit()
    this.fillFullName(fullName)
    this.fillEmail(email)
    this.fillPhone(phone)
    this.fillPassword(password)
    this.submit()
  }

  clickCreateAccount() {
    cy.get('a[href="/register_client"]')
      .first()
      .invoke('removeAttr', 'target')
      .click()
  }

// clickCreateAccount() {
//   cy.get('a[href="/register_client"]')
//     .should('have.length', 2)
//     .eq(1)
//     .invoke('removeAttr', 'target')
//     .click();

//   cy.url().should('include', '/register_client');
// }

}

export default RegisterPage;