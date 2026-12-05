export interface ParsedNumber {
  prefix: string;
  numericValue: number | null;
  suffix: string;
}

export function parseCountNumber(value: string | number): ParsedNumber {
  const stringVal = String(value).trim();
  const match = stringVal.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return { prefix: '', numericValue: null, suffix: stringVal };
  }

  const prefix = match[1];
  const numStr = match[2].replace(/,/g, '');
  const suffix = match[3];
  const numericValue = numStr ? parseFloat(numStr) : null;

  return { prefix, numericValue, suffix };
}

export function formatCountValue(prefix: string, value: number, suffix: string): string {
  const rounded = Math.round(value);
  return `${prefix}${rounded.toLocaleString()}${suffix}`;
}
