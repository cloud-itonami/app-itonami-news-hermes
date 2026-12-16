<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-news-hermes — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-news-hermes-v1`
- **Display Name**: Itonami News Hermes Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiNewsHermesToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiNewsHermesToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KijiHenshuu` (PK: `entityId`) — A news article record managed through the Hermes editorial pipeline, carrying classification, scoring, and publication state.
- `BunruiKata` (PK: `entityId`) — A taxonomy category used to classify ingested articles within the Hermes pipeline.
- `HenshuuProfile` (PK: `entityId`) — An editorial profile that governs how articles are scored, filtered, and published for a given Hermes instance.
- `ShuuzouGenkai` (PK: `entityId`) — A boundary definition that constrains the scope of feed collection and source ingestion for the Hermes pipeline.
- `YakuwariRule` (PK: `entityId`) — A rule that assigns editorial roles and permissions to articles or profiles within the Hermes governance layer.
- `KotobaDatomicGraph` (PK: `entityId`) — A reference to the Kotoba Datomic graph surface that backs the Hermes ontology, used for read and transact operations.
