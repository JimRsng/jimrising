import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { type NavbarApp, getNavbar } from "../server/utils/navbar.ts";

const apps: NavbarApp[] = ["tracker", "comunidad"];

for (const app of apps) {
  const folderPath = join("public", "navbar");
  const filePath = join(folderPath, `${app}.json`);
  const navbar = getNavbar(app);

  await mkdir(folderPath, { recursive: true });
  await writeFile(filePath, JSON.stringify(navbar, null, 2));
}
