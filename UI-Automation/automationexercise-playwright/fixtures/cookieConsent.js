const { expect, errors } = require('@playwright/test');

const rejectLabels =
  /reject(?: all| (?:non[-\s]?essential|optional)(?: cookies?)?)?|decline|deny|only necessary|necessary only|essential only|отклонить|отказаться|только необходимые/i;
const settingsLabels =
  /manage options|manage (?:privacy )?choices|privacy settings|cookie settings|cookie preferences|настройки|управление данными/i;
const activeOptionalPreferenceSelector =
  'input[type="checkbox"]:checked[aria-label^="Consent ("], ' +
  'input[type="checkbox"]:checked[aria-label^="Legitimate interest ("], ' +
  'input[type="checkbox"]:checked[aria-label^="Согласие ("], ' +
  'input[type="checkbox"]:checked[aria-label^="Законный интерес ("]';
const confirmLabels =
  /^(?:confirm(?: choices)?|save(?: choices)?|apply(?: choices)?|подтвердить|сохранить|применить)$/i;

async function waitForOptionalVisibility(locator, timeout) {
  try {
    await locator.waitFor({ state: 'visible', timeout });
    return true;
  } catch (error) {
    if (error instanceof errors.TimeoutError) {
      return false;
    }
    throw error;
  }
}

async function handleCookieConsent(page) {
  const consentRoot = page.locator('.fc-consent-root');
  const consentDialog = consentRoot.getByRole('dialog');
  if (!(await waitForOptionalVisibility(consentDialog, 5000))) {
    return;
  }

  const rejectButton = consentDialog.getByRole('button', { name: rejectLabels });
  if (await waitForOptionalVisibility(rejectButton, 3000)) {
    await rejectButton.click();
    await expect(consentDialog).toBeHidden();
    return;
  }

  const settingsButton = consentDialog.getByRole('button', { name: settingsLabels });
  if (!(await waitForOptionalVisibility(settingsButton, 3000))) {
    throw new Error(
      'Cookie consent is visible, but no optional-cookie rejection or settings control was found.'
    );
  }

  await settingsButton.click();
  await expect(consentDialog).toBeVisible();

  const activeOptionalPreferences = consentDialog.locator(activeOptionalPreferenceSelector);
  while (await activeOptionalPreferences.count()) {
    const preferenceInput = activeOptionalPreferences.first();
    const visibleSlider = preferenceInput
      .locator('xpath=ancestor::label')
      .locator('.fc-slider-el');
    await visibleSlider.click();
  }

  const confirmButton = consentDialog.getByRole('button', { name: confirmLabels });
  await expect(confirmButton).toBeVisible();
  await confirmButton.click();
  await expect(consentDialog).toBeHidden();
}

module.exports = { handleCookieConsent };
