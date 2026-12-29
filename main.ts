import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
// copy the innocent cat picture
copyFileSync(new URL("./cat.jpg", import.meta.url), "/output/entry.png");
