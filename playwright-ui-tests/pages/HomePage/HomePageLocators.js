/**
 * Locators for the Shady Meadows B&B public homepage.
 * Uses Playwright's recommended user-facing locators (getByRole, getByText, getByTestId).
 */
class HomePageLocators {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  // --------------- Contact Form Locators ---------------

  get contactHeading() {
    return this.page.getByRole('heading', { name: 'Send Us a Message' });
  }

  get contactNameInput() {
    return this.page.getByTestId('ContactName');
  }

  get contactEmailInput() {
    return this.page.getByTestId('ContactEmail');
  }

  get contactPhoneInput() {
    return this.page.getByTestId('ContactPhone');
  }

  get contactSubjectInput() {
    return this.page.getByTestId('ContactSubject');
  }

  get contactDescriptionInput() {
    return this.page.getByTestId('ContactDescription');
  }

  get contactSubmitButton() {
    return this.page.getByRole('button', { name: /submit/i });
  }

  // --------------- Room Locators ---------------

  get roomCards() {
    return this.page.locator('.room-card');
  }

  get roomHeaders() {
    return this.page.locator('.hotel-room-info h3, .room-header');
  }

  get roomDescriptions() {
    return this.page.locator('.room-card p, .hotel-room-info p');
  }

  get roomAmenities() {
    return this.page.locator('.room-card [class*="icon"], .room-card svg, .amenity');
  }

  get roomPrices() {
    return this.page.locator('.room-card p:has-text("£"), .room-card p:has-text("per night")');
  }

  get bookRoomButtons() {
    return this.page.locator('.room-card .btn.btn-primary');
  }
}

module.exports = { HomePageLocators };
