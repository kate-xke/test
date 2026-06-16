// Demo file for CodeGuard SAST scan — intentionally vulnerable.
const apiKey = "abcd1234efgh5678ijkl";
const password = "SuperSecret123";

function runUserCode(input) {
  return eval(input);
}

const sessionToken = "tok_" + Math.random();

const crypto = require("crypto");
const hash = crypto.createHash("md5").update(password).digest("hex");

module.exports = { runUserCode, sessionToken, hash };
