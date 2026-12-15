import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-news-hermes under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShuuzouGenkai = defineObject({
  apiName: "ShuuzouGenkai",
  displayName: "Collection Source",
  pluralDisplayName: "Collection Sources",
  description: "An upstream RSS or Atom feed that Hermes polls for new articles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedUrl: str(),
    sourceName: str(),
    isActive: bool(),
    lastPolledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKijiHenshuu = defineObject({
  apiName: "KijiHenshuu",
  displayName: "Article Record",
  pluralDisplayName: "Article Records",
  description: "A single news article ingested from a collection source and stored in the Datomic graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    bodyExcerpt: str(),
    publishedAt: ts(),
    relevanceScore: dbl(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBunruiKata = defineObject({
  apiName: "BunruiKata",
  displayName: "Taxonomy Category",
  pluralDisplayName: "Taxonomy Categorys",
  description: "A classification category used to organize articles within the taxonomy system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryLabel: str(),
    categoryCode: str(),
    sortOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHenshuuProfile = defineObject({
  apiName: "HenshuuProfile",
  displayName: "Henshuu Profile",
  pluralDisplayName: "Henshuu Profiles",
  description: "A Hermes runtime profile containing collection schedules, source lists, and policy configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    cronSchedule: str(),
    policyVersion: str(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatomicGraph = defineObject({
  apiName: "KotobaDatomicGraph",
  displayName: "Kotoba Datomic Graph",
  pluralDisplayName: "Kotoba Datomic Graphs",
  description: "The Datomic-backed knowledge graph managed through the kotobase.net proxy surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphCid: str(),
    datomicNsid: str(),
    backendUrl: str(),
    actorDid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYakuwariRule = defineObject({
  apiName: "YakuwariRule",
  displayName: "Yakuwari Rule",
  pluralDisplayName: "Yakuwari Rules",
  description: "A scoring or filtering rule defined in the yakuwari.edn configuration that governs article promotion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    threshold: dbl(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShuuzouGenkaiHasKiji = defineLink({
  apiName: "shuuzouGenkaiHasKiji",
  one: {
    object: objShuuzouGenkai,
    metadata: {
      apiName: "collectedArticles",
      displayName: "collectedArticles",
      pluralDisplayName: "collectedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "sourceFeed",
      displayName: "sourceFeed",
      pluralDisplayName: "sourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKijiBelongsToBunrui = defineLink({
  apiName: "kijiBelongsToBunrui",
  one: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "categorizedArticles",
      displayName: "categorizedArticles",
      pluralDisplayName: "categorizedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunruiKata,
    metadata: {
      apiName: "category",
      displayName: "category",
      pluralDisplayName: "category",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHenshuuProfileDrivesShuuzou = defineLink({
  apiName: "henshuuProfileDrivesShuuzou",
  one: {
    object: objHenshuuProfile,
    metadata: {
      apiName: "managedSources",
      displayName: "managedSources",
      pluralDisplayName: "managedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShuuzouGenkai,
    metadata: {
      apiName: "drivingProfile",
      displayName: "drivingProfile",
      pluralDisplayName: "drivingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaGraphStoresKiji = defineLink({
  apiName: "kotobaGraphStoresKiji",
  one: {
    object: objKotobaDatomicGraph,
    metadata: {
      apiName: "storedArticles",
      displayName: "storedArticles",
      pluralDisplayName: "storedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "hostingGraph",
      displayName: "hostingGraph",
      pluralDisplayName: "hostingGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkYakuwariRuleGatesKiji = defineLink({
  apiName: "yakuwariRuleGatesKiji",
  one: {
    object: objYakuwariRule,
    metadata: {
      apiName: "gatedArticles",
      displayName: "gatedArticles",
      pluralDisplayName: "gatedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCollectFeedSource = defineCreateObjectAction({
  objectType: objShuuzouGenkai,
  apiName: "collect-feed-source",
  displayName: "Collect Feed Source",
  description: "Register or update an RSS/Atom feed source for Hermes collection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedUrl: reqStr(),
    sourceName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreArticleRelevance = defineCreateObjectAction({
  objectType: objKijiHenshuu,
  apiName: "score-article-relevance",
  displayName: "Score Article Relevance",
  description: "Recompute the relevance score for an article using the score.kotoba policy module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    bodyExcerpt: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishArticle = defineCreateObjectAction({
  objectType: objKijiHenshuu,
  apiName: "publish-article",
  displayName: "Publish Article",
  description: "Mark an article as published and propagate it to the news surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    bodyExcerpt: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateHenshuuProfile = defineCreateObjectAction({
  objectType: objHenshuuProfile,
  apiName: "activate-henshuu-profile",
  displayName: "Activate Henshuu Profile",
  description: "Enable a Hermes profile to begin scheduled collection and policy enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    cronSchedule: reqStr(),
    policyVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceYakuwariRule = defineCreateObjectAction({
  objectType: objYakuwariRule,
  apiName: "enforce-yakuwari-rule",
  displayName: "Enforce Yakuwari Rule",
  description: "Toggle enforcement of a scoring or filtering rule against incoming articles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    threshold: reqDbl(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
