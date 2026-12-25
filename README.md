# JavaScript Testing Checkpoint

## Setup

Install Node.js (LTS), then run:

```bash
npm install
```

## Run the complete test suite

```bash
npm run test:run
```

The membership-discount test is intentionally expected to fail initially.
That failure is part of the assignment: inspect the implementation, identify
the calculation bug, fix it, and run the tests again.

## Run only the membership test

```bash
npm run test:membership
```

## Start the React app

```bash
npm run dev
```

## Suggested checkpoint workflow

1. Run `npm run test:run` and observe the membership test failure.
2. Read `src/functions/applyMembershipDiscount.js`.
3. Correct the discount calculation so a gold member pays 90 for a price of 100.
4. Run `npm run test:membership`, then `npm run test:run`.
5. Save a screenshot of your AI interaction. The prompt and review note in
   `tests/calculateShipping.test.js` provide a reproducible example to discuss.

## Shipping test review

A weak first draft may check only one invalid input. The improved tests also
check `Infinity` and `NaN`, because these values have JavaScript type `number`
but are not valid finite shipping measurements. This verifies the function's
finite-number validation branch.
