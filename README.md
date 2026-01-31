# Singlish Translator – Playwright Automation Testing

##  Project Description
This project contains automated test cases for the **Swift Singlish Translator** web application.
The automation is implemented using **Playwright with JavaScript** to verify the correct translation
of Singlish sentences into Sinhala.

A total of **24 test cases** were automated covering different sentence structures such as
simple sentences, compound sentences, negative forms, commands, currency values,
and units of measurement.

---

## 🛠 Tools & Technologies Used
- Node.js
- Playwright
- JavaScript
- Visual Studio Code
- Chromium Browser

---

##  Project Structure
```
IT23562806
├── tests
│   └── singlishTranslator.spec.js
├── playwright.config.js
├── package.json
└── README.md
```

---

##  Test Cases Covered
- Simple sentences
- Questions
- Compound sentences
- Past and future tense
- Negative sentences
- Commands and instructions
- Greetings and daily usage sentences
- Currency values
- Units of measurement

**Total Automated Test Cases: 36**
- **24 Positive** – valid Singlish input → expect correct Sinhala (PASS)
- **10 Negative** – invalid/malformed input → expect mismatch (FAIL)
- **1 UI** – page loads, input/output/button visible (PASS)

---

##  How to Run the Test Cases

### Step 1: Install Node.js
Download and install Node.js from:
https://nodejs.org

Verify installation:
```bash
node -v
```

### Step 2: Install Playwright
```bash
npm install -D @playwright/test
npx playwright install
```

### Step 3: Run Test Cases
By default, tests use the included `mock-translator.html` (no server needed):
```bash
npm test
# or
npx playwright test --project=chromium --headed
```

To test against the real Swift Singlish Translator app, set `BASE_URL`:
```bash
set BASE_URL=https://your-translator-url.com
npx playwright test --project=chromium
```

### Step 4: View Test Report
```bash
npx playwright show-report
```

The HTML report will be available at:
http://localhost:9323

---

## Test Execution Result
- **24 positive tests** – PASS (correct translation for valid input)
- **10 negative tests** – FAIL (invalid input produces unexpected output, as designed)
- **1 UI test** – PASS (page elements load correctly)

---

##  Student Details
- Registration Number: **IT23562806**
- Assignment: Playwright Automation Testing
