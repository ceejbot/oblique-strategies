var assert = require('assert');
var deck = require('./index');
var random = Math.random;

try {
    Math.random = function () { return 0; };
    assert.strictEqual(deck.draw(), deck.strategies[0]);

    Math.random = function () { return 0.9999999999999999; };
    assert.strictEqual(deck.draw(), deck.strategies[deck.strategies.length - 1]);
} finally {
    Math.random = random;
}
