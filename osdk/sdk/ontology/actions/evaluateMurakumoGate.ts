import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateMurakumoGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionGranted: {
      displayName: 'AdmissionGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    attestationCount: {
      displayName: 'AttestationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiredAttestations: {
      displayName: 'RequiredAttestations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates whether all seven required attestations are present before granting admission. Deny-by-default: no effect is emitted unless admissionGranted is true.
   */
  export interface Params {
    readonly admissionGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly attestationCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiredAttestations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether all seven required attestations are present before granting admission. Deny-by-default: no effect is emitted unless admissionGranted is true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateMurakumoGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateMurakumoGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether all seven required attestations are present before granting admission. Deny-by-default: no effect is emitted unless admissionGranted is true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [admissionGranted]
 * @param {ActionParam.PrimitiveType<"integer">} attestationCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} requiredAttestations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateMurakumoGate extends ActionDefinition<evaluateMurakumoGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateMurakumoGate';
    description: 'Evaluates whether all seven required attestations are present before granting admission. Deny-by-default: no effect is emitted unless admissionGranted is true.';
    displayName: 'Evaluate Murakumo Gate';
    modifiedEntities: {
      MurakumoGate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateMurakumoGate.ParamsDefinition;
    rid: 'ri.action.evaluate-murakumo-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-murakumo-gate';

    signatures: evaluateMurakumoGate.Signatures;
  };
  apiName: 'evaluateMurakumoGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-murakumo-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateMurakumoGate: evaluateMurakumoGate = {
  apiName: 'evaluateMurakumoGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-murakumo-gate',
  osdkMetadata: $osdkMetadata,
};
