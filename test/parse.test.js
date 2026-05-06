import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLine } from '../src/parse.js';

test('parses simple comma-separated values', () => {
  assert.deepEqual(parseLine('a,b,c'), ['a', 'b', 'c']);
});

test('parses a quoted field with embedded comma', () => {
  assert.deepEqual(parseLine('"a,b",c'), ['a,b', 'c']);
});

test('parses two quoted fields', () => {
  assert.deepEqual(parseLine('"x","y"'), ['x', 'y']);
});

test('parses a single field', () => {
  assert.deepEqual(parseLine('only'), ['only']);
});

test('preserves trailing empty field when line ends with delimiter', () => {
  assert.deepEqual(parseLine('a,b,c,'), ['a', 'b', 'c', '']);
});
