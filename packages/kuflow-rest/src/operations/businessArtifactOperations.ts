/**
 * The MIT License
 * Copyright © 2021-present KuFlow S.L.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */

import type {
  BusinessArtifactActionCreateArtifactPrepareParams,
  BusinessArtifactActionCreateParams,
  BusinessArtifactActionStartProcessPrepareParams,
  BusinessArtifactCancelBusinessArtifactActionOptionalParams,
  BusinessArtifactCancelBusinessArtifactActionResponse,
  BusinessArtifactCreateBusinessArtifactActionOptionalParams,
  BusinessArtifactCreateBusinessArtifactActionResponse,
  BusinessArtifactCreateBusinessArtifactFeedItemOptionalParams,
  BusinessArtifactCreateBusinessArtifactFeedItemResponse,
  BusinessArtifactCreateBusinessArtifactOptionalParams,
  BusinessArtifactCreateBusinessArtifactResponse,
  BusinessArtifactCreateParams,
  BusinessArtifactDataUpdateParams,
  BusinessArtifactDeleteBusinessArtifactOptionalParams,
  BusinessArtifactDownloadBusinessArtifactDocumentOptionalParams,
  BusinessArtifactDownloadBusinessArtifactDocumentResponse,
  BusinessArtifactFeedItemCreateParams,
  BusinessArtifactFeedItemUpdateParams,
  BusinessArtifactFindBusinessArtifactsResponse,
  BusinessArtifactOperations as BusinessArtifactOperationsGenerated,
  BusinessArtifactPatchBusinessArtifactDataOptionalParams,
  BusinessArtifactPatchBusinessArtifactDataResponse,
  BusinessArtifactPrepareBusinessArtifactActionCreateArtifactOptionalParams,
  BusinessArtifactPrepareBusinessArtifactActionCreateArtifactResponse,
  BusinessArtifactPrepareBusinessArtifactActionStartProcessOptionalParams,
  BusinessArtifactPrepareBusinessArtifactActionStartProcessResponse,
  BusinessArtifactRestoreBusinessArtifactOptionalParams,
  BusinessArtifactRestoreBusinessArtifactResponse,
  BusinessArtifactRetrieveBusinessArtifactActionOptionalParams,
  BusinessArtifactRetrieveBusinessArtifactActionResponse,
  BusinessArtifactRetrieveBusinessArtifactFeedItemOptionalParams,
  BusinessArtifactRetrieveBusinessArtifactFeedItemResponse,
  BusinessArtifactRetrieveBusinessArtifactOptionalParams,
  BusinessArtifactRetrieveBusinessArtifactResponse,
  BusinessArtifactUpdateBusinessArtifactDataOptionalParams,
  BusinessArtifactUpdateBusinessArtifactDataResponse,
  BusinessArtifactUpdateBusinessArtifactFeedItemOptionalParams,
  BusinessArtifactUpdateBusinessArtifactFeedItemResponse,
  BusinessArtifactUploadBusinessArtifactDocumentOptionalParams,
  BusinessArtifactUploadBusinessArtifactDocumentResponse,
  JsonPatchOperation,
  KuFlowRestClientGenerated,
} from '../generated'
import type { BusinessArtifactFindBusinessArtifactsOptionalExtParams, Document } from '../models'
import { checkDocumentUriNotDeletedByDocumentRetention } from './documentRetention'

/** Class containing BusinessArtifactOperations operations. */
export class BusinessArtifactOperations {
  private readonly businessArtifactOperations: BusinessArtifactOperationsGenerated

  /**
   * Initialize a new instance of the class BusinessArtifactOperations class.
   * @param clientGenerated Reference to the service client
   */
  public constructor(clientGenerated: KuFlowRestClientGenerated) {
    this.businessArtifactOperations = clientGenerated.businessArtifactOperations
  }

  /**
   * List all the Business Artifacts that have been created and the credentials has access.
   *
   * Available sort query values: id, createdAt, lastModifiedAt
   *
   * @param options The options parameters.
   */
  public async findBusinessArtifacts(
    options?: BusinessArtifactFindBusinessArtifactsOptionalExtParams,
  ): Promise<BusinessArtifactFindBusinessArtifactsResponse> {
    const {
      sort,
      tenantId,
      businessArtifactDefinitionId,
      businessArtifactDefinitionCode,
      applicationCode,
      value,
      ...optionsRest
    } = options ?? {}

    return await this.businessArtifactOperations.findBusinessArtifacts({
      ...optionsRest,
      sort: typeof sort === 'string' ? [sort] : sort,
      tenantId: typeof tenantId === 'string' ? [tenantId] : tenantId,
      businessArtifactDefinitionId:
        typeof businessArtifactDefinitionId === 'string'
          ? [businessArtifactDefinitionId]
          : businessArtifactDefinitionId,
      businessArtifactDefinitionCode:
        typeof businessArtifactDefinitionCode === 'string'
          ? [businessArtifactDefinitionCode]
          : businessArtifactDefinitionCode,
      applicationCode: typeof applicationCode === 'string' ? [applicationCode] : applicationCode,
      value: typeof value === 'string' ? [value] : value,
    })
  }

  /**
   * Creates a Business Artifact.
   *
   * If you want the method to be idempotent, please specify the `id` field in the request body.
   *
   * @param businessArtifactCreateParams Business Artifact to create
   * @param options The options parameters.
   */
  public async createBusinessArtifact(
    businessArtifactCreateParams: BusinessArtifactCreateParams,
    options?: BusinessArtifactCreateBusinessArtifactOptionalParams,
  ): Promise<BusinessArtifactCreateBusinessArtifactResponse> {
    return await this.businessArtifactOperations.createBusinessArtifact(businessArtifactCreateParams, options)
  }

  /**
   * Returns the requested Business Artifact when has access to do it.
   *
   * @param id The resource ID.
   * @param options The options parameters.
   */
  public async retrieveBusinessArtifact(
    id: string,
    options?: BusinessArtifactRetrieveBusinessArtifactOptionalParams,
  ): Promise<BusinessArtifactRetrieveBusinessArtifactResponse> {
    return await this.businessArtifactOperations.retrieveBusinessArtifact(id, options)
  }

  /**
   * Deletes the requested Business Artifact. The deletion is soft: the Business Artifact can be brought back
   * with the `restoreBusinessArtifact` operation.
   *
   * @param id The resource ID.
   * @param options The options parameters.
   */
  public async deleteBusinessArtifact(
    id: string,
    options?: BusinessArtifactDeleteBusinessArtifactOptionalParams,
  ): Promise<void> {
    await this.businessArtifactOperations.deleteBusinessArtifact(id, options)
  }

  /**
   * Restore a previously deleted Business Artifact, the undo of the `deleteBusinessArtifact` operation. If the
   * Business Artifact is not deleted, no action is taken.
   *
   * @param id The resource ID.
   * @param options The options parameters.
   */
  public async restoreBusinessArtifact(
    id: string,
    options?: BusinessArtifactRestoreBusinessArtifactOptionalParams,
  ): Promise<BusinessArtifactRestoreBusinessArtifactResponse> {
    return await this.businessArtifactOperations.restoreBusinessArtifact(id, options)
  }

  /**
   * Allow to save a JSON data validating that the data follow the related schema. If the data is invalid, then
   * the json is marked as invalid.
   *
   * @param id The resource ID.
   * @param businessArtifactDataUpdateParams Params used to update the JSON value.
   * @param options The options parameters.
   */
  public async updateBusinessArtifactData(
    id: string,
    businessArtifactDataUpdateParams: BusinessArtifactDataUpdateParams,
    options?: BusinessArtifactUpdateBusinessArtifactDataOptionalParams,
  ): Promise<BusinessArtifactUpdateBusinessArtifactDataResponse> {
    return await this.businessArtifactOperations.updateBusinessArtifactData(
      id,
      businessArtifactDataUpdateParams,
      options,
    )
  }

  /**
   * Allow to patch a JSON data validating that the data follow the related schema. If the data is invalid, then
   * the json is marked as invalid.
   *
   * @param id The resource ID.
   * @param jsonPatch Params to save the JSON value.
   * @param options The options parameters.
   */
  public async patchBusinessArtifactData(
    id: string,
    jsonPatch: JsonPatchOperation[],
    options?: BusinessArtifactPatchBusinessArtifactDataOptionalParams,
  ): Promise<BusinessArtifactPatchBusinessArtifactDataResponse> {
    return await this.businessArtifactOperations.patchBusinessArtifactData(id, jsonPatch, options)
  }

  /**
   * Invoke an action on a Business Artifact.
   *
   * Whether the call returns synchronously or asynchronously depends on the action type:
   *
   * - `START_WORKFLOW`, `DOWNLOADABLE`: dispatched to a background worker. The response returns immediately
   *   with `status=REQUESTED`. Poll `retrieveBusinessArtifactAction` for the final state.
   * - `START_PROCESS`, `CREATE_BUSINESS_ARTIFACT`: completed synchronously. The response returns with
   *   `status=COMPLETED` (or an error status).
   *
   * If you want the method to be idempotent, please specify the `id` field in the request body.
   *
   * @param id The resource ID.
   * @param businessArtifactActionCreateParams Params identifying the action to invoke.
   * @param options The options parameters.
   */
  public async createBusinessArtifactAction(
    id: string,
    businessArtifactActionCreateParams: BusinessArtifactActionCreateParams,
    options?: BusinessArtifactCreateBusinessArtifactActionOptionalParams,
  ): Promise<BusinessArtifactCreateBusinessArtifactActionResponse> {
    return await this.businessArtifactOperations.createBusinessArtifactAction(
      id,
      businessArtifactActionCreateParams,
      options,
    )
  }

  /**
   * Returns a Business Artifact action by its ID.
   *
   * @param id The resource ID.
   * @param actionId The Business Artifact action ID.
   * @param options The options parameters.
   */
  public async retrieveBusinessArtifactAction(
    id: string,
    actionId: string,
    options?: BusinessArtifactRetrieveBusinessArtifactActionOptionalParams,
  ): Promise<BusinessArtifactRetrieveBusinessArtifactActionResponse> {
    return await this.businessArtifactOperations.retrieveBusinessArtifactAction(id, actionId, options)
  }

  /**
   * Cancel a Business Artifact action.
   *
   * Only meaningful for asynchronous actions still in `REQUESTED` state. The action's status is set to
   * `CANCELED`. If the action is already in a terminal state, no transition occurs.
   *
   * @param id The resource ID.
   * @param actionId The Business Artifact action ID.
   * @param options The options parameters.
   */
  public async cancelBusinessArtifactAction(
    id: string,
    actionId: string,
    options?: BusinessArtifactCancelBusinessArtifactActionOptionalParams,
  ): Promise<BusinessArtifactCancelBusinessArtifactActionResponse> {
    return await this.businessArtifactOperations.cancelBusinessArtifactAction(id, actionId, options)
  }

  /**
   * Compute the pre-filled value that a `CREATE_BUSINESS_ARTIFACT` action would produce for this Business
   * Artifact, without invoking the action or persisting any state.
   *
   * Use it to populate a form that the user can review and edit. Once the user submits, the filled value is
   * sent back via `createBusinessArtifactAction` (in the `createArtifact.value` field).
   *
   * @param id The resource ID.
   * @param businessArtifactActionCreateArtifactPrepareParams Params identifying the CREATE_BUSINESS_ARTIFACT
   *                                                          action to prepare.
   * @param options The options parameters.
   */
  public async prepareBusinessArtifactActionCreateArtifact(
    id: string,
    businessArtifactActionCreateArtifactPrepareParams: BusinessArtifactActionCreateArtifactPrepareParams,
    options?: BusinessArtifactPrepareBusinessArtifactActionCreateArtifactOptionalParams,
  ): Promise<BusinessArtifactPrepareBusinessArtifactActionCreateArtifactResponse> {
    return await this.businessArtifactOperations.prepareBusinessArtifactActionCreateArtifact(
      id,
      businessArtifactActionCreateArtifactPrepareParams,
      options,
    )
  }

  /**
   * Compute the pre-filled metadata that a `START_PROCESS` action would apply to the process it creates,
   * without invoking the action or persisting any state.
   *
   * Use it to populate a form that the user can review and edit. Once the user submits, the filled metadata is
   * sent back via `createBusinessArtifactAction` (in the `startProcess.metadata` field).
   *
   * @param id The resource ID.
   * @param businessArtifactActionStartProcessPrepareParams Params identifying the START_PROCESS action to
   *                                                        prepare.
   * @param options The options parameters.
   */
  public async prepareBusinessArtifactActionStartProcess(
    id: string,
    businessArtifactActionStartProcessPrepareParams: BusinessArtifactActionStartProcessPrepareParams,
    options?: BusinessArtifactPrepareBusinessArtifactActionStartProcessOptionalParams,
  ): Promise<BusinessArtifactPrepareBusinessArtifactActionStartProcessResponse> {
    return await this.businessArtifactOperations.prepareBusinessArtifactActionStartProcess(
      id,
      businessArtifactActionStartProcessPrepareParams,
      options,
    )
  }

  /**
   * Creates a thread or a message in the activity feed of a Business Artifact Definition, the feed shown next to
   * its list of Business Artifacts. The credentials need to manage the Business Artifact Definition.
   *
   * A message goes to the top level of the feed, or into a thread when `businessArtifactFeedItemThreadId` is set.
   * Only the author of a thread adds messages to it.
   *
   * If you want the method to be idempotent, please specify the `id` field in the request body.
   *
   * @param businessArtifactFeedItemCreateParams Business Artifact Feed Item to create.
   * @param options The options parameters.
   */
  public async createBusinessArtifactFeedItem(
    businessArtifactFeedItemCreateParams: BusinessArtifactFeedItemCreateParams,
    options?: BusinessArtifactCreateBusinessArtifactFeedItemOptionalParams,
  ): Promise<BusinessArtifactCreateBusinessArtifactFeedItemResponse> {
    return await this.businessArtifactOperations.createBusinessArtifactFeedItem(
      businessArtifactFeedItemCreateParams,
      options,
    )
  }

  /**
   * Returns the requested Business Artifact Feed Item when has access to do it.
   *
   * @param id The resource ID.
   * @param options The options parameters.
   */
  public async retrieveBusinessArtifactFeedItem(
    id: string,
    options?: BusinessArtifactRetrieveBusinessArtifactFeedItemOptionalParams,
  ): Promise<BusinessArtifactRetrieveBusinessArtifactFeedItemResponse> {
    return await this.businessArtifactOperations.retrieveBusinessArtifactFeedItem(id, options)
  }

  /**
   * Replaces what can change of an existing Business Artifact Feed Item: its content, status and progress. It never
   * creates an item. Only its author updates it.
   *
   * An item in a terminal status (`COMPLETED`, `FAILED`, `CANCELED`) is closed, and so are the messages of a closed
   * thread: an update that leaves it as it is succeeds, so a retried call is harmless, and any other change is
   * rejected with a conflict. The status of an item cannot be removed once set.
   *
   * @param id The resource ID.
   * @param businessArtifactFeedItemUpdateParams Params used to update the Business Artifact Feed Item.
   * @param options The options parameters.
   */
  public async updateBusinessArtifactFeedItem(
    id: string,
    businessArtifactFeedItemUpdateParams: BusinessArtifactFeedItemUpdateParams,
    options?: BusinessArtifactUpdateBusinessArtifactFeedItemOptionalParams,
  ): Promise<BusinessArtifactUpdateBusinessArtifactFeedItemResponse> {
    return await this.businessArtifactOperations.updateBusinessArtifactFeedItem(
      id,
      businessArtifactFeedItemUpdateParams,
      options,
    )
  }

  /**
   * Upload a temporal document that later on must be linked with a domain resource. It behaves as
   * `DocumentOperations.uploadDocument`: the business artifact of the path must be readable by the credentials, but
   * the document is not bound to it and can be linked to any resource the credentials can update.
   *
   * @deprecated use `DocumentOperations.uploadDocument` instead.
   *
   * @param id The resource ID.
   * @param document Document to upload.
   * @param options The options parameters.
   */
  public async uploadBusinessArtifactDocument(
    id: string,
    document: Document,
    options?: BusinessArtifactUploadBusinessArtifactDocumentOptionalParams,
  ): Promise<BusinessArtifactUploadBusinessArtifactDocumentResponse> {
    return await this.businessArtifactOperations.uploadBusinessArtifactDocument(
      id,
      document.contentType,
      document.fileName,
      document.fileContent,
      options,
    )
  }

  /**
   * Given a document uri download a document.
   *
   * @deprecated use `DocumentOperations.downloadDocument` instead; it resolves any document the credentials
   * can read without requiring the owning Business Artifact in the path.
   *
   * A `kuflow-file:` reference with `deleted-at` belongs to a document whose content was deleted by the document
   * retention of its process definition: it is rejected at once with an `Error`, without calling the API, which
   * would answer `404`.
   *
   * @param id The resource ID.
   * @param documentUri Document URI to download.
   * @param options The options parameters.
   */
  public async downloadBusinessArtifactDocument(
    id: string,
    documentUri: string,
    options?: BusinessArtifactDownloadBusinessArtifactDocumentOptionalParams,
  ): Promise<BusinessArtifactDownloadBusinessArtifactDocumentResponse> {
    checkDocumentUriNotDeletedByDocumentRetention(documentUri)

    return await this.businessArtifactOperations.downloadBusinessArtifactDocument(id, documentUri, options)
  }
}
