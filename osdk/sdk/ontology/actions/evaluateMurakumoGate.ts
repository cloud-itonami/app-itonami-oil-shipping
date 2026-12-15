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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentAttestations: {
      displayName: 'CurrentAttestations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    executionMode: {
      displayName: 'ExecutionMode';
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
    isGateOpen: {
      displayName: 'IsGateOpen';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Re-evaluate the deny-by-default gate to check whether all 7 required attestations are satisfied before allowing effects.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentAttestations: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGateOpen: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiredAttestations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-evaluate the deny-by-default gate to check whether all 7 required attestations are satisfied before allowing effects.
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
 * Re-evaluate the deny-by-default gate to check whether all 7 required attestations are satisfied before allowing effects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentAttestations
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isGateOpen
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} requiredAttestations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateMurakumoGate extends ActionDefinition<evaluateMurakumoGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateMurakumoGate';
    description: 'Re-evaluate the deny-by-default gate to check whether all 7 required attestations are satisfied before allowing effects.';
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
