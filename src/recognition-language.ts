import { eld } from "eld/medium";

export const RECOGNITION_LANGUAGES = [
  "Chinese",
  "English",
  "Japanese",
  "Korean",
  "Spanish",
  "French",
  "German",
  "Italian",
  "Portuguese",
  "Russian",
  "Arabic",
  "Vietnamese",
  "Thai",
  "Hindi",
  "Indonesian",
  "Turkish",
  "Dutch",
  "Polish",
  "Cantonese",
  "Czech",
  "Danish",
  "Filipino",
  "Finnish",
  "Icelandic",
  "Malay",
  "Norwegian",
  "Swedish",
  "Ukrainian",
] as const;

const LANGUAGE_CODES: Record<string, string> = {
  Chinese: "zh",
  English: "en",
  Japanese: "ja",
  Korean: "ko",
  Spanish: "es",
  French: "fr",
  German: "de",
  Italian: "it",
  Portuguese: "pt",
  Russian: "ru",
  Arabic: "ar",
  Vietnamese: "vi",
  Thai: "th",
  Hindi: "hi",
  Indonesian: "id",
  Turkish: "tr",
  Dutch: "nl",
  Polish: "pl",
  Cantonese: "yue",
  Czech: "cs",
  Danish: "da",
  Filipino: "tl",
  Finnish: "fi",
  Icelandic: "is",
  Malay: "ms",
  Norwegian: "no",
  Swedish: "sv",
  Ukrainian: "uk",
};

const LANGUAGE_NAMES = new Map(Object.entries(LANGUAGE_CODES).map(([name, code]) => [code, name]));
const LANGUAGE_ALIASES = new Map<string, string[]>([
  ["ms", ["Malay", "Indonesian"]],
  ["tl", ["Filipino"]],
  ["yue", ["Cantonese"]],
  // A transcript written only with Han characters cannot distinguish Mandarin from Cantonese.
  ["zh", ["Chinese", "Cantonese"]],
]);
const ELD_LANGUAGE_CODES: Record<string, string> = { ...LANGUAGE_CODES, Cantonese: "zh" };
const selectedLanguageDetector = eld.newInstance();

const SHORT_LANGUAGE_MARKERS = new Map<string, Set<string>>([
  ["en", new Set(["bye", "goodbye", "great", "hello", "hi", "no", "ok", "okay", "please", "thanks", "testing", "wait", "yes"])],
  ["fr", new Set(["bonjour", "merci", "non", "oui", "salut"])],
]);
const SHORT_LANGUAGE_PHRASES = new Map<string, string>([
  ["kamusta ka", "tl"],
  ["salamat", "tl"],
]);

export interface RecognitionLanguageDetection {
  language: string | null;
  confidence: number | null;
  reliable: boolean;
}

export function normalizeRecognitionLanguages(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const normalized = new Set<string>();
  for (const item of value) {
    if (typeof item !== "string") continue;
    const language = RECOGNITION_LANGUAGES.find((candidate) => candidate.toLowerCase() === item.trim().toLowerCase());
    if (language) normalized.add(language);
  }
  return [...normalized];
}

export function detectRecognitionLanguage(text: string, candidateLanguages?: string[]): RecognitionLanguageDetection {
  const value = text.trim();
  if (!value) return { language: null, confidence: null, reliable: false };

  if (/[\u3040-\u30ff\u31f0-\u31ff]/u.test(value)) {
    return { language: "ja", confidence: 1, reliable: true };
  }
  if (/[\uac00-\ud7af]/u.test(value)) {
    return { language: "ko", confidence: 1, reliable: true };
  }

  const words = value.toLocaleLowerCase().match(/[\p{L}’']+/gu) ?? [];
  const phraseLanguage = SHORT_LANGUAGE_PHRASES.get(words.join(" "));
  if (phraseLanguage) return { language: phraseLanguage, confidence: 1, reliable: true };
  if (words.length === 1) {
    for (const [language, markers] of SHORT_LANGUAGE_MARKERS) {
      if (markers.has(words[0])) return { language, confidence: 1, reliable: true };
    }
  }

  const result = eld.detect(value);
  const language = result.language || null;
  const detection = {
    language,
    confidence: language ? result.getScores()[language] ?? null : null,
    reliable: Boolean(language && result.isReliable()) || Boolean(language === "zh" && /^[\p{Script=Han}\s，。！？、,.!?]+$/u.test(value)),
  };
  if (detection.reliable || !candidateLanguages || candidateLanguages.length < 2) return detection;

  const selectedCodes = candidateLanguages.map((candidate) => ELD_LANGUAGE_CODES[candidate]).filter(Boolean);
  const selectedDetection = detectWithinLanguages(value, selectedCodes);
  return selectedDetection.reliable ? selectedDetection : detection;
}

export function recognitionLanguageAllowed(text: string, allowedLanguages: string[], reportedLanguage?: string): boolean {
  if (allowedLanguages.length === 0) return true;

  const reportedCode = normalizeLanguageCode(reportedLanguage);
  if (reportedCode) {
    const reportedName = LANGUAGE_NAMES.get(reportedCode);
    if (reportedName) return allowedLanguages.includes(reportedName);
  }

  const detection = detectRecognitionLanguage(text, allowedLanguages);
  if (detection.reliable && detection.language) {
    return languageNames(detection.language).some((name) => allowedLanguages.includes(name));
  }

  return false;
}

function detectWithinLanguages(text: string, languages: string[]): RecognitionLanguageDetection {
  if (languages.length < 2) return { language: null, confidence: null, reliable: false };

  selectedLanguageDetector.setLanguageSubset(languages);
  const result = selectedLanguageDetector.detect(text);
  const language = result.language || null;
  return {
    language,
    confidence: language ? result.getScores()[language] ?? null : null,
    reliable: Boolean(language && result.isReliable()),
  };
}

function normalizeLanguageCode(value: string | undefined): string | null {
  if (!value) return null;
  const code = value.trim().toLowerCase().split(/[-_]/u, 1)[0];
  if (/^[a-z]{2,3}$/u.test(code)) return code;

  const languageName = RECOGNITION_LANGUAGES.find((candidate) => candidate.toLowerCase() === value.trim().toLowerCase());
  return languageName ? LANGUAGE_CODES[languageName] : null;
}

function languageNames(code: string): string[] {
  const canonicalName = LANGUAGE_NAMES.get(code);
  const aliases = LANGUAGE_ALIASES.get(code) ?? [];
  return canonicalName ? [canonicalName, ...aliases] : aliases;
}
