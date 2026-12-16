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

export const objTankerVessel = defineObject({
  apiName: "TankerVessel",
  displayName: "Tanker Vessel",
  pluralDisplayName: "Tanker Vessels",
  description: "A crude or product tanker declared by the oil-shipping actor. No live AIS or hull data exists in this repository; the object is a governance placeholder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoNumber: str(),
    vesselName: str(),
    deadweightTonnes: int(),
    cargoCapacityBbl: dbl(),
    flagState: str(),
    darkFleetSuspected: bool(),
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

export const objShippingRoute = defineObject({
  apiName: "ShippingRoute",
  displayName: "Shipping Route",
  pluralDisplayName: "Shipping Routes",
  description: "A declared maritime route for oil transport, including transit through strategic straits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originPort: str(),
    destinationPort: str(),
    transitDays: int(),
    straitCount: int(),
    riskScore: dbl(),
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

export const objStsTransfer = defineObject({
  apiName: "StsTransfer",
  displayName: "Ship-to-Ship Transfer",
  pluralDisplayName: "Ship-to-Ship Transfers",
  description: "A record of a ship-to-ship (STS) transfer event between two tankers, used for dark-fleet and sanctions risk assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receivingVesselImo: str(),
    donorVesselImo: str(),
    transferVolumeBbl: dbl(),
    transferPositionLat: dbl(),
    transferPositionLon: dbl(),
    occurredAt: ts(),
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

export const objStraitExposure = defineObject({
  apiName: "StraitExposure",
  displayName: "Strait Exposure Record",
  pluralDisplayName: "Strait Exposure Records",
  description: "A record of a vessel's exposure to a strategic strait, used to evaluate chokepoint risk and Murakumo gate admission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    straitName: str(),
    vesselImo: str(),
    transitDurationHours: int(),
    exposureLevel: str(),
    detectedAt: ts(),
    isConfirmed: bool(),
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

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "A deny-by-default governance gate requiring seven attestations before any effect is emitted. No successor actor has declared supersession for oil-shipping.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    attestationCount: int(),
    requiredAttestations: int(),
    admissionGranted: bool(),
    evaluatedAt: ts(),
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

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "A machine-readable descriptor declaring the oil-shipping actor's identity, requirements, and pipeline. No successor supersedes this actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    actorName: str(),
    segment: str(),
    supersededBy: str(),
    manifestDigest: str(),
    didDocument: str(),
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

export const linkVesselAssignedToRoute = defineLink({
  apiName: "vesselAssignedToRoute",
  one: {
    object: objTankerVessel,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShippingRoute,
    metadata: {
      apiName: "assignedVessels",
      displayName: "assignedVessels",
      pluralDisplayName: "assignedVessels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteHasStraitExposure = defineLink({
  apiName: "routeHasStraitExposure",
  one: {
    object: objShippingRoute,
    metadata: {
      apiName: "straitExposures",
      displayName: "straitExposures",
      pluralDisplayName: "straitExposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStraitExposure,
    metadata: {
      apiName: "parentRoute",
      displayName: "parentRoute",
      pluralDisplayName: "parentRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselParticipatedInTransfer = defineLink({
  apiName: "vesselParticipatedInTransfer",
  one: {
    object: objTankerVessel,
    metadata: {
      apiName: "stsTransfers",
      displayName: "stsTransfers",
      pluralDisplayName: "stsTransfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStsTransfer,
    metadata: {
      apiName: "participatingVessel",
      displayName: "participatingVessel",
      pluralDisplayName: "participatingVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateEvaluatesExposure = defineLink({
  apiName: "gateEvaluatesExposure",
  one: {
    object: objMurakumoGate,
    metadata: {
      apiName: "evaluatedExposures",
      displayName: "evaluatedExposures",
      pluralDisplayName: "evaluatedExposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStraitExposure,
    metadata: {
      apiName: "evaluatingGate",
      displayName: "evaluatingGate",
      pluralDisplayName: "evaluatingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDeclaresGate = defineLink({
  apiName: "actorDeclaresGate",
  one: {
    object: objActorDescriptor,
    metadata: {
      apiName: "declaredGates",
      displayName: "declaredGates",
      pluralDisplayName: "declaredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGate,
    metadata: {
      apiName: "declaringActor",
      displayName: "declaringActor",
      pluralDisplayName: "declaringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "oilShippingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oilShippingGovernedRecords",
      displayName: "oilShippingGovernedRecords",
      pluralDisplayName: "oilShippingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankerVessel,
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
  apiName: "oilShippingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oilShippingDomainItems",
      displayName: "oilShippingDomainItems",
      pluralDisplayName: "oilShippingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankerVessel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeclareTankerVessel = defineCreateObjectAction({
  objectType: objTankerVessel,
  apiName: "declare-tanker-vessel",
  displayName: "Declare Tanker Vessel",
  description: "Registers a new tanker vessel record with IMO number, capacity, and flag state. No live vessel data is ingested; this is a governance declaration only.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imoNumber: reqStr(),
    vesselName: reqStr(),
    deadweightTonnes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateMurakumoGate = defineCreateObjectAction({
  objectType: objMurakumoGate,
  apiName: "evaluate-murakumo-gate",
  displayName: "Evaluate Murakumo Gate",
  description: "Evaluates whether all seven required attestations are present before granting admission. Deny-by-default: no effect is emitted unless admissionGranted is true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    attestationCount: reqInt(),
    requiredAttestations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStraitExposure = defineCreateObjectAction({
  objectType: objStraitExposure,
  apiName: "flag-strait-exposure",
  displayName: "Flag Strait Exposure",
  description: "Records a vessel's exposure to a strategic strait with risk level and confirmation status. Triggers Murakumo gate evaluation when exposureLevel exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    straitName: reqStr(),
    vesselImo: reqStr(),
    transitDurationHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordStsTransfer = defineCreateObjectAction({
  objectType: objStsTransfer,
  apiName: "record-sts-transfer",
  displayName: "Record STS Transfer",
  description: "Logs a ship-to-ship transfer event between two tankers with position, volume, and sanctions flagging. Used for dark-fleet risk assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receivingVesselImo: reqStr(),
    donorVesselImo: reqStr(),
    transferVolumeBbl: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorDescriptor = defineCreateObjectAction({
  objectType: objActorDescriptor,
  apiName: "register-actor-descriptor",
  displayName: "Register Actor Descriptor",
  description: "Registers the oil-shipping actor descriptor with DID, manifest digest, and segment declaration. No successor supersedes this actor; it is unimplemented, not retired.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    actorName: reqStr(),
    segment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRouteRiskScore = defineCreateObjectAction({
  objectType: objShippingRoute,
  apiName: "update-route-risk-score",
  displayName: "Update Route Risk Score",
  description: "Recalculates the composite risk score for a shipping route based on strait exposures and STS transfer history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originPort: reqStr(),
    destinationPort: reqStr(),
    transitDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
