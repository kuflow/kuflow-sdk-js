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
  KuFlowRestClientGenerated,
  ProcessDefinition,
  ProcessDefinitionFindProcessDefinitionsResponse,
  ProcessDefinitionOperations as ProcessDefinitionOperationsGenerated,
  ProcessDefinitionRetrieveProcessDefinitionOptionalParams,
  ProcessDefinitionRetrieveProcessDefinitionResponse,
  ProcessDefinitionUpdateProcessDefinitionOptionalParams,
  ProcessDefinitionUpdateProcessDefinitionResponse,
} from '../generated'
import type { ProcessDefinitionFindProcessDefinitionsOptionalExtParams } from '../models'

/** Class containing ProcessDefinitionOperations operations. */
export class ProcessDefinitionOperations {
  private readonly processDefinitionOperationsGenerated: ProcessDefinitionOperationsGenerated

  /**
   * Initialize a new instance of the class ProcessDefinitionOperations class.
   * @param clientGenerated Reference to the service client
   */
  public constructor(clientGenerated: KuFlowRestClientGenerated) {
    this.processDefinitionOperationsGenerated = clientGenerated.processDefinitionOperations
  }

  /**
   * List the live Process Definitions that the credentials used can update, each one at its latest version: the
   * draft when there is one, otherwise the current one. Archived ones are not listed, nor the ones with a task
   * whose form is made of elements, a deprecated kind of form.
   *
   * Available sort query values: name, code
   *
   * @param options The options parameters.
   */
  public async findProcessDefinitions(
    options?: ProcessDefinitionFindProcessDefinitionsOptionalExtParams,
  ): Promise<ProcessDefinitionFindProcessDefinitionsResponse> {
    const { sort, tenantId, processDefinitionCode, state, ...optionsRest } = options ?? {}

    return await this.processDefinitionOperationsGenerated.findProcessDefinitions({
      ...optionsRest,
      sort: typeof sort === 'string' ? [sort] : sort,
      tenantId: typeof tenantId === 'string' ? [tenantId] : tenantId,
      processDefinitionCode:
        typeof processDefinitionCode === 'string' ? [processDefinitionCode] : processDefinitionCode,
      state: typeof state === 'string' ? [state] : state,
    })
  }

  /**
   * Returns the whole Process Definition when the credentials used can update it: its forms, its tasks and threads,
   * its actions, schedulers and permissions, and its workflow. Without `version`, at its latest version: the draft
   * when there is one, otherwise the current one. An archived one is not found, nor one whose version has a task
   * whose form is made of elements, a deprecated kind of form.
   *
   * @param id The resource ID.
   * @param options The options parameters.
   */
  public async retrieveProcessDefinition(
    id: string,
    options?: ProcessDefinitionRetrieveProcessDefinitionOptionalParams,
  ): Promise<ProcessDefinitionRetrieveProcessDefinitionResponse> {
    return await this.processDefinitionOperationsGenerated.retrieveProcessDefinition(id, options)
  }

  /**
   * Replaces the Process Definition with the one given, whole, as `GET` returns it, when the credentials used can
   * update it. Its `revision` and its `version` have to be the ones that the definition has now, at its latest
   * version: otherwise the answer is a conflict (409), because it changed after it was read. One equal to the one
   * that the definition has changes nothing and is not a conflict, whatever its revision.
   *
   * Strict, and all or nothing: a property that is not known, a value that is not valid or a change outside what
   * can be changed yet is a bad request (400) with one error for each, whose location is the JSON Pointer of the
   * change in the Process Definition given, and nothing is applied.
   *
   * What can be changed yet, all of it in the draft, which a published definition gets when it has none:
   * - Its forms (`structureDataDefinitionEntries`) and its tasks and threads (`processItemDefinitions`): add,
   *   remove or change them. They are matched by their `id`, and a new one comes with a new UUID that the client
   *   gives.
   * - Of a form, its content (its `jsonDefinition`, but its `type`). Of a task, what it does (its `task`).
   * - The name of a form, and the name, description and notifications of a task or thread, while only the draft
   *   has it: in a published version they would change at once.
   *
   * Codes, types and permissions (`rbacEntries`) do not change. A new task or thread has no permissions, and it
   * needs a `description`, as every one has it. Removing what another part names (the form of a task, the form of
   * the metadata or of the entity, or the task or thread that an action creates) is a bad request that says who
   * names it. Nothing is published.
   *
   * With `dryRun`, nothing is applied, and the answer is the Process Definition as it would be. When the changes
   * would start a draft, the `id` of its version is not kept, nor is the `revision`.
   *
   * @param id The resource ID.
   * @param processDefinition The whole Process Definition, as it has to be.
   * @param options The options parameters.
   */
  public async updateProcessDefinition(
    id: string,
    processDefinition: ProcessDefinition,
    options?: ProcessDefinitionUpdateProcessDefinitionOptionalParams,
  ): Promise<ProcessDefinitionUpdateProcessDefinitionResponse> {
    return await this.processDefinitionOperationsGenerated.updateProcessDefinition(id, processDefinition, options)
  }
}
