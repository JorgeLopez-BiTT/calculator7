# Basic Calculator Happy Path Test Plan

## Application Overview

The Basic Calculator at https://testsheepnz.github.io/BasicCalculator.html is a web-based calculator designed for test automation practice. It provides two numeric input fields (First number, Second number), an operation dropdown (Add, Subtract, Multiply, Divide, Concatenate), a Calculate button, a read-only Answer field, an "Integers only" checkbox that truncates decimal results (disabled for Concatenate), and a Clear button that clears only the Answer field. A Build selector allows switching between a working Prototype and builds 1-9 that contain intentional defects. All happy path tests use the Prototype build.

## Test Scenarios

### 1. Addition

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add two positive whole numbers

**File:** `tests/addition/add-two-positive-integers.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html
    - expect: The page loads with the title 'Basic Calculator' and the Build selector defaults to 'Prototype'
  2. Confirm the Build dropdown is set to 'Prototype'
    - expect: The Build combobox shows 'Prototype' as the selected option
  3. Enter '10' in the First number field
    - expect: The First number field displays '10'
  4. Enter '5' in the Second number field
    - expect: The Second number field displays '5'
  5. Confirm the Operation dropdown is set to 'Add' (default)
    - expect: The Operation combobox shows 'Add' as the selected option
  6. Click the 'Calculate' button
    - expect: The Answer field displays '15'

#### 1.2. Add two decimal numbers

**File:** `tests/addition/add-two-decimal-numbers.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '1.5' in the First number field
    - expect: The First number field displays '1.5'
  3. Enter '2.3' in the Second number field
    - expect: The Second number field displays '2.3'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '3.8'

#### 1.3. Add a negative number and a positive number

**File:** `tests/addition/add-negative-and-positive.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '-5' in the First number field
    - expect: The First number field displays '-5'
  3. Enter '3' in the Second number field
    - expect: The Second number field displays '3'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '-2'

#### 1.4. Add two zeros

**File:** `tests/addition/add-two-zeros.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '0' in the First number field
    - expect: The First number field displays '0'
  3. Enter '0' in the Second number field
    - expect: The Second number field displays '0'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '0'

#### 1.5. Add two large numbers

**File:** `tests/addition/add-large-numbers.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '999999' in the First number field
    - expect: The First number field displays '999999'
  3. Enter '1' in the Second number field
    - expect: The Second number field displays '1'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '1000000'

#### 1.6. Add two whole numbers with Integers Only enabled

**File:** `tests/addition/add-integers-only-toggle.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '7' in the First number field
    - expect: The First number field displays '7'
  3. Enter '2' in the Second number field
    - expect: The Second number field displays '2'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Check the 'Integers only' checkbox
    - expect: The Integers only checkbox becomes checked
  6. Click the 'Calculate' button
    - expect: The Answer field displays '9' (whole number result is unaffected by integer truncation)

### 2. Subtraction

**Seed:** `tests/seed.spec.ts`

#### 2.1. Subtract a smaller number from a larger number

**File:** `tests/subtraction/subtract-smaller-from-larger.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '7' in the First number field
    - expect: The First number field displays '7'
  3. Enter '3' in the Second number field
    - expect: The Second number field displays '3'
  4. Select 'Subtract' from the Operation dropdown
    - expect: Operation dropdown shows 'Subtract'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '4'

#### 2.2. Subtract a larger number from a smaller number to get a negative result

**File:** `tests/subtraction/subtract-larger-from-smaller.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '3' in the First number field
    - expect: The First number field displays '3'
  3. Enter '7' in the Second number field
    - expect: The Second number field displays '7'
  4. Select 'Subtract' from the Operation dropdown
    - expect: Operation dropdown shows 'Subtract'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '-4'

#### 2.3. Subtract two equal numbers to get zero

**File:** `tests/subtraction/subtract-equal-numbers.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '5' in the First number field
    - expect: The First number field displays '5'
  3. Enter '5' in the Second number field
    - expect: The Second number field displays '5'
  4. Select 'Subtract' from the Operation dropdown
    - expect: Operation dropdown shows 'Subtract'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '0'

#### 2.4. Subtract with Integers Only enabled (whole number result)

**File:** `tests/subtraction/subtract-integers-only-toggle.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '10' in the First number field
    - expect: The First number field displays '10'
  3. Enter '3' in the Second number field
    - expect: The Second number field displays '3'
  4. Select 'Subtract' from the Operation dropdown
    - expect: Operation dropdown shows 'Subtract'
  5. Check the 'Integers only' checkbox
    - expect: The Integers only checkbox becomes checked
  6. Click the 'Calculate' button
    - expect: The Answer field displays '7'

### 3. Multiplication

**Seed:** `tests/seed.spec.ts`

#### 3.1. Multiply two positive whole numbers

**File:** `tests/multiplication/multiply-two-positive-integers.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '6' in the First number field
    - expect: The First number field displays '6'
  3. Enter '7' in the Second number field
    - expect: The Second number field displays '7'
  4. Select 'Multiply' from the Operation dropdown
    - expect: Operation dropdown shows 'Multiply'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '42'

#### 3.2. Multiply two decimal numbers

**File:** `tests/multiplication/multiply-two-decimal-numbers.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '2.5' in the First number field
    - expect: The First number field displays '2.5'
  3. Enter '4' in the Second number field
    - expect: The Second number field displays '4'
  4. Select 'Multiply' from the Operation dropdown
    - expect: Operation dropdown shows 'Multiply'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '10'

#### 3.3. Multiply two whole numbers with Integers Only enabled

**File:** `tests/multiplication/multiply-integers-only-toggle.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '5' in the First number field
    - expect: The First number field displays '5'
  3. Enter '3' in the Second number field
    - expect: The Second number field displays '3'
  4. Select 'Multiply' from the Operation dropdown
    - expect: Operation dropdown shows 'Multiply'
  5. Check the 'Integers only' checkbox
    - expect: The Integers only checkbox becomes checked
  6. Click the 'Calculate' button
    - expect: The Answer field displays '15'

#### 3.4. Multiply a number by zero

**File:** `tests/multiplication/multiply-by-zero.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '99' in the First number field
    - expect: The First number field displays '99'
  3. Enter '0' in the Second number field
    - expect: The Second number field displays '0'
  4. Select 'Multiply' from the Operation dropdown
    - expect: Operation dropdown shows 'Multiply'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '0'

### 4. Division

**Seed:** `tests/seed.spec.ts`

#### 4.1. Divide two numbers with an exact whole number result

**File:** `tests/division/divide-exact-integer-result.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '10' in the First number field
    - expect: The First number field displays '10'
  3. Enter '2' in the Second number field
    - expect: The Second number field displays '2'
  4. Select 'Divide' from the Operation dropdown
    - expect: Operation dropdown shows 'Divide'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '5'

#### 4.2. Divide two numbers resulting in a decimal answer

**File:** `tests/division/divide-decimal-result.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '10' in the First number field
    - expect: The First number field displays '10'
  3. Enter '4' in the Second number field
    - expect: The Second number field displays '4'
  4. Select 'Divide' from the Operation dropdown
    - expect: Operation dropdown shows 'Divide'
  5. Ensure the 'Integers only' checkbox is unchecked
    - expect: The Integers only checkbox is unchecked
  6. Click the 'Calculate' button
    - expect: The Answer field displays '2.5'

#### 4.3. Divide two numbers with Integers Only enabled to truncate decimal result

**File:** `tests/division/divide-integers-only-truncates-result.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '10' in the First number field
    - expect: The First number field displays '10'
  3. Enter '4' in the Second number field
    - expect: The Second number field displays '4'
  4. Select 'Divide' from the Operation dropdown
    - expect: Operation dropdown shows 'Divide'
  5. Check the 'Integers only' checkbox
    - expect: The Integers only checkbox becomes checked
  6. Click the 'Calculate' button
    - expect: The Answer field displays '2' (decimal portion truncated, not rounded)

#### 4.4. Divide a larger number by a smaller number with a repeating decimal

**File:** `tests/division/divide-repeating-decimal.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '10' in the First number field
    - expect: The First number field displays '10'
  3. Enter '3' in the Second number field
    - expect: The Second number field displays '3'
  4. Select 'Divide' from the Operation dropdown
    - expect: Operation dropdown shows 'Divide'
  5. Check the 'Integers only' checkbox
    - expect: The Integers only checkbox becomes checked
  6. Click the 'Calculate' button
    - expect: The Answer field displays '3' (10 / 3 = 3.333... truncated to 3)

### 5. Concatenation

**Seed:** `tests/seed.spec.ts`

#### 5.1. Concatenate two text strings

**File:** `tests/concatenation/concatenate-two-strings.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter 'Hello' in the First number field
    - expect: The First number field displays 'Hello'
  3. Enter 'World' in the Second number field
    - expect: The Second number field displays 'World'
  4. Select 'Concatenate' from the Operation dropdown
    - expect: Operation dropdown shows 'Concatenate'
  5. Verify the 'Integers only' checkbox is disabled
    - expect: The Integers only checkbox is greyed out and cannot be interacted with when Concatenate is selected
  6. Click the 'Calculate' button
    - expect: The Answer field displays 'HelloWorld'

#### 5.2. Concatenate two numeric strings

**File:** `tests/concatenation/concatenate-two-numeric-strings.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '42' in the First number field
    - expect: The First number field displays '42'
  3. Enter '100' in the Second number field
    - expect: The Second number field displays '100'
  4. Select 'Concatenate' from the Operation dropdown
    - expect: Operation dropdown shows 'Concatenate'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '42100' (numbers are treated as strings and joined, not added)

#### 5.3. Concatenate a number with a text string

**File:** `tests/concatenation/concatenate-number-with-string.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '123' in the First number field
    - expect: The First number field displays '123'
  3. Enter 'abc' in the Second number field
    - expect: The Second number field displays 'abc'
  4. Select 'Concatenate' from the Operation dropdown
    - expect: Operation dropdown shows 'Concatenate'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '123abc'

#### 5.4. Integers Only checkbox is disabled when Concatenate is selected

**File:** `tests/concatenation/concatenate-disables-integers-only.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add' and the Integers only checkbox is enabled
  3. Verify the 'Integers only' checkbox is enabled (not disabled)
    - expect: The Integers only checkbox is interactive and can be checked or unchecked
  4. Select 'Concatenate' from the Operation dropdown
    - expect: Operation dropdown shows 'Concatenate'
  5. Verify the 'Integers only' checkbox is now disabled
    - expect: The Integers only checkbox is disabled and cannot be interacted with
  6. Select 'Add' from the Operation dropdown again
    - expect: The Integers only checkbox becomes enabled again

### 6. Clear Button

**Seed:** `tests/seed.spec.ts`

#### 6.1. Clear button clears only the Answer field after a calculation

**File:** `tests/clear/clear-button-clears-answer-only.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '5' in the First number field
    - expect: The First number field displays '5'
  3. Enter '3' in the Second number field
    - expect: The Second number field displays '3'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '8'
  6. Click the 'Clear' button
    - expect: The Answer field is cleared and displays nothing
    - expect: The First number field still displays '5'
    - expect: The Second number field still displays '3'
    - expect: The Operation dropdown remains set to 'Add'

#### 6.2. Calculate again after using Clear to verify fresh calculation

**File:** `tests/clear/calculate-after-clear.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '4' in the First number field
    - expect: The First number field displays '4'
  3. Enter '6' in the Second number field
    - expect: The Second number field displays '6'
  4. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  5. Click the 'Calculate' button
    - expect: The Answer field displays '10'
  6. Click the 'Clear' button
    - expect: The Answer field is cleared
  7. Click the 'Calculate' button again without changing any inputs
    - expect: The Answer field displays '10' again, confirming calculations can be repeated after clearing

### 7. Build Selector

**Seed:** `tests/seed.spec.ts`

#### 7.1. Default build is Prototype on page load

**File:** `tests/build-selector/default-build-is-prototype.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html
    - expect: The page loads and the Build dropdown defaults to 'Prototype'
  2. Inspect the Build dropdown without making any changes
    - expect: The Build combobox shows 'Prototype' as the selected option

#### 7.2. Build selector contains Prototype and builds 1 through 9

**File:** `tests/build-selector/build-selector-options.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html
    - expect: The page loads successfully
  2. Click the Build dropdown to expand it
    - expect: The Build dropdown expands and shows all available options: 'Prototype', '1', '2', '3', '4', '5', '6', '7', '8', '9'

#### 7.3. Switching to Prototype build performs correct addition

**File:** `tests/build-selector/prototype-build-correct-addition.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html
    - expect: The page loads successfully
  2. Select 'Prototype' from the Build dropdown
    - expect: The Build dropdown displays 'Prototype'
  3. Enter '8' in the First number field
    - expect: The First number field displays '8'
  4. Enter '4' in the Second number field
    - expect: The Second number field displays '4'
  5. Select 'Add' from the Operation dropdown
    - expect: Operation dropdown shows 'Add'
  6. Click the 'Calculate' button
    - expect: The Answer field displays '12'

### 8. Integers Only Toggle - Cross-Operation

**Seed:** `tests/seed.spec.ts`

#### 8.1. Integers Only checkbox is enabled for Add, Subtract, Multiply, and Divide

**File:** `tests/integers-only/integers-only-enabled-for-math-ops.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Select 'Add' from the Operation dropdown and inspect the Integers only checkbox
    - expect: The Integers only checkbox is enabled
  3. Select 'Subtract' from the Operation dropdown and inspect the Integers only checkbox
    - expect: The Integers only checkbox is enabled
  4. Select 'Multiply' from the Operation dropdown and inspect the Integers only checkbox
    - expect: The Integers only checkbox is enabled
  5. Select 'Divide' from the Operation dropdown and inspect the Integers only checkbox
    - expect: The Integers only checkbox is enabled
  6. Select 'Concatenate' from the Operation dropdown and inspect the Integers only checkbox
    - expect: The Integers only checkbox is disabled

#### 8.2. Integers Only truncates a decimal division result

**File:** `tests/integers-only/integers-only-truncates-division.spec.ts`

**Steps:**
  1. Navigate to https://testsheepnz.github.io/BasicCalculator.html and confirm Build is 'Prototype'
    - expect: Page loads successfully with Prototype selected
  2. Enter '10' in the First number field
    - expect: The First number field displays '10'
  3. Enter '4' in the Second number field
    - expect: The Second number field displays '4'
  4. Select 'Divide' from the Operation dropdown
    - expect: Operation dropdown shows 'Divide'
  5. Ensure the Integers only checkbox is unchecked and click 'Calculate'
    - expect: The Answer field displays '2.5'
  6. Check the Integers only checkbox and click 'Calculate' again
    - expect: The Answer field displays '2' (the decimal is truncated, not rounded up to 3)
