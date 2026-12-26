oblique-strategies
==================

Brian Eno and Peter Schmidt's [oblique strategies](http://en.wikipedia.org/wiki/Oblique_Strategies) as a very simple node module.

## Usage

```javascript
var oblique = require('oblique-strategies');

console.log(oblique.draw()); // one strategy from the combined deck
console.log(oblique.draw(5)); // one strategy from Edition 5 (1-5 supported)
console.log(oblique.strategies); // all combined strategies in alpha order
console.log(oblique.editions['1']); // strategies for Edition 1
```

The module will also install a bin script called `strategy` (optionally pass `--edition <1-5>` or `-e <1-5>`).

## LICENSE

The unlicense: I own nothing. Whatever it is I might have accidentally created here, I release to everyone under the terms of the license.
