import { listAllObjects, listAllProjects } from "@/clients/search";
import { isLang } from "@/i18n";
import { SearchHit } from "@/types/IOpenSearch";

import { getTranslations } from "../../dictionaries";

export interface ICatalogItemParams {
  lang: string;
  itemType: string;
  slug: string;
}

/**
 * Returns the catalog item matching the route params, or `null` when the
 * language, the item type or the slug is unknown (bots probe paths such as
 * `/api/secretsManager/listSecrets`, which land on `[lang]/[itemType]/[slug]`).
 */
export async function getItem({ lang, itemType, slug }: ICatalogItemParams) {
  if (!isLang(lang)) return null;

  const { _system } = getTranslations(lang);
  let listFn: () => Promise<SearchHit[]>;

  if (itemType === _system.project) {
    listFn = listAllProjects;
  } else if (itemType === _system.object) {
    listFn = listAllObjects;
  } else {
    return null;
  }

  const items = await listFn();
  return items.find((item) => item._source.slug === slug)?._source || null;
}
