# Backend Developer Take-Home Test (NestJS)

## Objective

This exercise is designed to assess your ability to structure a NestJS project, design clean APIs, and implement real-world backend logic without overengineering.

We are not looking for perfection — clarity, correctness, and good engineering judgment matter more.

## Tech Stack

- **NestJS**
- **TypeScript**
- In-memory storage or simple database (SQLite / Postgres optional)

## Task

Build a **simple wallet service**.

## Functional Requirements

### 1. Create Wallet

Create an API to create a wallet.

**Wallet fields:**

- `id`
- `currency` (USD)
- `balance`

### 2. Fund Wallet

Create an API to fund a wallet.

- Add a positive amount to the wallet balance
- Validate input

### 3. Transfer Between Wallets

Create an API to transfer funds between wallets.

- Prevent negative balances
- Validate sender and receiver wallets
- Handle insufficient balance errors

### 4. Fetch Wallet Details

Create an API to fetch wallet details.

- Wallet information
- Transaction history

## Validation & Error Handling

- Validate request payloads
- Return meaningful error responses
- Ensure wallet balance integrity

## Nice-to-Have (Optional)

These are optional and will be considered a bonus:

- Idempotency for fund/transfer operations
- Simple unit tests
- Brief notes on how this system would scale in production

## Submission Instructions

Please submit:

- A **GitHub repository link**
- A **README** that includes:
  - Setup instructions
  - Any assumptions made
- Postman Collection with API Endpoints
  - API endpoints

## Time Expectation

- **Estimated effort:** 4–6 hours
- **Deadline:** 24 hours from receiving the test

## Notes

- Focus on clean structure and readability
- Do not overengineer
- In-memory storage is perfectly acceptable

---

## ✅ Setup & Run

**Requirements**

- Node 18+ and npm (or a compatible Node.js runtime)

**Install dependencies**

```bash
npm install
```

**Run (development)**

```bash
npm run start:dev
# app runs on http://localhost:3000 by default (or $PORT)
```

**Build / Production**

```bash
npm run build
npm run start:prod
```

**Tests**

- Unit tests (located under `src/**/*.spec.ts`):

```bash
npm test
```

- E2E tests (located under `test/*.e2e-spec.ts`):

```bash
npm run test:e2e
```

**Useful scripts**

- `npm run lint` — run eslint and auto-fix
- `npm run format` — format code with Prettier

## 🔎 API Quick Examples

The full Postman collection is available at `postman/WalletService.postman_collection.json`.

Create a wallet:

```bash
curl -s -X POST http://localhost:3000/wallets -H 'Content-Type: application/json' -d '{}'
```

Fund a wallet (USD decimal):

```bash
curl -s -X POST http://localhost:3000/wallets/<id>/fund -H 'Content-Type: application/json' -d '{"amount":5.25}'
```

Transfer between wallets:

```bash
curl -s -X POST http://localhost:3000/wallets/transfer -H 'Content-Type: application/json' -d '{"fromId":"<id>","toId":"<id2>","amount":1.50}'
```

Get wallet details:

```bash
curl -s http://localhost:3000/wallets/<id>
```

## 📝 Assumptions & Implementation Notes

- **Currency**: only `USD` is supported for this exercise.
- **Money handling**: amounts are accepted as USD decimals in API requests, but all internal arithmetic uses integer **cents** to avoid floating-point rounding issues.
- **Validation**: DTOs validate that amounts are positive and have at most two decimal places. Additional validation is implemented via a custom `MaxTwoDecimalPlaces` validator.
- **Concurrency**: the in-memory `Map` store uses a simple `SimpleLock` spin-lock to avoid concurrent writes — this is sufficient for the test but not production-grade.
- **Persistence**: data is stored in-memory (ephemeral). For production you would replace the in-memory `Map` with a database (Postgres/SQLite) and use transactions/row-level locks or optimistic concurrency.
- **Idempotency**: idempotency for `fund`/`transfer` operations is not implemented
