import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `1 KG HIGH-PROTEIN DONUTS (makes ~24)
Flour 1000 g high-protein; warm milk 450 ml (35°C); instant yeast 11 g (1 sachet); sugar 120 g; salt 15 g; eggs 2; butter 80 g, softened; vanilla 2 tsp.
1. Stir yeast and 1 tbsp of the sugar into the warm milk; rest 10 min until foamy.
2. Mix flour, sugar, salt. Add eggs, vanilla and yeast milk; knead 8 min. Add butter; knead 10 min more until smooth and stretchy.
3. Cover and rise 60–90 min at ~28°C until doubled.
4. Roll 1.5 cm thick; cut 8 cm rings. Rise 30–40 min until puffy.
5. Fry at 175°C, 60–90 sec a side, until golden. Drain on a rack.
GLAZE A — Vanilla: 150 g icing sugar + 3 tbsp milk + ½ tsp vanilla; dip warm donuts.
GLAZE B — Cinnamon sugar: toss warm donuts in 100 g sugar + 2 tsp cinnamon.
TIPS: 1) Hold oil at 170–180°C — cooler = greasy, hotter = raw inside. 2) Rest dough 10 min before rolling so strong-flour gluten relaxes. 3) Fry 3–4 at a time; crowding drops oil temp and makes greasy donuts.`;

if (!recipe.trim() || recipe.length < 1 || recipe.length > 1000) {
  throw new Error("Recipe text must be non-blank and 1–1000 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf-8");
