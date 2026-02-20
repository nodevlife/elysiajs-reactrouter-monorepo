import { APP_NAME } from "@repo/shared";
import { app } from "./app";

const PORT = Number(process.env["PORT"]) || 3001;

app.listen(PORT);

console.log(`🚀 ${APP_NAME} backend running at http://localhost:${app.server?.port}`);
