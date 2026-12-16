<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-shipping — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-shipping-v1`
- **Display Name**: Itonami Oil Shipping Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilShippingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilShippingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TankerVessel` (PK: `entityId`) — A crude or product tanker declared by the oil-shipping actor. No live AIS or hull data exists in this repository; the object is a governance placeholder.
- `ShippingRoute` (PK: `entityId`) — A declared maritime route for oil transport, including transit through strategic straits.
- `StsTransfer` (PK: `entityId`) — A record of a ship-to-ship (STS) transfer event between two tankers, used for dark-fleet and sanctions risk assessment.
- `StraitExposure` (PK: `entityId`) — A record of a vessel's exposure to a strategic strait, used to evaluate chokepoint risk and Murakumo gate admission.
- `MurakumoGate` (PK: `entityId`) — A deny-by-default governance gate requiring seven attestations before any effect is emitted. No successor actor has declared supersession for oil-shipping.
- `ActorDescriptor` (PK: `entityId`) — A machine-readable descriptor declaring the oil-shipping actor's identity, requirements, and pipeline. No successor supersedes this actor.
