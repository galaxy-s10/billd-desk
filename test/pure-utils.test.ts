import assert from 'node:assert/strict';
import test from 'node:test';

import { handleUrlQuery } from '../src/pure-utils.ts';

test('handleUrlQuery 编码值里的保留字符', () => {
  assert.equal(handleUrlQuery({ note: 'a&b=c#d' }), '?note=a%26b%3Dc%23d');
});

test('handleUrlQuery 编码非ASCII值', () => {
  assert.equal(handleUrlQuery({ name: '张三' }), '?name=%E5%BC%A0%E4%B8%89');
});

test('handleUrlQuery 普通参数保持可读', () => {
  assert.equal(
    handleUrlQuery({ windowId: '1', roomId: 'abc' }),
    '?windowId=1&roomId=abc'
  );
});

test('handleUrlQuery 空对象返回空字符串', () => {
  assert.equal(handleUrlQuery({}), '');
});
