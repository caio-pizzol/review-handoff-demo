// Parses one CSV line into an array of field strings.
// Supports quoted fields with embedded commas: "a,b",c -> ["a,b", "c"].

export function parseLine(input) {
  const fields = [];
  let buf = '';
  let inQuote = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"') {
      inQuote = !inQuote;
      continue;
    }
    if (ch === ',' && !inQuote) {
      fields.push(buf);
      buf = '';
      continue;
    }
    buf += ch;
  }
  if (buf) fields.push(buf);
  return fields;
}
