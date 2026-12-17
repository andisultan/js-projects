import {
  hashPassword,
  comparePassword,
} from "../common/utils/password.util.js";

async function main() {
  const password = "MyPassword123";

  const hashedPassword = await hashPassword(password);

  console.log("Hashed:", hashedPassword);

  const isValid = await comparePassword(
    password,
    hashedPassword,
  );

  console.log("Password valid:", isValid);

  const isInvalid = await comparePassword(
    "WrongPassword",
    hashedPassword,
  );

  console.log("Wrong password:", isInvalid);
}

main().catch(console.error);
