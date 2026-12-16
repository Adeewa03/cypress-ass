
class EventPage {

  visit() {
    cy.visit('/dashboard');
  }

  clickNewEvent() {
  cy.contains('button', 'New Event').click();
}

  enterEventName(name) {
    cy.get('input[name="name"]').type(name);
  }

  enterEventDate(date) {
    cy.get('input[name="date"]').type(date);
  }

  enterEventTime(time) {
    cy.get('input[name="time"]').type(time);
  }

  enterEventVenue(venue) {
    cy.get('input[name="venue"]').type(venue);
  }

  enterEventCapacity(capacity) {
    cy.get('input[name="capacity"]').type(capacity);
  }

  enterEventSeats(seats) {
    cy.get('input[name="seats"]').type(seats);
  }

  enterEventDescription(description) {
    cy.get('textarea[name="description"]').type(description);
  }

  uploadEventBanner(filePath) {
    cy.get('input[name="banner_image"]').selectFile(filePath);
  }

  submitEvent() {
  cy.contains('button[type="submit"]', 'Create Event').click();
}

  createEvent(event) {
    this.enterEventName(event.name);
    this.enterEventDate(event.date);
    this.enterEventTime(event.time);
    this.enterEventVenue(event.venue);
    this.enterEventCapacity(event.capacity);
    this.enterEventSeats(event.seats);
    this.enterEventDescription(event.description);
    this.uploadEventBanner(event.banner);
    this.submitEvent();
  }
}

export default EventPage;
