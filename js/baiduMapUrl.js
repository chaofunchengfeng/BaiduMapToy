// 地图脚本的匹配规则均为 https://域名/*，保留末尾的斜杠以匹配完整域名。
const mapUrlPrefixes = chrome.runtime.getManifest().content_scripts[0].matches
    .map(pattern => pattern.slice(0, -1));

export function isBaiduMapUrl(url) {
    return typeof url === 'string' && mapUrlPrefixes.some(prefix => url.startsWith(prefix));
}
