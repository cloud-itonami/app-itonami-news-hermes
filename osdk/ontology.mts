import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKijiHenshuu = defineObject({
  apiName: "KijiHenshuu",
  displayName: "Kiji Henshuu (Edited Article)",
  pluralDisplayName: "Kiji Henshuu (Edited Article)s",
  description: "A news article record managed through the Hermes editorial pipeline, carrying classification, scoring, and publication state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    bodyDigest: str(),
    sourceUrl: str(),
    relevanceScore: dbl(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBunruiKata = defineObject({
  apiName: "BunruiKata",
  displayName: "Bunrui Kata (Classification Category)",
  pluralDisplayName: "Bunrui Kata (Classification Category)s",
  description: "A taxonomy category used to classify ingested articles within the Hermes pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    categoryLabel: str(),
    parentCategoryId: str(),
    isActive: bool(),
    sortOrder: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHenshuuProfile = defineObject({
  apiName: "HenshuuProfile",
  displayName: "Henshuu Profile (Editorial Profile)",
  pluralDisplayName: "Henshuu Profile (Editorial Profile)s",
  description: "An editorial profile that governs how articles are scored, filtered, and published for a given Hermes instance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    scoreThreshold: dbl(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShuuzouGenkai = defineObject({
  apiName: "ShuuzouGenkai",
  displayName: "Shuuzou Genkai (Collection Boundary)",
  pluralDisplayName: "Shuuzou Genkai (Collection Boundary)s",
  description: "A boundary definition that constrains the scope of feed collection and source ingestion for the Hermes pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryLabel: str(),
    maxDepth: int(),
    rateLimitPerHour: int(),
    isEnforced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYakuwariRule = defineObject({
  apiName: "YakuwariRule",
  displayName: "Yakuwari Rule (Role Assignment Rule)",
  pluralDisplayName: "Yakuwari Rule (Role Assignment Rule)s",
  description: "A rule that assigns editorial roles and permissions to articles or profiles within the Hermes governance layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleLabel: str(),
    assignedRole: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatomicGraph = defineObject({
  apiName: "KotobaDatomicGraph",
  displayName: "Kotoba Datomic Graph",
  pluralDisplayName: "Kotoba Datomic Graphs",
  description: "A reference to the Kotoba Datomic graph surface that backs the Hermes ontology, used for read and transact operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphLabel: str(),
    backendUrl: str(),
    tenantNsid: str(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClassifiedByBunrui = defineLink({
  apiName: "classifiedByBunrui",
  one: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "classifiedArticles",
      displayName: "classifiedArticles",
      pluralDisplayName: "classifiedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunruiKata,
    metadata: {
      apiName: "classificationCategories",
      displayName: "classificationCategories",
      pluralDisplayName: "classificationCategories",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByHenshuu = defineLink({
  apiName: "governedByHenshuu",
  one: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "governedArticles",
      displayName: "governedArticles",
      pluralDisplayName: "governedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHenshuuProfile,
    metadata: {
      apiName: "governingProfiles",
      displayName: "governingProfiles",
      pluralDisplayName: "governingProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScopedByShuuzou = defineLink({
  apiName: "scopedByShuuzou",
  one: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "scopedArticles",
      displayName: "scopedArticles",
      pluralDisplayName: "scopedArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShuuzouGenkai,
    metadata: {
      apiName: "collectionBoundaries",
      displayName: "collectionBoundaries",
      pluralDisplayName: "collectionBoundaries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedByYakuwari = defineLink({
  apiName: "assignedByYakuwari",
  one: {
    object: objHenshuuProfile,
    metadata: {
      apiName: "assignedProfiles",
      displayName: "assignedProfiles",
      pluralDisplayName: "assignedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYakuwariRule,
    metadata: {
      apiName: "roleAssignmentRules",
      displayName: "roleAssignmentRules",
      pluralDisplayName: "roleAssignmentRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBackedByKotoba = defineLink({
  apiName: "backedByKotoba",
  one: {
    object: objHenshuuProfile,
    metadata: {
      apiName: "backedProfiles",
      displayName: "backedProfiles",
      pluralDisplayName: "backedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomicGraph,
    metadata: {
      apiName: "graphReferences",
      displayName: "graphReferences",
      pluralDisplayName: "graphReferences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiNewsHermesToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiNewsHermesGovernedRecords",
      displayName: "itonamiNewsHermesGovernedRecords",
      pluralDisplayName: "itonamiNewsHermesGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiNewsHermesToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiNewsHermesDomainItems",
      displayName: "itonamiNewsHermesDomainItems",
      pluralDisplayName: "itonamiNewsHermesDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKijiHenshuu,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishArticle = defineCreateObjectAction({
  objectType: objKijiHenshuu,
  apiName: "publish-article",
  displayName: "Publish Article",
  description: "Marks an article as published, sets the publishedAt timestamp, and validates that the relevanceScore meets the governing HenshuuProfile threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    bodyDigest: reqStr(),
    sourceUrl: reqStr(),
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
  description: "Recomputes the relevanceScore for an article against the active HenshuuProfile using the Kotoba scoring pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    bodyDigest: reqStr(),
    sourceUrl: reqStr(),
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
  description: "Activates an editorial profile, deactivating any previously active profile and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    scoreThreshold: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCollectFeedSource = defineCreateObjectAction({
  objectType: objShuuzouGenkai,
  apiName: "collect-feed-source",
  displayName: "Collect Feed Source",
  description: "Triggers feed collection within a ShuuzouGenkai boundary, respecting rate limits and depth constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryLabel: reqStr(),
    maxDepth: reqInt(),
    rateLimitPerHour: reqInt(),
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
  description: "Validates and enforces a YakuwariRule assignment, verifying the validationDigest matches the current configuration state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleLabel: reqStr(),
    assignedRole: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
