'use strict';

var assert = require('assert');
var execFileSync = require('child_process').execFileSync;
var path = require('path');
var oblique = require('../index');

assert(Array.isArray(oblique.strategies), 'strategies should be an array');
assert(oblique.strategies.length > 0, 'strategies should not be empty');

var seen = Object.create(null);
oblique.strategies.forEach(function (entry, idx) {
    assert.strictEqual(typeof entry, 'string', 'entry #' + idx + ' should be a string');
    assert(entry.trim().length > 0, 'entry #' + idx + ' should not be empty');
    var key = entry.toLowerCase();
    assert(!seen[key], 'duplicate strategy: ' + entry);
    seen[key] = true;
});

assert.strictEqual(typeof oblique.draw, 'function', 'draw should be a function');

var origRandom = Math.random;
try {
    Math.random = function () { return 0; };
    assert.strictEqual(oblique.draw(), oblique.strategies[0]);

    Math.random = function () { return 0.5; };
    var mid = oblique.draw();
    assert(oblique.strategies.indexOf(mid) !== -1, 'draw() should return a strategy from the deck');
} finally {
    Math.random = origRandom;
}

var cliOut = execFileSync(process.execPath, [path.join(__dirname, '..', 'draw.js')], {
    encoding: 'utf8'
});
assert(cliOut.trim().length > 0, 'CLI draw.js should print a strategy');

console.log('All tests passed (' + oblique.strategies.length + ' strategies verified).');
