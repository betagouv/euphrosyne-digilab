import { notFound } from "next/navigation";

import { listAllProjects } from "@/clients/search";
import { ProjectDescriptionContent } from "@/components/project/ProjectDescription";
import { ProjectObjectsContent } from "@/components/project/ProjectObjects";
import { RunCardContent } from "@/components/run/RunCard";
import { StartDsfrOnHydration } from "@/dsfr-bootstrap";
import { isLang, langs } from "@/i18n";

import { getItem, ICatalogItemParams } from "./getItem";
import ObjectPage from "./ObjectPage";
import ProjectPage from "./ProjectPage";
import { getTranslations } from "../../dictionaries";

export interface ProjectTemplateContent {
  catalog: string;
  projectData: string;

  projectDescription: ProjectDescriptionContent;
  projectObjects: ProjectObjectsContent;
  runCard: RunCardContent;
}

export const generateStaticParams = async () => {
  try {
    const items = await listAllProjects();
    return items.flatMap((item) =>
      langs.map((lang) => ({
        lang,
        slug: item._source.slug,
        itemType: getTranslations(lang)._system[item._source.category],
      })),
    );
  } catch (error) {
    console.error("Failed to generate project routes.", error);
    return [];
  }
};

export default async function CatalogItemPage({
  params,
}: {
  params: Promise<ICatalogItemParams>;
}) {
  const awaitedParams = await params;
  const { lang } = awaitedParams;
  if (!isLang(lang)) notFound();

  const item = await getItem(awaitedParams);
  if (!item) notFound();

  return (
    <div>
      <StartDsfrOnHydration />
      {item.category === "project" && <ProjectPage item={item} lang={lang} />}
      {item.category === "object" && <ObjectPage item={item} lang={lang} />}
    </div>
  );
}
