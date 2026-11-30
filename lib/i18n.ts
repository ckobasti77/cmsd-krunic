export { fmtPrice } from "./copy";
import { dictFor } from "./copy";
import type { Lang } from "@/app/components/UIProvider";

export const t = (l: Lang) => dictFor(l);
