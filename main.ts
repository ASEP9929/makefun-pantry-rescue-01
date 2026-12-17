import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const card = `Midnight Sardine-Tomato Rice - 1 cook, 13 min, one pan
Pantry: 75g long-grain rice; 100g tinned sardines in oil, drained; 1 tbsp tomato paste; 1 small onion, diced; 2 garlic cloves, sliced; 1 tsp smoked paprika; 1/2 tsp chilli flakes; 1 tsp soy sauce; 200ml water; 1/4 tsp salt; 1 tsp lemon juice or vinegar.
1. Medium heat: fry onion in 1 tbsp sardine oil for 3 min until soft. Add garlic, paprika and chilli; cook 30 sec, fragrant not browned.
2. Stir tomato paste for 1 min until brick-red and sticking slightly. Add rice, water and salt; cover, lowest heat, simmer 9 min, lid on.
3. Lay sardines on the rice, cover 2 min to heat through. Rest 1 min off heat, flake chunky, fold in soy and lemon. Grains tender, glossy, just holding shape.
Pro tip: Darkening the paste is the flavour engine - it makes tinned fish taste slow-cooked, so never add the water early.`;

const target = process.env.ENTRY_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, card, "utf8");
