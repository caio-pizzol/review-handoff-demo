# tiny-csv

A small CSV parser exposed as `parseLine(input)`. Supports quoted fields with
embedded commas, e.g. `"a,b",c` -> `['a,b', 'c']`.
