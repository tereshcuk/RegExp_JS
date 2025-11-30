import Validator from "../validator.js";

import { describe, test, expect } from "@jest/globals";

describe("Test suite for Validator class", () => {
  test("Valid username should pass validation", () => {
    expect(() => Validator.validateUsername("valid_username")).not.toThrow();
    expect(() => Validator.validateUsername("Valid-Username")).not.toThrow();
    expect(() => Validator.validateUsername("john_doe12a")).not.toThrow();
  });

  test("Invalid characters should be rejected", () => {
    expect(() => Validator.validateUsername("@invalid#username")).toThrow(/недопустимые символы/i);
  });

  test("Names starting or ending with numbers are invalid", () => {
    expect(() => Validator.validateUsername("1start_with_number")).toThrow(/начинается или заканчивается/i);
    expect(() => Validator.validateUsername("ends_with_number1")).toThrow(/начинается или заканчивается/i);
  });

  test("More than 3 consecutive digits is not allowed", () => {
    expect(() => Validator.validateUsername("has_three_digits1342a")).toThrow(/содержит более 3 цифры подряд/i);
  });

  test("Empty string is invalid", () => {
    expect(() => Validator.validateUsername("")).toThrow(/недопустимые символы/i);
  });

  test("Underscore at start or end is invalid", () => {
    expect(() => Validator.validateUsername("_underscore_start")).toThrow(/начинается или заканчивается/i);
    expect(() => Validator.validateUsername("underscore_end_")).toThrow(/начинается или заканчивается/i);
  });

  test("Hyphen at start or end is invalid", () => {
    expect(() => Validator.validateUsername("-hyphen_start")).toThrow(/начинается или заканчивается/i);
    expect(() => Validator.validateUsername("hyphen_end-")).toThrow(/начинается или заканчивается/i);
  });
});