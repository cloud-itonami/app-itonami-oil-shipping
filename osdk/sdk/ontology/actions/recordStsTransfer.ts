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
    donorVesselImo: {
      displayName: 'DonorVesselImo';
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
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receivingVesselImo: {
      displayName: 'ReceivingVesselImo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transferPositionLat: {
      displayName: 'TransferPositionLat';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    transferPositionLon: {
      displayName: 'TransferPositionLon';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    transferVolumeBbl: {
      displayName: 'TransferVolumeBbl';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Logs a ship-to-ship transfer event between two tankers with position, volume, and sanctions flagging. Used for dark-fleet risk assessment.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly donorVesselImo: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly receivingVesselImo: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transferPositionLat?: ActionParam.PrimitiveType<'double'> | null;

    readonly transferPositionLon?: ActionParam.PrimitiveType<'double'> | null;

    readonly transferVolumeBbl: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a ship-to-ship transfer event between two tankers with position, volume, and sanctions flagging. Used for dark-fleet risk assessment.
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
 * Logs a ship-to-ship transfer event between two tankers with position, volume, and sanctions flagging. Used for dark-fleet risk assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} donorVesselImo
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} receivingVesselImo
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [transferPositionLat]
 * @param {ActionParam.PrimitiveType<"double">} [transferPositionLon]
 * @param {ActionParam.PrimitiveType<"double">} transferVolumeBbl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordStsTransfer extends ActionDefinition<recordStsTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordStsTransfer';
    description: 'Logs a ship-to-ship transfer event between two tankers with position, volume, and sanctions flagging. Used for dark-fleet risk assessment.';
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
