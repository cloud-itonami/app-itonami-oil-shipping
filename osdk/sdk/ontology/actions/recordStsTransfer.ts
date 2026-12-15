import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordStsTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    donorVesselId: {
      displayName: 'DonorVesselId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSanctioned: {
      displayName: 'IsSanctioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    receivingVesselId: {
      displayName: 'ReceivingVesselId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferLocation: {
      displayName: 'TransferLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Record a ship-to-ship transfer event between two tankers for sanctions and dark-fleet risk tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly donorVesselId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSanctioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly receivingVesselId: ActionParam.PrimitiveType<'string'>;

    readonly transferLocation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a ship-to-ship transfer event between two tankers for sanctions and dark-fleet risk tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordStsTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordStsTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a ship-to-ship transfer event between two tankers for sanctions and dark-fleet risk tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} donorVesselId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSanctioned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"string">} receivingVesselId
 * @param {ActionParam.PrimitiveType<"string">} transferLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordStsTransfer extends ActionDefinition<recordStsTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordStsTransfer';
    description: 'Record a ship-to-ship transfer event between two tankers for sanctions and dark-fleet risk tracking.';
    displayName: 'Record STS Transfer';
    modifiedEntities: {
      StsTransfer: {
        created: true;
        modified: false;
      };
    };
    parameters: recordStsTransfer.ParamsDefinition;
    rid: 'ri.action.record-sts-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-sts-transfer';

    signatures: recordStsTransfer.Signatures;
  };
  apiName: 'recordStsTransfer';
  type: 'action';
  unsanitizedApiName: 'record-sts-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordStsTransfer: recordStsTransfer = {
  apiName: 'recordStsTransfer',
  type: 'action',
  unsanitizedApiName: 'record-sts-transfer',
  osdkMetadata: $osdkMetadata,
};
