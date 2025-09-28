# LCM Service (Node.js + Express)

This package implements an HTTP GET endpoint that computes the **lowest common multiple (LCM)** of two natural numbers `x` and `y` and returns the result as a plain string containing only digits. If either parameter is invalid, the service returns `NaN`.

- Your encoded email path: `jotyctg_gmail_com`
- Endpoint path: `/jotyctg_gmail_com`

## Natural numbers convention
You chose **allow 0**, so natural numbers here include `0, 1, 2, ...`.
- `lcm(0, 0) = 0`
- `lcm(0, n) = 0` for any n

## Files
- `index.js` — server code
- `package.json` — npm config
- `.env.example` — example environment variables
- `README.md` — this file

## Run locally
1. Unzip the package.
2. Install dependencies:
```bash
npm install
```
3. Option A — run with defaults:
```bash
node index.js
# or
npm start
```
This starts the server on port 3000 and uses the default path `jotyctg_gmail_com`.

3. Option B — set environment variables:
```bash
export EMAIL_PATH=jotyctg_gmail_com
export PORT=3000
node index.js
```

4. Test with `curl`:
```bash
curl -s "http://localhost:3000/jotyctg_gmail_com?x=12&y=18"
# -> 36

curl -s "http://localhost:3000/jotyctg_gmail_com?x=0&y=5"
# -> 0

curl -s "http://localhost:3000/jotyctg_gmail_com?x=0&y=0"
# -> 0

curl -s "http://localhost:3000/jotyctg_gmail_com?x=12&y=abc"
# -> NaN
```

## Deployment
Deploy to any Node-capable host (Replit, Railway, Render, Heroku, etc.).
Ensure the final public URL ends with `/jotyctg_gmail_com` and append `?x={}&y={}` when submitting the task.

## Notes
- Response is `Content-Type: text/plain; charset=utf-8`.
- Invalid inputs (non-digit strings, negative numbers) return `NaN` with HTTP 200.

