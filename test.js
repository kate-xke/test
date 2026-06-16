// Demo file for CodeGuard SAST scan — intentionally vulnerable, do not use in production.

// HIGH — hardcoded secrets
const apiKey = "abcd1234efgh5678ijkl";
const password = "SuperSecret123";

// HIGH — insecure function (arbitrary code execution)
function runUserCode(input) {
  return eval(input);
}

// MEDIUM — insecure randomness for a security token
const sessionToken = "tok_" + Math.random();

// MEDIUM — weak cryptography
const crypto = require("crypto");
const { lstat } = require("fs");
const hash = crypto.createHash("md5").update(password).digest("hex");

module.exports = { runUserCode, sessionToken, hash };
