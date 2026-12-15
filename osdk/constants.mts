export const REPO_FULL_NAME = "cloud-itonami/app-itonami-news-hermes" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-news-hermes-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonaminewshermes" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNewsHermes" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami News Hermes" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Hermes news aggregation pipeline that collects, scores, and publishes articles from RSS feeds through a Kotoba-backed Datomic graph." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-news-hermes-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShuuzouGenkai": "entityId",
  "KijiHenshuu": "entityId",
  "BunruiKata": "entityId",
  "HenshuuProfile": "entityId",
  "KotobaDatomicGraph": "entityId",
  "YakuwariRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "collect-feed-source": {
    "objectType": "ShuuzouGenkai",
    "primaryKey": "entityId"
  },
  "score-article-relevance": {
    "objectType": "KijiHenshuu",
    "primaryKey": "entityId"
  },
  "publish-article": {
    "objectType": "KijiHenshuu",
    "primaryKey": "entityId"
  },
  "activate-henshuu-profile": {
    "objectType": "HenshuuProfile",
    "primaryKey": "entityId"
  },
  "enforce-yakuwari-rule": {
    "objectType": "YakuwariRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
