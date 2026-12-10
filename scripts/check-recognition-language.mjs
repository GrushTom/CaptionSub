import assert from "node:assert/strict";
import {
  detectRecognitionLanguage,
  normalizeRecognitionLanguages,
  recognitionLanguageAllowed,
} from "../src/recognition-language.ts";

const allowed = ["Chinese", "English", "Japanese"];

for (const text of ["Good morning", "Thank you", "Nice to meet you", "Just checking", "Testing"]) {
  assert.equal(detectRecognitionLanguage(text).language, "en", `Expected English detection for ${text}`);
  assert.equal(recognitionLanguageAllowed(text, allowed), true, `Expected ${text} to pass the selected languages`);
}
assert.equal(detectRecognitionLanguage("Hello world", allowed).language, "en");
assert.equal(recognitionLanguageAllowed("Hello world", allowed), true);

for (const text of ["Merci beaucoup", "Très bien", "Comment allez-vous ?", "Je parle français."]) {
  const detection = detectRecognitionLanguage(text);
  assert.equal(detection.language, "fr", `Expected French detection for ${text}`);
  assert.equal(detection.reliable, true, `Expected reliable French detection for ${text}`);
  assert.equal(recognitionLanguageAllowed(text, allowed), false, `Expected French text to be filtered: ${text}`);
}

assert.deepEqual(detectRecognitionLanguage("今日はテストです。"), { language: "ja", confidence: 1, reliable: true });
assert.equal(recognitionLanguageAllowed("中文测试", allowed), true);
assert.equal(recognitionLanguageAllowed("안녕하세요", allowed), false);
assert.equal(recognitionLanguageAllowed("Merci beaucoup", ["French"]), true);
assert.equal(recognitionLanguageAllowed("Thank you", ["French"]), false);
assert.equal(recognitionLanguageAllowed("Hej, hur mår du?", ["English"]), false);
assert.equal(recognitionLanguageAllowed("Hey", ["English"]), false);
assert.equal(recognitionLanguageAllowed("Ça va", ["English"]), false);
assert.equal(recognitionLanguageAllowed("Guten Morgen", ["English"]), false);
assert.equal(recognitionLanguageAllowed("Terima kasih", ["English", "Indonesian"]), true);
assert.equal(recognitionLanguageAllowed("Terima kasih", ["Malay"]), true);
assert.equal(recognitionLanguageAllowed("Kamusta ka?", ["Filipino"]), true);
assert.equal(recognitionLanguageAllowed("你好", ["Cantonese"]), true);
assert.equal(recognitionLanguageAllowed("你好", ["English", "Cantonese"], "Cantonese"), true);
assert.equal(recognitionLanguageAllowed("Good morning", ["Ukrainian"], "English"), false);
assert.equal(recognitionLanguageAllowed("Anything", []), true);
assert.equal(recognitionLanguageAllowed("Thank you", allowed, "fr-FR"), false);
assert.equal(recognitionLanguageAllowed("Merci beaucoup", allowed, "en-US"), true);
assert.equal(recognitionLanguageAllowed("Terima kasih", ["Indonesian"], "id-ID"), true);
assert.equal(recognitionLanguageAllowed("Terima kasih", ["Indonesian"], "ms-MY"), false);
assert.equal(recognitionLanguageAllowed("Terima kasih", ["Cantonese"], "zh-CN"), false);
assert.equal(recognitionLanguageAllowed("多谢晒", ["Cantonese"], "yue-HK"), true);
assert.equal(detectRecognitionLanguage("2026").language, null);
assert.deepEqual(normalizeRecognitionLanguages([" english ", "ENGLISH", "French", null]), ["English", "French"]);

console.log("PASS: short English and French, unsupported-language filtering, CJK scripts, backend language metadata and empty filters");
