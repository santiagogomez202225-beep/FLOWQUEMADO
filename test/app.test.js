import { calculatePower } from "../src/ejercicio.9.js";
import { generateFibonacci } from "../src/ejercicio.10.js";
import { sumArrayElements } from "../src/ejercicio.11.js";
import { findMaxValue } from "../src/ejercicio.12.js";

test("Potencia correcta", () => {
    expect(calculatePower(2,3)).toBe(8);
});

test("Fibonacci correcto", () => {
    expect(generateFibonacci(5)).toEqual([0,1,1,2,3]);
});

test("Suma correcta", () => {
    expect(sumArrayElements([1,2,3,4])).toBe(10);
});

test("Máximo correcto", () => {
    expect(findMaxValue([5,8,2,10])).toBe(10);
});