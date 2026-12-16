export const REPO_FULL_NAME = "cloud-itonami/app-itonami-news-hermes" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-news-hermes-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonaminewshermes" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNewsHermes" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami News Hermes Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Hermes news pipeline covering article lifecycle, feed collection, classification, relevance scoring, and editorial profile management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiNewsHermesToRepositoryAnchor",
    "fromObject": "KijiHenshuu",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiNewsHermesToCanonicalParent",
    "fromObject": "KijiHenshuu",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-news-hermes-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KijiHenshuu": "entityId",
  "BunruiKata": "entityId",
  "HenshuuProfile": "entityId",
  "ShuuzouGenkai": "entityId",
  "YakuwariRule": "entityId",
  "KotobaDatomicGraph": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-article": {
    "objectType": "KijiHenshuu",
    "primaryKey": "entityId"
  },
  "score-article-relevance": {
    "objectType": "KijiHenshuu",
    "primaryKey": "entityId"
  },
  "activate-henshuu-profile": {
    "objectType": "HenshuuProfile",
    "primaryKey": "entityId"
  },
  "collect-feed-source": {
    "objectType": "ShuuzouGenkai",
    "primaryKey": "entityId"
  },
  "enforce-yakuwari-rule": {
    "objectType": "YakuwariRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
