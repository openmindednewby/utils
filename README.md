# @dloizides/utils

> Type-safe utility functions for TypeScript projects

[![npm version](https://badge.fury.io/js/@baseclient%2Futils.svg)](https://www.npmjs.com/package/@dloizides/utils)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
npm install @dloizides/utils
# or
yarn add @dloizides/utils
# or
pnpm add @dloizides/utils
```

## Features

- **Type Guards**: `isValueDefined`, `isNotEmptyArray`, `isNotEmptyString`, `isNullOrUndefined`, `isEmptyArray`, `isEmptyString`
- **Assertions**: `assertDefined`
- **Zero Dependencies**: No runtime dependencies
- **Tree-shakeable**: Only import what you need
- **TypeScript First**: Full type inference and narrowing

## Usage

### Type Guards

```typescript
import { isValueDefined, isNotEmptyArray, isNotEmptyString } from '@dloizides/utils';

// isValueDefined - Check if value is not null or undefined
const user = getUserOrNull();
if (isValueDefined(user)) {
  console.log(user.name); // TypeScript knows user is defined
}

// isNotEmptyArray - Check if array has elements
const items = getItems();
if (isNotEmptyArray(items)) {
  console.log(items[0]); // Safe to access first element
}

// isNotEmptyString - Check if string has content
const input = formData.get('name');
if (isNotEmptyString(input)) {
  saveUser(input); // String is guaranteed to have content
}
```

### Assertions

```typescript
import { assertDefined } from '@dloizides/utils';

function processUser(user: User | null) {
  assertDefined(user, 'User is required');
  // user is now narrowed to User
  return user.name.toUpperCase();
}
```

### Subpath Imports

```typescript
// Import only guards
import { isValueDefined } from '@dloizides/utils/guards';

// Import only assertions
import { assertDefined } from '@dloizides/utils/assertions';
```

## Load guard: a message instead of a white page (1.17.0)

When a script of the page does not load (a dropped connection, a deploy in between), nothing of the app runs, so the
app cannot say so itself. The guard is an inline script without imports. It reloads once; if that does not help, it
shows a message with a Reload button in your colours.

```ts
import { generateLoadGuard } from '@dloizides/utils/load-guard';

const guard = generateLoadGuard({
  message: 'The page did not load completely.',
  reloadLabel: 'Reload page',
  productName: 'Example',
  look: { logoUrl: '/logo.png', colors: { page: '#ffffff', text: '#111111', button: '#111111', buttonText: '#ffffff' } },
});
```

- Put it in the `<head>` as an inline `<script>`, **right after `<meta charset>`** and before any script of the app: it
  only sees failures that happen after it runs. Not before the charset: browsers look for that only in the first 1024
  bytes, and the guard is longer.
- Optional: `darkLook` with `darkSelector` (matched against `<html>`), `fontFamily`, `appRootSelector` (default
  `#root`) and `chunkPath` (default `/_expo/static/js/`). Scripts outside `chunkPath` are ignored.
- A page opened within a minute of the last automatic reload is never reloaded again by itself, however late its
  script fails; it shows the message. The record is shared with `attemptChunkRecovery`, so the two do not reload in
  turn. Without session storage it does not reload, it shows the message.
- **Content-Security-Policy:** a page with a strict `script-src` must allow this inline script by nonce or hash.
  Otherwise the browser blocks the guard and nothing tells you: a failed script leaves the white page again.
- A script that is only slow is never treated as failed.
- A later chunk that fails while the app is on screen is left to the app's own error screen (`isChunkLoadError`).

`browser-tests/loadGuard.browser.mjs <exported app> <playwright folder> <pictures folder> [on|off] [look.json] [worker folder]`
plays it in Chromium at 360 and 1280 px. Run at most two at the same time.

**Not tried:** Safari and Firefox, a real phone, a really slow network, and a service worker other than the one of
`@dloizides/pwa-sw` 1.2.0 (one case of the browser test uses it, the others block workers). In an early run with five suites at once 33 of 54 recovery loads showed no app within
30 seconds. The cause was not found and it did not come back: later 0 of 75 loads hung under five suites, 50 of them
with the guard. A script that fails every time, and the Reload button, were not part of that later run.

## API Reference

### Type Guards

| Function | Description |
|----------|-------------|
| `isValueDefined<T>(value)` | Returns `true` if value is not `null` or `undefined` |
| `isNotEmptyArray<T>(value)` | Returns `true` if value is an array with length > 0 |
| `isNotEmptyString(value)` | Returns `true` if value is a non-empty string (after trim) |
| `isNullOrUndefined(value)` | Returns `true` if value is `null` or `undefined` |
| `isEmptyArray(value)` | Returns `true` if value is an empty array |
| `isEmptyString(value)` | Returns `true` if value is empty or whitespace only |

### Assertions

| Function | Description |
|----------|-------------|
| `assertDefined<T>(value, message?)` | Throws if value is `null` or `undefined` |

## License

MIT
