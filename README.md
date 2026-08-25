# Node.js Checkpoint

Five guided exercises, one file per problem.

## Task 1 — console output

```bash
npm run task1   # node hello-world.js
```

[`hello-world.js`](hello-world.js) prints `HELLO WORLD`.

## Task 2 — HTTP server

```bash
npm run task2   # node server.js
```

[`server.js`](server.js) listens on port 3000 and responds with exactly
`<h1>Hello Node!!!!</h1>\n` — verified byte-for-byte (`curl | xxd`) before writing
the test. `npm test` spins up the same server on an OS-assigned port and checks
the response with a real `fetch()`.

## Task 3 — `fs`

```bash
npm run task3   # node file-system.js
```

> **Note on the brief:** step 1 says to create `welcome.txt`; step 2 says to read
> from `hello.txt` — two different filenames. Reading a file nothing in this
> checkpoint ever creates would just throw `ENOENT`, so [`file-system.js`](file-system.js)
> writes `welcome.txt` and reads that same file back. Flagging the assumption here
> rather than silently guessing.

`welcome.txt` is generated at runtime (gitignored, not committed) — running the
script recreates it deterministically.

## Task 4 — `generate-password` (third-party)

```bash
npm run task4   # node password-generator.js
```

[`password-generator.js`](password-generator.js) defines `generateRandomPassword()`
(12 characters, mixed case, numbers, symbols, similar-looking characters excluded)
and logs one. `npm test` checks the shape of the output and that two calls don't
produce the same password.

## Task 5 — `nodemailer` (third-party)

```bash
npm run task5   # node email-sender.js
```

[`email-sender.js`](email-sender.js) builds a transporter, sets `to`/`from`/`subject`/`text`,
sends, and logs the result. Two things worth calling out — and the reason for the
brief's own closing note about not uploading personal information:

**Credentials come from environment variables, never from the file itself.** A Gmail
account's regular password won't work with SMTP; you need an **App Password**:

1. Enable 2-Step Verification on the Google account (required for App Passwords to exist).
2. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords),
   create one for "Mail", and copy the 16-character password it gives you.
3. Copy `.env.example` to `.env` and fill in `EMAIL_USER` (the Gmail address) and
   `EMAIL_PASS` (the App Password — not the account password).

`.env` is gitignored — it's never committed, and nothing in this repo reads
credentials from anywhere except `process.env`.

**With no `.env` configured, `node email-sender.js` still runs.** It falls back to a
disposable [Ethereal](https://ethereal.email/) test account — nodemailer's own tool
for exactly this situation — and sends through that instead. Nothing sent this way
reaches a real inbox; it's a sandbox, and the console output includes a preview
link. This was actually run (not just written) to confirm the whole flow —
transporter creation, `sendMail()`, success logging, and the preview URL — works
end to end, and the preview was fetched to confirm the subject/body/routing all
matched. Once `.env` is filled in, the same script sends a real email through
Gmail SMTP to yourself instead.

## Running everything

```bash
npm install
npm test   # 4 tests: the server's real response, the fs round-trip, and the password generator
```

## Structure

```
hello-world.js         # Task 1
server.js                # Task 2
file-system.js             # Task 3
password-generator.js       # Task 4
email-sender.js               # Task 5
.env.example                    # credential template — copy to .env, which is gitignored
test/
├── server.test.js
├── file-system.test.js
└── password-generator.test.js
```

Requires Node.js ≥ 18. Dependencies: `generate-password`, `nodemailer`, `dotenv`.
