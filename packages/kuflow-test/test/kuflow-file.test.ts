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
import { parseKuFlowFile } from '@kuflow/kuflow-rest'

describe('KuFlow File', () => {
  test('Parse a document reference without deleted-at', () => {
    const source = 'kuflow-file:uri=ku:document/1234;type=application/pdf;size=500;name=file.pdf;'

    const kuFlowFile = parseKuFlowFile(source)

    expect(kuFlowFile).toStrictEqual({
      source,
      uri: 'ku:document/1234',
      type: 'application/pdf',
      size: 500,
      name: 'file.pdf',
      originalName: undefined,
      deletedAt: undefined,
    })
  })

  test('Parse a document reference with deleted-at', () => {
    const source =
      'kuflow-file:uri=ku:document/1234;type=application/pdf;size=500;name=file.pdf;deleted-at=2026-11-27T10:15:30Z;'

    const kuFlowFile = parseKuFlowFile(source)

    expect(kuFlowFile?.uri).toBe('ku:document/1234')
    expect(kuFlowFile?.deletedAt).toBe('2026-11-27T10:15:30Z')
  })

  test('Parse a document reference with URL encoded values', () => {
    const source =
      'kuflow-file:uri=ku%3Adocument%2F1234;type=application%2Fpdf;size=500;name=my%20file%3B%3D.pdf;' +
      'deleted-at=2026-11-27T10%3A15%3A30.123%2B01%3A00;'

    const kuFlowFile = parseKuFlowFile(source)

    expect(kuFlowFile?.uri).toBe('ku:document/1234')
    expect(kuFlowFile?.type).toBe('application/pdf')
    expect(kuFlowFile?.name).toBe('my file;=.pdf')
    expect(kuFlowFile?.deletedAt).toBe('2026-11-27T10:15:30.123+01:00')
  })

  test('Parse a document reference ignoring unknown keys', () => {
    const source =
      'kuflow-file:uri=ku:document/1234;type=application/pdf;size=500;name=file.pdf;unknown-key=value;deleted-at=2026-11-27T10:15:30Z;'

    const kuFlowFile = parseKuFlowFile(source)

    expect(kuFlowFile?.name).toBe('file.pdf')
    expect(kuFlowFile?.deletedAt).toBe('2026-11-27T10:15:30Z')
  })

  test('Parse a document reference with an invalid deleted-at', () => {
    const source = 'kuflow-file:uri=ku:document/1234;type=application/pdf;size=500;name=file.pdf;deleted-at=not-a-date;'

    const kuFlowFile = parseKuFlowFile(source)

    expect(kuFlowFile?.uri).toBe('ku:document/1234')
    expect(kuFlowFile?.deletedAt).toBeUndefined()
  })

  test('Parse a document reference with deleted-at keeps parsing the same from its source', () => {
    const source =
      'kuflow-file:uri=ku%3Adocument%2F1234;type=application%2Fpdf;size=500;name=my%20file%3B%3D.pdf;' +
      'original-name=original%20name.pdf;deleted-at=2026-11-27T10%3A15%3A30.123%2B01%3A00;'

    const kuFlowFile = parseKuFlowFile(source)

    expect(kuFlowFile).toStrictEqual({
      source,
      uri: 'ku:document/1234',
      type: 'application/pdf',
      size: 500,
      name: 'my file;=.pdf',
      originalName: 'original name.pdf',
      deletedAt: '2026-11-27T10:15:30.123+01:00',
    })

    expect(parseKuFlowFile(kuFlowFile?.source)).toStrictEqual(kuFlowFile)
  })
})
