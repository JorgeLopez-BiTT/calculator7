// spec: test plan - Basic Calculator
// url: https://testsheepnz.github.io/BasicCalculator.html

import { test, expect } from '@playwright/test';

test.describe('Suite 1: Addition', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
  });

  test('1.1 Add two positive whole numbers', async ({ page }) => {
    // Fill first=10, second=5, op=Add
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('5');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=15
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('15');
  });

  test('1.2 Add two decimal numbers', async ({ page }) => {
    // Fill first=1.5, second=2.3, op=Add
    await page.getByTestId('number1Field').fill('1.5');
    await page.getByTestId('number2Field').fill('2.3');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=3.8
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('3.8');
  });

  test('1.3 Add a negative and positive number', async ({ page }) => {
    // Fill first=-5, second=3, op=Add
    await page.getByTestId('number1Field').fill('-5');
    await page.getByTestId('number2Field').fill('3');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=-2
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('-2');
  });

  test('1.4 Add two zeros', async ({ page }) => {
    // Fill first=0, second=0, op=Add
    await page.getByTestId('number1Field').fill('0');
    await page.getByTestId('number2Field').fill('0');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=0
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('0');
  });

  test('1.5 Add two large numbers', async ({ page }) => {
    // Fill first=999999, second=1, op=Add
    await page.getByTestId('number1Field').fill('999999');
    await page.getByTestId('number2Field').fill('1');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=1000000
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('1000000');
  });

  test('1.6 Add with Integers Only enabled', async ({ page }) => {
    // Fill first=7, second=2, op=Add, check integerSelect
    await page.getByTestId('number1Field').fill('7');
    await page.getByTestId('number2Field').fill('2');
    await page.getByTestId('integerSelect').click();
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=9
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('9');
  });
});

test.describe('Suite 2: Subtraction', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.getByTestId('selectOperationDropdown').selectOption(['Subtract']);
  });

  test('2.1 Subtract smaller from larger', async ({ page }) => {
    // Fill first=7, second=3, op=Subtract
    await page.getByTestId('number1Field').fill('7');
    await page.getByTestId('number2Field').fill('3');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=4
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('4');
  });

  test('2.2 Subtract larger from smaller (negative result)', async ({ page }) => {
    // Fill first=3, second=7, op=Subtract
    await page.getByTestId('number1Field').fill('3');
    await page.getByTestId('number2Field').fill('7');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=-4
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('-4');
  });

  test('2.3 Subtract equal numbers (zero)', async ({ page }) => {
    // Fill first=5, second=5, op=Subtract
    await page.getByTestId('number1Field').fill('5');
    await page.getByTestId('number2Field').fill('5');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=0
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('0');
  });

  test('2.4 Subtract with Integers Only', async ({ page }) => {
    // Fill first=10, second=3, op=Subtract, check integerSelect
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('3');
    await page.getByTestId('integerSelect').click();
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=7
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('7');
  });
});

test.describe('Suite 3: Multiplication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.getByTestId('selectOperationDropdown').selectOption(['Multiply']);
  });

  test('3.1 Multiply two positive integers', async ({ page }) => {
    // Fill first=6, second=7, op=Multiply
    await page.getByTestId('number1Field').fill('6');
    await page.getByTestId('number2Field').fill('7');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=42
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('42');
  });

  test('3.2 Multiply two decimal numbers', async ({ page }) => {
    // Fill first=2.5, second=4, op=Multiply
    await page.getByTestId('number1Field').fill('2.5');
    await page.getByTestId('number2Field').fill('4');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=10
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('10');
  });

  test('3.3 Multiply with Integers Only', async ({ page }) => {
    // Fill first=5, second=3, op=Multiply, check integerSelect
    await page.getByTestId('number1Field').fill('5');
    await page.getByTestId('number2Field').fill('3');
    await page.getByTestId('integerSelect').click();
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=15
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('15');
  });

  test('3.4 Multiply by zero', async ({ page }) => {
    // Fill first=99, second=0, op=Multiply
    await page.getByTestId('number1Field').fill('99');
    await page.getByTestId('number2Field').fill('0');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=0
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('0');
  });
});

test.describe('Suite 4: Division', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.getByTestId('selectOperationDropdown').selectOption(['Divide']);
  });

  test('4.1 Divide with exact integer result', async ({ page }) => {
    // Fill first=10, second=2, op=Divide
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('2');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=5
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('5');
  });

  test('4.2 Divide with decimal result (integers only unchecked)', async ({ page }) => {
    // Fill first=10, second=4, op=Divide (no integerSelect)
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('4');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=2.5
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('2.5');
  });

  test('4.3 Divide with Integers Only enabled (truncate)', async ({ page }) => {
    // Fill first=10, second=4, op=Divide, check integerSelect
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('4');
    await page.getByTestId('integerSelect').click();
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=2 (truncated)
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('2');
  });

  test('4.4 Divide repeating decimal with Integers Only', async ({ page }) => {
    // Fill first=10, second=3, op=Divide, check integerSelect
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('3');
    await page.getByTestId('integerSelect').click();
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=3 (truncated)
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('3');
  });
});

test.describe('Suite 5: Concatenation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.getByTestId('selectOperationDropdown').selectOption(['Concatenate']);
  });

  test('5.1 Concatenate two text strings', async ({ page }) => {
    // Fill first=Hello, second=World, op=Concatenate
    await page.getByTestId('number1Field').fill('Hello');
    await page.getByTestId('number2Field').fill('World');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=HelloWorld
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('HelloWorld');
  });

  test('5.2 Concatenate two numeric strings', async ({ page }) => {
    // Fill first=42, second=100, op=Concatenate
    await page.getByTestId('number1Field').fill('42');
    await page.getByTestId('number2Field').fill('100');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=42100
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('42100');
  });

  test('5.3 Concatenate number with string', async ({ page }) => {
    // Fill first=123, second=abc, op=Concatenate
    await page.getByTestId('number1Field').fill('123');
    await page.getByTestId('number2Field').fill('abc');
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=123abc
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('123abc');
  });

  test('5.4 Integers Only disabled for Concatenate', async ({ page }) => {
    // First select Add - checkbox should be enabled
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
    await expect(page.getByTestId('integerSelect')).toBeEnabled();
    // Select Concatenate - checkbox should be disabled
    await page.getByTestId('selectOperationDropdown').selectOption(['Concatenate']);
    await expect(page.getByTestId('integerSelect')).toBeDisabled();
    // Select Add again - checkbox should be enabled again
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
    await expect(page.getByTestId('integerSelect')).toBeEnabled();
  });
});

test.describe('Suite 6: Clear Button', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
  });

  test('6.1 Clear clears only answer field', async ({ page }) => {
    // Fill first=5, second=3, op=Add, calculate → 8
    await page.getByTestId('number1Field').fill('5');
    await page.getByTestId('number2Field').fill('3');
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
    await page.getByTestId('calculateButton').click();
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('8');
    // Click Clear
    await page.getByTestId('clearButton').click();
    // Verify answer is empty
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('');
    // Verify inputs still have 5 and 3
    await expect(page.getByTestId('number1Field')).toHaveValue('5');
    await expect(page.getByTestId('number2Field')).toHaveValue('3');
  });

  test('6.2 Calculate after clear', async ({ page }) => {
    // Fill first=4, second=6, op=Add → 10
    await page.getByTestId('number1Field').fill('4');
    await page.getByTestId('number2Field').fill('6');
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
    await page.getByTestId('calculateButton').click();
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('10');
    // Click Clear
    await page.getByTestId('clearButton').click();
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('');
    // Click Calculate again → 10
    await page.getByTestId('calculateButton').click();
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('10');
  });
});

test.describe('Suite 7: Build Selector', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
  });

  test('7.1 Default build is Prototype', async ({ page }) => {
    // Verify Build selector shows Prototype (value "0")
    await expect(page.getByTestId('selectBuild')).toHaveValue('0');
  });

  test('7.2 Build selector contains Prototype and builds 1-9', async ({ page }) => {
    const buildSelect = page.getByTestId('selectBuild');
    // Verify all 10 options exist: Prototype and 1-9
    await expect(buildSelect.locator('option')).toHaveCount(10);
    await expect(buildSelect.locator('option[value="0"]')).toHaveText('Prototype');
    await expect(buildSelect.locator('option[value="1"]')).toHaveText('1');
    await expect(buildSelect.locator('option[value="2"]')).toHaveText('2');
    await expect(buildSelect.locator('option[value="3"]')).toHaveText('3');
    await expect(buildSelect.locator('option[value="4"]')).toHaveText('4');
    await expect(buildSelect.locator('option[value="5"]')).toHaveText('5');
    await expect(buildSelect.locator('option[value="6"]')).toHaveText('6');
    await expect(buildSelect.locator('option[value="7"]')).toHaveText('7');
    await expect(buildSelect.locator('option[value="8"]')).toHaveText('8');
    await expect(buildSelect.locator('option[value="9"]')).toHaveText('9');
  });

  test('7.3 Prototype build gives correct addition', async ({ page }) => {
    // Select Prototype build
    await page.getByTestId('selectBuild').selectOption('0');
    // Fill first=8, second=4, op=Add
    await page.getByTestId('number1Field').fill('8');
    await page.getByTestId('number2Field').fill('4');
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
    // Click Calculate
    await page.getByTestId('calculateButton').click();
    // Verify answer=12
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('12');
  });
});

test.describe('Suite 8: Integers Only Toggle - Cross-Operation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
  });

  test('8.1 Integers Only enabled for math ops and disabled for Concatenate', async ({ page }) => {
    const integerCheckbox = page.getByTestId('integerSelect');
    // Verify checkbox is enabled for Add
    await page.getByTestId('selectOperationDropdown').selectOption(['Add']);
    await expect(integerCheckbox).toBeEnabled();
    // Verify checkbox is enabled for Subtract
    await page.getByTestId('selectOperationDropdown').selectOption(['Subtract']);
    await expect(integerCheckbox).toBeEnabled();
    // Verify checkbox is enabled for Multiply
    await page.getByTestId('selectOperationDropdown').selectOption(['Multiply']);
    await expect(integerCheckbox).toBeEnabled();
    // Verify checkbox is enabled for Divide
    await page.getByTestId('selectOperationDropdown').selectOption(['Divide']);
    await expect(integerCheckbox).toBeEnabled();
    // Verify checkbox is disabled for Concatenate
    await page.getByTestId('selectOperationDropdown').selectOption(['Concatenate']);
    await expect(integerCheckbox).toBeDisabled();
  });

  test('8.2 Integers Only truncates division', async ({ page }) => {
    // Fill first=10, second=4, op=Divide, calculate without checkbox → 2.5
    await page.getByTestId('number1Field').fill('10');
    await page.getByTestId('number2Field').fill('4');
    await page.getByTestId('selectOperationDropdown').selectOption(['Divide']);
    await page.getByTestId('calculateButton').click();
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('2.5');
    // Check Integers Only checkbox
    await page.getByTestId('integerSelect').click();
    // Calculate again → 2 (truncated)
    await page.getByTestId('calculateButton').click();
    await expect(page.getByTestId('numberAnswerField')).toHaveValue('2');
  });
});
