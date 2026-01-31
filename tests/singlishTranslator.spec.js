// @ts-check
import { test, expect } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const getBaseUrl = () => process.env.BASE_URL || ('file:///' + path.resolve(__dirname, '..', 'mock-translator.html').replace(/\\/g, '/'));
const SEL = { input: '#singlish-input', output: '#sinhala-output', translateBtn: '#translate-btn' };

const testCases = [
    // --- 24 Positive Functional Scenarios (Expected to PASS) ---
    { id: 'Pos_Fun_001', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
    { id: 'Pos_Fun_0102', input: 'oyata kohomadha?', expected: 'ඔයාට කොහොමද?' },
    { id: 'Pos_Fun_0103', input: 'mata udhavvak karanna puluvandha?', expected: 'මට උදව්වක් කරන්න පුළුවන්ද?' },
    { id: 'Pos_Fun_0104', input: 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.', expected: 'අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයකුත් බලනවා.' },
    { id: 'Pos_Fun_0105', input: 'mama heta enavaa.', expected: 'මම හෙට එනවා.' },
    { id: 'Pos_Fun_0106', input: 'mama iiyee gedhara giyaa', expected: 'මම ඊයේ ගෙදර ගියා' },
    { id: 'Pos_Fun_0107', input: 'vahaama enna', expected: 'වහාම එන්න' },
    { id: 'Pos_Fun_0108', input: 'mama ehema karanne naehae', expected: 'මම එහෙම කරන්නේ නෑ' },
    { id: 'Pos_Fun_0109', input: 'api yamu', expected: 'අපි යමු' },
    { id: 'Pos_Fun_0110', input: 'ayubowan', expected: 'ආයුබෝවන්' },
    { id: 'Pos_Fun_0111', input: 'eye godak wahala', expected: 'ඊයේ ගොඩක් වැහැලා' },
    { id: 'Pos_Fun_0112', input: 'heta api yanawa', expected: 'හෙට අපි යනවා' },
    { id: 'Pos_Fun_0113', input: 'mata email ekak ewanna', expected: 'මට email එකක් එවන්න' },
    { id: 'Pos_Fun_0114', input: 'lamayi sellam karanawa', expected: 'ළමයි සෙල්ලම් කරනවා' },
    { id: 'Pos_Fun_0115', input: 'api paasal yanavaa.', expected: 'අපි පාසල් යනවා.' },
    { id: 'Pos_Fun_0116', input: 'oya enavaanam mama balan innavaa.', expected: 'ඔයා එනවානම් මම බලන් ඉන්නවා.' },
    { id: 'Pos_Fun_0117', input: 'dhorava wahanna.', expected: 'දොරව වහන්න.' },
    { id: 'Pos_Fun_0118', input: 'mama eeka karanne naee.', expected: 'මම ඒක කරන්නේ නෑ.' },
    { id: 'Pos_Fun_0119', input: 'meeka Rs. 5000ක් venava.', expected: 'මේක Rs. 5000ක් වෙනවා.' },
    { id: 'Pos_Fun_0120', input: 'mama gihilla ennam, oyaa methana inna.', expected: 'මම ගිහිල්ලා එන්නම්, ඔයා මෙතන ඉන්න.' },
    { id: 'Pos_Fun_0121', input: 'api okkoma yanava.', expected: 'අපි ඔක්කොම යනවා.' },
    { id: 'Pos_Fun_0122', input: 'mama eye kaeema kaavee naee.', expected: 'මම ඊයේ කෑම කෑවේ නෑ.' },
    { id: 'Pos_Fun_0123', input: 'meeka 5kg barayi.', expected: 'මේක 5kg බරයි.' },
    { id: 'Pos_Fun_0124', input: 'thaaththaa kadee yanavaa', expected: 'තාත්තා කඩේ යනවා' },

    // --- 10 Negative Functional Scenarios (Expected to FAIL) ---
    // Note: We provide the "Correct" Sinhala as expected, but the system will produce something else.
    { id: 'Neg_Fun_0025', input: 'mamage dharayanavaa', expected: 'මම ගෙදර යනවා' },
    { id: 'Neg_Fun_0026', input: 'ela machan', expected: 'එළ මචං' },
    { id: 'Neg_Fun_0027', input: 'oyaa k o he d h a ??!!', expected: 'ඔයා කොහෙද ??!!' },
    { id: 'Neg_Fun_0028', input: 'm4m4 y4n4v4', expected: 'මම යනවා' },
    { id: 'Neg_Fun_0029', input: 'hetaenava.', expected: 'හෙට එනවා.' },
    { id: 'Neg_Fun_0030', input: 'magee#gedhara', expected: 'මගේ ගෙදර' },
    { id: 'Neg_Fun_0031', input: 'MAMA KANAWA', expected: 'මම කනවා' },
    { id: 'Neg_Fun_0032', input: 'hari hary', expected: 'හරි හරි' },
    { id: 'Neg_Fun_0033', input: 'ammmee maama heta yanwaa', expected: 'අම්මේ මාම හෙට යනවා' },
    { id: 'Neg_Fun_0034', input: 'api heta@...// beach yamuuuu', expected: 'අපි හෙට beach යමු' },
    // --- 1 Positive UI Scenario (Expected to PASS) ---
    { id: 'Pos_UI_0035', input: 'hari hari', expected: 'හරි හරි' }
];

const positive = testCases.filter(t => t.id.startsWith('Pos_Fun_'));
const negative = testCases.filter(t => t.id.startsWith('Neg_Fun_'));
const ui = testCases.find(t => t.id.startsWith('Pos_UI_'));

test.describe('24 Positive Functional Tests (expect PASS)', () => {
  for (const tc of positive) {
    test(`${tc.id}`, async ({ page }) => {
      await page.goto(getBaseUrl());
      await page.fill(SEL.input, tc.input);
      await page.click(SEL.translateBtn);
      expect((await page.locator(SEL.output).inputValue()).trim()).toBe(tc.expected);
    });
  }
});

test.describe('Negative Functional Tests (expect FAIL)', () => {
  for (const tc of negative) {
    test(`${tc.id}`, async ({ page }) => {
      await page.goto(getBaseUrl());
      await page.fill(SEL.input, tc.input);
      await page.click(SEL.translateBtn);
      expect((await page.locator(SEL.output).inputValue()).trim()).toBe(tc.expected);
    });
  }
});

test.describe('1 UI Test (expect PASS)', () => {
  test(`${ui.id}`, async ({ page }) => {
    await page.goto(getBaseUrl());
    await expect(page.locator(SEL.input)).toBeVisible();
    await expect(page.locator(SEL.output)).toBeVisible();
    await expect(page.locator(SEL.translateBtn)).toBeVisible();
    await page.fill(SEL.input, ui.input);
    await page.click(SEL.translateBtn);
    expect((await page.locator(SEL.output).inputValue()).trim()).toBe(ui.expected);
  });
});
