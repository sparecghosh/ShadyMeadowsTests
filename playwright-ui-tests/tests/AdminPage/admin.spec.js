// @ts-check
const { test, expect } = require('@playwright/test');
const { AdminPageMethods } = require('../../pages/AdminPage/AdminPageMethods');
const { HomePageMethods } = require('../../pages/HomePage/HomePageMethods');
const { testConfig } = require('../../config/testConfig');

test.describe('Admin Authentication & Dashboard', () => {
  /** @type {AdminPageMethods} */
  let adminPage;

  test.beforeEach(async ({ page }) => {
    adminPage = new AdminPageMethods(page);
  });

  async function loginAsAdmin() {
    await adminPage.navigate();
    await adminPage.login(testConfig.admin.username, testConfig.admin.password);
    await expect(adminPage.logoutButton).toBeVisible();
  }

  test('Admin can log in and reach the dashboard', async ({ page }) => {
    await loginAsAdmin();

    // Assert that you are redirected to the Dashboard/Inboxes view - Unable to Verify this as there is no such lables or Page Headers in the Admin panel. 
    // So for now verifying that the URL contains /admin and the Logout button is visible to confirm successful login and redirection to the admin dashboard.
    //*****TODO*******/
    //************** Update assertions or Raise bug after confirming requirement with PO ***************/
    await expect(page).toHaveURL(/\/admin/);
    await expect(adminPage.logoutButton).toHaveText(/Logout/i);
  });

  test('Admin Rooms tab details match public homepage', async ({ page }) => {

    const homePage = new HomePageMethods(page);
    await homePage.navigate();

    //Get room details
    const publicRoomDetails = await homePage.getFirstRoomDetails();
    console.log('Public Room Details from API:', publicRoomDetails);

    await loginAsAdmin();

    await adminPage.goToRooms();
    const roomDetails = await adminPage.getAdminRoomBlockByRoomNumber(publicRoomDetails.roomName);

    expect(roomDetails.roomName).toBe(publicRoomDetails.roomName);
    expect(roomDetails.type).toBe(publicRoomDetails.type);
    expect(roomDetails.price).toBe(publicRoomDetails.roomPrice.toString());
    expect(roomDetails.details).toBe(publicRoomDetails.detailsText);
  });
});
