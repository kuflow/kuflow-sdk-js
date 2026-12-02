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

import { describe, expect, test } from '@jest/globals'
import { KuFlowRestClient } from '@kuflow/kuflow-rest'
import { randomUUID } from 'crypto'
import nock from 'nock'

import { mockProcessDefinition, mockProcessDefinitionPage } from './utils/fixtures'

const clientId = 'USER1'
const clientSecret = 'PASS1'
const token = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')

const kuFlowRestClient = new KuFlowRestClient({ clientId, clientSecret })

describe('API /process-definitions', () => {
  describe('GET /process-definitions', () => {
    test('Check happy path', async () => {
      const expectedObject = mockProcessDefinitionPage()

      const scope = nock('https://api.kuflow.com/v2024-06-14')
        .get('/process-definitions')
        .matchHeader('authorization', 'Bearer ' + token)
        .query({ size: 25, page: 0 })
        .reply(200, JSON.stringify(expectedObject))

      const processDefinitions = await kuFlowRestClient.processDefinitionOperations.findProcessDefinitions()

      scope.done()

      expect(processDefinitions).toStrictEqual(expectedObject)
    })

    test('Check that query params are correctly serialized', async () => {
      const tenantId = randomUUID()

      const scope = nock('https://api.kuflow.com/v2024-06-14')
        .get('/process-definitions')
        .query({
          size: 30,
          page: 1,
          sort: ['name,asc', 'code,desc'],
          tenantId,
          processDefinitionCode: ['EXPENSES', 'HOLIDAYS'],
          state: 'PUBLISHED',
          name: 'vacation request',
        })
        .reply(200, {})

      await kuFlowRestClient.processDefinitionOperations.findProcessDefinitions({
        size: 30,
        page: 1,
        sort: ['name,asc', 'code,desc'],
        tenantId,
        processDefinitionCode: ['EXPENSES', 'HOLIDAYS'],
        state: 'PUBLISHED',
        name: 'vacation request',
      })

      scope.done()
    })
  })

  describe('GET /process-definitions/{id}', () => {
    test('Check happy path', async () => {
      const expectedObject = mockProcessDefinition()

      const scope = nock('https://api.kuflow.com/v2024-06-14')
        .get(`/process-definitions/${expectedObject.id}`)
        .matchHeader('authorization', 'Bearer ' + token)
        .reply(200, JSON.stringify(expectedObject))

      const processDefinition = await kuFlowRestClient.processDefinitionOperations.retrieveProcessDefinition(
        expectedObject.id,
      )

      scope.done()

      expect(processDefinition).toStrictEqual(expectedObject)
      expect(processDefinition.documentRetentionDays).toBe(90)
    })

    test('Check that the version is sent', async () => {
      const expectedObject = mockProcessDefinition()

      const scope = nock('https://api.kuflow.com/v2024-06-14')
        .get(`/process-definitions/${expectedObject.id}`)
        .query({ version: expectedObject.version.id })
        .reply(200, JSON.stringify(expectedObject))

      const processDefinition = await kuFlowRestClient.processDefinitionOperations.retrieveProcessDefinition(
        expectedObject.id,
        { version: expectedObject.version.id },
      )

      scope.done()

      expect(processDefinition.version.id).toBe(expectedObject.version.id)
    })
  })

  describe('PUT /process-definitions/{id}', () => {
    test('Check happy path', async () => {
      const processDefinition = mockProcessDefinition()
      const expectedObject = { ...processDefinition, name: 'My process definition updated' }

      const scope = nock('https://api.kuflow.com/v2024-06-14')
        .put(`/process-definitions/${processDefinition.id}`, body => body.revision === processDefinition.revision)
        .matchHeader('authorization', 'Bearer ' + token)
        .query({ dryRun: false })
        .reply(200, JSON.stringify(expectedObject))

      const processDefinitionUpdated = await kuFlowRestClient.processDefinitionOperations.updateProcessDefinition(
        processDefinition.id,
        { ...processDefinition, name: 'My process definition updated' },
      )

      scope.done()

      expect(processDefinitionUpdated).toStrictEqual(expectedObject)
    })

    test('Check that the dry run is sent', async () => {
      const processDefinition = mockProcessDefinition()
      const expectedObject = { ...processDefinition, revision: undefined }

      const scope = nock('https://api.kuflow.com/v2024-06-14')
        .put(
          `/process-definitions/${processDefinition.id}`,
          body =>
            body.revision === processDefinition.revision &&
            body.documentRetentionDays === processDefinition.documentRetentionDays &&
            body.structureDataDefinitionEntries[0].jsonDefinition.schema.components[0].key === 'amount',
        )
        .query({ dryRun: true })
        .reply(200, JSON.stringify(expectedObject))

      const processDefinitionUpdated = await kuFlowRestClient.processDefinitionOperations.updateProcessDefinition(
        processDefinition.id,
        processDefinition,
        { dryRun: true },
      )

      scope.done()

      expect(processDefinitionUpdated.id).toBe(processDefinition.id)
      expect(processDefinitionUpdated.revision).toBeUndefined()
    })
  })
})
