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

import { parseKuFlowFile } from '../utils'

/**
 * Fails when the document uri is a `kuflow-file:` reference with `deleted-at`: the content of the document was
 * deleted by the document retention of its process definition, and downloading it would answer `404`.
 *
 * @param documentUri Document URI, in `kuflow-file:` or `ku:` form.
 */
export function checkDocumentUriNotDeletedByDocumentRetention(documentUri: string): void {
  const kuFlowFile = parseKuFlowFile(documentUri)
  if (kuFlowFile?.deletedAt == null) {
    return
  }

  throw new Error(`The document ${kuFlowFile.name} was deleted by the document retention on ${kuFlowFile.deletedAt}`)
}
