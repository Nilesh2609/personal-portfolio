const fs = require("fs");
const p = "components/favourites.tsx";
let c = fs.readFileSync(p, "utf8");
const from = `              className="relative flex aspect-square items-center justify-center overflow-hidden transition-colors"
              style={{`;
const to = `              className="relative flex aspect-square items-center justify-center overflow-hidden transition-colors"
              style={{
                filter: "url(#sheetEdge)",`;
if (!c.includes(from)) { console.log("MISS"); process.exit(1); }
fs.writeFileSync(p, c.replace(from, to));
console.log("torn edge applied");
