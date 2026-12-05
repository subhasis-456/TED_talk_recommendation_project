import { describe, expect, it } from "vitest";

import { BackendNotConnectedError, login } from "@/lib/api/client";
import { validateLogin } from "@/lib/login-validation";

describe("Login form", () => {
  it("requires an email", () => {
    expect(validateLogin({ email: "", password: "secret" }).email).toBe("Enter your email address.");
  });

  it("rejects a malformed email", () => {
    expect(validateLogin({ email: "not-an-email", password: "secret" }).email).toBe(
      "Enter a valid email address.",
    );
  });

  it("requires a password", () => {
    expect(validateLogin({ email: "a@b.co", password: "" }).password).toBe("Enter your password.");
  });

  it("accepts a valid email and password", () => {
    expect(validateLogin({ email: "a@b.co", password: "secret" })).toEqual({});
  });

  it("does not sign anyone in while no backend is connected", async () => {
    await expect(login({ email: "a@b.co", password: "secret" })).rejects.toBeInstanceOf(
      BackendNotConnectedError,
    );
  });
});
