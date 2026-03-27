const { HomePageLocators } = require('./HomePageLocators');

/**
 * Action methods for the Shady Meadows B&B public homepage.
 * Inherits locators from HomePageLocators.
 */
class HomePageMethods extends HomePageLocators {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
  }

  /** Navigate to the public homepage */
  async navigate() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  /** Get the visible room type names from the public homepage */
  async getRoomTypes() {
    const count = await this.roomHeaders.count();
    const types = [];
    for (let i = 0; i < count; i++) {
      types.push(await this.roomHeaders.nth(i).innerText());
    }
    return types;
  }

  /**
   * Get comprehensive details for the first room via REST API (more reliable than UI scraping)
   * @returns {Promise<{type: string, roomName: string, roomPrice: number, roomId: number, description: string, features: string[], detailsText: string}>}
   */
  async getFirstRoomDetails() {
    try {
      // Call the room API to get structured data (note: /api prefix in the URL)
      const response = await this.page.request.get('https://automationintesting.online/api/room');
      
      // Check if response is successful
      if (!response.ok()) {
        throw new Error(`API returned status ${response.status()}`);
      }
      
      // Check content type
      const contentType = response.headers()['content-type'];
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        throw new Error(`Expected JSON but got ${contentType}. Response: ${text.substring(0, 100)}`);
      }
      
      const data = await response.json();
      
      if (!data.rooms || data.rooms.length === 0) {
        throw new Error('No rooms returned from API');
      }
      
      const firstRoom = data.rooms[0];
      
      const features = firstRoom.features || firstRoom.amenities || [];

      return {
        type: firstRoom.type,
        roomName: firstRoom.roomName,
        roomPrice: firstRoom.roomPrice,
        roomId: firstRoom.roomid,
        description: firstRoom.description || '',
        features,
        detailsText: features.join(', '),
      };
    } catch (error) {
      console.error('Error fetching room details from API:', error);
      throw error;
    }
  }
}

module.exports = { HomePageMethods };
