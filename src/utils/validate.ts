/**
 * Validates email and password inputs.
 * @param email - The email address to validate
 * @param password - The password to validate
 * @returns Error message if validation fails, null if valid
 */
export const checkValidData = (email: string, password: string): string | null => {
  const isEmailValid = /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/.test(
    email
  );

  const isPasswordValid =
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password);

  if (!isEmailValid) return "Email Id is not valid";
  if (!isPasswordValid)
    return "Password must be 8+ chars with uppercase, lowercase, and number";

  return null;
};
