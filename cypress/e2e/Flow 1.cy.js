import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage'
import users from '../fixtures/flow1.json';

const registerPage = new RegisterPage();
const loginPage = new LoginPage();

describe('Sign up', () => {
  Cypress.on('uncaught:exception', (err) => {
      if (err.message.includes("Cannot read properties of null")) {
        return false;
      }
    });
  beforeEach(() => {
    cy.visit('/');
  });

  it('should click on create account', () => {
    registerPage.clickCreateAccount();

    cy.url().should('include', '/register_client');
  });



it('should create a new account successfully', () => {
    cy.visit('/register_client')
  registerPage.register(
    users.valid.fullName,
    users.valid.email,
    users.valid.phone,
    users.valid.password
  );

  // cy.url().should('not.include', '/register_client');
});

it('should reject an invalid email format', () => {
    cy.visit('/register_client')
  registerPage.register(
    users.valid.fullName,
    users.invalid.email,
    users.valid.phone,
    users.valid.password
  );
 cy.contains('invalid email', { matchCase: false })
      .should('be.visible');
});

it('should reject a weak password', () => {
  cy.visit('/register_client');

  registerPage.register(
    users.valid.fullName,
    'new_test@yopmail.com',
    users.valid.phone,
    users.weakPassword
  );
});

it('should reject a phone number entered with a leading zero', () => {
  cy.visit('/register_client');

  registerPage.register(
    users.valid.fullName,
    'no_zero@yopmail.com',
    users.noZeroPhone,
    users.valid.password
  );

});

it('should reject an email that is already registered', () => {
  cy.visit('/register_client');

  registerPage.register(
    users.valid.fullName,
    users.existingEmail,
    users.valid.phone,
    users.valid.password
  );
});

 it('should sign in with valid credentials', () => {
 loginPage.visit();
  // cy.visit('/login')
  cy.env(['loginEmail', 'loginPassword']).then((env) => {

    loginPage.login(
      env.loginEmail,
      env.loginPassword,
    );

    cy.url().should('include', '/dashboard');

  });
});









//   it('verify that the page loads successfully', () => {
//   })


//   it('click on create account', () => {
  //  cy.get('a[href="/register_client"]')
//    .first()
//    .invoke('removeAttr', 'target')
//    .click()
//   })

//   it('should create a new account successfully', () => {
//   cy.visit('/register_client')

//   cy.get('input[name="full_name"]').type(users.valid.fullName)
//   cy.get('input[name="email"]').type(users.valid.email)
//   cy.get('input[name="phone_number"]').type(users.valid.phone)
//   cy.get('input[name="password"]').type(users.valid.password)

//   cy.get('.btn.btn-gold').click()
// })

// it('rejects invalid email format', () => {
//     cy.visit('/register_client')

//    cy.get('input[name="full_name"]').type(users.valid.fullName)
//     cy.get('input[name="email"]').type(users.invalid.email)
//     cy.get('input[name="phone_number"]').type(users.valid.phone)
//     cy.get('input[name="password"]').type(users.valid.password)

//     cy.get('.btn.btn-gold').click()

//   })

//    it('rejects a weak password', () => {
//     cy.visit('/register_client')

//     cy.get('input[name="full_name"]').type(users.valid.fullName)
//     cy.get('input[name="email"]').type('new_test@yopmail.com')
//     cy.get('input[name="phone_number"]').type(users.valid.phone)
//     cy.get('input[name="password"]').type(users.weakPassword)

//     cy.get('.btn.btn-gold').click()
// })

// it('rejects phone number entered with a leading zero', () => {
//     cy.visit('/register_client')

//     cy.get('input[name="full_name"]').type(users.valid.fullName)
//     cy.get('input[name="email"]').type('no_zero@yopmail.com')
//     cy.get('input[name="phone_number"]').type('08012345678')
//     cy.get('input[name="password"]').type(users.valid.password)

//     cy.get('.btn.btn-gold').click()
//   })

//   it('rejects an email that is already registered', () => {
//     cy.visit('/register_client')

//     cy.get('input[name="full_name"]').type(users.valid.fullName)
//     cy.get('input[name="email"]').type(users.existingEmail)
//     cy.get('input[name="phone_number"]').type(users.valid.phone)
//     cy.get('input[name="password"]').type(users.valid.password)

//     cy.get('.btn.btn-gold').click()

//   })

//   it('signs in with valid credentials', () => {
//     cy.visit('/login')

//     cy.get('input[name="email"]').type(Cypress.env('email'))
//     cy.get('input[name="password"]').type(Cypress.env('password'))

//     cy.get('.btn.btn-gold').click()

//     cy.url().should('include', '/dashboard')
//   })
})