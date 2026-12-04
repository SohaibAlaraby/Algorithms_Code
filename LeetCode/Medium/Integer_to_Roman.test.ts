import { describe, expect, it } from "vitest";
import { intToRoman } from "./Integer_to_Roman";
// دالة مرجعية مستقلة تعتمد على تفكيك الخانات العشرية للتحقق من الاتساق
function referenceIntToRomanByPlaceValue(num: number): string {
  const thousands = ["", "M", "MM", "MMM"];
  const hundreds = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"];
  const tens = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"];
  const ones = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

  return (
    thousands[Math.floor(num / 1000)] +
    hundreds[Math.floor((num % 1000) / 100)] +
    tens[Math.floor((num % 100) / 10)] +
    ones[num % 10]
  );
}

// دالة عكسية لتحويل الروماني إلى رقم والتأكد أن التحويل ذهاباً وإياباً يعطي نفس الرقم
function romanToIntCheck(roman: string): number {
  const values: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const curr = values[roman[i]];
    const next = values[roman[i + 1]] ?? 0;
    total += curr < next ? -curr : curr;
  }
  return total;
}

describe("intToRoman", () => {
  it("handles known values, subtractive cases, and numbers with zeros", () => {
    expect(intToRoman(1)).toBe("I");
    expect(intToRoman(4)).toBe("IV");
    expect(intToRoman(9)).toBe("IX");
    expect(intToRoman(58)).toBe("LVIII");
    expect(intToRoman(1040)).toBe("MXL");
    expect(intToRoman(1994)).toBe("MCMXCIV");
    expect(intToRoman(2026)).toBe("MMXXVI");
    expect(intToRoman(3999)).toBe("MMMCMXCIX");
  });

  it("matches place-value reference and round-trips across all numbers from 1 to 3999", () => {
    for (let n = 1; n <= 3999; n++) {
      const roman = intToRoman(n);

      // 1. مطابقة دالة المرجع
      expect(roman).toBe(referenceIntToRomanByPlaceValue(n));

      // 2. التحقق من أن التحويل العكسي يرجع نفس الرقم
      expect(romanToIntCheck(roman)).toBe(n);

      // 3. التحقق من عدم تكرار I, X, C, M أكثر من 3 مرات متتالية في القياسي
      expect(roman).not.toMatch(/([IXCM])\1{3,}/);
    }
  });

  it("handles a large batch of random numbers quickly", () => {
    const batchSize = 10_000;
    const start = performance.now();

    for (let i = 0; i < batchSize; i++) {
      const randomNum = Math.floor(Math.random() * 3999) + 1;
      const output = intToRoman(randomNum);

      expect(output.length).toBeGreaterThan(0);
      expect(romanToIntCheck(output)).toBe(randomNum);
    }

    const elapsedMs = performance.now() - start;
    // التأكد أن معالجة 10,000 رقم تتم في أقل من 250ms
    expect(elapsedMs).toBeLessThan(250);
  });

  it("throws an error for non-positive or non-integer inputs", () => {
    expect(() => intToRoman(0)).toThrow();
    expect(() => intToRoman(-15)).toThrow();
    expect(() => intToRoman(3.5)).toThrow();
  });
});