import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Static export has no search server. This writes the index to /api/search
// and the client searches it in the browser.
export const revalidate = false;
export const { staticGET: GET } = createFromSource(source);
