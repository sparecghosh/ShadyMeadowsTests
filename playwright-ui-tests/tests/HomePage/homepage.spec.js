// @ts-check
const { test, expect } = require('@playwright/test');
const { HomePageMethods } = require('../../pages/HomePage/HomePageMethods');

test.describe('Homepage Sanity', () => {

  test('Contact form is visible on the homepage', async ({ page }) => {
    const homePage = new HomePageMethods(page);
    await homePage.navigate();


    //Assert that the "Contact" form is visible - Asserting all form elemnts 
    //*******************TODO************
    //**************Clarify if the heardertext needs to be 'Contact' - uncomment assertion or Raise a bug based on PO****************** */

    await expect(homePage.contactHeading).toBeVisible();
    //await expect(homePage.contactHeading).toHaveText("Contact"); 
    // Verify that all contact form fields and the submit button are visible
    
    await expect(homePage.contactNameInput).toBeVisible();
    await expect(homePage.contactEmailInput).toBeVisible();
    await expect(homePage.contactPhoneInput).toBeVisible();
    await expect(homePage.contactSubjectInput).toBeVisible();
    await expect(homePage.contactDescriptionInput).toBeVisible();
    await expect(homePage.contactSubmitButton).toBeVisible();
  });

  test('Verify that the "Book this room" buttons are present for the listed room types', async ({ page }) => {
    const homePage = new HomePageMethods(page);
    await homePage.navigate();
    const bookButtons = homePage.bookRoomButtons;
    
        // Scroll to the first button to bring it into viewport - since requirement is vauge about whether i should click the Book now/ Booking button on top
    await bookButtons.first().scrollIntoViewIfNeeded();

    const count = await bookButtons.count();

    expect(count).toBeGreaterThan(0);
    expect(bookButtons.first()).toHaveText(/Book this room/i);
  });
});
