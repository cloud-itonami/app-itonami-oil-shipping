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
  description: "Common governed interface for cloud-itonami/app-itonami-oil-shipping under ADR-2608130100 and ADR-0093.",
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

export const objTankerVessel = defineObject({
  apiName: "TankerVessel",
  displayName: "Tanker Vessel",
  pluralDisplayName: "Tanker Vessels",
  description: "A declared oil or product tanker vessel referenced by the shipping actor descriptor. No live AIS data exists in this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    imoNumber: str(),
    deadweightTonnage: int(),
    isDarkFleet: bool(),
    lastDeclaredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShippingRoute = defineObject({
  apiName: "ShippingRoute",
  displayName: "Shipping Route",
  pluralDisplayName: "Shipping Routes",
  description: "A declared maritime route for oil or product transport, including strait transit segments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeName: str(),
    originPort: str(),
    destinationPort: str(),
    straitTransits: int(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStsTransfer = defineObject({
  apiName: "StsTransfer",
  displayName: "STS Transfer",
  pluralDisplayName: "STS Transfers",
  description: "A ship-to-ship transfer event between tankers, relevant to sanctions and dark-fleet risk assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receivingVesselId: str(),
    donorVesselId: str(),
    transferLocation: str(),
    isSanctioned: bool(),
    occurredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStraitExposure = defineObject({
  apiName: "StraitExposure",
  displayName: "Strait Exposure",
  pluralDisplayName: "Strait Exposures",
  description: "A record of a vessel's exposure to a specific strait chokepoint, used for risk aggregation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    straitName: str(),
    vesselId: str(),
    transitCount: int(),
    exposureLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGate = defineObject({
  apiName: "MurakumoGate",
  displayName: "Murakumo Gate",
  pluralDisplayName: "Murakumo Gates",
  description: "The deny-by-default attestation gate defined in src/oil_shipping/murakumo.kotoba. Requires 7 attestations before any effect is emitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requiredAttestations: int(),
    currentAttestations: int(),
    isGateOpen: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorDescriptor = defineObject({
  apiName: "ActorDescriptor",
  displayName: "Actor Descriptor",
  pluralDisplayName: "Actor Descriptors",
  description: "The actor-manifest.jsonld descriptor declaring what the oil-shipping actor names, requires, and pipelines it owns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    manifestSizeBytes: int(),
    hasSuccessor: bool(),
    declaredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselRoutes = defineLink({
  apiName: "vesselRoutes",
  one: {
    object: objTankerVessel,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShippingRoute,
    metadata: {
      apiName: "vessels",
      displayName: "vessels",
      pluralDisplayName: "vessels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteStraitExposures = defineLink({
  apiName: "routeStraitExposures",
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
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStsTransferVessels = defineLink({
  apiName: "stsTransferVessels",
  one: {
    object: objStsTransfer,
    metadata: {
      apiName: "transfers",
      displayName: "transfers",
      pluralDisplayName: "transfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankerVessel,
    metadata: {
      apiName: "vessels",
      displayName: "vessels",
      pluralDisplayName: "vessels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateDescriptors = defineLink({
  apiName: "gateDescriptors",
  one: {
    object: objMurakumoGate,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorDescriptor,
    metadata: {
      apiName: "descriptors",
      displayName: "descriptors",
      pluralDisplayName: "descriptors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExposureVessels = defineLink({
  apiName: "exposureVessels",
  one: {
    object: objStraitExposure,
    metadata: {
      apiName: "exposures",
      displayName: "exposures",
      pluralDisplayName: "exposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankerVessel,
    metadata: {
      apiName: "vesselsRef5",
      displayName: "vesselsRef5",
      pluralDisplayName: "vesselsRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeclareTankerVessel = defineCreateObjectAction({
  objectType: objTankerVessel,
  apiName: "declare-tanker-vessel",
  displayName: "Declare Tanker Vessel",
  description: "Declare a new tanker vessel record in the ontology. No live AIS data is ingested; this is a descriptor-level declaration only.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselName: reqStr(),
    imoNumber: reqStr(),
    deadweightTonnage: reqInt(),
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
  description: "Re-evaluate the deny-by-default gate to check whether all 7 required attestations are satisfied before allowing effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requiredAttestations: reqInt(),
    currentAttestations: reqInt(),
    isGateOpen: reqBool(),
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
  description: "Record a ship-to-ship transfer event between two tankers for sanctions and dark-fleet risk tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receivingVesselId: reqStr(),
    donorVesselId: reqStr(),
    transferLocation: reqStr(),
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
  description: "Create or update a strait exposure record linking a vessel to a chokepoint transit risk.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    straitName: reqStr(),
    vesselId: reqStr(),
    transitCount: reqInt(),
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
  description: "Register or update the actor-manifest.jsonld descriptor, including successor and supersedes declarations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    manifestSizeBytes: reqInt(),
    hasSuccessor: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
