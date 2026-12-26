# Merge Collections (TypeScript)

Implements `merge(collection_1, collection_2, collection_3)` to return a new ascending-sorted array of numbers without using any built-in sort functions.

- `collection_1`: sorted ascending
- `collection_2`: sorted ascending
- `collection_3`: sorted descending

## Prerequisites

- Node.js (v20+ or v22+ recommended)
- npm

## Setup

```bash
npm install
```

## Run Unit Tests

```bash
npx vitest run
```

(If you added `"test": "vitest run"` to `package.json`, you can also run `npm test`.)

## Usage

```ts
import { merge } from "./merge";

const merged = merge([1, 2], [5, 8], [4, 0]);
console.log(merged); // [0, 1, 2, 4, 5, 8]
```

## Approach

Uses a three-pointer merge (`i` forward on `collection_1`, `j` forward on `collection_2`, `k` backward on `collection_3`) in O(n1 + n2 + n3) time without mutating the input arrays or calling `.sort()`.
