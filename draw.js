#!/usr/bin/env node

var oblique = require('./index');

var args = process.argv.slice(2);
var edition;

if (args.length === 1 && /^[1-5]$/.test(args[0])) {
    edition = args[0];
} else if (args.length === 2 && (args[0] === '-e' || args[0] === '--edition')) {
    edition = args[1];
} else if (args.length > 0) {
    console.error('Usage: strategy [--edition <1-5>]');
    process.exit(1);
}

try {
    console.log('\n' + oblique.draw(edition) + '\n');
} catch (err) {
    console.error(err.message);
    process.exit(1);
}
