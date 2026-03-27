const { AdminPageLocators } = require('./AdminPageLocators');

/**
 * Action methods for the Shady Meadows B&B admin panel.
 * Inherits locators from AdminPageLocators.
 */
class AdminPageMethods extends AdminPageLocators {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
  }

  /** Navigate to the admin login page */
  async navigate() {
    await this.page.goto('/admin');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Log in to the admin panel.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // Wait for redirect to admin dashboard after successful login
    await this.page.waitForURL(/\/admin/, { timeout: 15000 });
    await this.page.waitForLoadState('networkidle');
  }

  /** Navigate to the Rooms management tab within the admin panel */
  async goToRooms() {
    await this.roomsNavLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  /** Get room details visible in the admin Rooms panel */
  async getAdminRoomDetails() {
    await this.page.waitForTimeout(2000);
    const count = await this.roomRows.count();
    const details = [];
    for (let i = 0; i < count; i++) {
      details.push(await this.roomRows.nth(i).innerText());
    }
    return details;
  }

  /**
   * Find a room block from admin page text by room number.
   * The block format is: roomNumber, type, accessible, price, details
   * @param {string} roomNumber
    * @returns {Promise<{roomName: string, type: string, price: string, details: string}>}
   */
  async getAdminRoomBlockByRoomNumber(roomNumber) {
    const adminBodyText = await this.page.locator('body').innerText();
    const adminLines = adminBodyText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    for (let i = 0; i < adminLines.length - 4; i++) {
      if (adminLines[i] === roomNumber) {
        return {
          roomName: adminLines[i],
          type: adminLines[i + 1],
          price: adminLines[i + 3],
          details: adminLines[i + 4],
        };
      }
    }

    throw new Error(`Room ${roomNumber} not found in admin view`);
  }
}

module.exports = { AdminPageMethods };
