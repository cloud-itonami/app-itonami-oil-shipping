import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace declareTankerVessel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadweightTonnage: {
      displayName: 'DeadweightTonnage';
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
    imoNumber: {
      displayName: 'ImoNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDarkFleet: {
      displayName: 'IsDarkFleet';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDeclaredAt: {
      displayName: 'LastDeclaredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Declare a new tanker vessel record in the ontology. No live AIS data is ingested; this is a descriptor-level declaration only.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadweightTonnage: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imoNumber: ActionParam.PrimitiveType<'string'>;

    readonly isDarkFleet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDeclaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Declare a new tanker vessel record in the ontology. No live AIS data is ingested; this is a descriptor-level declaration only.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: declareTankerVessel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<declareTankerVessel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Declare a new tanker vessel record in the ontology. No live AIS data is ingested; this is a descriptor-level declaration only.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deadweightTonnage
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} imoNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isDarkFleet]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeclaredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 */
export interface declareTankerVessel extends ActionDefinition<declareTankerVessel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declareTankerVessel';
    description: 'Declare a new tanker vessel record in the ontology. No live AIS data is ingested; this is a descriptor-level declaration only.';
    displayName: 'Declare Tanker Vessel';
    modifiedEntities: {
      TankerVessel: {
        created: true;
        modified: false;
      };
    };
    parameters: declareTankerVessel.ParamsDefinition;
    rid: 'ri.action.declare-tanker-vessel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'declare-tanker-vessel';

    signatures: declareTankerVessel.Signatures;
  };
  apiName: 'declareTankerVessel';
  type: 'action';
  unsanitizedApiName: 'declare-tanker-vessel';
  osdkMetadata: typeof $osdkMetadata;
}

export const declareTankerVessel: declareTankerVessel = {
  apiName: 'declareTankerVessel',
  type: 'action',
  unsanitizedApiName: 'declare-tanker-vessel',
  osdkMetadata: $osdkMetadata,
};
