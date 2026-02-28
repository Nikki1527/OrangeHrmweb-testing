import { ChainablePromiseElement } from 'webdriverio';

/**
 * BasePage class - Base class for all page objects
 * Contains common methods for element interaction and navigation
 */
export class BasePage {
  /**
   * Open a URL
   * @param url - URL to navigate to
   */
  async open(url: string): Promise<void> {
    await browser.navigateTo(url);
  }

  /**
   * Get page title
   * @returns Page title
   */
  async getPageTitle(): Promise<string> {
    return await browser.getTitle();
  }

  /**
   * Get page URL
   * @returns Current page URL
   */
  async getPageUrl(): Promise<string> {
    return await browser.getUrl();
  }

  /**
   * Click on a web element
   * @param selector - Element selector
   */
  async click(selector: string): Promise<void> {
    const element = await $(selector);
    await element.waitForClickable({ timeout: 5000 });
    await element.click();
  }

  /**
   * Set value in a text input field
   * @param selector - Element selector
   * @param value - Value to set
   * @param clearFirst - Whether to clear the field first (default: true)
   */
  async setText(selector: string, value: string, clearFirst: boolean = true): Promise<void> {
    const element = await $(selector);
    await element.waitForEnabled({ timeout: 5000 });
    if (clearFirst) {
      await element.clearValue();
    }
    await element.setValue(value);
  }

  /**
   * Get the text of an element
   * @param selector - Element selector
   * @returns Element text
   */
  async getText(selector: string): Promise<string> {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout: 5000 });
    return await element.getText();
  }

  /**
   * Check if element is displayed
   * @param selector - Element selector
   * @param timeout - Wait timeout in milliseconds
   * @returns True if displayed, false otherwise
   */
  async isDisplayed(selector: string, timeout: number = 5000): Promise<boolean> {
    try {
      const element = await $(selector);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if element exists
   * @param selector - Element selector
   * @returns True if element exists
   */
  async elementExists(selector: string): Promise<boolean> {
    const elements = await $$(selector);
    return elements.length > 0;
  }

  /**
   * Wait for element to be visible
   * @param selector - Element selector
   * @param timeout - Wait timeout in milliseconds (default: 10000)
   */
  async waitForElement(selector: string, timeout: number = 10000): Promise<void> {
    const element = await $(selector);
    await element.waitForDisplayed({ timeout });
  }

  /**
   * Wait for element to be clickable
   * @param selector - Element selector
   * @param timeout - Wait timeout in milliseconds (default: 5000)
   */
  async waitForClickable(selector: string, timeout: number = 5000): Promise<void> {
    const element = await $(selector);
    await element.waitForClickable({ timeout });
  }

  /**
   * Pause execution for a specified time
   * @param milliseconds - Time to pause in milliseconds
   */
  async pause(milliseconds: number): Promise<void> {
    await browser.pause(milliseconds);
  }

  /**
   * Get attribute value of an element
   * @param selector - Element selector
   * @param attribute - Attribute name
   * @returns Attribute value
   */
  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    const element = await $(selector);
    return await element.getAttribute(attribute);
  }

  /**
   * Submit a form
   * @param selector - Form selector
   */
  async submitForm(selector: string): Promise<void> {
    const form = await $(selector);
    await form.submitForm();
  }

  /**
   * Select value from dropdown by value
   * @param selector - Dropdown selector
   * @param value - Value to select
   */
  async selectByValue(selector: string, value: string): Promise<void> {
    const dropdown = await $(selector);
    await dropdown.selectByAttribute('value', value);
  }

  /**
   * Select value from dropdown by visible text
   * @param selector - Dropdown selector
   * @param text - Text to select
   */
  async selectByText(selector: string, text: string): Promise<void> {
    const dropdown = await $(selector);
    await dropdown.selectByVisibleText(text);
  }

  /**
   * Switch to iframe
   * @param selector - Iframe selector
   */
  async switchToIframe(selector: string): Promise<void> {
    const iframe = await $(selector);
    await browser.switchToFrame(iframe);
  }

  /**
   * Switch back from iframe to main content
   */
  async switchToDefaultContent(): Promise<void> {
    await browser.switchToFrame(null);
  }

  /**
   * Execute JavaScript in the browser
   * @param script - JavaScript code to execute
   * @param args - Arguments to pass to the script
   * @returns Result of script execution
   */
  async executeScript(script: string, ...args: any[]): Promise<any> {
    return await browser.execute((sc: string, ...a: any[]) => eval(sc), script, ...args);
  }

  /**
   * Get all elements matching a selector
   * @param selector - Element selector
   * @returns Array of elements
   */
  async getAllElements(selector: string): Promise<ChainablePromiseElement<WebdriverIO.Element>[]> {
    return await $$(selector);
  }

  /**
   * Get count of elements matching a selector
   * @param selector - Element selector
   * @returns Count of elements
   */
  async getElementCount(selector: string): Promise<number> {
    const elements = await $$(selector);
    return elements.length;
  }

  /**
   * Navigate back
   */
  async navigateBack(): Promise<void> {
    await browser.back();
  }

  /**
   * Refresh page
   */
  async refreshPage(): Promise<void> {
    await browser.refresh();
  }

  /**
   * Clear browser cookies
   */
  async clearCookies(): Promise<void> {
    await browser.deleteAllCookies();
  }

  /**
   * Take a screenshot
   * @param fileName - Name of the screenshot file
   */
  async takeScreenshot(fileName: string): Promise<void> {
    await browser.saveScreenshot(`./screenshots/${fileName}.png`);
  }
}
