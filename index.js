// index.js
// LCM service (Node.js + Express)
// Endpoint path: /jotyctg_gmail_com
// Accepts GET query params x and y, returns their LCM as plain digits or 'NaN'.
// Natural numbers include 0 (per user's choice).

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const EMAIL_PATH = process.env.EMAIL_PATH || 'jotyctg_gmail_com';

function isDigits(s) {
  return typeof s === 'string' && /^[0-9]+$/.test(s);
}

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

app.get(`/${EMAIL_PATH}`, (req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8');

  const { x, y } = req.query;

  if (!isDigits(x) || !isDigits(y)) {
    return res.status(200).send('NaN');
  }

  try {
    const bx = BigInt(x);
    const by = BigInt(y);

    // Natural numbers: include 0 (allowed).
    if (bx < 0n || by < 0n) {
      return res.status(200).send('NaN');
    }

    // Define lcm(0,0) = 0 (common convention). If one is 0, lcm is 0.
    if (bx === 0n && by === 0n) {
      return res.status(200).send('0');
    }
    if (bx === 0n || by === 0n) {
      return res.status(200).send('0');
    }

    const g = gcd(bx, by);
    const l = (bx / g) * by;
    return res.status(200).send(l.toString());
  } catch (e) {
    return res.status(200).send('NaN');
  }
});

// 404 for other routes
app.use((req, res) => res.status(404).type('text/plain').send('Not Found'));

app.listen(PORT, () => {
  console.log(`LCM service listening on port ${PORT}`);
  console.log(`Endpoint: http://localhost:${PORT}/${EMAIL_PATH}?x={}&y={}`);
});
