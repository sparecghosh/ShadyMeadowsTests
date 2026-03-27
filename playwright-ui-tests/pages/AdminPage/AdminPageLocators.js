/**
 * Locators for the Shady Meadows B&B admin panel.
 * Uses Playwright's user-facing locators (getByRole, getByLabel, getByText).
 */
class AdminPageLocators {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  // --------------- Login Locators ---------------

  get usernameInput() {
    return this.page.getByLabel('Username');
  }

  get passwordInput() {
    return this.page.getByLabel('Password');
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  // --------------- Dashboard Locators ---------------

  get logoutButton() {
    return this.page.getByRole('button', { name: /logout/i });
  }

  get roomsNavLink() {
    return this.page.getByRole('link', { name: /rooms/i });
  }

  get inboxHeader() {
    return this.page.getByRole('link', { name: /messages/i });
  }

  // --------------- Room Details Locators ---------------

  get roomRows() {
    return this.page.locator('.detail, .room-details, [id^="roomName"], p.room-details');
  }
}

module.exports = { AdminPageLocators };
