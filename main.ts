// Luxury Vanilla Coffee Room Scent Recipe
// A stovetop simmer pot made only from ordinary kitchen ingredients.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ingredients = [
  "500 ml water",
  "3 tablespoons whole coffee beans, lightly crushed",
  "1 vanilla pod, split lengthwise (or 2 teaspoons vanilla sugar)",
  "2 cinnamon sticks",
  "3 whole cloves",
  "1 teaspoon dark brown sugar",
  "1 wide strip of orange peel, pith trimmed off",
];

const method = [
  "1. Put everything in a small saucepan and bring it just to a boil.",
  "2. Drop to the lowest simmer, uncovered, for 20 minutes; top up with hot water if it falls below half.",
  "3. Turn off the heat and let the pan sit in the room, steaming gently, for another 15 minutes.",
];

const notes = [
  "Scent: warm espresso folded into vanilla cream, with cinnamon and a bright curl of orange on top — like a quiet hotel lounge.",
  "Room scent only: do not apply to skin, and never leave a simmering pan unattended.",
];

const entry = [
  "Luxury Vanilla Coffee Room Scent",
  "",
  "Ingredients:",
  ...ingredients.map((item) => "- " + item),
  "",
  "Method:",
  ...method,
  "",
  ...notes,
].join("\n");

function save(text) {
  for (const dir of ["/output", join(process.cwd(), "output")]) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), text + "\n", "utf8");
      return;
    } catch {
      // Try the fallback directory.
    }
  }
}

if (!entry.includes("Room scent only")) {
  throw new Error("Safety note missing from the recipe.");
}
save(entry);
console.log(entry);
