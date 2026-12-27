// client/main.ts — ?watch=1 ist die Bühne, alles andere ein Handy zum Mittanzen
import { watch } from "./net";
import { phone } from "./phone";
import { stage } from "./stage";

if (watch) stage(); else phone();
