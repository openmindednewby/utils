// Type Guards
export { isValueDefined } from './guards/isValueDefined';
export { isNotEmptyArray } from './guards/isNotEmptyArray';
export { isNotEmptyString } from './guards/isNotEmptyString';
export { isNullOrUndefined } from './guards/isNullOrUndefined';
export { isEmptyArray } from './guards/isEmptyArray';
export { isEmptyString } from './guards/isEmptyString';

// Assertions
export { assertDefined } from './assertions/assertDefined';

// Async helpers
export { fireAndForget } from './async/fireAndForget';
export { singleFlight } from './async/singleFlight';
export { rejectWithin, settleWithin } from './async/settleWithin';

// Error helpers
export { getErrorMessage } from './error/getErrorMessage';

// Formatting
export { formatDate } from './format/formatDate';
export { megabytesText } from './format/megabytesText';
export { formatMoney } from './format/formatMoney';
export type { FormatMoneyOptions } from './format/formatMoney';
export { isMonth, lastDayOfPeriod, monthName, periodOf, quarterOf, todayIso } from './date/isoDates';
export { matchName } from './text/matchName';
export { hundredths, numbersIn, readNumber } from './text/sentenceNumbers';

// CSV serialization (RFC 4180, pure — no DOM). The browser download shell stays app-side.
export { toCsv } from './csv/toCsv';
export type { CsvColumn } from './csv/toCsv';

// Text sanitization (XSS defence-in-depth). Pure string work — no DOM.
//
// ⚠️ `sanitizeHtml` here ESCAPES entities (`<` → `&lt;`). It is NOT the DOMPurify
// scrubber of the same name in `@dloizides/rn-web-hooks`, which PARSES real DOM and
// strips tags. Two different jobs that the fork happened to give one name. They are
// deliberately in separate packages so no single import site can confuse them —
// see CHANGELOG for the rename follow-up.
export {
  sanitizeHtml,
  removeControlCharacters,
  sanitizeNotificationMessage,
  sanitizeText,
  sanitizeUrl,
} from './sanitize/sanitize';

// Navigation (framework-agnostic redirect escape hatch)
export { setRedirectHandler, redirectTo, resetRedirectHandler } from './navigation/redirect';

// Stale-chunk detection + one-shot reload guard (pairs with <AppErrorBoundary>)
export {
  isChunkLoadError,
  attemptChunkRecovery,
  clearChunkRecoveryFlag,
  reloadPage,
} from './chunkRecovery/chunkRecovery';
export type { ChunkRecoveryPorts } from './chunkRecovery/chunkRecovery';

// Re-export namespaced
export * as guards from './guards';
export * as assertions from './assertions';
export * as async from './async';
export * as error from './error';
export * as format from './format';
export * as date from './date';
export * as text from './text';
export * as csv from './csv';
export * as navigation from './navigation';
export * as chunkRecovery from './chunkRecovery';
export * as sanitize from './sanitize';

export { hasArrayField, hasStringFields, parseChecked, toFileJson } from './json/checkedJson';
export { designPickOf } from './designPick';
