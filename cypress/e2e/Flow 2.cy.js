
import EventPage from './pages/EventPage';
import LoginPage from './pages/LoginPage';
import eventData from '../fixtures/flow2.json';

const eventPage = new EventPage();
const loginPage = new LoginPage();

describe('Flow 2 - Event Set Up', () => {

  beforeEach(() => {
    Cypress.on('uncaught:exception', (err) => {

  if (err.message.includes("Cannot read properties of null (reading 'addEventListener')")) {
    return false;
  }

});
    loginPage.visit();

     cy.env(['loginEmail', 'loginPassword']).then((env) => {

    loginPage.login(
      env.loginEmail,
      env.loginPassword,
    );

    cy.url().should('include', '/dashboard');
  });
  });

  it('should create an event with valid details', () => {
    eventPage.clickNewEvent();

    eventPage.createEvent(eventData.validEvent);

    cy.contains(eventData.validEvent.name).should('be.visible');
  });

  it('should prevent event creation when the event name is empty', () => {
    eventPage.clickNewEvent();

    eventPage.enterEventDate(eventData.validEvent.date);
    eventPage.enterEventTime(eventData.validEvent.time);
    eventPage.enterEventVenue(eventData.validEvent.venue);
    eventPage.uploadEventBanner(eventData.validEvent.banner);

    eventPage.submitEvent();

    cy.get('input[name="name"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it('should prevent event creation when the event date is empty', () => {
    eventPage.clickNewEvent();

    eventPage.enterEventName(eventData.validEvent.name);
    eventPage.enterEventTime(eventData.validEvent.time);
    eventPage.enterEventVenue(eventData.validEvent.venue);
    eventPage.uploadEventBanner(eventData.validEvent.banner);

    eventPage.submitEvent();

    cy.get('input[name="date"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it('should prevent event creation when the event time is empty', () => {
    eventPage.clickNewEvent();

    eventPage.enterEventName(eventData.validEvent.name);
    eventPage.enterEventDate(eventData.validEvent.date);
    eventPage.enterEventVenue(eventData.validEvent.venue);
    eventPage.uploadEventBanner(eventData.validEvent.banner);

    eventPage.submitEvent();

    cy.get('input[name="time"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it('should prevent event creation when the venue is empty', () => {
    eventPage.clickNewEvent();

    eventPage.enterEventName(eventData.validEvent.name);
    eventPage.enterEventDate(eventData.validEvent.date);
    eventPage.enterEventTime(eventData.validEvent.time);
    eventPage.uploadEventBanner(eventData.validEvent.banner);

    eventPage.submitEvent();

    cy.get('input[name="venue"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

  it('should prevent event creation when the date is in the past', () => {
    eventPage.clickNewEvent();

    eventPage.enterEventName(eventData.pastEvent.name);
    eventPage.enterEventDate(eventData.pastEvent.date);
    eventPage.enterEventTime(eventData.pastEvent.time);
    eventPage.enterEventVenue(eventData.pastEvent.venue);
    eventPage.uploadEventBanner(eventData.pastEvent.banner);

    eventPage.submitEvent();

    cy.get('input[name="date"]').then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  });

});
