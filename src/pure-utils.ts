/**
 * 把对象转换成url的query字符串，返回值以?开头，空对象返回空字符串
 * 例子：{ a: '1', b: '2' } => ?a=1&b=2
 */
export function handleUrlQuery(obj: Record<string, string>) {
  const res = Object.keys(obj)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
    .join('&');
  if (res.length > 0) {
    return `?${res}`;
  } else {
    return res;
  }
}
