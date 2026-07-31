import {
  getArticlesByCategory,
  getArticlesByLocation,
  getLatestArticles,
} from "@/lib/articles";
import { getAllLocations } from "@/lib/locations";
import { getAllTags } from "@/lib/tags";
import type { Article } from "@/types/article";
import LeadStory from "@/components/LeadStory";
import LatestReports from "@/components/LatestReports";
import AcrossWestVirginia from "@/components/AcrossWestVirginia";
import PoliticsSection from "@/components/PoliticsSection";
import BusinessEconomy from "@/components/BusinessEconomy";
import NewRiverEnvironment from "@/components/NewRiverEnvironment";
import CommunitiesSection from "@/components/CommunitiesSection";
import TravelSection from "@/components/TravelSection";
import BeautyWellnessSection from "@/components/BeautyWellnessSection";
import SportsSection from "@/components/SportsSection";
import ArtsCultureSection from "@/components/ArtsCultureSection";
import OpinionAnalysis from "@/components/OpinionAnalysis";
import WestVirginiaArchive from "@/components/WestVirginiaArchive";
import Newsletter from "@/components/Newsletter";

function dedupeArticles(articles: Article[]): Article[] {
  const seen = new Set<string>();
  const result: Article[] = [];
  for (const article of articles) {
    if (!seen.has(article.slug)) {
      seen.add(article.slug);
      result.push(article);
    }
  }
  return result;
}

export default function HomePage() {
  const latest = getLatestArticles(9);
  const [leadArticle, ...leadPool] = latest;
  const leadSupporting = leadPool.slice(0, 3);

  const westVirginiaArticles = getArticlesByCategory("west-virginia");
  const politicsArticles = getArticlesByCategory("politics");
  const businessArticles = getArticlesByCategory("business");
  const technologyArticles = getArticlesByCategory("technology");
  const communitiesArticles = getArticlesByCategory("communities");
  const environmentArticles = getArticlesByCategory("environment");
  const travelArticles = getArticlesByCategory("travel");
  const beautyArticles = getArticlesByCategory("beauty-wellness");
  const sportsArticles = getArticlesByCategory("sports");
  const cultureArticles = getArticlesByCategory("culture");
  const opinionArticles = getArticlesByCategory("opinion");

  const regionalPool = dedupeArticles(
    getAllLocations().flatMap((location) => getArticlesByLocation(location.slug))
  );
  const acrossPool = regionalPool.length > 0 ? regionalPool : westVirginiaArticles;
  const [acrossFeatured, ...acrossRest] = acrossPool;

  const environmentPool = dedupeArticles([...environmentArticles, ...westVirginiaArticles]);
  const [environmentFeatured, ...environmentRest] = environmentPool;

  const businessSupporting = [businessArticles[1], technologyArticles[0]].filter(
    (article): article is Article => Boolean(article)
  );
  const businessProfile = businessArticles[2] ?? technologyArticles[1];

  const tags = getAllTags();

  return (
    <>
      {leadArticle && leadSupporting.length > 0 ? <LeadStory lead={leadArticle} supporting={leadSupporting} /> : null}

      {latest.length > 0 ? <LatestReports articles={latest} /> : null}

      {acrossFeatured && acrossRest.length > 0 ? (
        <AcrossWestVirginia featured={acrossFeatured} reports={acrossRest} />
      ) : null}

      {politicsArticles[0] && politicsArticles.length > 1 ? (
        <PoliticsSection lead={politicsArticles[0]} reports={politicsArticles.slice(1, 4)} />
      ) : null}

      {businessArticles[0] ? (
        <BusinessEconomy featured={businessArticles[0]} supporting={businessSupporting} profile={businessProfile} />
      ) : null}

      {environmentFeatured && environmentRest.length > 0 ? (
        <NewRiverEnvironment featured={environmentFeatured} reports={environmentRest} />
      ) : null}

      {communitiesArticles[0] && communitiesArticles.length > 1 ? (
        <CommunitiesSection featured={communitiesArticles[0]} supporting={communitiesArticles.slice(1, 5)} />
      ) : null}

      {travelArticles[0] && travelArticles.length > 1 ? (
        <TravelSection featured={travelArticles[0]} supporting={travelArticles.slice(1, 4)} />
      ) : null}

      {beautyArticles[0] && beautyArticles.length > 1 ? (
        <BeautyWellnessSection featured={beautyArticles[0]} supporting={beautyArticles.slice(1, 5)} />
      ) : null}

      {sportsArticles[0] && sportsArticles.length > 1 ? (
        <SportsSection featured={sportsArticles[0]} supporting={sportsArticles.slice(1, 4)} />
      ) : null}

      {cultureArticles[0] && cultureArticles.length > 1 ? (
        <ArtsCultureSection featured={cultureArticles[0]} supporting={cultureArticles.slice(1, 3)} />
      ) : null}

      {opinionArticles[0] && opinionArticles.length > 1 ? (
        <OpinionAnalysis lead={opinionArticles[0]} supporting={opinionArticles.slice(1, 4)} />
      ) : null}

      <WestVirginiaArchive recentArticles={latest} tags={tags} />

      <Newsletter />
    </>
  );
}
