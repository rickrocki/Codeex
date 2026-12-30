'use strict';
Object.defineProperty(exports, '__esModule', {value: true});
/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 *  strict-local
 * @format
 */

'use strict';

function flattenStyleArrayInto(result, styles) {
  for (let i = 0, styleLength = styles.length; i < styleLength; ++i) {
    const style = styles[i];
    if (style === null || typeof style !== 'object') {
      continue;
    }

    if (Array.isArray(style)) {
      // $FlowFixMe[underconstrained-implicit-instantiation]
      flattenStyleArrayInto(result, style);
      continue;
    }

    // $FlowFixMe[invalid-in-rhs]
    for (const key in style) {
      // $FlowFixMe[incompatible-use]
      // $FlowFixMe[invalid-computed-prop]
      // $FlowFixMe[prop-missing]
      result[key] = style[key];
    }
  }
}

function flattenStyle(
  style,
  // $FlowFixMe[underconstrained-implicit-instantiation]
) {
  if (style === null || typeof style !== 'object') {
    return undefined;
  }

  if (!Array.isArray(style)) {
    // $FlowFixMe[incompatible-type]
    return style;
  }

  const result = {};
  // $FlowFixMe[underconstrained-implicit-instantiation]
  flattenStyleArrayInto(result, style);

  // $FlowFixMe[incompatible-type]
  return result;
}

exports.default = flattenStyle;
