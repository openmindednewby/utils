# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 1.17.0

- `load-guard` subpath (`@dloizides/utils/load-guard`): `generateLoadGuard(config)`, an inline script for the head of the page. When a script of the app does not load it reloads once, then shows a message with a Reload button in the look of the product. It never reloads a page that was opened within a minute of the last automatic reload, however late the script fails. It shares that record with `attemptChunkRecovery`, and leaves a failed later chunk to the app when the app is on screen.
- **Behaviour change for Expo web apps:** `isChunkLoadError` recognises the error Expo throws when a chunk does not load ("Loading module … failed"). An app that calls `attemptChunkRecovery` in its error boundary now really reloads once by itself when a chunk is missing, for example after a deploy. Until now it showed its general error screen. Input that was not saved is lost in both cases.
- `attemptChunkRecovery` does not reload when the browser storage cannot keep the record of the attempt: a repeat could not be stopped.

## 1.16.0

- `formatMoney(amount, { currency, locale, places })`: formats a decimal money string (never a float; rounds half away from zero, 2 places by default, 4 for unit prices, every digit kept) with the locale currency pattern; empty text when the input is not a decimal (BILLING-1 "Metered charges per tenant, user and lead", slice F1).

## 1.15.0

- NEW-APPLICANT-1 "New applicant page": designPickOf (a design pick resolver: known override wins, else the pick default; moved from compliance-console src/config).

## 1.14.0

- `readZipEntries(bytes, { names, maxEntryBytes, maxTotalBytes })`: reads only the files `names` accepts, refuses an entry whose declared or inflated size passes the cap (default 64 MB per entry, 256 MB in total) and cancels the inflate stream at the cap. `readXlsxRows` inflates only the workbook, its rels, sharedStrings and the target sheet, each capped at 50 MB, and refuses columns past XFD, rows past 1048576 and more than 1,000,000 cells.
- `zip` subpath: `readZipEntries` (stored and deflated entries by name), `FileFormatError` and `isFileFormatError`; `xlsx` subpath (`@dloizides/utils/xlsx`): `readXlsxRows` and `CellValue`. Moved from @dloizides/invoice-core, which threw its own InvoiceError (INV-BANK-2 "Move the zip and xlsx readers to @dloizides/utils").

## 1.13.0

- `zip` subpath (`@dloizides/utils/zip`): `createZip` (uncompressed zip, UTF-8 names, entry order) and `crc32`; moved from @dloizides/invoice-core (INV-EXTRACT-2 "Extraction leftovers after INV-EXTRACT-1").

## 1.12.0

- `settleWithin`, `rejectWithin`: race work against a time limit (fallback value or a made error).
- `todayIso`, `periodOf`, `lastDayOfPeriod`, `monthName`, `quarterOf`, `isMonth` (`date` namespace): YYYY-MM-DD and YYYY-MM helpers.
- `readNumber`, `hundredths`, `numbersIn`, `matchName` (`text` namespace): reading numbers and names out of free text.
- `megabytesText`: a byte count as whole megabytes.
- INV-EXTRACT-1 "Move every generic part of invoice-web into the shared packages".

## 1.11.0

- `parseChecked`, `hasStringFields`, `hasArrayField`, `toFileJson`: checked JSON reading for files a user or another tool can edit (INVOICE-3 "Invoice interface over a user-chosen folder").

## [Unreleased]

### Fixed

- `reloadPage` no longer treats a click event as its ports, so wiring it straight to a button's `onPress` reloads the page instead of throwing `reload is not a function` (FORMS-CRASH-1 "Text inputs crash after the ui-forms upgrade", AC-2).

### Added

- `fireAndForget(promise)` (EXTRACT-TS-I18N-1 "Fold duplicated i18n and utils into @dloizides/i18n and @dloizides/utils"): starts a promise and swallows its rejection; replaces local copies in agora-web and ichnos-web.
- `singleFlight(action)` (BEAD-3 "Report form: searchable pattern field", AC-SH-2): wraps an async action so a call while the first runs does nothing, and a failure still frees the next call; moved from jinx-bead-patterns.

## [1.8.0] - 2026-09-09

### Fixed

- `clearChunkRecoveryFlag` no longer releases the reload guard on a clean mount. The guard was a
  sessionStorage boolean and `AppErrorBoundary` cleared it whenever the tree committed cleanly, so
  on a lazy route after a rollout the boundary mounted clean, the flag was released, the lazy
  import then 404'd after the commit, and nothing was left to stop the next reload — an unbounded
  loop in kefi-web, erevna-web and katalogos-web. The flag is now a 60s cooldown timestamp
  (`ui.chunkReload.attemptedAt`) and the clear refuses to release inside the window, so a route
  that keeps failing reloads exactly once. `ChunkRecoveryPorts` changes shape accordingly.

## [1.7.0] - 2026-08-03

### Added

- `toCsv(rows, columns)` + `CsvColumn<T>` — an RFC 4180 CSV serializer (header row + one row per
  item; quotes fields containing `,` `"` CR/LF; `null`/`undefined` → empty cell; empty rows yield
  the header line alone). Pure and DOM-free — the escaping is the whole risk surface, so it lives
  here where a unit test can hammer it, split from any browser download shell (an app-owned,
  side-effecting concern). Exported from the root and as the `csv` namespace + `@dloizides/utils/csv`
  subpath. Promoted from an accounting app's `utils/exportCsv.ts` (ZY-25) on its 2nd-consumer horizon; the
  9 RFC-4180 edge-case tests moved with it unchanged. The DOM `<a download>` shell that consumes it
  stays app-side until a 2nd consumer needs it.

## [1.4.0] - 2026-07-19

### Added

- `sanitizeHtml(text)` / `removeControlCharacters(text)` / `sanitizeNotificationMessage(message, maxLength?)` /
  `sanitizeText(text, maxLength?)` / `sanitizeUrl(url)` — XSS defence-in-depth for user-provided
  text: HTML-entity escaping, control/zero-width/BOM stripping (homograph + hidden-content
  attacks), length capping, and `javascript:`/`data:`/`vbscript:` URL blocking. Pure string
  work with no imports at all, so it is safe on web and native alike. Also exported as the
  `sanitize` namespace. Promoted from the byte-identical `src/utils/sanitize.ts` pair in
  erevna-web and katalogos-web (de-fork Wave 1); all 35 tests moved with it unchanged.

  ⚠️ **Naming hazard, inherited — do not "fix" by guessing.** The `sanitizeHtml` exported here
  ESCAPES entities (`<` → `&lt;`) and returns display-safe text. `@dloizides/rn-web-hooks`
  exports a DIFFERENT `sanitizeHtml` — a DOMPurify scrubber that PARSES real DOM and strips
  dangerous nodes. The fork gave two different jobs one name. They are kept in separate
  packages so no single import site can resolve both, and neither was renamed here because
  this wave is a provably-safe move, not a redesign. A follow-up should rename the escaping
  one to `escapeHtml`.

## [1.3.0] - 2026-07-19

### Added

- `isChunkLoadError(error)` / `attemptChunkRecovery(ports?)` / `clearChunkRecoveryFlag(ports?)` /
  `reloadPage(ports?)` + the `ChunkRecoveryPorts` type — stale-chunk detection and a one-shot
  guarded reload. After a deploy the browser can hold a stale `index.html` referencing hashed
  chunks that now 404; a single guarded `location.reload()` recovers silently, and the
  sessionStorage one-shot flag stops it becoming a reload LOOP when the reload does not help.
  Detection is a pure predicate; the storage + reload side effects are injectable ports.
  Promoted from the byte-identical `src/utils/chunkLoadRecovery.ts` triplets in kefi-web,
  erevna-web and katalogos-web (extract-on-2nd-use; this was the 3rd copy — the original file's
  own header predicted the move). Also exported as the `chunkRecovery` namespace.
  Pairs with `<AppErrorBoundary>` from `@dloizides/ui-feedback` ≥1.7.0, which consumes these as
  its `retryable` / `onMount` / `recover` injections.

## [1.2.0] - 2026-07-18

### Added

- `setRedirectHandler(handler)` / `redirectTo(path)` / `resetRedirectHandler()` — a
  framework-agnostic redirect escape hatch for non-React callers (axios 401 interceptors,
  auth providers) that need to navigate without a router hook. Falls back through
  registered handler → `window.location.replace` → a queue drained when the router mounts,
  and forces a hard navigation if the router silently failed to change the URL.
  Promoted from the byte-identical `lib/navigation.ts` twins in erevna-web and
  katalogos-web (de-fork wave W1.1). Also exported as the `navigation` namespace.

### Fixed

- The promoted watchdog guarded its `window` access with `try`/`catch` only; it now checks
  `typeof window !== 'undefined'` explicitly, so a non-browser host cannot reach a
  `ReferenceError` path at all. Surfaced by porting the code into a package whose tsconfig
  has no `DOM` lib.

## [1.1.0] - 2026-06-15

### Added

- `getErrorMessage(value, fallback?)` — extract a human-readable message from any error shape
  (Error / string / `{message}`). Consolidates the duplicated app-side `errorMessage` helper.
- `formatDate(date, locale, options?)` — locale-aware date formatting (pure; caller supplies the
  locale, e.g. from i18n). Backs the apps' `FD` helper. (Capability Wave C1, batch 6.)

## [1.0.0] - 2024-01-27

### Added

- Initial release
- Type guards:
  - `isValueDefined` - Check if value is not null or undefined
  - `isNotEmptyArray` - Check if value is a non-empty array
  - `isNotEmptyString` - Check if value is a non-empty string (after trim)
  - `isNullOrUndefined` - Check if value is null or undefined
  - `isEmptyArray` - Check if value is an empty array
  - `isEmptyString` - Check if value is empty or whitespace only
- Assertions:
  - `assertDefined` - Assert that value is defined (throws if null/undefined)
- Full TypeScript support with type narrowing
- ESM and CommonJS module support
- 100% test coverage

## 1.8.0

### chunkRecovery — the reload guard is now a COOLDOWN, not a boolean released on mount

The one-shot boolean `ui.chunkReload.attempted` was released by consumers from the root
boundary's clean-mount hook. On a lazy route that mount is clean — a Suspense fallback
renders, `componentDidMount` fires, and only THEN does the dynamic import reject with a
404 chunk. The release re-armed recovery on every pass, so the reload ran unbounded.

The guard is now the epoch-ms timestamp `ui.chunkReload.attemptedAt`, and a recorded
attempt blocks another automatic reload for 60s. `clearChunkRecoveryFlag` refuses to clear
a record still inside that window, so the bound holds no matter when a consumer calls it.
A genuinely later rollout still auto-recovers once, because the window expires by itself.

BREAKING for anyone injecting `ChunkRecoveryPorts` (test code only — every app uses the
window defaults, so app call sites are unchanged): `hasFlag`/`setFlag`/`clearFlag` are now
`readAttemptAt`/`recordAttemptAt`/`clearAttempt`, plus a `now` port.
