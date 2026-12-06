// The simpler login: two big choices (Register, Log in), Play offline below them,
// a 2-step Register with the PIN typed once (with a Show button), and a short Log in.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { APP, fn } = require("./lib");

const LOGIN = fn("Login"), JOIN = fn("JoinForm"), SIGNIN = fn("SignInForm"), LOCAL = fn("LocalForm");

test("first screen: Register and Log in as the two big choices, Play offline below", () => {
  assert.match(LOGIN, /start\("new", "🆕", "Register", "I'm new here", "join"\)/);
  assert.match(LOGIN, /start\("back", "🔑", "Log in", "I already have an account", "signin"\)/);
  assert.match(LOGIN, /open\("local"\) \}, "💾 Play offline"\)/);
  assert.ok(!/Join my class/.test(APP), "the old 'Join my class' wording is gone everywhere");
  assert.ok(LOGIN.indexOf('"Register"') < LOGIN.indexOf("Play offline"), "Play offline comes after the two main choices");
});

test("Register is 2 short steps: class code + name, then board, picture and PIN", () => {
  assert.match(JOIN, /"Step 1 of 2/);
  assert.match(JOIN, /"Step 2 of 2/);
  const step1 = JOIN.slice(JOIN.indexOf('"Step 1 of 2'));
  assert.match(step1, /field\("Class code"/);
  assert.match(step1, /field\("Your name"/);
  assert.ok(!/pinField|curField|avatarPicker/.test(step1.slice(0, step1.indexOf("], \"Next →\""))), "step 1 asks only for code and name");
  assert.match(step1, /rpc\("get_chapter", \{ p_token: null, p_code: c, p_cur: null, p_ch: null \}\)/, "the class code is checked before step 2");
  const step2 = JOIN.slice(JOIN.indexOf('"Step 2 of 2'), JOIN.indexOf('"Step 1 of 2'));
  assert.match(step2, /curField\(\), avatarPicker\(\)/);
  assert.match(step2, /pinField\("Make a secret 4-number PIN"/);
  assert.ok(!/again|pin2/i.test(JOIN), "the PIN is typed once");
  assert.match(JOIN, /name_taken[^\n]*R\.step = 1/, "a taken name goes back to step 1 with the message");
});

test("the PIN box has a Show button", () => {
  const PF = fn("pinField");
  assert.match(PF, /input\.type = show \? "text" : "password"/);
  assert.match(PF, /"👁 Show"/);
  for (const [name, src] of [["Register", JOIN], ["Log in", SIGNIN], ["Play offline", LOCAL]]) assert.match(src, /pinField\(/, name + " uses it");
});

test("Log in: name and PIN; the class code is remembered and asked only when missing", () => {
  assert.match(SIGNIN, /const L = loginState, known = lastCode\(\)/);
  assert.match(SIGNIN, /known && !L\.askCode/);
  assert.match(SIGNIN, /"Different class\?"/);
  assert.match(SIGNIN, /rpc\("log_in", \{ p_code: c, p_name: n, p_pin: p \}\)/);
});

test("a shared class link still opens Register with the code filled in", () => {
  assert.match(APP, /if \(joinCode\) loginState\.step = "join"/);
  assert.match(JOIN, /code: lastCode\(\)/);
  assert.match(APP, /tap “Register”\. Class code: /);
});
