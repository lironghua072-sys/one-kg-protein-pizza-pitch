import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One kilo of pizza, about 130g of protein — and not a scoop of powder in sight.

The crust is just two things: 280g fat-free Greek yogurt kneaded with 240g self-raising flour. It rolls out soft, bakes crisp at the edges, and already carries 50g of protein. Then 100g tomato passata, 140g mozzarella that melts and pulls, 30g Parmesan, 110g sliced chicken breast and 50g turkey pepperoni, spinach scattered on top.

220°C, 12 minutes, one tray, everything shop-bought. Cut it in four and every quarter is a proper meal — cheesy, salty, filling. Bake it Friday night, feel good Saturday morning.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: the scorer only accepts UTF-8 text of 1 to 600 characters.
// Fail loudly here instead of shipping an entry the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 600) {
  throw new Error(`entry is ${length} characters, outside the 1-600 gate`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length} characters) to ${outDir}`);
