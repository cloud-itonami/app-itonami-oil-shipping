export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-shipping" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-shipping-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilshipping" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilShipping" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Oil Shipping Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for declaring oil and product tanker routes, STS transfers, strait exposure, and dark-fleet risk within the Itonami actor framework, governed by a deny-by-default Murakumo gate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-shipping-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TankerVessel": "entityId",
  "ShippingRoute": "entityId",
  "StsTransfer": "entityId",
  "StraitExposure": "entityId",
  "MurakumoGate": "entityId",
  "ActorDescriptor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "declare-tanker-vessel": {
    "objectType": "TankerVessel",
    "primaryKey": "entityId"
  },
  "evaluate-murakumo-gate": {
    "objectType": "MurakumoGate",
    "primaryKey": "entityId"
  },
  "record-sts-transfer": {
    "objectType": "StsTransfer",
    "primaryKey": "entityId"
  },
  "flag-strait-exposure": {
    "objectType": "StraitExposure",
    "primaryKey": "entityId"
  },
  "register-actor-descriptor": {
    "objectType": "ActorDescriptor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
