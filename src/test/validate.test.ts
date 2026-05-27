import { describe, it, expect } from "vitest";
import { checkValidData } from "../utils/validate";

describe("checkValidData - Email validation", () => {
  it("should return null for a valid email and password", () => {
    const result = checkValidData("test@example.com", "Password1");
    expect(result).toBeNull();
  });

  it("should return error for empty email", () => {
    const result = checkValidData("", "Password1");
    expect(result).toBe("Email Id is not valid");
  });

  it("should return error for email without @", () => {
    const result = checkValidData("testexample.com", "Password1");
    expect(result).toBe("Email Id is not valid");
  });

  it("should return error for email without domain", () => {
    const result = checkValidData("test@", "Password1");
    expect(result).toBe("Email Id is not valid");
  });

  it("should return error for email without TLD", () => {
    const result = checkValidData("test@example", "Password1");
    expect(result).toBe("Email Id is not valid");
  });

  it("should accept email with dots and hyphens", () => {
    const result = checkValidData("user.name@sub-domain.example.com", "Password1");
    expect(result).toBeNull();
  });

  it("should accept email with numbers", () => {
    const result = checkValidData("user123@example.co.in", "Password1");
    expect(result).toBeNull();
  });
});

describe("checkValidData - Password validation", () => {
  it("should return error for password less than 8 characters", () => {
    const result = checkValidData("test@example.com", "Pass1");
    expect(result).toBe(
      "Password must be 8+ chars with uppercase, lowercase, and number"
    );
  });

  it("should return error for password without uppercase", () => {
    const result = checkValidData("test@example.com", "password1");
    expect(result).toBe(
      "Password must be 8+ chars with uppercase, lowercase, and number"
    );
  });

  it("should return error for password without lowercase", () => {
    const result = checkValidData("test@example.com", "PASSWORD1");
    expect(result).toBe(
      "Password must be 8+ chars with uppercase, lowercase, and number"
    );
  });

  it("should return error for password without number", () => {
    const result = checkValidData("test@example.com", "Passwordd");
    expect(result).toBe(
      "Password must be 8+ chars with uppercase, lowercase, and number"
    );
  });

  it("should return null for strong password", () => {
    const result = checkValidData("test@example.com", "MyStr0ng!Pass");
    expect(result).toBeNull();
  });

  it("should return null for password with special characters", () => {
    const result = checkValidData("test@example.com", "P@ssw0rd!");
    expect(result).toBeNull();
  });

  it("should return error for empty password", () => {
    const result = checkValidData("test@example.com", "");
    expect(result).toBe(
      "Password must be 8+ chars with uppercase, lowercase, and number"
    );
  });
});
