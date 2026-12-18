import { env } from "./config/env.js";
import app from "./app.js";

const server = app.listen(env.PORT, () => {
  console.log(`Server running on port http://localhost:${env.PORT}`);
});

export default server;