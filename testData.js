/**
 * Test data for Singlish Translator automation
 * - 24 Positive: valid inputs that should produce correct Sinhala output (PASS)
 * - Negative: invalid/malformed inputs - translator may produce wrong output (FAIL)
 * - 1 UI: verifies UI elements load correctly (PASS)
 */

// 24 Positive Functional Test Cases - expect translation to match
export const positiveTestCases = [
  { id: 'Pos_Fun_001', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_002', input: 'oyata kohomadha?', expected: 'ඔයාට කොහොමද?' },
  { id: 'Pos_Fun_003', input: 'mata udhavvak karanna puluvandha?', expected: 'මට උදව්වක් කරන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_004', input: 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.', expected: 'අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයකුත් බලනවා.' },
  { id: 'Pos_Fun_005', input: 'mama heta enavaa.', expected: 'මම හෙට එනවා.' },
  { id: 'Pos_Fun_006', input: 'mama iiyee gedhara giyaa', expected: 'මම ඊයේ ගෙදර ගියා' },
  { id: 'Pos_Fun_007', input: 'vahaama enna', expected: 'වහාම එන්න' },
  { id: 'Pos_Fun_008', input: 'mama ehema karanne naehae', expected: 'මම එහෙම කරන්නේ නැහැ' },
  { id: 'Pos_Fun_009', input: 'api yamu', expected: 'අපි යමු' },
  { id: 'Pos_Fun_010', input: 'ayubowan', expected: 'ආයුබෝවන්' },
  { id: 'Pos_Fun_011', input: 'eye godak wahala', expected: 'ඊයේ ගොඩක් වැහැලා' },
  { id: 'Pos_Fun_012', input: 'heta api yanawa', expected: 'හෙට අපි යනවා' },
  { id: 'Pos_Fun_013', input: 'mata email ekak ewanna', expected: 'මට email එකක් එවන්න' },
  { id: 'Pos_Fun_014', input: 'lamayi sellam karanawa', expected: 'ළමයි සෙල්ලම් කරනවා' },
  { id: 'Pos_Fun_015', input: 'api paasal yanavaa.', expected: 'අපි පාසල් යනවා.' },
  { id: 'Pos_Fun_016', input: 'oya enavaanam mama balan innavaa.', expected: 'ඔයා එනවානම් මම බලන් ඉන්නවා.' },
  { id: 'Pos_Fun_017', input: 'dhorava wahanna.', expected: 'දොරව වහන්න.' },
  { id: 'Pos_Fun_018', input: 'mama eeka karanne naee.', expected: 'මම ඒක කරන්නේ නෑ.' },
  { id: 'Pos_Fun_019', input: 'meeka Rs. 5000ක් venava.', expected: 'මේක Rs. 5000ක් වෙනවා.' },
  { id: 'Pos_Fun_020', input: 'mama gihilla ennam, oyaa methana inna.', expected: 'මම ගිහිල්ලා එන්නම්, ඔයා මෙතන ඉන්න.' },
  { id: 'Pos_Fun_021', input: 'api okkoma yanava.', expected: 'අපි ඔක්කොම යනවා.' },
  { id: 'Pos_Fun_022', input: 'mama eye kaeema kaavee naee.', expected: 'මම ඊයේ කෑම කෑවේ නෑ.' },
  { id: 'Pos_Fun_023', input: 'meeka 5kg barayi.', expected: 'මේක 5kg බරයි.' },
  { id: 'Pos_Fun_024', input: 'thaaththaa kadee yanavaa', expected: 'තාත්තා කඩේ යනවා' },
];

// Negative Functional Test Cases - invalid input, expect translation NOT to match (test will FAIL)
export const negativeTestCases = [
  { id: 'Neg_Fun_025', input: 'mamage dharayanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Neg_Fun_026', input: 'ela machan', expected: 'එළ මචං' },
  { id: 'Neg_Fun_027', input: 'oyaa k o he d h a ??!!', expected: 'ඔයා කොහෙද ??!!' },
  { id: 'Neg_Fun_028', input: 'm4m4 y4n4v4', expected: 'මම යනවා' },
  { id: 'Neg_Fun_029', input: 'hetaenava.', expected: 'හෙට එනවා.' },
  { id: 'Neg_Fun_030', input: 'magee#gedhara', expected: 'මගේ ගෙදර' },
  { id: 'Neg_Fun_031', input: 'MAMA KANAWA', expected: 'මම කනවා' },
  { id: 'Neg_Fun_032', input: 'hari hary', expected: 'හරි හරි' },
  { id: 'Neg_Fun_033', input: 'ammmee maama heta yanwaa', expected: 'අම්මේ මාම හෙට යනවා' },
  { id: 'Neg_Fun_034', input: 'api heta@...// beach yamuuuu', expected: 'අපි හෙට beach යමු' },
];

// 1 UI Test Case - verifies UI elements are present and functional
export const uiTestCase = { id: 'Pos_UI_035', input: 'hari hari', expected: 'හරි හරි' };
