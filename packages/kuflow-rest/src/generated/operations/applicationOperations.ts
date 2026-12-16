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

import * as coreClient from '@azure/core-client'

import type { KuFlowRestClientGenerated } from '../kuFlowRestClientGenerated'
import type {
  Application,
  ApplicationFindApplicationsOptionalParams,
  ApplicationFindApplicationsResponse,
  ApplicationRetrieveApplicationOptionalParams,
  ApplicationRetrieveApplicationResponse,
  ApplicationUpdateApplicationOptionalParams,
  ApplicationUpdateApplicationResponse,
} from '../models'
import * as Mappers from '../models/mappers'
import * as Parameters from '../models/parameters'
import type { ApplicationOperations } from '../operationsInterfaces'

/** Class containing ApplicationOperations operations. */
export class ApplicationOperationsImpl implements ApplicationOperations {
  private readonly client: KuFlowRestClientGenerated

  /**
   * Initialize a new instance of the class ApplicationOperations class.
   * @param client Reference to the service client
   */
  constructor(client: KuFlowRestClientGenerated) {
    this.client = client
  }

  /**
   * List the live Applications that the credentials used can update. Archived ones are not listed.
   *
   * Available sort query values: name, code
   *
   * @param options The options parameters.
   */
  async findApplications(
    options?: ApplicationFindApplicationsOptionalParams,
  ): Promise<ApplicationFindApplicationsResponse> {
    return await this.client.sendOperationRequest({ options }, findApplicationsOperationSpec)
  }

  /**
   * Returns the whole Application when the credentials used can update it: its live business artifact
   * definitions,
   * in their order, each one with its form, its actions, its default filter and sort, and its
   * permissions; and the
   * permissions of the Application. An archived one is not found.
   *
   * @param id The resource ID.
   * @param options The options parameters.
   */
  async retrieveApplication(
    id: string,
    options?: ApplicationRetrieveApplicationOptionalParams,
  ): Promise<ApplicationRetrieveApplicationResponse> {
    return await this.client.sendOperationRequest({ id, options }, retrieveApplicationOperationSpec)
  }

  /**
   * Replaces the Application with the one given, whole, as `GET` returns it, when the credentials used
   * can update
   * it. Its `revision` has to be the one that the Application has now: otherwise the answer is a
   * conflict (409),
   * because it changed after it was read. One equal to the one that the Application has changes nothing
   * and is
   * not a conflict, whatever its revision.
   *
   * Strict, and all or nothing: a property that is not known, a value that is not valid or a change
   * outside what
   * can be changed yet is a bad request (400) with one error for each, whose location is the JSON
   * Pointer of the
   * change in the Application given, and nothing is applied.
   *
   * An Application has no draft: every change applies at once, for everyone who uses it. What can be
   * changed yet:
   * - Its business artifact definitions (`businessArtifactDefinitions`): add them or change them. They
   * are matched
   *   by their `id`, and a new one comes with a new UUID that the client gives, at the end of the list.
   * - Of a business artifact definition, its form (its `valueDefinition`, but its `type`), its name,
   * description
   *   and icon, its actions (`actionDefinitions`), and its default filter and sort.
   * - Of the Application, its name, description and icon.
   *
   * Codes, `encrypted`, permissions (`rbacEntries`) and the order of the business artifact definitions
   * do not
   * change. A new business artifact definition has no permissions. One that is left out is a bad
   * request: nothing
   * is archived. The business artifacts that exist are not changed: they are checked against a changed
   * form the
   * next time they are saved.
   *
   * With `dryRun`, nothing is applied, and the answer is the Application as it would be.
   *
   * @param id The resource ID.
   * @param application The whole Application, as it has to be.
   * @param options The options parameters.
   */
  async updateApplication(
    id: string,
    application: Application,
    options?: ApplicationUpdateApplicationOptionalParams,
  ): Promise<ApplicationUpdateApplicationResponse> {
    return await this.client.sendOperationRequest({ id, application, options }, updateApplicationOperationSpec)
  }
}
// Operation Specifications
const serializer = coreClient.createSerializer(Mappers, /* isXml */ false)

const findApplicationsOperationSpec: coreClient.OperationSpec = {
  path: '/applications',
  httpMethod: 'GET',
  responses: {
    200: {
      bodyMapper: Mappers.ApplicationPage,
    },
    default: {
      bodyMapper: Mappers.DefaultError,
    },
  },
  queryParameters: [Parameters.size, Parameters.page, Parameters.sort, Parameters.tenantId, Parameters.applicationCode],
  urlParameters: [Parameters.$host],
  headerParameters: [Parameters.accept],
  serializer,
}
const retrieveApplicationOperationSpec: coreClient.OperationSpec = {
  path: '/applications/{id}',
  httpMethod: 'GET',
  responses: {
    200: {
      bodyMapper: Mappers.Application,
    },
    default: {
      bodyMapper: Mappers.DefaultError,
    },
  },
  urlParameters: [Parameters.$host, Parameters.id],
  headerParameters: [Parameters.accept],
  serializer,
}
const updateApplicationOperationSpec: coreClient.OperationSpec = {
  path: '/applications/{id}',
  httpMethod: 'PUT',
  responses: {
    200: {
      bodyMapper: Mappers.Application,
    },
    default: {
      bodyMapper: Mappers.DefaultError,
    },
  },
  requestBody: Parameters.application,
  queryParameters: [Parameters.dryRun],
  urlParameters: [Parameters.$host, Parameters.id],
  headerParameters: [Parameters.contentType, Parameters.accept],
  mediaType: 'json',
  serializer,
}
