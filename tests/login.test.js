// Accounts: Register (full name, username, password; class code optional) and Log in (username + password).
// Players from before usernames log in the old way once and pick a username. Play offline stays.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { APP, fn } = require("./lib");

const LOGIN = fn("Login"), JOIN = fn("JoinForm"), SIGNIN = fn("SignInForm"), OLD = fn("OldSignInForm"), UP = fn("Upgrade"), LOCAL = fn("LocalForm");

test("first screen: Register and Log in as the two big choices, Play offline below", () => {
  assert.match(LOGIN, /start\("new", "🆕", "Register", "I'm new here", "join"\)/);
  assert.match(LOGIN, /start\("back", "🔑", "Log in", "I already have an account", "signin"\)/);
  assert.match(LOGIN, /open\("local"\) \}, "💾 Play offline"\)/);
  assert.ok(!/Join my class/.test(APP));
});

test("Register step 1: full name, username, password (typed once, with Show)", () => {
  const step1 = JOIN.slice(JOIN.indexOf('"Step 1 of 2'));
  assert.match(step1, /field\("Full name"/);
  assert.match(step1, /field\("Username"/);
  assert.match(step1, /pinField\("Password"/);
  assert.match(JOIN, /\/\^\[a-z0-9_.\]\{3,20\}\$\/\.test\(u\)/, "username rule matches the server");
  assert.match(JOIN, /p\.length < 6 \|\| p\.toLowerCase\(\) === u/, "password rule matches the server");
  assert.ok(!/again|pw2/i.test(JOIN), "the password is typed once");
});

test("Register step 2: board, picture and an optional class code; no code needed", () => {
  const step2 = JOIN.slice(JOIN.indexOf('"Step 2 of 2'), JOIN.indexOf('"Step 1 of 2'));
  assert.match(step2, /curField\(\), avatarPicker\(\)/);
  assert.match(step2, /field\("Class code \(optional\)"/);
  assert.match(step2, /rpc\("register", \{ p_username: R\.user, p_password: R\.pw, p_full_name: R\.full, p_emo: L\.emo, p_code: c \|\| null \}\)/);
  assert.match(JOIN, /\["username_taken", "bad_username", "bad_password", "bad_full_name"\]\.includes\(e\.code\)\) \{ R\.step = 1/, "account problems go back to step 1");
});

test("Log in: username and password only", () => {
  assert.match(SIGNIN, /field\("Username", user\), pinField\("Password", pw\)/);
  assert.match(SIGNIN, /rpc\("login_user", \{ p_username: u, p_password: p \}\)/);
  assert.ok(!/class code|codeInput/i.test(SIGNIN.replace(/Joined before with a class code/, "")), "no class code to log in");
  assert.match(SIGNIN, /"Log in the old way"/);
});

test("players from before usernames: old login once, then pick a username, password and full name", () => {
  assert.match(OLD, /rpc\("log_in", \{ p_code: c, p_name: n, p_pin: p \}\)/);
  assert.match(APP, /if \(st\.mode === "cloud" && st\.token && !st\.user\) \{ go\(\{ name: "upgrade" \}\); return; \}/);
  assert.match(UP, /rpc\("upgrade_account", \{ p_token: student\.token, p_username: u, p_password: p, p_full_name: f \}\)/);
  assert.match(UP, /continueLogin\(student\)/);
  assert.match(UP, /Your stars and progress stay exactly the same/);
});

test("the full name is private: explained on the forms, masked for others by the server", () => {
  assert.match(JOIN, /Only you and your parents see your full name\. Other players see it hidden, like “M\*\*\*\* S\*\*\*\*”\./);
  assert.match(UP, /Only you and your parents see it\./);
});

test("Parents page: change password and join a class later", () => {
  const ACC = fn("AccountPanel");
  assert.match(ACC, /rpc\("change_password", \{ p_token: student\.token, p_password: p, p_current: curPw\.value \}\)/);
  assert.match(ACC, /pinField\("Current password", curPw\)/);
  assert.match(ACC, /rpc\("join_class", \{ p_token: student\.token, p_code: c \}\)/);
  assert.match(fn("PinPanel"), /if \(cloud && student\.user\) return AccountPanel\(\);/);
});

test("Play offline is kept, with the same PIN box", () => {
  assert.match(LOCAL, /pinField\("PIN \(optional\)", pin\)/);
});

test("a shared class link opens Register and fills in the class code", () => {
  assert.match(APP, /if \(joinCode\) loginState\.step = "join"/);
  assert.match(JOIN, /code: lastCode\(\)/);
});
