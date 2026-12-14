import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import Jt from 'node:http';
import https from 'node:https';
import { EventEmitter } from 'node:events';
import { Buffer as Buffer$1 } from 'node:buffer';
import { isRef, toValue } from 'vue';
import { createConsola } from 'consola';
import { promises, existsSync } from 'node:fs';
import { resolve as resolve$2, dirname as dirname$1, join } from 'node:path';
import { createRouterMatcher } from 'vue-router';
import { fileURLToPath } from 'node:url';
import { createFilter } from 'nuxtseo-shared/utils';
import { createHash } from 'node:crypto';
import { createHead as createHead$1, propsToString } from 'unhead/server';
import { resolveTags, walkResolver } from 'unhead/utils';
import { PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin, SafeInputPlugin } from 'unhead/plugins';
import { defineDiagnostics, createConsoleReporter } from 'nostics';
import { renderToString } from 'vue/server-renderer';
import { createRenderer } from 'vue-bundle-renderer/runtime';
import { DeprecationsPlugin } from 'unhead/legacy';
import { ipxFSStorage, ipxHttpStorage, createIPX, createIPXH3Handler } from 'ipx';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE$1 = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const IM_RE = /\?/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE$1 = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
const ENC_ENC_SLASH_RE$1 = /%252f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE$1, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE$1, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function encodePath(text) {
  return encode(text).replace(HASH_RE$1, "%23").replace(IM_RE, "%3F").replace(ENC_ENC_SLASH_RE$1, "%2F").replace(AMPERSAND_RE, "%26").replace(PLUS_RE, "%2B");
}
function decode$1(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode$1(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode$1(text.replace(PLUS_RE, " "));
}

function parseQuery(parametersString = "") {
  const object = /* @__PURE__ */ Object.create(null);
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map(
      (_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`
    ).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const TRAILING_SLASH_RE$1 = /\/$|\/\?|\/#/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return input.endsWith("/");
  }
  return TRAILING_SLASH_RE$1.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
  if (!hasTrailingSlash(input, true)) {
    return input || "/";
  }
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
  }
  const [s0, ...s] = path.split("?");
  const cleanPath = s0.endsWith("/") ? s0.slice(0, -1) : s0;
  return (cleanPath || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return input.endsWith("/") ? input : input + "/";
  }
  if (hasTrailingSlash(input, true)) {
    return input || "/";
  }
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
    if (!path) {
      return fragment;
    }
  }
  const [s0, ...s] = path.split("?");
  return s0 + "/" + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withoutLeadingSlash(input = "") {
  return (hasLeadingSlash(input) ? input.slice(1) : input) || "/";
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    const nextChar = input[_base.length];
    if (!nextChar || nextChar === "/" || nextChar === "?") {
      return input;
    }
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const nextChar = input[_base.length];
  if (nextChar && nextChar !== "/" && nextChar !== "?") {
    return input;
  }
  const trimmed = input.slice(_base.length).replace(/^\/+/, "");
  return "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery$1(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}
function joinRelativeURL(..._input) {
  const JOIN_SEGMENT_SPLIT_RE = /\/(?!\/)/;
  const input = _input.filter(Boolean);
  const segments = [];
  let segmentsDepth = 0;
  for (const i of input) {
    if (!i || i === "/") {
      continue;
    }
    for (const [sindex, s] of i.split(JOIN_SEGMENT_SPLIT_RE).entries()) {
      if (!s || s === ".") {
        continue;
      }
      if (s === "..") {
        if (segments.length === 1 && hasProtocol(segments[0])) {
          continue;
        }
        segments.pop();
        segmentsDepth--;
        continue;
      }
      if (sindex === 1 && segments[segments.length - 1]?.endsWith(":/")) {
        segments[segments.length - 1] += "/" + s;
        continue;
      }
      segments.push(s);
      segmentsDepth++;
    }
  }
  let url = segments.join("/");
  if (segmentsDepth >= 0) {
    if (input[0]?.startsWith("/") && !url.startsWith("/")) {
      url = "/" + url;
    } else if (input[0]?.startsWith("./") && !url.startsWith("./")) {
      url = "./" + url;
    }
  } else {
    url = "../".repeat(-1 * segmentsDepth) + url;
  }
  if (input[input.length - 1]?.endsWith("/") && !url.endsWith("/")) {
    url += "/";
  }
  return url;
}
function withHttps(input) {
  return withProtocol(input, "https://");
}
function withProtocol(input, protocol) {
  let match = input.match(PROTOCOL_REGEX);
  if (!match) {
    match = input.match(/^\/{2,}/);
  }
  if (!match) {
    return protocol + input;
  }
  return protocol + input.slice(match[0].length);
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) {
    return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

const NullObject = /* @__PURE__ */ (() => {
  const C = function() {
  };
  C.prototype = /* @__PURE__ */ Object.create(null);
  return C;
})();
function parse(str, options) {
  if (typeof str !== "string") {
    throw new TypeError("argument str must be a string");
  }
  const obj = new NullObject();
  const opt = {};
  const dec = opt.decode || decode;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str.length;
    } else if (endIdx < eqIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str.slice(index, eqIdx).trim();
    if (opt?.filter && !opt?.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    if (void 0 === obj[key]) {
      let val = str.slice(eqIdx + 1, endIdx).trim();
      if (val.codePointAt(0) === 34) {
        val = val.slice(1, -1);
      }
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}

const fieldContentRegExp = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function serialize$2(name, value, options) {
  const opt = options || {};
  const enc = opt.encode || encodeURIComponent;
  if (typeof enc !== "function") {
    throw new TypeError("option encode is invalid");
  }
  if (!fieldContentRegExp.test(name)) {
    throw new TypeError("argument name is invalid");
  }
  const encodedValue = enc(value);
  if (encodedValue && !fieldContentRegExp.test(encodedValue)) {
    throw new TypeError("argument val is invalid");
  }
  let str = name + "=" + encodedValue;
  if (void 0 !== opt.maxAge && opt.maxAge !== null) {
    const maxAge = opt.maxAge - 0;
    if (Number.isNaN(maxAge) || !Number.isFinite(maxAge)) {
      throw new TypeError("option maxAge is invalid");
    }
    str += "; Max-Age=" + Math.floor(maxAge);
  }
  if (opt.domain) {
    if (!fieldContentRegExp.test(opt.domain)) {
      throw new TypeError("option domain is invalid");
    }
    str += "; Domain=" + opt.domain;
  }
  if (opt.path) {
    if (!fieldContentRegExp.test(opt.path)) {
      throw new TypeError("option path is invalid");
    }
    str += "; Path=" + opt.path;
  }
  if (opt.expires) {
    if (!isDate(opt.expires) || Number.isNaN(opt.expires.valueOf())) {
      throw new TypeError("option expires is invalid");
    }
    str += "; Expires=" + opt.expires.toUTCString();
  }
  if (opt.httpOnly) {
    str += "; HttpOnly";
  }
  if (opt.secure) {
    str += "; Secure";
  }
  if (opt.priority) {
    const priority = typeof opt.priority === "string" ? opt.priority.toLowerCase() : opt.priority;
    switch (priority) {
      case "low": {
        str += "; Priority=Low";
        break;
      }
      case "medium": {
        str += "; Priority=Medium";
        break;
      }
      case "high": {
        str += "; Priority=High";
        break;
      }
      default: {
        throw new TypeError("option priority is invalid");
      }
    }
  }
  if (opt.sameSite) {
    const sameSite = typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite;
    switch (sameSite) {
      case true: {
        str += "; SameSite=Strict";
        break;
      }
      case "lax": {
        str += "; SameSite=Lax";
        break;
      }
      case "strict": {
        str += "; SameSite=Strict";
        break;
      }
      case "none": {
        str += "; SameSite=None";
        break;
      }
      default: {
        throw new TypeError("option sameSite is invalid");
      }
    }
  }
  if (opt.partitioned) {
    str += "; Partitioned";
  }
  return str;
}
function isDate(val) {
  return Object.prototype.toString.call(val) === "[object Date]" || val instanceof Date;
}

function parseSetCookie(setCookieValue, options) {
  const parts = (setCookieValue || "").split(";").filter((str) => typeof str === "string" && !!str.trim());
  const nameValuePairStr = parts.shift() || "";
  const parsed = _parseNameValuePair(nameValuePairStr);
  const name = parsed.name;
  let value = parsed.value;
  try {
    value = options?.decode === false ? value : (options?.decode || decodeURIComponent)(value);
  } catch {
  }
  const cookie = {
    name,
    value
  };
  for (const part of parts) {
    const sides = part.split("=");
    const partKey = (sides.shift() || "").trimStart().toLowerCase();
    const partValue = sides.join("=");
    switch (partKey) {
      case "expires": {
        cookie.expires = new Date(partValue);
        break;
      }
      case "max-age": {
        cookie.maxAge = Number.parseInt(partValue, 10);
        break;
      }
      case "secure": {
        cookie.secure = true;
        break;
      }
      case "httponly": {
        cookie.httpOnly = true;
        break;
      }
      case "samesite": {
        cookie.sameSite = partValue;
        break;
      }
      default: {
        cookie[partKey] = partValue;
      }
    }
  }
  return cookie;
}
function _parseNameValuePair(nameValuePairStr) {
  let name = "";
  let value = "";
  const nameValueArr = nameValuePairStr.split("=");
  if (nameValueArr.length > 1) {
    name = nameValueArr.shift();
    value = nameValueArr.join("=");
  } else {
    value = nameValuePairStr;
  }
  return { name, value };
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = { ...defaults };
  for (const key of Object.keys(baseObject)) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function o(n){throw new Error(`${n} is not implemented yet!`)}let i$1 = class i extends EventEmitter{__unenv__={};readableEncoding=null;readableEnded=true;readableFlowing=false;readableHighWaterMark=0;readableLength=0;readableObjectMode=false;readableAborted=false;readableDidRead=false;closed=false;errored=null;readable=false;destroyed=false;static from(e,t){return new i(t)}constructor(e){super();}_read(e){}read(e){}setEncoding(e){return this}pause(){return this}resume(){return this}isPaused(){return  true}unpipe(e){return this}unshift(e,t){}wrap(e){return this}push(e,t){return  false}_destroy(e,t){this.removeAllListeners();}destroy(e){return this.destroyed=true,this._destroy(e),this}pipe(e,t){return {}}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return this.destroy(),Promise.resolve()}async*[Symbol.asyncIterator](){throw o("Readable.asyncIterator")}iterator(e){throw o("Readable.iterator")}map(e,t){throw o("Readable.map")}filter(e,t){throw o("Readable.filter")}forEach(e,t){throw o("Readable.forEach")}reduce(e,t,r){throw o("Readable.reduce")}find(e,t){throw o("Readable.find")}findIndex(e,t){throw o("Readable.findIndex")}some(e,t){throw o("Readable.some")}toArray(e){throw o("Readable.toArray")}every(e,t){throw o("Readable.every")}flatMap(e,t){throw o("Readable.flatMap")}drop(e,t){throw o("Readable.drop")}take(e,t){throw o("Readable.take")}asIndexedPairs(e){throw o("Readable.asIndexedPairs")}};let l$1 = class l extends EventEmitter{__unenv__={};writable=true;writableEnded=false;writableFinished=false;writableHighWaterMark=0;writableLength=0;writableObjectMode=false;writableCorked=0;closed=false;errored=null;writableNeedDrain=false;writableAborted=false;destroyed=false;_data;_encoding="utf8";constructor(e){super();}pipe(e,t){return {}}_write(e,t,r){if(this.writableEnded){r&&r();return}if(this._data===void 0)this._data=e;else {const s=typeof this._data=="string"?Buffer$1.from(this._data,this._encoding||t||"utf8"):this._data,a=typeof e=="string"?Buffer$1.from(e,t||this._encoding||"utf8"):e;this._data=Buffer$1.concat([s,a]);}this._encoding=t,r&&r();}_writev(e,t){}_destroy(e,t){}_final(e){}write(e,t,r){const s=typeof t=="string"?this._encoding:"utf8",a=typeof t=="function"?t:typeof r=="function"?r:void 0;return this._write(e,s,a),true}setDefaultEncoding(e){return this}end(e,t,r){const s=typeof e=="function"?e:typeof t=="function"?t:typeof r=="function"?r:void 0;if(this.writableEnded)return s&&s(),this;const a=e===s?void 0:e;if(a){const u=t===s?void 0:t;this.write(a,u);}return this.writableEnded=true,this.writableFinished=true,this.emit("close"),this.emit("finish"),s&&s(),this}cork(){}uncork(){}destroy(e){return this.destroyed=true,delete this._data,this.removeAllListeners(),this}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return Promise.resolve()}};const c$1=class c{allowHalfOpen=true;_destroy;constructor(e=new i$1,t=new l$1){Object.assign(this,e),Object.assign(this,t),this._destroy=m$1(e._destroy,t._destroy);}};function _(){return Object.assign(c$1.prototype,i$1.prototype),Object.assign(c$1.prototype,l$1.prototype),c$1}function m$1(...n){return function(...e){for(const t of n)t(...e);}}const g$1=_();class A extends g$1{__unenv__={};bufferSize=0;bytesRead=0;bytesWritten=0;connecting=false;destroyed=false;pending=false;localAddress="";localPort=0;remoteAddress="";remoteFamily="";remotePort=0;autoSelectFamilyAttemptedAddresses=[];readyState="readOnly";constructor(e){super();}write(e,t,r){return  false}connect(e,t,r){return this}end(e,t,r){return this}setEncoding(e){return this}pause(){return this}resume(){return this}setTimeout(e,t){return this}setNoDelay(e){return this}setKeepAlive(e,t){return this}address(){return {}}unref(){return this}ref(){return this}destroySoon(){this.destroy();}resetAndDestroy(){const e=new Error("ERR_SOCKET_CLOSED");return e.code="ERR_SOCKET_CLOSED",this.destroy(e),this}}class y extends i$1{aborted=false;httpVersion="1.1";httpVersionMajor=1;httpVersionMinor=1;complete=true;connection;socket;headers={};trailers={};method="GET";url="/";statusCode=200;statusMessage="";closed=false;errored=null;readable=false;constructor(e){super(),this.socket=this.connection=e||new A;}get rawHeaders(){const e=this.headers,t=[];for(const r in e)if(Array.isArray(e[r]))for(const s of e[r])t.push(r,s);else t.push(r,e[r]);return t}get rawTrailers(){return []}setTimeout(e,t){return this}get headersDistinct(){return p$1(this.headers)}get trailersDistinct(){return p$1(this.trailers)}}function p$1(n){const e={};for(const[t,r]of Object.entries(n))t&&(e[t]=(Array.isArray(r)?r:[r]).filter(Boolean));return e}class w extends l$1{statusCode=200;statusMessage="";upgrading=false;chunkedEncoding=false;shouldKeepAlive=false;useChunkedEncodingByDefault=false;sendDate=false;finished=false;headersSent=false;strictContentLength=false;connection=null;socket=null;req;_headers={};constructor(e){super(),this.req=e;}assignSocket(e){e._httpMessage=this,this.socket=e,this.connection=e,this.emit("socket",e),this._flush();}_flush(){this.flushHeaders();}detachSocket(e){}writeContinue(e){}writeHead(e,t,r){e&&(this.statusCode=e),typeof t=="string"&&(this.statusMessage=t,t=void 0);const s=r||t;if(s&&!Array.isArray(s))for(const a in s)this.setHeader(a,s[a]);return this.headersSent=true,this}writeProcessing(){}setTimeout(e,t){return this}appendHeader(e,t){e=e.toLowerCase();const r=this._headers[e],s=[...Array.isArray(r)?r:[r],...Array.isArray(t)?t:[t]].filter(Boolean);return this._headers[e]=s.length>1?s:s[0],this}setHeader(e,t){return this._headers[e.toLowerCase()]=t,this}setHeaders(e){for(const[t,r]of Object.entries(e))this.setHeader(t,r);return this}getHeader(e){return this._headers[e.toLowerCase()]}getHeaders(){return this._headers}getHeaderNames(){return Object.keys(this._headers)}hasHeader(e){return e.toLowerCase()in this._headers}removeHeader(e){delete this._headers[e.toLowerCase()];}addTrailers(e){}flushHeaders(){}writeEarlyHints(e,t){typeof t=="function"&&t();}}const E$1=(()=>{const n=function(){};return n.prototype=Object.create(null),n})();function R(n={}){const e=new E$1,t=Array.isArray(n)||H$1(n)?n:Object.entries(n);for(const[r,s]of t)if(s){if(e[r]===void 0){e[r]=s;continue}e[r]=[...Array.isArray(e[r])?e[r]:[e[r]],...Array.isArray(s)?s:[s]];}return e}function H$1(n){return typeof n?.entries=="function"}function v$1(n={}){if(n instanceof Headers)return n;const e=new Headers;for(const[t,r]of Object.entries(n))if(r!==void 0){if(Array.isArray(r)){for(const s of r)e.append(t,String(s));continue}e.set(t,String(r));}return e}const S=new Set([101,204,205,304]);async function b$1(n,e){const t=new y,r=new w(t);t.url=e.url?.toString()||"/";let s;if(!t.url.startsWith("/")){const d=new URL(t.url);s=d.host,t.url=d.pathname+d.search+d.hash;}t.method=e.method||"GET",t.headers=R(e.headers||{}),t.headers.host||(t.headers.host=e.host||s||"localhost"),t.connection.encrypted=t.connection.encrypted||e.protocol==="https",t.body=e.body||null,t.__unenv__=e.context,await n(t,r);let a=r._data;(S.has(r.statusCode)||t.method.toUpperCase()==="HEAD")&&(a=null,delete r._headers["content-length"]);const u={status:r.statusCode,statusText:r.statusMessage,headers:r._headers,body:a};return t.destroy(),r.destroy(),u}async function C(n,e,t={}){try{const r=await b$1(n,{url:e,...t});return new Response(r.body,{status:r.status,statusText:r.statusText,headers:v$1(r.headers)})}catch(r){return new Response(r.toString(),{status:Number.parseInt(r.statusCode||r.code)||500,statusText:r.statusText})}}

function useBase(base, handler) {
  base = withoutTrailingSlash(base);
  if (!base || base === "/") {
    return handler;
  }
  return eventHandler(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _path = event._path || event.node.req.url || "/";
    event._path = withoutBase(event.path || "/", base);
    event.node.req.url = event._path;
    try {
      return await handler(event);
    } finally {
      event._path = event.node.req.url = _path;
    }
  });
}

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

class H3Error extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
}
function createError$1(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError(error) ? error : createError$1(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}

function getQuery(event) {
  return getQuery$1(event.path || "");
}
function getRouterParams(event, opts = {}) {
  let params = event.context.params || {};
  if (opts.decode) {
    params = { ...params };
    for (const key in params) {
      params[key] = decode$1(params[key]);
    }
  }
  return params;
}
function getRouterParam(event, name, opts = {}) {
  const params = getRouterParams(event, opts);
  return params[name];
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$1({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader(event, name) {
  const headers = getRequestHeaders(event);
  const value = headers[name.toLowerCase()];
  return value;
}
const getHeader = getRequestHeader;
function getRequestHost$1(event, opts = {}) {
  if (opts.xForwardedHost) {
    const _header = event.node.req.headers["x-forwarded-host"];
    const xForwardedHost = (_header || "").split(",").shift()?.trim();
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost$1(event, opts);
  const protocol = getRequestProtocol(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}

const RawBodySymbol = Symbol.for("h3RawBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      if (_resolved instanceof FormData) {
        return new Response(_resolved).bytes().then((uint8arr) => Buffer.from(uint8arr));
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !/\bchunked\b/i.test(
    String(event.node.req.headers["transfer-encoding"] ?? "")
  )) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

function getDistinctCookieKey(name, opts) {
  return [name, opts.domain || "", opts.path || "/"].join(";");
}

function parseCookies(event) {
  return parse(event.node.req.headers.cookie || "");
}
function getCookie(event, name) {
  return parseCookies(event)[name];
}
function setCookie(event, name, value, serializeOptions = {}) {
  if (!serializeOptions.path) {
    serializeOptions = { path: "/", ...serializeOptions };
  }
  const newCookie = serialize$2(name, value, serializeOptions);
  const currentCookies = splitCookiesString(
    event.node.res.getHeader("set-cookie")
  );
  if (currentCookies.length === 0) {
    event.node.res.setHeader("set-cookie", newCookie);
    return;
  }
  const newCookieKey = getDistinctCookieKey(name, serializeOptions);
  event.node.res.removeHeader("set-cookie");
  for (const cookie of currentCookies) {
    const parsed = parseSetCookie(cookie);
    const key = getDistinctCookieKey(parsed.name, parsed);
    if (key === newCookieKey) {
      continue;
    }
    event.node.res.appendHeader("set-cookie", cookie);
  }
  event.node.res.appendHeader("set-cookie", newCookie);
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  if (type) {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage(text);
  }
}
function getResponseStatus(event) {
  return event.node.res.statusCode;
}
function defaultContentType(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
const setHeader = setResponseHeader;
function appendResponseHeader(event, name, value) {
  let current = event.node.res.getHeader(name);
  if (!current) {
    event.node.res.setHeader(name, value);
    return;
  }
  if (!Array.isArray(current)) {
    current = [current.toString()];
  }
  event.node.res.setHeader(name, [...current, value]);
}
function removeResponseHeader(event, name) {
  return event.node.res.removeHeader(name);
}
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
const noop = () => {
};
function writeEarlyHints(event, hints, cb = noop) {
  if (!event.node.res.socket) {
    cb();
    return;
  }
  if (typeof hints === "string" || Array.isArray(hints)) {
    hints = { link: hints };
  }
  if (hints.link) {
    hints.link = Array.isArray(hints.link) ? hints.link : hints.link.split(",");
  }
  const headers = Object.entries(hints).map(
    (e) => [e[0].toLowerCase(), e[1]]
  );
  if (headers.length === 0) {
    cb();
    return;
  }
  let hint = "HTTP/1.1 103 Early Hints";
  if (hints.link) {
    hint += `\r
Link: ${hints.link.join(", ")}`;
  }
  for (const [header, value] of headers) {
    if (header === "link") {
      continue;
    }
    hint += `\r
${header}: ${value}`;
  }
  if (event.node.res.socket) {
    event.node.res.socket.write(
      `${hint}\r
\r
`,
      "utf8",
      cb
    );
  } else {
    cb();
  }
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "accept-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream(event);
      duplex = "half";
    } else {
      body = await readRawBody(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event, { host: target.startsWith("/") }),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$1({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event, opts) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name) || name === "host" && opts?.host) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event, {
        host: typeof req === "string" && req.startsWith("/")
      }),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    const entries = Array.isArray(input) ? input : typeof input.entries === "function" ? input.entries() : Object.entries(input);
    for (const [key, value] of entries) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

class H3Event {
  "__is_event__" = true;
  // Context
  node;
  // Node
  web;
  // Web
  context = {};
  // Shared
  // Request
  _method;
  _path;
  _headers;
  _requestBody;
  // Response
  _handled = false;
  // Hooks
  _onBeforeResponseCalled;
  _onAfterResponseCalled;
  constructor(req, res) {
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
}
function isEvent(input) {
  return hasProp(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event(req, res);
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler;
function isEventHandler(input) {
  return hasProp(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _rawReqUrl = event.node.req.url || "/";
    const _reqPath = _decodePath(event._path || _rawReqUrl);
    event._path = _reqPath;
    const _needsRawUrl = _reqPath !== _rawReqUrl;
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _needsRawUrl ? layer.route.length > 1 ? _rawReqUrl.slice(layer.route.length) || "/" : _rawReqUrl : _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$1({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse(event, val);
    }
    if (isStream(val)) {
      return sendStream(event, val);
    }
    if (val.buffer) {
      return send(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$1(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send(event, val, MIMES.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send(event, JSON.stringify(val, void 0, jsonSpace), MIMES.json);
  }
  if (valType === "bigint") {
    return send(event, val.toString(), MIMES.json);
  }
  throw createError$1({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function _decodePath(url) {
  const qIndex = url.indexOf("?");
  const path = qIndex === -1 ? url : url.slice(0, qIndex);
  const query = qIndex === -1 ? "" : url.slice(qIndex);
  const decodedPath = path.includes("%25") ? decodePath(path.replace(/%25/g, "%2525")) : decodePath(path);
  return decodedPath + query;
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$1({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$1({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$1(_error);
      if (!isError(_error)) {
        error.unhandled = true;
      }
      setResponseStatus(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}

function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

class Hookable {
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
}
function createHooks() {
  return new Hookable();
}

const s=globalThis.Headers,i=globalThis.AbortController,l=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  if (value instanceof FormData || value instanceof URLSearchParams) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (contentType === "text/event-stream") {
    return "stream";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
      if (!(context.options.headers instanceof Headers)) {
        context.options.headers = new Headers(
          context.options.headers || {}
          /* compat */
        );
      }
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        const contentType = context.options.headers.get("content-type");
        if (typeof context.options.body !== "string") {
          context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(
            context.options.body
          ).toString() : JSON.stringify(context.options.body);
        }
        if (!contentType) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new Jt.Agent(agentOptions);
  const httpsAgent = new https.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch$1 = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i;
createFetch({ fetch: fetch$1, Headers: Headers$1, AbortController: AbortController$1 });

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive$1(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive$1(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  return base64Decode(value.slice(BASE64_PREFIX.length));
}
function base64Decode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input, "base64");
  }
  return Uint8Array.from(
    globalThis.atob(input),
    (c) => c.codePointAt(0)
  );
}
function base64Encode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input).toString("base64");
  }
  return globalThis.btoa(String.fromCodePoint(...input));
}

const storageKeyProperties = [
  "has",
  "hasItem",
  "get",
  "getItem",
  "getItemRaw",
  "set",
  "setItem",
  "setItemRaw",
  "del",
  "remove",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
const nonItemKeyProperties = /* @__PURE__ */ new Set([
  "getKeys",
  "clear",
  "mount",
  "unmount"
]);
function prefixStorage(storage, base) {
  if (base?.includes("?")) {
    throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
  }
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const itemKey = (key) => {
    if (!normalizeKey$1(key)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return base + key;
  };
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = nonItemKeyProperties.has(property) ? (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    ) : async (key = "", ...args) => (
      // @ts-ignore
      storage[property](itemKey(key), ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  nsStorage.keys = nsStorage.getKeys;
  nsStorage.getItems = async (items, commonOptions) => {
    const prefixedItems = items.map(
      (item) => typeof item === "string" ? itemKey(item) : { ...item, key: itemKey(item.key) }
    );
    const results = await storage.getItems(prefixedItems, commonOptions);
    return results.map((entry) => ({
      key: entry.key.slice(base.length),
      value: entry.value
    }));
  };
  nsStorage.setItems = async (items, commonOptions) => {
    const prefixedItems = items.map((item) => ({
      key: itemKey(item.key),
      value: item.value,
      options: item.options
    }));
    return storage.setItems(prefixedItems, commonOptions);
  };
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function hasDotSegment(key) {
  return key.split(":").some((segment) => segment === "." || segment === "..");
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}
function filterKeyByDepth(key, depth) {
  if (depth === void 0) {
    return true;
  }
  let substrCount = 0;
  let index = key.indexOf(":");
  while (index > -1) {
    substrCount++;
    index = key.indexOf(":", index + 1);
  }
  return substrCount <= depth;
}
function filterKeyByBase(key, base) {
  if (base) {
    return key.startsWith(base) && key[key.length - 1] !== "$";
  }
  return key[key.length - 1] !== "$";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const normalizeItemKey = (key) => {
    const normalizedKey = normalizeKey$1(key);
    if (!normalizedKey || hasDotSegment(normalizedKey)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return normalizedKey;
  };
  const normalizeBase = (base) => {
    const normalizedBase = normalizeBaseKey(base);
    if (hasDotSegment(normalizedBase)) {
      throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
    }
    return normalizedBase;
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeItemKey(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    async hasItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    async getItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    async getItems(items, commonOptions = {}) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    async getItemRaw(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    async setMeta(key, value, opts = {}) {
      return this.setItem(normalizeItemKey(key) + "$", value, opts);
    },
    async removeMeta(key, opts = {}) {
      return this.removeItem(normalizeItemKey(key) + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBase(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      let allMountsSupportMaxDepth = true;
      for (const mount of mounts) {
        if (!mount.driver.flags?.maxDepth) {
          allMountsSupportMaxDepth = false;
        }
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
      return allKeys.filter(
        (key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base)
      );
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBase(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBase(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]?.();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {
  ["i18n:72b2bb74.json"]: {
    import: () => import('../raw/72b2bb74.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"c4d7-OY9mQdnfhd+uqNEAuECoFaiBr8E\"","mtime":"2026-12-14T09:37:19.785Z"}
  },
  ["i18n:89e384eb.json"]: {
    import: () => import('../raw/89e384eb.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"8b5a-IBNr0H3lO26ripVWvjAd4genw34\"","mtime":"2026-12-14T09:37:19.782Z"}
  },
  ["i18n:d62f2b54.json"]: {
    import: () => import('../raw/d62f2b54.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"8ba4-vYyVzxnDrHsxWF968bq3PaNLdG8\"","mtime":"2026-12-14T09:37:19.781Z"}
  },
  ["i18n:e460c383.json"]: {
    import: () => import('../raw/e460c383.mjs').then(r => r.default || r),
    meta: {"type":"application/json","etag":"\"999a-0ihq31aTYfPeOpnzu3+Z1JFL+Ng\"","mtime":"2026-12-14T09:37:19.783Z"}
  }
};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
};

const assets$1 = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(err, createError);
  }
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname$1(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding ?? null).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname$1(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore, maxDepth) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve$2(dir, entry.name);
      if (entry.isDirectory()) {
        if (maxDepth === void 0 || maxDepth > 0) {
          const dirFiles = await readdirRecursive(
            entryPath,
            ignore,
            maxDepth === void 0 ? void 0 : maxDepth - 1
          );
          files.push(...dirFiles.map((f) => entry.name + "/" + f));
        }
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve$2(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve$2(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    flags: {
      maxDepth: true
    },
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys(_base, topts) {
      return readdirRecursive(r("."), opts.ignore, topts?.maxDepth);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage$1 = createStorage({});

storage$1.mount('/assets', assets$1);

storage$1.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"./.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage$1, base) : storage$1;
}

function serialize$1(input) {
	if (typeof input === "string") return `'${input}'`;
	return new Serializer().serialize(input);
}
const asciiOrder = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz";
const asciiWeights = /*@__PURE__*/ (function() {
	const weights = /* @__PURE__ */ new Uint8Array(128);
	for (let i = 0; i < 69; i++) weights[asciiOrder.charCodeAt(i)] = i + 1;
	for (let code = 65; code <= 90; code++) weights[code] = weights[code + 32];
	return weights;
})();
function compareStrings(a, b) {
	if (a === b) return 0;
	const length = Math.min(a.length, b.length);
	let tieBreaker = 0;
	for (let i = 0; i < length; i++) {
		const codeA = a.charCodeAt(i);
		const codeB = b.charCodeAt(i);
		if (codeA === codeB) continue;
		const weightA = codeA < 128 && asciiWeights[codeA] ? asciiWeights[codeA] : codeA + 128;
		const weightB = codeB < 128 && asciiWeights[codeB] ? asciiWeights[codeB] : codeB + 128;
		if (weightA !== weightB) return weightA < weightB ? -1 : 1;
		if (tieBreaker === 0) tieBreaker = codeA > codeB ? -1 : 1;
	}
	if (a.length !== b.length) return a.length < b.length ? -1 : 1;
	return tieBreaker;
}
const Serializer = /*@__PURE__*/ (function() {
	class Serializer {
		#context = /* @__PURE__ */ new Map();
		compare(a, b) {
			const typeA = typeof a;
			const typeB = typeof b;
			if (typeA === "string" && typeB === "string") return compareStrings(a, b);
			if (typeA === "number" && typeB === "number") return a - b;
			return compareStrings(this.serialize(a, true), this.serialize(b, true));
		}
		serialize(value, noQuotes) {
			if (value === null) return "null";
			switch (typeof value) {
				case "string": return noQuotes ? value : `'${value}'`;
				case "bigint": return `${value}n`;
				case "object": return this.$object(value);
				case "function": return this.$function(value);
			}
			return String(value);
		}
		serializeObject(object) {
			const objString = Object.prototype.toString.call(object);
			if (objString !== "[object Object]") return this.serializeBuiltInType(objString.length < 10 ? `unknown:${objString}` : objString.slice(8, -1), object);
			const constructor = object.constructor;
			const objName = constructor === Object || constructor === void 0 ? "" : constructor.name;
			if (objName !== "" && globalThis[objName] === constructor) return this.serializeBuiltInType(objName, object);
			if ("toJSON" in object && typeof object.toJSON === "function") {
				const json = object.toJSON();
				return objName + (json !== null && typeof json === "object" ? this.$object(json) : `(${this.serialize(json)})`);
			}
			const keys = Object.keys(object).sort(compareStrings);
			let content = `${objName}{`;
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				content += `${key}:${this.serialize(object[key])}`;
				if (i < keys.length - 1) content += ",";
			}
			return content + "}";
		}
		serializeBuiltInType(type, object) {
			const handler = this["$" + type];
			if (handler) return handler.call(this, object);
			if (typeof object.entries === "function") return this.serializeObjectEntries(type, object.entries());
			throw new Error(`Cannot serialize ${type}`);
		}
		serializeObjectEntries(type, entries) {
			const sortedEntries = Array.from(entries).sort((a, b) => this.compare(a[0], b[0]));
			let content = `${type}{`;
			for (let i = 0; i < sortedEntries.length; i++) {
				const [key, value] = sortedEntries[i];
				content += `${this.serialize(key, true)}:${this.serialize(value)}`;
				if (i < sortedEntries.length - 1) content += ",";
			}
			return content + "}";
		}
		$object(object) {
			let content = this.#context.get(object);
			if (content === void 0) {
				this.#context.set(object, `#${this.#context.size}`);
				content = this.serializeObject(object);
				this.#context.set(object, content);
			}
			return content;
		}
		$function(fn) {
			const fnStr = Function.prototype.toString.call(fn);
			if (fnStr.slice(-15) === "[native code] }") return `${fn.name || ""}()[native]`;
			return `${fn.name}(${fn.length})${fnStr.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(arr) {
			let content = "[";
			for (let i = 0; i < arr.length; i++) {
				content += this.serialize(arr[i]);
				if (i < arr.length - 1) content += ",";
			}
			return content + "]";
		}
		$Date(date) {
			try {
				return `Date(${date.toISOString()})`;
			} catch {
				return `Date(null)`;
			}
		}
		$ArrayBuffer(arr) {
			return `ArrayBuffer[${new Uint8Array(arr).join(",")}]`;
		}
		$Set(set) {
			return `Set${this.$Array(Array.from(set).sort((a, b) => this.compare(a, b)))}`;
		}
		$Map(map) {
			return this.serializeObjectEntries("Map", map.entries());
		}
	}
	for (const type of [
		"Error",
		"RegExp",
		"URL"
	]) Serializer.prototype["$" + type] = function(val) {
		return `${type}(${val})`;
	};
	for (const type of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join(",")}]`;
	};
	for (const type of ["BigInt64Array", "BigUint64Array"]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join("n,")}${arr.length > 0 ? "n" : ""}]`;
	};
	return Serializer;
})();

const fastHash = /*@__PURE__*/ (() => globalThis.process?.getBuiltinModule?.("crypto")?.hash)();
const algorithm = "sha256";
const encoding = "base64url";
function digest(data) {
	if (fastHash) return fastHash(algorithm, data, encoding);
	const h = createHash(algorithm).update(data);
	return globalThis.process?.versions?.webcontainer ? h.digest().toString(encoding) : h.digest(encoding);
}

function hash$1(input) {
	return digest(serialize$1(input));
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        const value = incomingEvent.node.req.headers[header];
        if (value !== void 0) {
          variableHeaders[header] = value;
        }
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2(void 0);
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return true;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            if (Array.isArray(headers2) || typeof headers2 === "string") {
              throw new TypeError("Raw headers  is not supported.");
            }
            for (const header in headers2) {
              const value = headers2[header];
              if (value !== void 0) {
                this.setHeader(
                  header,
                  value
                );
              }
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event._path = incomingEvent._path;
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.waitUntil = incomingEvent.waitUntil;
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(
      event
    );
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString(value)
        );
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/marco-website/",
    "buildId": "128cfe51-df0c-4e6d-b983-6fc0e6d4eb8e",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/sitemap.xml": {
        "redirect": {
          "to": "/marco-website/sitemap_index.xml",
          "statusCode": 307
        }
      },
      "/_nuxt": {
        "robots": "noindex",
        "headers": {
          "X-Robots-Tag": "noindex"
        }
      },
      "/_nuxt/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable",
          "X-Robots-Tag": "noindex"
        },
        "robots": "noindex"
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      },
      "/_fonts/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      }
    }
  },
  "appSecret": "",
  "public": {
    "apiBase": "https://apiweb.macrope.cc/api",
    "NUXT_PUBLIC_SITE_URL": "www.macrobullion.com",
    "NUXT_PUBLIC_USER_BASE_URL": "https://user.wwgjs.net",
    "NUXT_PUBLIC_BASE_SERVICE": "https://chat.jyhq.vip",
    "NUXT_PUBLIC_ANDROID_URL": "https://dl.wwgjs.com/AppDownload/wwjy.html",
    "NUXT_PUBLIC_IOS_URL": "https://apps.apple.com/cn/app/%E6%97%BA%E6%97%BA%E9%87%91%E4%B8%9A/id6763524911",
    "NUXT_PUBLIC_LOGIN_BASE_URL": "https://user.wwgjs.net",
    "NUXT_PUBLIC_MARKET_API": "https://market.macrope.cc",
    "aliyunCaptchaRegion": "sgp",
    "aliyunCaptchaPrefix": "1s8dlv",
    "aliyunCaptchaSceneId": "1b8wj41k",
    "NUXT_PUBLIC_WWS": "wss://market.macrope.cc",
    "device": {
      "defaultUserAgent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/64.0.3282.39 Safari/537.36"
    },
    "i18n": {
      "baseUrl": "",
      "defaultLocale": "zh-CN",
      "rootRedirect": "",
      "redirectStatusCode": 302,
      "skipSettingLocaleOnNavigate": false,
      "locales": [
        {
          "code": "zh-CN",
          "language": "zh-CN",
          "name": "简体中文",
          "domains": [],
          "defaultForDomains": []
        },
        {
          "code": "zh-TW",
          "language": "zh-TW",
          "name": "繁體中文",
          "domains": [],
          "defaultForDomains": []
        },
        {
          "code": "en-US",
          "language": "en-US",
          "name": "English",
          "domains": [],
          "defaultForDomains": []
        },
        {
          "code": "vi-VN",
          "language": "vi-VN",
          "name": "Việt Nam",
          "domains": [],
          "defaultForDomains": []
        }
      ],
      "detectBrowserLanguage": false,
      "experimental": {
        "localeDetector": "",
        "typedPages": true,
        "typedOptionsAndMessages": false,
        "alternateLinkCanonicalQueries": true,
        "devCache": false,
        "cacheLifetime": "",
        "stripMessagesPayload": false,
        "preload": false,
        "strictSeo": false,
        "nitroContextDetection": true,
        "httpCacheDuration": 10,
        "compactRoutes": false,
        "prerenderMessages": false,
        "optimizeMessageBundling": true
      },
      "domainLocales": {
        "zh-CN": {
          "domain": ""
        },
        "zh-TW": {
          "domain": ""
        },
        "en-US": {
          "domain": ""
        },
        "vi-VN": {
          "domain": ""
        }
      }
    },
    "nuxt-robots": {
      "version": "6.1.1",
      "isNuxtContentV2": false,
      "debug": false,
      "credits": true,
      "groups": [
        {
          "userAgent": [
            "*"
          ],
          "disallow": [
            "/admin",
            "/zh-TW/admin",
            "/en-US/admin",
            "/vi-VN/admin",
            "/cart",
            "/zh-TW/cart",
            "/en-US/cart",
            "/vi-VN/cart",
            "/checkout",
            "/zh-TW/checkout",
            "/en-US/checkout",
            "/vi-VN/checkout"
          ],
          "allow": [
            "/",
            "/zh-TW/",
            "/en-US/",
            "/vi-VN/"
          ],
          "contentUsage": [],
          "contentSignal": [],
          "_indexable": true,
          "_rules": [
            {
              "pattern": "/admin",
              "allow": false
            },
            {
              "pattern": "/zh-TW/admin",
              "allow": false
            },
            {
              "pattern": "/en-US/admin",
              "allow": false
            },
            {
              "pattern": "/vi-VN/admin",
              "allow": false
            },
            {
              "pattern": "/cart",
              "allow": false
            },
            {
              "pattern": "/zh-TW/cart",
              "allow": false
            },
            {
              "pattern": "/en-US/cart",
              "allow": false
            },
            {
              "pattern": "/vi-VN/cart",
              "allow": false
            },
            {
              "pattern": "/checkout",
              "allow": false
            },
            {
              "pattern": "/zh-TW/checkout",
              "allow": false
            },
            {
              "pattern": "/en-US/checkout",
              "allow": false
            },
            {
              "pattern": "/vi-VN/checkout",
              "allow": false
            },
            {
              "pattern": "/",
              "allow": true
            },
            {
              "pattern": "/zh-TW/",
              "allow": true
            },
            {
              "pattern": "/en-US/",
              "allow": true
            },
            {
              "pattern": "/vi-VN/",
              "allow": true
            }
          ],
          "_normalized": true
        }
      ],
      "sitemap": [
        "/sitemap_index.xml"
      ],
      "header": true,
      "robotsEnabledValue": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      "robotsDisabledValue": "noindex, nofollow",
      "cacheControl": "max-age=14400, must-revalidate",
      "botDetection": true,
      "pageMetaRobots": {}
    }
  },
  "sitemap": {
    "cacheMaxAgeSeconds": 600,
    "debug": false
  },
  "nuxt-site-config": {
    "stack": [
      {
        "_context": "system",
        "_priority": -15,
        "env": "production"
      },
      {
        "_priority": -3,
        "_context": "nuxt-site-config:config",
        "url": "www.macrobullion.com",
        "name": "旺旺金业"
      },
      {
        "_context": "buildEnv",
        "_priority": -1,
        "url": "www.macrobullion.com"
      },
      {
        "_context": "@nuxtjs/i18n",
        "defaultLocale": "zh-CN"
      }
    ],
    "version": "4.1.0",
    "debug": false,
    "multiTenancy": []
  },
  "nuxt-robots": {
    "version": "6.1.1",
    "isNuxtContentV2": false,
    "debug": false,
    "credits": true,
    "groups": [
      {
        "userAgent": [
          "*"
        ],
        "disallow": [
          "/admin",
          "/zh-TW/admin",
          "/en-US/admin",
          "/vi-VN/admin",
          "/cart",
          "/zh-TW/cart",
          "/en-US/cart",
          "/vi-VN/cart",
          "/checkout",
          "/zh-TW/checkout",
          "/en-US/checkout",
          "/vi-VN/checkout"
        ],
        "allow": [
          "/",
          "/zh-TW/",
          "/en-US/",
          "/vi-VN/"
        ],
        "contentUsage": [],
        "contentSignal": [],
        "_indexable": true,
        "_rules": [
          {
            "pattern": "/admin",
            "allow": false
          },
          {
            "pattern": "/zh-TW/admin",
            "allow": false
          },
          {
            "pattern": "/en-US/admin",
            "allow": false
          },
          {
            "pattern": "/vi-VN/admin",
            "allow": false
          },
          {
            "pattern": "/cart",
            "allow": false
          },
          {
            "pattern": "/zh-TW/cart",
            "allow": false
          },
          {
            "pattern": "/en-US/cart",
            "allow": false
          },
          {
            "pattern": "/vi-VN/cart",
            "allow": false
          },
          {
            "pattern": "/checkout",
            "allow": false
          },
          {
            "pattern": "/zh-TW/checkout",
            "allow": false
          },
          {
            "pattern": "/en-US/checkout",
            "allow": false
          },
          {
            "pattern": "/vi-VN/checkout",
            "allow": false
          },
          {
            "pattern": "/",
            "allow": true
          },
          {
            "pattern": "/zh-TW/",
            "allow": true
          },
          {
            "pattern": "/en-US/",
            "allow": true
          },
          {
            "pattern": "/vi-VN/",
            "allow": true
          }
        ],
        "_normalized": true
      }
    ],
    "sitemap": [
      "/sitemap_index.xml"
    ],
    "header": true,
    "robotsEnabledValue": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    "robotsDisabledValue": "noindex, nofollow",
    "cacheControl": "max-age=14400, must-revalidate",
    "botDetection": true,
    "pageMetaRobots": {}
  },
  "ipx": {
    "baseURL": "/_ipx",
    "alias": {},
    "fs": {
      "dir": "../public"
    },
    "http": {
      "domains": [
        "www.macrobullion.com",
        "jyweb.hdbtkj.com"
      ]
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

function isPathInScope(pathname, base) {
  let canonical;
  try {
    const pre = pathname.replace(/%2f/gi, "/").replace(/%5c/gi, "\\");
    canonical = new URL(pre, "http://_").pathname;
  } catch {
    return false;
  }
  return !base || canonical === base || canonical.startsWith(base + "/");
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter$1({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules$1(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError$1({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery$1(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError$1({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery$1(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules$1(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

//#region src/runtime/utils/event.ts
const ENC_PIPE_RE = /%7C/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_ENC_SLASH_RE = /%252F/gi;
const HASH_RE = /#/g;
const QUESTION_MARK_RE = /\?/g;
function encodeEventPath(path) {
	const queryIndex = path.indexOf("?");
	if (queryIndex === -1) return encodeVueRouterPath(path);
	return encodeVueRouterPath(path.slice(0, queryIndex)) + path.slice(queryIndex);
}
function encodeVueRouterPath(path) {
	return encodeURI(path).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
/**
* The response headers of an h3 v1 event, in the shape the renderer writes them in.
*
* Backed by the node response rather than a copy of it, so a header the app sets through
* h3 and a header the renderer sets are the same header, and both are sent.
*/
var NodeResponseHeaders = class {
	res;
	constructor(res) {
		this.res = res;
	}
	get(name) {
		const value = this.res.getHeader(name);
		if (value === void 0) return null;
		return Array.isArray(value) ? value.join(", ") : String(value);
	}
	has(name) {
		return this.res.hasHeader(name);
	}
	set(name, value) {
		this.res.setHeader(name, value);
	}
	append(name, value) {
		const existing = this.res.getHeader(name);
		if (existing === void 0) {
			this.res.setHeader(name, value);
			return;
		}
		this.res.setHeader(name, Array.isArray(existing) ? [...existing, value] : [String(existing), value]);
	}
	delete(name) {
		this.res.removeHeader(name);
	}
	getSetCookie() {
		const value = this.res.getHeader("set-cookie");
		if (value === void 0) return [];
		return Array.isArray(value) ? value.map(String) : [String(value)];
	}
	*entries() {
		const headers = this.res.getHeaders();
		for (const name of Object.keys(headers).sort()) {
			const value = headers[name];
			if (value === void 0) continue;
			if (name === "set-cookie" && Array.isArray(value)) for (const entry of value) yield [name, entry];
			else yield [name, Array.isArray(value) ? value.join(", ") : String(value)];
		}
	}
	*keys() {
		for (const [name] of this.entries()) yield name;
	}
	*values() {
		for (const [, value] of this.entries()) yield value;
	}
	forEach(callback, thisArg) {
		for (const [name, value] of this.entries()) callback.call(thisArg, value, name, this);
	}
	[Symbol.iterator]() {
		return this.entries();
	}
};
const PAYLOAD_METHODS = /* @__PURE__ */ new Set([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]);
const BODY_READ_METHODS = /* @__PURE__ */ new Set([
	"arrayBuffer",
	"blob",
	"bytes",
	"formData",
	"json",
	"text"
]);
/**
* The request in the web-standard shape, with every read of its body served from the bytes
* h3 v1 caches on the node request.
*
* A body read here and a `readBody(event)` elsewhere in the same request therefore resolve
* to the same bytes whichever happens first, and reading the request twice - directly, from
* a clone, or as a stream - resolves the same bytes each time rather than the second read
* finding a stream the first has drained.
*/
function toWebRequest$1(event) {
	const existing = event.web?.request;
	if (existing) return existing;
	const method = event.method;
	if (!PAYLOAD_METHODS.has(method)) return new Request(getRequestURL(event), {
		method,
		headers: event.headers
	});
	const request = new Request(getRequestURL(event), {
		method,
		headers: event.headers,
		body: toBufferedBodyStream(event),
		duplex: "half"
	});
	const read = () => readRawBody(event, false).then((body) => body ? new Uint8Array(body) : /* @__PURE__ */ new Uint8Array());
	const copy = () => read().then((body) => new Response(body, { headers: request.headers }));
	const buffered = new Proxy(request, { get(target, property) {
		if (property === "bodyUsed") return false;
		if (property === "body") return toBufferedBodyStream(event);
		if (property === "clone") return () => buffered;
		if (typeof property === "string" && BODY_READ_METHODS.has(property)) return () => copy().then((response) => response[property]());
		const value = Reflect.get(target, property, target);
		return typeof value === "function" ? value.bind(target) : value;
	} });
	return buffered;
}
function toBufferedBodyStream(event) {
	return new ReadableStream({ async pull(controller) {
		const body = await readRawBody(event, false);
		if (body) controller.enqueue(new Uint8Array(body));
		controller.close();
	} });
}
/**
* The Nuxt context a request nitro made to itself was fetched with: `node-mock-http` carries
* it on the mock request rather than in the h3 event's own context. A request that arrives
* over the network has none, whoever sent it.
*/
function getFetchedRequestContext(event) {
	return event.node.req.__unenv__?.nuxt;
}
/** The event the SSR renderer reads, which reaches the h3 v1 event itself through `~app`. */
function toRequestEvent(event) {
	const requestEvent = toWebView(event);
	const fetchedWith = getFetchedRequestContext(event);
	if (fetchedWith) event.context.nuxt = {
		...fetchedWith,
		...event.context.nuxt
	};
	return requestEvent;
}
/**
* Describe an h3 v1 event in the web-standard shape, rather than adapting it in place:
* `event.req` and `event.res` already name the node request and response, and that is the
* shape `useRequestEvent()` and the render hooks must keep seeing.
*
* Everything is resolved on access, and the response is backed by the node response rather
* than a copy of it, so a header the application sets through h3 and a header the renderer
* sets are the same header.
*/
function toWebView(event, resolveURL = () => new URL(encodeEventPath(event.path), `${getRequestProtocol(event)}://${getRequestHost$1(event)}`)) {
	const node = event.node;
	let request;
	let url;
	const res = {
		get status() {
			return node.res.statusCode;
		},
		set status(status) {
			node.res.statusCode = status;
		},
		get statusText() {
			return node.res.statusMessage;
		},
		set statusText(statusText) {
			node.res.statusMessage = statusText;
		},
		headers: new NodeResponseHeaders(node.res)
	};
	const requestEvent = {
		context: event.context,
		res,
		get req() {
			return request ??= toWebRequest$1(event);
		},
		get url() {
			return url ??= resolveURL();
		},
		set url(value) {
			url = value;
			event._path = node.req.url = value.pathname + value.search;
		}
	};
	requestEvent["~app"] = event;
	return requestEvent;
}

//#region src/runtime/utils/error.ts
/**
* Nitro internal functions extracted from https://github.com/nitrojs/nitro/blob/v2/src/runtime/internal/utils.ts
*/
function isJsonRequest(event) {
	if (hasReqHeader(event, "accept", "text/html")) return false;
	return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
	const value = getRequestHeader(event, name);
	return !!(value && typeof value === "string" && value.toLowerCase().includes(includes));
}

const headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  const plugin = {
    install(app) {
      app.config.globalProperties.$unhead = head;
      app.config.globalProperties.$head = head;
      app.provide(headSymbol, head);
    }
  };
  return plugin.install;
}

const VueResolver = /* @__PURE__ */ Object.assign(
  (_, value) => isRef(value) ? toValue(value) : value,
  // identity for plain non-reactive values, so the SSR default init entry
  // keeps its precomputed fast path (see unhead/server createHead)
  { _static: true }
);

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const legacyPlugins = [DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin];

const unheadOptions = {
  disableDefaults: true,
  plugins: legacyPlugins,
};

const renderSSRHeadOptions = {"omitLineBreaks":true};

const NUXT_PRERENDER_NO_SSR_ROUTES = ["/index.html","/200.html","/404.html"];
const NUXT_NO_SCRIPTS_PATTERNS = [];
const NUXT_PAGE_PATTERNS = ["/about/agreement/:code","/zh-TW/about/agreement/:code","/en-US/about/agreement/:code","/vi-VN/about/agreement/:code","/about/notice/:id","/zh-TW/about/notice/:id","/en-US/about/notice/:id","/vi-VN/about/notice/:id","/academy/video/:typeId","/zh-TW/academy/video/:typeId","/en-US/academy/video/:typeId","/vi-VN/academy/video/:typeId","/academy/videotext/:id","/zh-TW/academy/videotext/:id","/en-US/academy/videotext/:id","/vi-VN/academy/videotext/:id","/market/flash/:id","/zh-TW/market/flash/:id","/en-US/market/flash/:id","/vi-VN/market/flash/:id","/market/news/:id","/zh-TW/market/news/:id","/en-US/market/news/:id","/vi-VN/market/news/:id","/about/anti-fraud","/zh-TW/about/anti-fraud","/en-US/about/anti-fraud","/vi-VN/about/anti-fraud","/about/award-shonors","/zh-TW/about/award-shonors","/en-US/about/award-shonors","/vi-VN/about/award-shonors","/about/contact","/zh-TW/about/contact","/en-US/about/contact","/vi-VN/about/contact","/about/notice","/zh-TW/about/notice","/en-US/about/notice","/vi-VN/about/notice","/academy/classroom","/zh-TW/academy/classroom","/en-US/academy/classroom","/vi-VN/academy/classroom","/academy/video","/zh-TW/academy/video","/en-US/academy/video","/vi-VN/academy/video","/download/app","/zh-TW/download/app","/en-US/download/app","/vi-VN/download/app","/download/mt5","/zh-TW/download/mt5","/en-US/download/mt5","/vi-VN/download/mt5","/market/calendar","/zh-TW/market/calendar","/en-US/market/calendar","/vi-VN/market/calendar","/market/flash","/zh-TW/market/flash","/en-US/market/flash","/vi-VN/market/flash","/market/news","/zh-TW/market/news","/en-US/market/news","/vi-VN/market/news","/promo/bonus","/zh-TW/promo/bonus","/en-US/promo/bonus","/vi-VN/promo/bonus","/promo/cashback","/zh-TW/promo/cashback","/en-US/promo/cashback","/vi-VN/promo/cashback","/promo/invite","/zh-TW/promo/invite","/en-US/promo/invite","/vi-VN/promo/invite","/promo/rebate","/zh-TW/promo/rebate","/en-US/promo/rebate","/vi-VN/promo/rebate","/promo/vip","/zh-TW/promo/vip","/en-US/promo/vip","/vi-VN/promo/vip","/academy/:code/:category/:id","/zh-TW/academy/:code/:category/:id","/en-US/academy/:code/:category/:id","/vi-VN/academy/:code/:category/:id","/academy/:code/:category","/zh-TW/academy/:code/:category","/en-US/academy/:code/:category","/vi-VN/academy/:code/:category","/help/:category","/zh-TW/help/:category","/en-US/help/:category","/vi-VN/help/:category","/market/:id","/zh-TW/market/:id","/en-US/market/:id","/vi-VN/market/:id","/about","/zh-TW/about","/en-US/about","/vi-VN/about","/academy","/zh-TW/academy","/en-US/academy","/vi-VN/academy","/help","/zh-TW/help","/en-US/help","/vi-VN/help","/market","/zh-TW/market","/en-US/market","/vi-VN/market","/*","/zh-TW/*","/en-US/*","/vi-VN/*","/","/zh-TW","/en-US","/vi-VN","/sitemap.xml"];
const NUXT_SSR_STREAMING = false;
const appHead = {"meta":[{"name":"viewport","content":"width=device-width, initial-scale=1"},{"charset":"utf-8"}],"link":[],"style":[],"script":[],"noscript":[]};
const appRootTag = "div";
const appRootAttrs = {"id":"__nuxt"};
const appTeleportTag = "div";
const appTeleportAttrs = {"id":"teleports"};
const appSpaLoaderTag = "div";
const appSpaLoaderAttrs = {"id":"__nuxt-loader"};
const appId = "nuxt-app";

//#region src/runtime/handlers/error.ts
var error_default = async function errorhandler(error, event, { defaultHandler }) {
	if (event.handled) return;
	const isRenderingError = !!(event.context.nuxt?.["~rendering-error"] || getFetchedRequestContext(event)?.["~rendering-error"]);
	let errorCause;
	if (isJsonRequest(event)) {
		return;
	}
	const defaultRes = await defaultHandler(error, event, {
		json: true,
		silent: false
	});
	if ((error.status || error.statusCode || 500) === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
	const errorObject = defaultRes.body;
	const url = new URL(errorObject.url);
	errorObject.url = withoutBase(url.pathname, useRuntimeConfig(event).app.baseURL) + url.search + url.hash;
	errorObject.message = error.unhandled ? errorObject.message || "Server Error" : error.message || errorObject.message || "Server Error";
	if (!error.unhandled) errorObject.data ||= error.data;
	errorObject.statusText ||= error.statusText || error.statusMessage;
	delete defaultRes.headers["content-type"];
	delete defaultRes.headers["content-security-policy"];
	setResponseHeaders(event, defaultRes.headers);
	appendVary(event, "accept, sec-fetch-mode");
	if (!isRenderingError) event.context.nuxt = {
		...event.context.nuxt,
		"~rendering-error": true
	};
	const res = isRenderingError ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig(event).app.baseURL, "/__nuxt_error"), {
		...errorObject,
		...errorCause !== void 0
	}), {
		headers: event.headers,
		redirect: "manual",
		context: { nuxt: { "~rendering-error": true } }
	}).catch(() => null);
	if (event.handled) return;
	if (!res) {
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		const { template } = await import('./error-template.mjs');
		return send(event, template(errorObject));
	}
	let html = await res.text();
	for (const [header, value] of res.headers.entries()) {
		if (header === ERROR_PAGE_HEADER) continue;
		if (header === "set-cookie" || header === "x-nitro-prerender") {
			appendResponseHeader(event, header, value);
			continue;
		}
		setResponseHeader(event, header, value);
	}
	setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
	return send(event, html);
};
/** Set when the app's own error page could not render. */
const ERROR_PAGE_HEADER = "x-nuxt-error-page";
/**
* Add `value`'s tokens to the response `vary` header, keeping any already
* present. `*` absorbs everything else, since it means the response varies on
* all headers.
*/
function appendVary(event, value) {
	const incoming = parseVary(value);
	if (!incoming.length) return;
	const existing = parseVary(getResponseHeader(event, "vary"));
	if (existing.includes("*")) return;
	if (incoming.includes("*")) {
		setResponseHeader(event, "vary", "*");
		return;
	}
	const merged = existing.slice();
	for (const token of incoming) if (!merged.includes(token)) merged.push(token);
	setResponseHeader(event, "vary", merged.join(", "));
}
function parseVary(value) {
	return (Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : []).map((token) => token.trim().toLowerCase()).filter(Boolean);
}

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$1 = defineNitroErrorHandler(
  function defaultNitroErrorHandler(error, event) {
    const res = defaultHandler(error, event);
    setResponseHeaders(event, res.headers);
    setResponseStatus(event, res.status, res.statusText);
    return send(event, JSON.stringify(res.body, null, 2));
  }
);
function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/marco-website/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.method}] ${url}
`, error);
  }
  const headers = {
    "content-type": "application/json",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  setResponseStatus(event, statusCode, statusMessage);
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    statusCode,
    statusMessage,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}

const errorHandlers = [error_default, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
const normalizePath = (path, fold) => {
  if (typeof path !== 'string') { return path }
  const decoded = decodeRoutePath(path);
  return fold ? decoded.toLowerCase() : decoded
};
const normalizeRouteRulePath = path => normalizePath(path, true);

//#region src/runtime/utils/route-rules.ts
let matcher;
function getMatcher() {
	if (!matcher) {
		const routes = {};
		for (const [route, rules] of Object.entries(useRuntimeConfig().nitro?.routeRules || {})) routes[normalizeRouteRulePath(route)] = rules;
		matcher = toRouteMatcher(createRouter$1({ routes }));
	}
	return matcher;
}
/**
* Resolve the route rules for a path without the base URL. Keys and path are decoded,
* and case-folded unless routing is `sensitive`.
*/
function matchRouteRules(path) {
	return defu({}, ...getMatcher().matchAll(normalizeRouteRulePath(path)).reverse());
}
/** Resolve the route rules for a request, as {@link matchRouteRules} does for its path. */
function resolveRequestRouteRules(event) {
	return matchRouteRules(withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL));
}
/** The route rules for a request, reusing those already resolved for it. */
function getRouteRules(event) {
	const context = event.context._nitro ||= {};
	return context.routeRules ||= resolveRequestRouteRules(event);
}

//#region src/runtime/plugins/route-rules.ts
var route_rules_default = (nitroApp) => {
	nitroApp.hooks.hook("request", (event) => {
		event.context._nitro ||= {};
		event.context._nitro.routeRules = resolveRequestRouteRules(event);
	});
};

const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
const unsafeChars = /[<>\b\f\n\r\t\0\u2028\u2029]/g;
const reserved = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
const escaped = {
  "<": "\\u003C",
  ">": "\\u003E",
  "/": "\\u002F",
  "\\": "\\\\",
  "\b": "\\b",
  "\f": "\\f",
  "\n": "\\n",
  "\r": "\\r",
  "	": "\\t",
  "\0": "\\0",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029"
};
const objectProtoOwnPropertyNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function devalue(value) {
  const counts = /* @__PURE__ */ new Map();
  let logNum = 0;
  function log(message) {
    if (logNum < 100) {
      console.warn(message);
      logNum += 1;
    }
  }
  function walk(thing) {
    if (typeof thing === "function") {
      log(`Cannot stringify a function ${thing.name}`);
      return;
    }
    if (counts.has(thing)) {
      counts.set(thing, counts.get(thing) + 1);
      return;
    }
    counts.set(thing, 1);
    if (!isPrimitive(thing)) {
      const type = getType(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
        case "Date":
        case "RegExp":
          return;
        case "Array":
          thing.forEach(walk);
          break;
        case "Set":
        case "Map":
          Array.from(thing).forEach(walk);
          break;
        default:
          const proto = Object.getPrototypeOf(thing);
          if (proto !== Object.prototype && proto !== null && Object.getOwnPropertyNames(proto).sort().join("\0") !== objectProtoOwnPropertyNames) {
            if (typeof thing.toJSON !== "function") {
              log(`Cannot stringify arbitrary non-POJOs ${thing.constructor.name}`);
            }
          } else if (Object.getOwnPropertySymbols(thing).length > 0) {
            log(`Cannot stringify POJOs with symbolic keys ${Object.getOwnPropertySymbols(thing).map((symbol) => symbol.toString())}`);
          } else {
            Object.keys(thing).forEach((key) => walk(thing[key]));
          }
      }
    }
  }
  walk(value);
  const names = /* @__PURE__ */ new Map();
  Array.from(counts).filter((entry) => entry[1] > 1).sort((a, b) => b[1] - a[1]).forEach((entry, i) => {
    names.set(entry[0], getName(i));
  });
  function stringify(thing) {
    if (names.has(thing)) {
      return names.get(thing);
    }
    if (isPrimitive(thing)) {
      return stringifyPrimitive(thing);
    }
    const type = getType(thing);
    switch (type) {
      case "Number":
      case "String":
      case "Boolean":
        return `Object(${stringify(thing.valueOf())})`;
      case "RegExp":
        return thing.toString();
      case "Date":
        return `new Date(${thing.getTime()})`;
      case "Array":
        const members = thing.map((v, i) => i in thing ? stringify(v) : "");
        const tail = thing.length === 0 || thing.length - 1 in thing ? "" : ",";
        return `[${members.join(",")}${tail}]`;
      case "Set":
      case "Map":
        return `new ${type}([${Array.from(thing).map(stringify).join(",")}])`;
      default:
        if (thing.toJSON) {
          let json = thing.toJSON();
          if (getType(json) === "String") {
            try {
              json = JSON.parse(json);
            } catch (e) {
            }
          }
          return stringify(json);
        }
        if (Object.getPrototypeOf(thing) === null) {
          if (Object.keys(thing).length === 0) {
            return "Object.create(null)";
          }
          return `Object.create(null,{${Object.keys(thing).map((key) => `${safeKey(key)}:{writable:true,enumerable:true,value:${stringify(thing[key])}}`).join(",")}})`;
        }
        return `{${Object.keys(thing).map((key) => `${safeKey(key)}:${stringify(thing[key])}`).join(",")}}`;
    }
  }
  const str = stringify(value);
  if (names.size) {
    const params = [];
    const statements = [];
    const values = [];
    names.forEach((name, thing) => {
      params.push(name);
      if (isPrimitive(thing)) {
        values.push(stringifyPrimitive(thing));
        return;
      }
      const type = getType(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
          values.push(`Object(${stringify(thing.valueOf())})`);
          break;
        case "RegExp":
          values.push(thing.toString());
          break;
        case "Date":
          values.push(`new Date(${thing.getTime()})`);
          break;
        case "Array":
          values.push(`Array(${thing.length})`);
          thing.forEach((v, i) => {
            statements.push(`${name}[${i}]=${stringify(v)}`);
          });
          break;
        case "Set":
          values.push("new Set");
          statements.push(`${name}.${Array.from(thing).map((v) => `add(${stringify(v)})`).join(".")}`);
          break;
        case "Map":
          values.push("new Map");
          statements.push(`${name}.${Array.from(thing).map(([k, v]) => `set(${stringify(k)}, ${stringify(v)})`).join(".")}`);
          break;
        default:
          values.push(Object.getPrototypeOf(thing) === null ? "Object.create(null)" : "{}");
          Object.keys(thing).forEach((key) => {
            statements.push(`${name}${safeProp(key)}=${stringify(thing[key])}`);
          });
      }
    });
    statements.push(`return ${str}`);
    return `(function(${params.join(",")}){${statements.join(";")}}(${values.join(",")}))`;
  } else {
    return str;
  }
}
function getName(num) {
  let name = "";
  do {
    name = chars[num % chars.length] + name;
    num = ~~(num / chars.length) - 1;
  } while (num >= 0);
  return reserved.test(name) ? `${name}0` : name;
}
function isPrimitive(thing) {
  return Object(thing) !== thing;
}
function stringifyPrimitive(thing) {
  if (typeof thing === "string") {
    return stringifyString(thing);
  }
  if (thing === void 0) {
    return "void 0";
  }
  if (thing === 0 && 1 / thing < 0) {
    return "-0";
  }
  const str = String(thing);
  if (typeof thing === "number") {
    return str.replace(/^(-)?0\./, "$1.");
  }
  return str;
}
function getType(thing) {
  return Object.prototype.toString.call(thing).slice(8, -1);
}
function escapeUnsafeChar(c) {
  return escaped[c] || c;
}
function escapeUnsafeChars(str) {
  return str.replace(unsafeChars, escapeUnsafeChar);
}
function safeKey(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? key : escapeUnsafeChars(JSON.stringify(key));
}
function safeProp(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? `.${key}` : `[${escapeUnsafeChars(JSON.stringify(key))}]`;
}
function stringifyString(str) {
  let result = '"';
  for (let i = 0; i < str.length; i += 1) {
    const char = str.charAt(i);
    const code = char.charCodeAt(0);
    if (char === '"') {
      result += '\\"';
    } else if (char in escaped) {
      result += escaped[char];
    } else if (code >= 55296 && code <= 57343) {
      const next = str.charCodeAt(i + 1);
      if (code <= 56319 && (next >= 56320 && next <= 57343)) {
        result += char + str[++i];
      } else {
        result += `\\u${code.toString(16).toUpperCase()}`;
      }
    } else {
      result += char;
    }
  }
  result += '"';
  return result;
}

const SiteConfigPriority = {
  nitro: -4,
  runtime: 0
};

function normalizeSiteConfig(config) {
  if (typeof config.indexable !== "undefined")
    config.indexable = String(config.indexable) !== "false";
  if (typeof config.trailingSlash !== "undefined" && !config.trailingSlash)
    config.trailingSlash = String(config.trailingSlash) !== "false";
  if (config.url && !hasProtocol(String(config.url), { acceptRelative: true, strict: false }))
    config.url = withHttps(String(config.url));
  const keys = Object.keys(config).sort((a, b) => a.localeCompare(b));
  const newConfig = {};
  for (const k of keys)
    newConfig[k] = config[k];
  return newConfig;
}
function createSiteConfigStack(options) {
  const debug = options?.debug || false;
  const stack = [];
  function push(input) {
    if (!input || typeof input !== "object" || Object.keys(input).length === 0) {
      return () => {
      };
    }
    if (!input._context && debug) {
      let lastFunctionName = new Error("tmp").stack?.split("\n")[2]?.split(" ")[5];
      if (lastFunctionName?.includes("/"))
        lastFunctionName = "anonymous";
      input._context = lastFunctionName;
    }
    const entry = {};
    for (const k in input) {
      const val = input[k];
      if (typeof val !== "undefined" && val !== "")
        entry[k] = val;
    }
    if (Object.keys(entry).filter((k) => !k.startsWith("_")).length === 0) {
      return () => {
      };
    }
    stack.push(entry);
    return () => {
      const idx = stack.indexOf(entry);
      if (idx !== -1)
        stack.splice(idx, 1);
    };
  }
  function get(options2) {
    const siteConfig = {};
    if (options2?.debug)
      siteConfig._context = {};
    siteConfig._priority = {};
    for (const o in stack.sort((a, b) => (a._priority || 0) - (b._priority || 0))) {
      for (const k in stack[o]) {
        const key = k;
        const val = options2?.resolveRefs ? toValue(stack[o][k]) : stack[o][k];
        if (!k.startsWith("_") && typeof val !== "undefined" && val !== "") {
          siteConfig[k] = val;
          if (typeof stack[o]._priority !== "undefined" && stack[o]._priority !== -1) {
            siteConfig._priority[key] = stack[o]._priority;
          }
          if (options2?.debug)
            siteConfig._context[key] = stack[o]._context?.[key] || stack[o]._context || "anonymous";
        }
      }
    }
    return options2?.skipNormalize ? siteConfig : normalizeSiteConfig(siteConfig);
  }
  return {
    stack,
    push,
    get
  };
}

const NUXT_SITE_ENV_RE = /^NUXT_(PUBLIC_)?SITE_/;
function envSiteConfig(env = {}) {
  return Object.fromEntries(Object.entries(env).filter(([k]) => k.startsWith("NUXT_SITE_") || k.startsWith("NUXT_PUBLIC_SITE_")).map(([k, v]) => [
    k.replace(NUXT_SITE_ENV_RE, "").split("_").map((s, i) => i === 0 ? s.toLowerCase() : s[0]?.toUpperCase() + s.slice(1).toLowerCase()).join(""),
    v
  ]));
}

function getSiteConfig(e, _options) {
  e.context.siteConfig = e.context.siteConfig || createSiteConfigStack();
  const options = defu(_options, useRuntimeConfig(e)["nuxt-site-config"], { debug: false });
  return e.context.siteConfig.get(options);
}

const _5rkwLi2ZYodkVjJTuO0wpNNn1HkFrCf5uDamHHL2Vs = defineNitroPlugin(async (nitroApp) => {
  nitroApp.hooks.hook("render:html", async (ctx, { event }) => {
    const routeOptions = getRouteRules$1(event);
    const isIsland = process.env.NUXT_COMPONENT_ISLANDS && event.path.startsWith("/__nuxt_island");
    event.path;
    const noSSR = !!process.env.NUXT_NO_SSR || event.context.nuxt?.noSSR || routeOptions.ssr === false && !isIsland || (false);
    if (noSSR) {
      const siteConfig = Object.fromEntries(
        Object.entries(getSiteConfig(event)).map(([k, v]) => [k, toValue(v)])
      );
      ctx.body.push(`<script>window.__NUXT_SITE_CONFIG__=${devalue(siteConfig)}<\/script>`);
    }
  });
});

const KNOWN_SEARCH_BOTS = [
  {
    pattern: "googlebot",
    name: "googlebot",
    secondaryPatterns: ["google.com/bot.html"]
  },
  {
    pattern: "bingbot",
    name: "bingbot",
    secondaryPatterns: ["msnbot"]
  },
  {
    pattern: "yandexbot",
    name: "yandexbot"
  },
  {
    pattern: "baiduspider",
    name: "baiduspider",
    secondaryPatterns: ["baidu.com"]
  },
  {
    pattern: "duckduckbot",
    name: "duckduckbot",
    secondaryPatterns: ["duckduckgo.com"]
  },
  {
    pattern: "slurp",
    name: "yahoo"
  },
  {
    pattern: "applebot",
    name: "applebot",
    secondaryPatterns: ["apple.com/go/applebot"]
  }
];
const SOCIAL_BOTS = [
  {
    pattern: "twitterbot",
    name: "twitter",
    secondaryPatterns: ["twitter"]
  },
  {
    pattern: "facebookexternalhit",
    name: "facebook",
    secondaryPatterns: ["facebook.com"]
  },
  {
    pattern: "linkedinbot",
    name: "linkedin",
    secondaryPatterns: ["linkedin"]
  },
  {
    pattern: "pinterestbot",
    name: "pinterest",
    secondaryPatterns: ["pinterest"]
  },
  {
    pattern: "discordbot",
    name: "discord",
    secondaryPatterns: ["discordapp"]
  }
];
const SEO_BOTS = [
  {
    pattern: "mj12bot",
    name: "majestic12",
    secondaryPatterns: ["majestic12.co.uk/bot"]
  },
  {
    pattern: "ahrefsbot",
    name: "ahrefs",
    secondaryPatterns: ["ahrefs.com"]
  },
  {
    pattern: "semrushbot",
    name: "semrush",
    secondaryPatterns: ["semrush.com/bot"]
  },
  {
    pattern: "screaming frog",
    name: "screaming-frog",
    secondaryPatterns: ["screamingfrog.co.uk"]
  },
  {
    pattern: "rogerbot",
    name: "moz"
  }
];
const AI_BOTS = [
  {
    pattern: "anthropic",
    name: "anthropic"
  },
  {
    pattern: "claude",
    name: "claude"
  },
  {
    pattern: "gptbot",
    name: "gpt",
    secondaryPatterns: ["openai.com"]
  },
  {
    pattern: "google-extended",
    name: "google-extended"
  },
  {
    pattern: "applebot-extended",
    name: "applebot-extended"
  },
  {
    pattern: "bytespider",
    name: "bytespider"
  },
  {
    pattern: "diffbot",
    name: "diffbot"
  },
  {
    pattern: "googlebot-news",
    name: "google-news"
  },
  {
    pattern: "cohere",
    name: "cohere",
    secondaryPatterns: ["cohere.com"]
  },
  {
    pattern: "ccbot",
    name: "commoncrawl",
    secondaryPatterns: ["commoncrawl.org"]
  },
  {
    pattern: "perplexitybot",
    name: "perplexity",
    secondaryPatterns: ["perplexity.ai"]
  }
];
const HTTP_TOOL_BOTS = [
  {
    pattern: "python-requests",
    name: "requests",
    secondaryPatterns: ["python"]
  },
  {
    pattern: "wget",
    name: "wget"
  },
  {
    pattern: "curl",
    name: "curl",
    secondaryPatterns: ["curl"]
  }
];
const SECURITY_SCANNING_BOTS = [
  {
    pattern: "zgrab",
    name: "zgrab"
  },
  {
    pattern: "masscan",
    name: "masscan"
  },
  {
    pattern: "nmap",
    name: "nmap",
    secondaryPatterns: ["insecure.org"]
  },
  {
    pattern: "nikto",
    name: "nikto"
  },
  {
    pattern: "wpscan",
    name: "wpscan"
  }
];
const SCRAPING_BOTS = [
  {
    pattern: "scrapy",
    name: "scrapy",
    secondaryPatterns: ["scrapy.org"]
  }
];
const AUTOMATION_BOTS = [
  {
    pattern: "phantomjs",
    name: "phantomjs"
  },
  {
    pattern: "headless",
    name: "headless-browser"
  },
  {
    pattern: "playwright",
    name: "playwright"
  },
  {
    pattern: "selenium",
    name: "selenium",
    secondaryPatterns: ["webdriver"]
  },
  {
    pattern: "puppeteer",
    name: "puppeteer",
    secondaryPatterns: ["headless"]
  }
];
const GENERIC_BOTS = [
  {
    pattern: "bot",
    name: "generic-bot"
  },
  {
    pattern: "spider",
    name: "generic-spider"
  },
  {
    pattern: "crawler",
    name: "generic-crawler"
  },
  {
    pattern: "scraper",
    name: "generic-scraper"
  }
];
const BOT_MAP = [
  {
    type: "search-engine",
    bots: KNOWN_SEARCH_BOTS,
    trusted: true
  },
  {
    type: "social",
    bots: SOCIAL_BOTS,
    trusted: true
  },
  {
    type: "seo",
    bots: SEO_BOTS,
    trusted: true
  },
  {
    type: "ai",
    bots: AI_BOTS,
    trusted: true
  },
  {
    type: "generic",
    bots: GENERIC_BOTS,
    trusted: false
  },
  {
    type: "automation",
    bots: AUTOMATION_BOTS,
    trusted: false
  },
  {
    type: "http-tool",
    bots: HTTP_TOOL_BOTS,
    trusted: false
  },
  {
    type: "security-scanner",
    bots: SECURITY_SCANNING_BOTS,
    trusted: false
  },
  {
    type: "scraping",
    bots: SCRAPING_BOTS,
    trusted: false
  }
];

const ROBOT_DIRECTIVE_VALUES = {
  // Standard directives
  enabled: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  disabled: "noindex, nofollow",
  index: "index",
  noindex: "noindex",
  follow: "follow",
  nofollow: "nofollow",
  none: "none",
  all: "all",
  // Non-standard directives (not part of official robots spec)
  noai: "noai",
  noimageai: "noimageai"
};
function formatMaxImagePreview(value) {
  return `max-image-preview:${value}`;
}
function formatMaxSnippet(value) {
  return `max-snippet:${value}`;
}
function formatMaxVideoPreview(value) {
  return `max-video-preview:${value}`;
}
function matches(pattern, path) {
  const pathLength = path.length;
  const patternLength = pattern.length;
  const matchingLengths = Array.from({ length: pathLength + 1 }).fill(0);
  let numMatchingLengths = 1;
  let p = 0;
  while (p < patternLength) {
    if (pattern[p] === "$" && p + 1 === patternLength) {
      return matchingLengths[numMatchingLengths - 1] === pathLength;
    }
    if (pattern[p] === "*") {
      numMatchingLengths = pathLength - matchingLengths[0] + 1;
      for (let i = 1; i < numMatchingLengths; i++) {
        matchingLengths[i] = matchingLengths[i - 1] + 1;
      }
    } else {
      let numMatches = 0;
      for (let i = 0; i < numMatchingLengths; i++) {
        const matchLength = matchingLengths[i];
        if (matchLength < pathLength && path[matchLength] === pattern[p]) {
          matchingLengths[numMatches++] = matchLength + 1;
        }
      }
      if (numMatches === 0) {
        return false;
      }
      numMatchingLengths = numMatches;
    }
    p++;
  }
  return true;
}
function matchPathToRule(path, _rules) {
  let matchedRule = null;
  const rules = _rules.filter(Boolean);
  const rulesLength = rules.length;
  let i = 0;
  while (i < rulesLength) {
    const rule = rules[i];
    if (!rule || !matches(rule.pattern, path)) {
      i++;
      continue;
    }
    if (!matchedRule || rule.pattern.length > matchedRule.pattern.length) {
      matchedRule = rule;
    } else if (rule.pattern.length === matchedRule.pattern.length && rule.allow && !matchedRule.allow) {
      matchedRule = rule;
    }
    i++;
  }
  return matchedRule;
}
function asArray(v) {
  return typeof v === "undefined" ? [] : Array.isArray(v) ? v : [v];
}
function contentUsageToString(prefs) {
  return Object.entries(prefs).filter(([_, value]) => value !== void 0).map(([key, value]) => `${key}=${value}`).join(", ");
}
function normalizeContentPreferences(value) {
  if (!value)
    return [];
  if (Array.isArray(value))
    return value.filter((rule) => Boolean(rule));
  if (typeof value === "object" && !Array.isArray(value)) {
    const str = contentUsageToString(value);
    return str ? [str] : [];
  }
  if (typeof value === "string")
    return value ? [value] : [];
  return [];
}
function normalizeGroup(group) {
  if (group._normalized) {
    const resolvedGroup = group;
    const disallow2 = asArray(resolvedGroup.disallow);
    resolvedGroup._indexable = !disallow2.includes("/");
    resolvedGroup._rules = [
      ...resolvedGroup.disallow.filter(Boolean).map((r) => ({ pattern: r, allow: false })),
      ...resolvedGroup.allow.map((r) => ({ pattern: r, allow: true }))
    ];
    return resolvedGroup;
  }
  const disallow = asArray(group.disallow);
  const allow = asArray(group.allow).filter((rule) => Boolean(rule));
  const contentUsage = normalizeContentPreferences(group.contentUsage);
  const contentSignal = normalizeContentPreferences(group.contentSignal);
  return {
    ...group,
    userAgent: group.userAgent ? asArray(group.userAgent) : ["*"],
    disallow,
    allow,
    contentUsage,
    contentSignal,
    _indexable: !disallow.includes("/"),
    _rules: [
      ...disallow.filter(Boolean).map((r) => ({ pattern: r, allow: false })),
      ...allow.map((r) => ({ pattern: r, allow: true }))
    ],
    _normalized: true
  };
}
function createPatternMap() {
  const patternMap = /* @__PURE__ */ new Map();
  for (const def of BOT_MAP) {
    for (const bot of def.bots) {
      const patterns = [bot.pattern, ...bot.secondaryPatterns || []];
      for (const pattern of patterns) {
        patternMap.set(pattern.toLowerCase(), {
          botName: bot.name,
          botCategory: def.type,
          trusted: def.trusted
        });
      }
    }
  }
  return patternMap;
}
function normaliseRobotsRouteRule(config) {
  if (!config)
    return void 0;
  let allow;
  if (typeof config.robots === "boolean")
    allow = config.robots;
  else if (typeof config.robots === "object" && "indexable" in config.robots && typeof config.robots.indexable !== "undefined")
    allow = config.robots.indexable;
  let rule;
  if (typeof config.robots === "object" && config.robots !== null) {
    if ("rule" in config.robots && typeof config.robots.rule !== "undefined") {
      rule = config.robots.rule;
    } else if (!("indexable" in config.robots)) {
      const directives = [];
      for (const [key, value] of Object.entries(config.robots)) {
        if (value === false || value === null || value === void 0)
          continue;
        if (key in ROBOT_DIRECTIVE_VALUES && typeof value === "boolean" && value) {
          directives.push(ROBOT_DIRECTIVE_VALUES[key]);
        } else if (key === "max-image-preview" && typeof value === "string") {
          directives.push(formatMaxImagePreview(value));
        } else if (key === "max-snippet" && typeof value === "number") {
          directives.push(formatMaxSnippet(value));
        } else if (key === "max-video-preview" && typeof value === "number") {
          directives.push(formatMaxVideoPreview(value));
        }
      }
      if (directives.length > 0) {
        rule = directives.join(", ");
      }
    }
  } else if (typeof config.robots === "string") {
    rule = config.robots;
  }
  if (rule && typeof allow === "undefined") {
    const disallowIndicators = ["none", "noindex", "noai", "noimageai"];
    allow = !disallowIndicators.some(
      (indicator) => rule === indicator || rule.split(",").some((part) => part.trim() === indicator)
    );
  }
  if (typeof allow === "undefined" && typeof rule === "undefined")
    return;
  return {
    allow,
    rule
  };
}

function useRuntimeConfigNuxtRobots(event) {
  return useRuntimeConfig(event)["nuxt-robots"];
}

const logger$1 = createConsola({
  defaults: { tag: "@nuxtjs/robots" }
});

async function resolveRobotsTxtContext(e, nitro = useNitroApp()) {
  const { groups, sitemap: sitemaps } = useRuntimeConfigNuxtRobots(e);
  const generateRobotsTxtCtx = {
    event: e,
    context: e ? "robots.txt" : "init",
    errors: [],
    warnings: [],
    ...JSON.parse(JSON.stringify({ groups, sitemaps }))
  };
  await nitro.hooks.callHook("robots:config", generateRobotsTxtCtx);
  generateRobotsTxtCtx.groups = generateRobotsTxtCtx.groups.map(normalizeGroup);
  nitro._robots.ctx = generateRobotsTxtCtx;
  return generateRobotsTxtCtx;
}

const _RS5LORgK1GxVjaBVxIsXsd66ZEjQ50Luved9aBVIv0 = defineNitroPlugin(async (nitroApp) => {
  const { isNuxtContentV2, robotsDisabledValue, botDetection } = useRuntimeConfigNuxtRobots();
  if (botDetection !== false) {
    nitroApp._robotsPatternMap = createPatternMap();
  }
  nitroApp._robots = {};
  await resolveRobotsTxtContext(void 0, nitroApp);
  const nuxtContentUrls = /* @__PURE__ */ new Set();
  if (isNuxtContentV2) {
    let urls;
    try {
      urls = await (await nitroApp.localFetch("/__robots__/nuxt-content.json", {})).json();
    } catch (e) {
      logger$1.error("Failed to read robot rules from content files.", e);
    }
    if (urls && Array.isArray(urls) && urls.length) {
      urls.forEach((url) => nuxtContentUrls.add(withoutTrailingSlash(url)));
    }
  }
  if (nuxtContentUrls.size) {
    nitroApp._robots.nuxtContentUrls = nuxtContentUrls;
  }
});

/*!
  * shared v11.4.16
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
/**
 * Original Utilities
 * written by kazuya kawaguchi
 */
const _create = Object.create;
const create = (obj = null) => _create(obj);
/**
 * Useful Utilities By Evan you
 * Modified by kazuya kawaguchi
 * MIT License
 * https://github.com/vuejs/vue-next/blob/master/packages/shared/src/index.ts
 * https://github.com/vuejs/vue-next/blob/master/packages/shared/src/codeframe.ts
 */
const isArray = Array.isArray;
const isFunction = (val) => typeof val === 'function';
const isString = (val) => typeof val === 'string';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isObject = (val) => val !== null && typeof val === 'object';
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);

const isNotObjectOrIsArray = (val) => !isObject(val) || isArray(val);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function deepCopy(src, des) {
    // src and des should both be objects, and none of them can be a array.
    // des can't be `Object.prototype` either: copying into it would pollute
    // every object
    if (isNotObjectOrIsArray(src) ||
        isNotObjectOrIsArray(des) ||
        des === Object.prototype) {
        throw new Error('Invalid value');
    }
    const stack = [{ src, des }];
    while (stack.length) {
        const { src, des } = stack.pop();
        // using `Object.keys` which skips prototype properties
        Object.keys(src).forEach(key => {
            if (key === '__proto__') {
                return;
            }
            const value = src[key];
            if (isArray(value)) {
                // replace arrays instead of merging them, without retaining source references
                const copied = [];
                copied.length = value.length;
                des[key] = copied;
                stack.push({ src: value, des: copied });
            }
            else if (isObject(value)) {
                if (!isObject(des[key]) || isArray(des[key])) {
                    des[key] = create();
                }
                stack.push({ src: value, des: des[key] });
            }
            else {
                des[key] = value;
            }
        });
    }
}

const __nuxtMock = { runWithContext: async (fn) => await fn() };
function cloneDeep(value) {
  if (value == null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(cloneDeep);
  }
  const out = create(null);
  for (const key of Object.keys(value)) {
    out[key] = cloneDeep(value[key]);
  }
  return out;
}
const merger$1 = createDefu((obj, key, value) => {
  if (key === "messages" || key === "datetimeFormats" || key === "numberFormats") {
    obj[key] ??= create(null);
    deepCopy(value, obj[key]);
    return true;
  }
});
async function loadVueI18nOptions(vueI18nConfigs) {
  const nuxtApp = __nuxtMock;
  let vueI18nOptions = { messages: create(null) };
  for (const configFile of vueI18nConfigs) {
    const resolver = await configFile().then((x) => isModule(x) ? x.default : x);
    const resolved = isFunction(resolver) ? await nuxtApp.runWithContext(() => resolver()) : resolver;
    vueI18nOptions = merger$1(create(null), resolved, vueI18nOptions);
  }
  vueI18nOptions.fallbackLocale ??= false;
  return vueI18nOptions;
}
const isModule = (val) => toTypeString(val) === "[object Module]";
async function getLocaleMessages(locale, loader) {
  const nuxtApp = __nuxtMock;
  try {
    const getter = await nuxtApp.runWithContext(loader.load).then((x) => isModule(x) ? x.default : x);
    return isFunction(getter) ? await nuxtApp.runWithContext(() => getter(locale)) : getter;
  } catch (e) {
    throw new Error(`Failed loading locale (${locale}): ` + e.message, { cause: e });
  }
}
async function getLocaleMessagesMerged(locale, loaders = []) {
  const nuxtApp = __nuxtMock;
  const messages = await Promise.all(
    loaders.map((loader) => nuxtApp.runWithContext(() => getLocaleMessages(locale, loader)))
  );
  const merged = {};
  for (const message of messages) {
    deepCopy(message, merged);
  }
  return merged;
}

const parsed = /* @__PURE__ */ new Map();
function readI18nAsset(key) {
  if (!parsed.has(key)) {
    const promise = useStorage("assets/i18n").getItemRaw(key).then((raw) => {
      if (raw == null) {
        throw new Error(`Missing messages asset '${key}' - the server build may be stale, try rebuilding.`);
      }
      return JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw));
    });
    parsed.set(key, promise);
    promise.catch(() => parsed.delete(key));
  }
  return parsed.get(key);
}

const i18nConfig = {
  langDir: "locales/",
  detectBrowserLanguage: false,
  defaultLocale: "zh-CN",
  strategy: "prefix_except_default",
  locales: [
    {
      code: "zh-CN",
      language: "zh-CN",
      name: "\u7B80\u4F53\u4E2D\u6587",
      file: "zh-CN.json"
    },
    {
      code: "zh-TW",
      language: "zh-TW",
      name: "\u7E41\u9AD4\u4E2D\u6587",
      file: "zh-TW.json"
    },
    {
      code: "en-US",
      language: "en-US",
      name: "English",
      file: "en-US.json"
    },
    {
      code: "vi-VN",
      language: "vi-VN",
      name: "Vi\u1EC7t Nam",
      file: "vi-VN.json"
    }
  ]
};

// @ts-nocheck
const localeCodes =  [
  "zh-CN",
  "zh-TW",
  "en-US",
  "vi-VN"
];
const localeLoaders = {
  "zh-CN": [
    {
      key: "locale_zh_45CN_46json_d62f2b54",
      load: () => readI18nAsset("d62f2b54.json"),
      cache: true
    }
  ],
  "zh-TW": [
    {
      key: "locale_zh_45TW_46json_89e384eb",
      load: () => readI18nAsset("89e384eb.json"),
      cache: true
    }
  ],
  "en-US": [
    {
      key: "locale_en_45US_46json_e460c383",
      load: () => readI18nAsset("e460c383.json"),
      cache: true
    }
  ],
  "vi-VN": [
    {
      key: "locale_vi_45VN_46json_72b2bb74",
      load: () => readI18nAsset("72b2bb74.json"),
      cache: true
    }
  ]
};
const vueI18nConfigs = [
  () => Promise.resolve(i18nConfig)
];
const normalizedLocales = [
  {
    code: "zh-CN",
    language: "zh-CN",
    name: "简体中文",
    domains: [],
    defaultForDomains: []
  },
  {
    code: "zh-TW",
    language: "zh-TW",
    name: "繁體中文",
    domains: [],
    defaultForDomains: []
  },
  {
    code: "en-US",
    language: "en-US",
    name: "English",
    domains: [],
    defaultForDomains: []
  },
  {
    code: "vi-VN",
    language: "vi-VN",
    name: "Việt Nam",
    domains: [],
    defaultForDomains: []
  }
];

const setupVueI18nOptions = async (defaultLocale) => {
  const options = await loadVueI18nOptions(vueI18nConfigs);
  options.locale = defaultLocale || options.locale || "en-US";
  options.defaultLocale = defaultLocale;
  options.fallbackLocale ??= false;
  options.messages ??= {};
  for (const locale of localeCodes) {
    options.messages[locale] ??= {};
  }
  return options;
};

function defineNitroPlugin(def) {
  return def;
}

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const E=globalThis.process?.env||Object.create(null),I=globalThis.process||{env:E},O=void 0!==I&&I.env&&I.env.NODE_ENV||void 0;I.platform||"";!!I.stdout?.isTTY;!!E.DEBUG;"test"===O||!!E.TEST;"production"===O||"production"===E.MODE;const c="dev"===O||"development"===O||"development"===E.MODE,d=(I.versions?.node||"").replace(/^v/,"")||null;Number(d?.split(".")[0])||null;const f=!!I?.versions?.node;!!I?.versions?.nub;const g="Bun"in globalThis,Y="Deno"in globalThis,p="fastly"in globalThis,b="Netlify"in globalThis,m="EdgeRuntime"in globalThis,v="Cloudflare-Workers"===globalThis.navigator?.userAgent,V=[[b,"netlify"],[m,"edge-light"],[v,"workerd"],[p,"fastly"],[Y,"deno"],[g,"bun"],[f,"node"]];const H=function(){const E=V.find(E=>E[0]);if(E)return {name:E[1]}}();H?.name||"";

//#region src/runtime/utils/paths.ts
function baseURL() {
	return useRuntimeConfig().app.baseURL;
}
function buildAssetsDir() {
	return useRuntimeConfig().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
	return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
	const app = useRuntimeConfig().app;
	const publicBase = app.cdnURL || app.baseURL;
	return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

function parseAcceptLanguage(value) {
  return value.split(",").map((tag) => tag.split(";")[0]).filter(
    (tag) => !(tag === "*" || tag === "")
  );
}
function createPathIndexLanguageParser(index = 0) {
  return (path) => {
    const rawPath = typeof path === "string" ? path : path.pathname;
    const normalizedPath = rawPath.split("?")[0];
    const parts = normalizedPath.split("/");
    if (parts[0] === "") {
      parts.shift();
    }
    return parts.length > index ? parts[index] || "" : "";
  };
}

const PROTOCOL_RE = /^https?:\/\//;
const TRAILING_SLASH_RE = /\/$/;
function isLocalhostHost(host) {
  if (!host || host.startsWith("localhost") || host.startsWith("127.") || host.startsWith("0.0.0.0"))
    return true;
  const hostname = host.startsWith("[") ? host.slice(0, host.indexOf("]") + 1) : host;
  return hostname === "[::1]" || hostname === "::1" || hostname === "[::]" || hostname === "::";
}
function extractHostname(host) {
  if (host.startsWith("[")) {
    const close = host.indexOf("]");
    return close !== -1 ? host.slice(0, close + 1) : host;
  }
  const colonCount = host.split(":").length - 1;
  return colonCount === 1 ? host.slice(0, host.indexOf(":")) : host;
}
function splitHostPort(host) {
  if (host.startsWith("[")) {
    const close = host.indexOf("]");
    const hostname = close !== -1 ? host.slice(0, close + 1) : host;
    const port = close !== -1 && host[close + 1] === ":" ? host.slice(close + 2) : "";
    const normalized = hostname === "[::1]" || hostname === "[::]" ? "localhost" : hostname;
    return { host: normalized, port };
  }
  if (host === "0.0.0.0" || host.startsWith("0.0.0.0:")) {
    const i = host.indexOf(":");
    return { host: "localhost", port: i !== -1 ? host.slice(i + 1) : "" };
  }
  const colonCount = host.split(":").length - 1;
  if (colonCount === 1) {
    const i = host.indexOf(":");
    return { host: host.slice(0, i), port: host.slice(i + 1) };
  }
  if (colonCount > 1) {
    const normalized = host === "::1" || host === "::" ? "localhost" : `[${host}]`;
    return { host: normalized, port: "" };
  }
  return { host, port: "" };
}
function getNitroOrigin$1(ctx = {}) {
  const isDev = ctx.isDev ?? c;
  const isPrerender = ctx.isPrerender ?? false;
  let host = "";
  let port = "";
  let protocol = process.env.NITRO_SSL_CERT && process.env.NITRO_SSL_KEY ? "https" : "http";
  if (isDev || isPrerender) {
    const devEnv = process.env.__NUXT_DEV__ || process.env.NUXT_VITE_NODE_OPTIONS;
    if (devEnv) {
      const parsed = JSON.parse(devEnv);
      const origin = parsed.proxy?.url || parsed.baseURL?.replace("/__nuxt_vite_node__", "");
      host = origin.replace(PROTOCOL_RE, "").replace(TRAILING_SLASH_RE, "");
      protocol = origin.startsWith("https") ? "https" : "http";
    }
  }
  if (isDev && isLocalhostHost(host) && ctx.requestHost) {
    const reqHost = extractHostname(ctx.requestHost);
    if (reqHost && !isLocalhostHost(reqHost)) {
      host = ctx.requestHost;
      protocol = ctx.requestProtocol || protocol;
    }
  }
  if (!host && ctx.requestHost) {
    host = ctx.requestHost;
    protocol = ctx.requestProtocol || protocol;
  }
  if (!host) {
    host = process.env.NITRO_HOST || process.env.HOST || "";
    if (isDev)
      port = process.env.NITRO_PORT || process.env.PORT || "3000";
  }
  const split = splitHostPort(host);
  host = split.host;
  if (split.port)
    port = split.port;
  host = process.env.NUXT_SITE_HOST_OVERRIDE || host;
  port = process.env.NUXT_SITE_PORT_OVERRIDE || port;
  if (host.startsWith("http://") || host.startsWith("https://")) {
    protocol = host.startsWith("https://") ? "https" : "http";
    host = host.replace(PROTOCOL_RE, "");
  } else if (!isDev && (!host || !isLocalhostHost(host))) {
    protocol = "https";
  }
  return `${protocol}://${host}${port ? `:${port}` : ""}/`;
}

function getNitroOrigin(e) {
  return getNitroOrigin$1({
    isDev: false,
    isPrerender: false,
    requestHost: e ? getRequestHost$1(e, { xForwardedHost: true }) : void 0,
    requestProtocol: e ? getRequestProtocol(e, { xForwardedProto: true }) : void 0
  });
}

function getSiteIndexable(e) {
  const { env, indexable } = getSiteConfig(e);
  if (typeof indexable !== "undefined")
    return String(indexable) === "true";
  return env === "production";
}

const FILE_EXT_RE = /\.[0-9a-z]+$/i;
function resolveSitePath(pathOrUrl, options) {
  let path = pathOrUrl;
  if (hasProtocol(pathOrUrl, { strict: false, acceptRelative: true })) {
    const parsed = parseURL(pathOrUrl);
    path = parsed.pathname;
  }
  const base = withLeadingSlash(options.base || "/");
  if (base !== "/" && path.startsWith(base)) {
    path = path.slice(base.length);
  }
  let origin = withoutTrailingSlash(options.absolute ? options.siteUrl : "");
  if (base !== "/" && origin.endsWith(base)) {
    origin = origin.slice(0, origin.indexOf(base));
  }
  const baseWithOrigin = options.withBase ? withBase(base, origin || "/") : origin;
  const resolvedUrl = withBase(path, baseWithOrigin);
  return path === "/" && !options.withBase ? withTrailingSlash(resolvedUrl) : fixSlashes(options.trailingSlash, resolvedUrl);
}
const fileExtensions = [
  // Images
  "jpg",
  "jpeg",
  "png",
  "gif",
  "bmp",
  "webp",
  "svg",
  "ico",
  // Documents
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "txt",
  "md",
  "markdown",
  // Archives
  "zip",
  "rar",
  "7z",
  "tar",
  "gz",
  // Audio
  "mp3",
  "wav",
  "flac",
  "ogg",
  "opus",
  "m4a",
  "aac",
  "midi",
  "mid",
  // Video
  "mp4",
  "avi",
  "mkv",
  "mov",
  "wmv",
  "flv",
  "webm",
  // Web
  "html",
  "css",
  "js",
  "json",
  "xml",
  "tsx",
  "jsx",
  "ts",
  "vue",
  "svelte",
  "xsl",
  "rss",
  "atom",
  // Programming
  "php",
  "py",
  "rb",
  "java",
  "c",
  "cpp",
  "h",
  "go",
  // Data formats
  "csv",
  "tsv",
  "sql",
  "yaml",
  "yml",
  // Fonts
  "woff",
  "woff2",
  "ttf",
  "otf",
  "eot",
  // Executables/Binaries
  "exe",
  "msi",
  "apk",
  "ipa",
  "dmg",
  "iso",
  "bin",
  // Scripts/Config
  "bat",
  "cmd",
  "sh",
  "env",
  "htaccess",
  "conf",
  "toml",
  "ini",
  // Package formats
  "deb",
  "rpm",
  "jar",
  "war",
  // E-books
  "epub",
  "mobi",
  // Common temporary/backup files
  "log",
  "tmp",
  "bak",
  "old",
  "sav"
];
function isPathFile(path) {
  const lastSegment = path.split("/").pop();
  const ext = (lastSegment || path).match(FILE_EXT_RE)?.[0];
  return !!(ext && fileExtensions.includes(ext.replace(".", "")));
}
function fixSlashes(trailingSlash, pathOrUrl) {
  const $url = parseURL(pathOrUrl);
  if (isPathFile($url.pathname))
    return pathOrUrl;
  const fixedPath = trailingSlash ? withTrailingSlash($url.pathname) : withoutTrailingSlash($url.pathname);
  return `${$url.protocol ? `${$url.protocol}//` : ""}${$url.host || ""}${fixedPath}${$url.search || ""}${$url.hash || ""}`;
}

function createSitePathResolver(e, options = {}) {
  const siteConfig = getSiteConfig(e);
  const nitroOrigin = getNitroOrigin(e);
  const nuxtBase = useRuntimeConfig(e).app.baseURL || "/";
  return (path) => {
    return resolveSitePath(path, {
      ...options,
      siteUrl: options.canonical !== false || false ? siteConfig.url : nitroOrigin,
      trailingSlash: siteConfig.trailingSlash,
      base: nuxtBase
    });
  };
}

function withoutQuery$1(path) {
  return String(path.split("?")[0]);
}
function createNitroRouteRuleMatcher$1(e) {
  const { nitro, app } = useRuntimeConfig(e);
  const _routeRulesMatcher = toRouteMatcher(
    createRouter$1({
      routes: Object.fromEntries(
        Object.entries(nitro?.routeRules || {}).map(([path, rules]) => [withoutTrailingSlash(path), rules])
      )
    })
  );
  return (path) => {
    return defu({}, ..._routeRulesMatcher.matchAll(
      withoutBase(withoutTrailingSlash(withoutQuery$1(path)), app.baseURL)
    ).reverse());
  };
}

function getSiteRobotConfig(e) {
  const query = getQuery(e);
  const hints = [];
  const { groups, debug } = useRuntimeConfigNuxtRobots(e);
  let indexable = getSiteIndexable(e);
  const queryIndexableEnabled = String(query.mockProductionEnv) === "true" || query.mockProductionEnv === "";
  if (debug || false) {
    const { _context } = getSiteConfig(e, { debug: debug || false });
    if (queryIndexableEnabled) {
      indexable = true;
      hints.push("You are mocking a production enviroment with ?mockProductionEnv query.");
    } else if (!indexable && _context.indexable === "nuxt-robots:config") {
      hints.push("You are blocking indexing with your Nuxt Robots config.");
    } else if (!queryIndexableEnabled && !_context.indexable) {
      hints.push(`Indexing is blocked in development. You can mock a production environment with ?mockProductionEnv query.`);
    } else if (!indexable && !queryIndexableEnabled) {
      hints.push(`Indexing is blocked by site config set by ${_context.indexable}.`);
    } else if (indexable && !queryIndexableEnabled) {
      hints.push(`Indexing is enabled from ${_context.indexable}.`);
    }
  }
  if (groups.some((g) => g.userAgent.includes("*") && g.disallow.includes("/"))) {
    indexable = false;
    hints.push("You are blocking all user agents with a wildcard `Disallow /`.");
  } else if (groups.some((g) => g.disallow.includes("/"))) {
    hints.push("You are blocking specific user agents with `Disallow /`.");
  }
  return { indexable, hints };
}

function getPathRobotConfig(e, options) {
  const runtimeConfig = useRuntimeConfig(e);
  const { robotsDisabledValue, robotsEnabledValue, isNuxtContentV2 } = useRuntimeConfigNuxtRobots(e);
  if (!options?.skipSiteIndexable) {
    if (!getSiteRobotConfig(e).indexable) {
      return {
        rule: robotsDisabledValue,
        indexable: false,
        debug: {
          source: "Site Config"
        }
      };
    }
  }
  const path = options?.path || e.path;
  let userAgent = options?.userAgent;
  if (!userAgent) {
    try {
      userAgent = getRequestHeader(e, "User-Agent");
    } catch {
    }
  }
  const nitroApp = useNitroApp();
  const groups = [
    // run explicit user agent matching first
    ...nitroApp._robots.ctx.groups.filter((g) => {
      if (userAgent) {
        return g.userAgent.some((ua) => ua.toLowerCase().includes(userAgent.toLowerCase()));
      }
      return false;
    }),
    // run wildcard matches second
    ...nitroApp._robots.ctx.groups.filter((g) => g.userAgent.includes("*"))
  ];
  for (const group of groups) {
    if (!options?.skipSiteIndexable && group._indexable === false) {
      return {
        indexable: false,
        rule: robotsDisabledValue,
        debug: {
          source: "/robots.txt",
          line: JSON.stringify(group)
        }
      };
    }
    const rules = options?.skipSiteIndexable ? (group._rules || []).filter((r) => r.pattern !== "/") : group._rules || [];
    const robotsTxtRule = matchPathToRule(path, rules);
    if (robotsTxtRule) {
      if (!robotsTxtRule.allow) {
        return {
          indexable: false,
          rule: robotsDisabledValue,
          debug: {
            source: "/robots.txt",
            line: `Disallow: ${robotsTxtRule.pattern}`
          }
        };
      }
      break;
    }
  }
  if (isNuxtContentV2 && nitroApp._robots?.nuxtContentUrls?.has(withoutTrailingSlash(path))) {
    return {
      indexable: false,
      rule: robotsDisabledValue,
      debug: {
        source: "Nuxt Content"
      }
    };
  }
  const { pageMetaRobots } = useRuntimeConfigNuxtRobots(e);
  const pageMetaRule = pageMetaRobots?.[withoutTrailingSlash(path)];
  if (typeof pageMetaRule !== "undefined") {
    const normalised = normaliseRobotsRouteRule({ robots: pageMetaRule });
    if (normalised && (typeof normalised.allow !== "undefined" || typeof normalised.rule !== "undefined")) {
      return {
        indexable: normalised.allow ?? false,
        rule: normalised.rule || (normalised.allow ? robotsEnabledValue : robotsDisabledValue),
        debug: {
          source: "Page Meta"
        }
      };
    }
  }
  nitroApp._robotsRuleMatcher = nitroApp._robotsRuleMatcher || createNitroRouteRuleMatcher$1(e);
  let robotRouteRules = nitroApp._robotsRuleMatcher(path);
  let routeRulesPath = path;
  const i18nConfig = runtimeConfig.public?.i18n;
  if (i18nConfig?.locales && typeof robotRouteRules.robots === "undefined") {
    const { locales } = i18nConfig;
    const locale = locales.find((l) => routeRulesPath.startsWith(`/${l.code}`));
    if (locale) {
      routeRulesPath = routeRulesPath.replace(`/${locale.code}`, "");
      robotRouteRules = nitroApp._robotsRuleMatcher(routeRulesPath);
    }
  }
  const routeRules = normaliseRobotsRouteRule(robotRouteRules);
  if (routeRules && (typeof routeRules.allow !== "undefined" || typeof routeRules.rule !== "undefined")) {
    return {
      indexable: routeRules.allow ?? false,
      rule: routeRules.rule || (routeRules.allow ? robotsEnabledValue : robotsDisabledValue),
      debug: {
        source: "Route Rules"
      }
    };
  }
  return {
    indexable: true,
    rule: robotsEnabledValue
  };
}

function useRuntimeI18n(nuxtApp, event) {
  {
    const getRuntimeConfig = useRuntimeConfig;
    return getRuntimeConfig(event).public.i18n;
  }
}
function useI18nDetection(nuxtApp) {
  const detectBrowserLanguage = useRuntimeI18n().detectBrowserLanguage;
  const detect = detectBrowserLanguage || {};
  return {
    ...detect,
    enabled: !!detectBrowserLanguage,
    cookieKey: detect.cookieKey || "i18n_redirected"
  };
}
function resolveRootRedirect(config) {
  if (!config) {
    return void 0;
  }
  return {
    path: "/" + (isString(config) ? config : config.path).replace(/^\//, ""),
    code: !isString(config) && config.statusCode || 302
  };
}

const normalizeDomain = (domain = "") => domain.replace(/^https?:\/\//i, "").toLowerCase();
function isLocaleOnHost(locale, host) {
  return !!locale?.domains.some((x) => normalizeDomain(x) === host);
}
function resolveLocaleReach(locales, host, locale) {
  const target = locales.find((l) => l.code === locale);
  if (!target?.domains.length || isLocaleOnHost(target, host)) {
    return "here";
  }
  return locales.some((l) => isLocaleOnHost(l, host)) ? "other-domain" : "off-host";
}
function isLocaleServedOnHost(locales, host, locale) {
  return resolveLocaleReach(locales, host, locale) !== "other-domain";
}
function matchDomainLocale(locales, host, pathLocale) {
  const matches = locales.filter((locale) => isLocaleOnHost(locale, host));
  return (
    // match by current path locale
    (matches.find((l) => l.code === pathLocale) || matches.find((l) => l.defaultForDomains.some((domain) => normalizeDomain(domain) === host)) || matches[0])?.code
  );
}
function cookieSpansDomains(locales, cookieDomain) {
  const scope = cookieDomain.replace(/^\./, "").replace(/:\d+$/, "").toLowerCase();
  return locales.every(
    (l) => l.domains.concat(l.domain || []).every((domain) => {
      const host = normalizeDomain(domain).replace(/:\d+$/, "");
      return host === scope || host.endsWith("." + scope);
    })
  );
}
function withRuntimeDomain(locale, domainLocales) {
  if (typeof locale === "string") {
    return locale;
  }
  const properties = locale;
  const domain = domainLocales[properties.code]?.domain;
  if (!domain || domain === properties.domain) {
    return locale;
  }
  return {
    ...properties,
    domain,
    domains: [domain],
    defaultForDomains: properties.defaultForDomains.length ? [domain] : []
  };
}

function createLocaleConfigs(fallbackLocale) {
  const localeConfigs = {};
  for (const locale of localeCodes) {
    const fallbacks = getFallbackLocaleCodes(fallbackLocale, [locale]);
    const cacheable = isLocaleWithFallbacksCacheable(locale, fallbacks);
    localeConfigs[locale] = { fallbacks, cacheable };
  }
  return localeConfigs;
}
function getFallbackLocaleCodes(fallback, locales) {
  if (fallback === false) {
    return [];
  }
  if (isArray(fallback)) {
    return fallback;
  }
  let fallbackLocales = [];
  if (isString(fallback)) {
    if (locales.every((locale) => locale !== fallback)) {
      fallbackLocales.push(fallback);
    }
    return fallbackLocales;
  }
  const targets = [...locales, "default"];
  for (const locale of targets) {
    if (locale in fallback == false) {
      continue;
    }
    fallbackLocales = [...fallbackLocales, ...fallback[locale].filter(Boolean)];
  }
  return fallbackLocales;
}
function isLocaleCacheable(locale) {
  return localeLoaders[locale] != null && localeLoaders[locale].every((loader) => loader.cache !== false);
}
function isLocaleWithFallbacksCacheable(locale, fallbackLocales) {
  return isLocaleCacheable(locale) && fallbackLocales.every((fallbackLocale) => isLocaleCacheable(fallbackLocale));
}
function getDefaultLocaleForDomain(host, locales = normalizedLocales) {
  return locales.find((l) => l.defaultForDomains.some((domain) => normalizeDomain(domain) === host))?.code;
}
function resolveDefaultLocale(host, defaultLocale, locales = normalizedLocales) {
  const resolved = getDefaultLocaleForDomain(host, locales) || defaultLocale;
  if (resolved) {
    return resolved;
  }
  return (locales.some((l) => l.domains.length) ? locales[0]?.code : "") || "";
}
const isSupportedLocale = (locale) => localeCodes.includes(locale || "");

const storage = prefixStorage(useStorage(), "i18n");
function deepFreeze(value) {
  if (value == null || typeof value !== "object" || Object.isFrozen(value)) {
    return value;
  }
  for (const key of Object.keys(value)) {
    deepFreeze(value[key]);
  }
  return Object.freeze(value);
}
function cachedFunctionI18n(fn, opts) {
  opts = { maxAge: 1, ...opts };
  const pending = {};
  async function get(key, resolver) {
    const isPending = pending[key];
    if (!isPending) {
      pending[key] = Promise.resolve(resolver());
    }
    try {
      return await pending[key];
    } finally {
      delete pending[key];
    }
  }
  return async (...args) => {
    const key = [opts.name, opts.getKey(...args)].join(":").replace(/:\/$/, ":index");
    const maxAge = opts.maxAge ?? 1;
    const isCacheable = !opts.shouldBypassCache(...args) && maxAge >= 0;
    const cache = isCacheable && await storage.getItemRaw(key);
    if (!cache || cache.ttl < Date.now()) {
      pending[key] = Promise.resolve(fn(...args));
      const value = await get(key, () => fn(...args));
      if (isCacheable) {
        deepFreeze(value);
        await storage.setItemRaw(key, { ttl: Date.now() + maxAge * 1e3, value, mtime: Date.now() });
      }
      return value;
    }
    return cache.value;
  };
}

const _getMessages = async (locale) => {
  return { [locale]: await getLocaleMessagesMerged(locale, localeLoaders[locale]) };
};
const _getMessagesCached = cachedFunctionI18n(_getMessages, {
  name: "messages",
  maxAge: 60 * 60 * 24,
  getKey: (locale) => locale,
  shouldBypassCache: (locale) => !isLocaleCacheable(locale)
});
const getMessages = _getMessagesCached;
function appContextHint(e) {
  if (!/ is not defined|Nuxt instance unavailable/.test(e.message)) {
    return "";
  }
  return ". Locale loaders run outside the Nuxt app when the server produces messages, so Nuxt app composables (`useNuxtApp`, `useState`, `useCookie`, ...) are unavailable - call them in the locale file itself to have the build keep that locale in the app instead.";
}
const _getMergedMessages = async (locale, fallbackLocales) => {
  try {
    if (fallbackLocales.length === 0) {
      return await getMessages(locale) ?? {};
    }
    const merged = {};
    const messages = await Promise.all(fallbackLocales.map(getMessages));
    for (const message of messages) {
      deepCopy(message, merged);
    }
    deepCopy(await getMessages(locale), merged);
    return merged;
  } catch (e) {
    throw new Error("Failed to merge messages: " + e.message + appContextHint(e), { cause: e });
  }
};
const getMergedMessages = cachedFunctionI18n(_getMergedMessages, {
  name: "merged-single",
  maxAge: 60 * 60 * 24,
  getKey: (locale, fallbackLocales) => `${locale}-[${[...new Set(fallbackLocales)].sort().join("-")}]`,
  shouldBypassCache: (locale, fallbackLocales) => !isLocaleWithFallbacksCacheable(locale, fallbackLocales)
});

function useI18nContext(event) {
  if (event.context.nuxtI18n == null) {
    throw new Error("Nuxt I18n server context has not been set up yet.");
  }
  return event.context.nuxtI18n;
}
function tryUseI18nContext(event) {
  return event.context.nuxtI18n;
}
const getHost = (event) => getRequestURL(event, { xForwardedHost: true }).host;
async function initializeI18nContext(event) {
  const runtimeI18n = useRuntimeI18n(void 0, event);
  const defaultLocale = runtimeI18n.defaultLocale || "";
  const options = await setupVueI18nOptions(resolveDefaultLocale(getHost(event), defaultLocale));
  const localeConfigs = createLocaleConfigs(options.fallbackLocale);
  const ctx = createI18nContext();
  ctx.vueI18nOptions = options;
  ctx.localeConfigs = localeConfigs;
  event.context.nuxtI18n = ctx;
  return ctx;
}
function createI18nContext() {
  return {
    messages: {},
    slp: {},
    localeConfigs: {},
    trackMap: {},
    vueI18nOptions: void 0,
    trackKey(key, locale) {
      this.trackMap[locale] ??= /* @__PURE__ */ new Set();
      this.trackMap[locale].add(key);
    },
    async loadMessages(locale) {
      const messages = await getMergedMessages(locale, this.localeConfigs?.[locale]?.fallbacks ?? []) ?? {};
      return this.vueI18nOptions?.flatJson ? cloneDeep(messages) : messages;
    }
  };
}

const separator = "___";
const createTrailingSlashFormatter = (trailingSlash) => trailingSlash ? withTrailingSlash : withoutTrailingSlash;
function prefixable(currentLocale, defaultLocale, options) {
  return (currentLocale !== defaultLocale || options.strategy === "prefix");
}
const pathLanguageParser = createPathIndexLanguageParser(0);
const getLocaleFromRoutePath = (path) => pathLanguageParser(path);
const getLocaleFromRouteName = (name) => name.split(separator).at(1) ?? "";
function normalizeInput(input) {
  return typeof input !== "object" ? String(input) : String(input?.name || input?.path || "");
}
function getLocaleFromRoute(route) {
  const input = normalizeInput(route);
  if (input[0] === "/") {
    return getLocaleFromRoutePath(input);
  }
  const fromName = getLocaleFromRouteName(input);
  if (fromName) {
    return fromName;
  }
  if (typeof route === "object" && route?.path) {
    return getLocaleFromRoutePath(String(route.path));
  }
  return "";
}

function matchBrowserLocale(locales, browserLocales) {
  const matchedLocales = [];
  for (const [index, browserCode] of browserLocales.entries()) {
    const matchedLocale = locales.find((l) => l.language?.toLowerCase() === browserCode.toLowerCase());
    if (matchedLocale) {
      matchedLocales.push({ code: matchedLocale.code, score: 1 - index / browserLocales.length });
      break;
    }
  }
  for (const [index, browserCode] of browserLocales.entries()) {
    const languageCode = browserCode.split("-")[0].toLowerCase();
    const matchedLocale = locales.find((l) => l.language?.split("-")[0].toLowerCase() === languageCode);
    if (matchedLocale) {
      matchedLocales.push({ code: matchedLocale.code, score: 0.999 - index / browserLocales.length });
      break;
    }
  }
  return matchedLocales;
}
function compareBrowserLocale(a, b) {
  if (a.score === b.score) {
    return b.code.length - a.code.length;
  }
  return b.score - a.score;
}
function findBrowserLocale(locales, browserLocales) {
  const matchedLocales = matchBrowserLocale(
    locales.map((l) => ({ code: l.code, language: l.language || l.code })),
    browserLocales
  );
  return matchedLocales.sort(compareBrowserLocale).at(0)?.code ?? "";
}

const getCookieLocale = (event, cookieName) => (getCookie(event, cookieName)) || void 0;
const getRouteLocale = (event, route) => getLocaleFromRoute(route);
const getHeaderLocale = (event) => findBrowserLocale(normalizedLocales, parseAcceptLanguage(getRequestHeader(event, "accept-language") || ""));
const getRequestHost = (event) => getRequestURL(event, { xForwardedHost: true }).host;
const getRefererHost = (event) => {
  const referer = getRequestHeader(event, "referer");
  try {
    return referer && new URL(referer).host || void 0;
  } catch {
    return void 0;
  }
};
const getDomainLocales = (domainLocales) => normalizedLocales.map((l) => withRuntimeDomain(l, domainLocales));
const useDetectors = (event, config, nuxtApp) => {
  if (!event) {
    throw new Error("H3Event is required for server-side locale detection");
  }
  const runtimeI18n = useRuntimeI18n();
  let host;
  let locales;
  const getHost = () => host ??= getRequestHost(event);
  const getLocales = () => locales ??= getDomainLocales(runtimeI18n.domainLocales);
  return {
    cookie: () => getCookieLocale(event, config.cookieKey),
    header: () => getHeaderLocale(event) ,
    navigator: () => void 0,
    host: (path) => matchDomainLocale(getLocales(), getHost(), getLocaleFromRoutePath(path)),
    route: (path) => getRouteLocale(event, path),
    /** Passes the locale through when the current host serves it, `undefined` otherwise */
    onHost: (locale) => !locale || isLocaleServedOnHost(getLocales(), getHost(), locale) ? locale : void 0,
    /** Whether the visitor arrived from one of the configured domains */
    fromOwnDomain: () => {
      const referer = getRefererHost(event);
      return !!referer && getLocales().some((l) => isLocaleOnHost(l, referer));
    },
    /** Whether a cookie scoped to the configured `cookieDomain` is readable on every domain */
    cookieSpans: () => !!config.cookieDomain && cookieSpansDomains(getLocales(), config.cookieDomain)
  };
};
function createLocaleDetector(config) {
  const { detection} = config;
  const isSupported = config.isSupportedLocale ?? isSupportedLocale;
  function skipDetect(path, pathLocale) {
    if (detection.redirectOn === "root" && path !== "/") {
      return true;
    }
    if (detection.redirectOn === "no prefix" && !detection.alwaysRedirect && isSupported(pathLocale)) {
      return true;
    }
    return false;
  }
  return function detectLocale(detectors, route, initial) {
    const path = isString(route) ? parsePath(route).pathname : route.path;
    const pass = (locale) => locale;
    const onHost = pass;
    function* detect() {
      const detecting = initial && detection.enabled && !skipDetect(path, detectors.route(path));
      if (detecting) {
        const cookie = onHost;
        const browser = onHost;
        yield cookie(detectors.cookie());
        yield browser(detectors.header());
        yield browser(detectors.navigator());
      }
      {
        yield detectors.route(route);
      }
      if (detecting) {
        yield onHost(detection.fallbackLocale);
      }
    }
    for (const detected of detect()) {
      if (detected && isSupported(detected)) {
        return detected;
      }
    }
    return "";
  };
}

// Generated by @nuxtjs/i18n
const localizedPaths = [
  "/about/agreement/:code()",
  "/about/notice/:id()",
  "/academy/video/:typeId()",
  "/academy/videotext/:id()",
  "/market/flash/:id()",
  "/market/news/:id()",
  "/about/anti-fraud",
  "/about/award-shonors",
  "/about/contact",
  "/about/notice",
  "/academy/classroom",
  "/academy/video",
  "/download/app",
  "/download/mt5",
  "/market/calendar",
  "/market/flash",
  "/market/news",
  "/promo/bonus",
  "/promo/cashback",
  "/promo/invite",
  "/promo/rebate",
  "/promo/vip",
  "/academy/:code()/:category()/:id()",
  "/academy/:code()/:category()",
  "/help/:category()",
  "/market/:id()",
  "/about",
  "/academy",
  "/help",
  "/market",
  "/:slug(.*)*",
  "/"
];
const pathToI18nConfig = {};
const i18nPathToPath = {};
const disabledPaths = [];

const emptyRoute = { path: "/", name: "", matched: [], params: {}, meta: {} };
function createPathMatcher(resources, config) {
  const matcher = createRouterMatcher([], {});
  for (const path of [...resources.localizedPaths, ...Object.keys(resources.i18nPathToPath)]) {
    matcher.addRoute({ path, component: () => "", meta: {} });
  }
  const disabledI18nMatcher = createRouterMatcher([], {});
  for (const path of resources.disabledPaths) {
    disabledI18nMatcher.addRoute({ path, component: () => "", meta: {} });
  }
  const formatTrailingSlash = createTrailingSlashFormatter(config.trailingSlash);
  const getI18nPathToI18nPath = (path, locale) => {
    if (!path || !locale) {
      return;
    }
    const plainPath = resources.i18nPathToPath[path] ?? path;
    const i18nConfig = resources.pathToI18nConfig[plainPath];
    if (i18nConfig == null || !(locale in i18nConfig)) {
      return plainPath;
    }
    return i18nConfig[locale] || void 0;
  };
  function isExistingNuxtRoute2(path) {
    if (path === "") {
      return;
    }
    if (path.endsWith("/__nuxt_error")) {
      return;
    }
    if (disabledI18nMatcher.resolve({ path }, emptyRoute).matched.length > 0) {
      return;
    }
    const resolvedMatch = matcher.resolve({ path }, emptyRoute);
    return resolvedMatch.matched.length > 0 ? resolvedMatch : void 0;
  }
  function matchLocalized2(path, locale, defaultLocale) {
    if (path === "") {
      return;
    }
    const parsed = parsePath(path);
    const resolvedMatch = matcher.resolve({ path: parsed.pathname || "/" }, emptyRoute);
    if (resolvedMatch.matched.length === 0) {
      return;
    }
    const alternate = getI18nPathToI18nPath(resolvedMatch.matched[0].path, locale);
    if (!alternate) {
      return;
    }
    const match = matcher.resolve({ params: resolvedMatch.params }, { ...emptyRoute, path: alternate });
    const isPrefixable = prefixable(locale, defaultLocale, config);
    return formatTrailingSlash(withLeadingSlash(joinURL(isPrefixable ? locale : "", match.path)), true);
  }
  return { isExistingNuxtRoute: isExistingNuxtRoute2, matchLocalized: matchLocalized2 };
}
const { isExistingNuxtRoute, matchLocalized } = createPathMatcher(
  { localizedPaths, i18nPathToPath, pathToI18nConfig, disabledPaths },
  { strategy: "prefix_except_default", trailingSlash: false }
);

function createRedirectResolver(config) {
  const { detection, rootRedirect, matchLocalized} = config;
  const isSupported = config.isSupportedLocale ?? isSupportedLocale;
  const detectLocale = createLocaleDetector({ detection, isSupportedLocale: isSupported});
  return function resolveRedirectPath(fullPath, path, pathLocale, defaultLocale, detectors, relocate) {
    let locale = detectLocale(detectors, fullPath, true) || defaultLocale;
    function getLocalizedMatch(locale2) {
      const res = matchLocalized(path || "/", locale2, defaultLocale);
      if (res && res !== fullPath) {
        return res;
      }
    }
    let resolvedPath = void 0;
    let redirectCode = 302;
    const pathname = parsePath(fullPath).pathname;
    if (rootRedirect && pathname === "/") {
      locale = detection.enabled && locale || defaultLocale;
      resolvedPath = isSupported(detectors.route(rootRedirect.path)) && rootRedirect.path || matchLocalized(rootRedirect.path, locale, defaultLocale);
      redirectCode = rootRedirect.code;
    } else if (config.redirectStatusCode) {
      redirectCode = config.redirectStatusCode;
    }
    switch (detection.redirectOn) {
      case "root":
        if (pathname !== "/") {
          break;
        }
      // fallthrough (root has no prefix)
      case "no prefix":
        if (pathLocale) {
          break;
        }
      // fallthrough to resolve
      case "all":
        resolvedPath ??= getLocalizedMatch(locale);
        break;
    }
    return { path: resolvedPath, code: redirectCode, locale };
  };
}

function createRedirectResponse(event, dest, code) {
  event.node.res.setHeader("location", dest);
  event.node.res.statusCode = sanitizeStatusCode(code, event.node.res.statusCode);
  return {
    headers: event.node.res.getHeaders(),
    statusCode: event.node.res.statusCode,
    body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${dest.replace(/"/g, "%22")}"></head></html>`
  };
}
const _y6kOwHX3TXSV84cP8oLsbzyLuv_PCQIEv48EuwCZ0Oo = defineNitroPlugin(async (nitro) => {
  const runtimeI18n = useRuntimeI18n();
  const rootRedirect = resolveRootRedirect(runtimeI18n.rootRedirect);
  runtimeI18n.defaultLocale || "";
  try {
    const cacheStorage = useStorage("cache");
    const cachedKeys = await cacheStorage.getKeys("nitro:handlers:i18n");
    await Promise.all(cachedKeys.map((key) => cacheStorage.removeItem(key)));
  } catch {
  }
  const detection = useI18nDetection();
  const cookieOptions = {
    path: "/",
    domain: detection.cookieDomain || void 0,
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: detection.cookieSecure
  };
  isFunction(runtimeI18n.baseUrl);
  const baseUrlGetter = (event) => {
    return "";
  };
  const resolveRedirectPath = createRedirectResolver({
    detection,
    rootRedirect,
    redirectStatusCode: runtimeI18n.redirectStatusCode,
    matchLocalized});
  nitro.hooks.hook("request", async (event) => {
    await initializeI18nContext(event);
  });
  nitro.hooks.hook("render:before", async (context) => {
    const { event } = context;
    const ctx = useI18nContext(event);
    const url = getRequestURL(event);
    const detector = useDetectors(event, detection);
    const localeSegment = detector.route(event.path);
    const pathLocale = isSupportedLocale(localeSegment) && localeSegment || void 0;
    const { pathname } = parsePath(event.path);
    const path = pathLocale ? pathname.slice(pathLocale.length + 1) || "/" : pathname;
    if (!url.pathname.includes("/_i18n") && !isExistingNuxtRoute(path)) {
      return;
    }
    const resolved = resolveRedirectPath(
      event.path,
      path,
      pathLocale,
      ctx.vueI18nOptions.defaultLocale,
      detector);
    if (resolved.path && (resolved.origin || resolved.path !== pathname)) {
      ctx.detectLocale = resolved.locale;
      detection.useCookie && (!resolved.origin || detection.cookieDomain) && setCookie(event, detection.cookieKey, resolved.locale, cookieOptions);
      context.response = createRedirectResponse(
        event,
        // the resolved path is base-free (matched against base-free routes), re-add `app.baseURL`
        joinURL(
          resolved.origin || baseUrlGetter(),
          useRuntimeConfig(event).app.baseURL,
          resolved.path + url.search
        ),
        resolved.code
      );
      return;
    }
  });
  nitro.hooks.hook("render:html", (htmlContext, { event }) => {
    tryUseI18nContext(event);
  });
});

const _ZiyvB04WXRci8ciT3TtZLbPcTDo38K3cR5rfW7VmZ8 = defineNitroPlugin(async () => {
  console.log("[Plugin] Nitro server starting...");
});

const plugins = [
  route_rules_default,
_5rkwLi2ZYodkVjJTuO0wpNNn1HkFrCf5uDamHHL2Vs,
_RS5LORgK1GxVjaBVxIsXsd66ZEjQ50Luved9aBVIv0,
_y6kOwHX3TXSV84cP8oLsbzyLuv_PCQIEv48EuwCZ0Oo,
_ZiyvB04WXRci8ciT3TtZLbPcTDo38K3cR5rfW7VmZ8
];

const assets = {
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"106c-rn8CCtOO5xHPPMc2E0jXaYj/UR4\"",
    "mtime": "2026-12-14T09:29:30.836Z",
    "size": 4204,
    "path": "../public/favicon.ico"
  },
  "/market.proto": {
    "type": "text/plain; charset=utf-8",
    "encoding": null,
    "etag": "\"75c-Y8J68UXrZXQ0oC/gEomEdt8Uxqo\"",
    "mtime": "2026-12-14T09:29:31.376Z",
    "size": 1884,
    "path": "../public/market.proto"
  },
  "/market.proto.br": {
    "type": "text/plain; charset=utf-8",
    "encoding": "br",
    "etag": "\"261-l7V8WrWkeBJ9qrEoqBw961UCdWg\"",
    "mtime": "2026-12-14T09:37:20.523Z",
    "size": 609,
    "path": "../public/market.proto.br"
  },
  "/google0f4d8d20231c3aa2.html": {
    "type": "text/html; charset=utf-8",
    "etag": "\"35-6Wm27pHb6IlCgux3llHf0yZ5ZdE\"",
    "mtime": "2026-12-14T09:29:31.371Z",
    "size": 53,
    "path": "../public/google0f4d8d20231c3aa2.html"
  },
  "/market.proto.gz": {
    "type": "text/plain; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"308-5dzIfOto5iiGlqiEjy8/7Pj+p+Q\"",
    "mtime": "2026-12-14T09:37:20.522Z",
    "size": 776,
    "path": "../public/market.proto.gz"
  },
  "/favicon.png": {
    "type": "image/png",
    "etag": "\"142a2-q2Dx9AJ68yRTYHbmwTxdmVlZ2wI\"",
    "mtime": "2026-12-14T09:29:30.836Z",
    "size": 82594,
    "path": "../public/favicon.png"
  },
  "/svg/abouts41.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"653-JH0p3YkVOCTtVfDEr+s0nIdacmo\"",
    "mtime": "2026-12-14T09:29:31.376Z",
    "size": 1619,
    "path": "../public/svg/abouts41.svg"
  },
  "/svg/abouts42.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"9fe-WTO7jJ4DNIts4K7rRMsTyHmfBz8\"",
    "mtime": "2026-12-14T09:29:31.377Z",
    "size": 2558,
    "path": "../public/svg/abouts42.svg"
  },
  "/svg/abouts41.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"255-IyGcSzv+M+HeyYEDGZNPdVHyiWM\"",
    "mtime": "2026-12-14T09:37:20.549Z",
    "size": 597,
    "path": "../public/svg/abouts41.svg.gz"
  },
  "/svg/abouts41.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"205-zCjrQsZQvnpOOmtZ3LcQJ5fubSk\"",
    "mtime": "2026-12-14T09:37:20.551Z",
    "size": 517,
    "path": "../public/svg/abouts41.svg.br"
  },
  "/svg/abouts42.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"428-JYN4kySo6SWDs0uaI/snrnGxGso\"",
    "mtime": "2026-12-14T09:37:27.492Z",
    "size": 1064,
    "path": "../public/svg/abouts42.svg.br"
  },
  "/svg/abouts43.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2bb-eHjF+6ynOMU06HLgu35vWvprbvg\"",
    "mtime": "2026-12-14T09:37:27.493Z",
    "size": 699,
    "path": "../public/svg/abouts43.svg.br"
  },
  "/svg/abouts42.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"46e-w6jAad9p0NRdjEeS37VhT4nUo10\"",
    "mtime": "2026-12-14T09:37:27.492Z",
    "size": 1134,
    "path": "../public/svg/abouts42.svg.gz"
  },
  "/svg/abouts43.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"644-gT+Hky0BeE6eP7WW76mH39k1/5o\"",
    "mtime": "2026-12-14T09:29:31.377Z",
    "size": 1604,
    "path": "../public/svg/abouts43.svg"
  },
  "/fonts/SourceHanSansCN-ExtraLight.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"4f50ec-UlUaCARm8//21W6+F/2b0257SIE\"",
    "mtime": "2026-12-14T09:37:59.895Z",
    "size": 5198060,
    "path": "../public/fonts/SourceHanSansCN-ExtraLight.otf.br"
  },
  "/fonts/SourceHanSansCN-Medium.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"5e7659-NCQj/q8BK1DammCfsbfT3y+nAys\"",
    "mtime": "2026-12-14T09:38:04.889Z",
    "size": 6190681,
    "path": "../public/fonts/SourceHanSansCN-Medium.otf.br"
  },
  "/fonts/SourceHanSansCN-Normal.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"5c2fd3-xsBuPVyql41SXlLIBHVy6bE1Trw\"",
    "mtime": "2026-12-14T09:38:06.611Z",
    "size": 6041555,
    "path": "../public/fonts/SourceHanSansCN-Normal.otf.br"
  },
  "/fonts/SourceHanSansCN-Light.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"59b741-GrsxONoy7RBR+wBsZqfqYyx/4nc\"",
    "mtime": "2026-12-14T09:38:06.089Z",
    "size": 5879617,
    "path": "../public/fonts/SourceHanSansCN-Light.otf.br"
  },
  "/svg/abouts43.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"306-QDK6EZmF78jReBiDC8Rr6WLJXIY\"",
    "mtime": "2026-12-14T09:37:27.493Z",
    "size": 774,
    "path": "../public/svg/abouts43.svg.gz"
  },
  "/svg/abouts44.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"778-fY/MbwNy5vsYbcEtSpaDdwioiuk\"",
    "mtime": "2026-12-14T09:29:31.377Z",
    "size": 1912,
    "path": "../public/svg/abouts44.svg"
  },
  "/svg/abouts44.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"319-ZgBnLbZKq8OCbej83CJeclWZreg\"",
    "mtime": "2026-12-14T09:37:27.543Z",
    "size": 793,
    "path": "../public/svg/abouts44.svg.br"
  },
  "/svg/abouts44.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"37a-p5j2G7cwwRsEXOJBDVCuxsfk3jA\"",
    "mtime": "2026-12-14T09:37:27.543Z",
    "size": 890,
    "path": "../public/svg/abouts44.svg.gz"
  },
  "/fonts/SourceHanSansCN-Bold.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"61ba54-BE72duwLm3VT7+fSZfI5G8Fi2lY\"",
    "mtime": "2026-12-14T09:38:06.765Z",
    "size": 6404692,
    "path": "../public/fonts/SourceHanSansCN-Bold.otf.br"
  },
  "/fonts/SourceHanSansCN-ExtraLight.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"60e5fd-InGH7N5PG3tEKe0M79SYV25KyKw\"",
    "mtime": "2026-12-14T09:37:53.381Z",
    "size": 6350333,
    "path": "../public/fonts/SourceHanSansCN-ExtraLight.otf.gz"
  },
  "/fonts/SourceHanSansCN-Heavy.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"63b709-IofwahO+C2S7JalLSFtFFTlZpmw\"",
    "mtime": "2026-12-14T09:38:05.595Z",
    "size": 6534921,
    "path": "../public/fonts/SourceHanSansCN-Heavy.otf.br"
  },
  "/svg/abouts45.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"8f7-roQIIG6weYBJVW7Tj5keI6U0km4\"",
    "mtime": "2026-12-14T09:29:31.377Z",
    "size": 2295,
    "path": "../public/svg/abouts45.svg"
  },
  "/fonts/SourceHanSansCN-Light.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"6bdeab-Osxm5UmTTeH7FRZZ11RgpbvVOXw\"",
    "mtime": "2026-12-14T09:37:58.453Z",
    "size": 7069355,
    "path": "../public/fonts/SourceHanSansCN-Light.otf.gz"
  },
  "/fonts/SourceHanSansCN-Normal.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"6daf47-0H0qsy+BcUTaH+haTqqd82x8Fq0\"",
    "mtime": "2026-12-14T09:37:58.590Z",
    "size": 7188295,
    "path": "../public/fonts/SourceHanSansCN-Normal.otf.gz"
  },
  "/fonts/SourceHanSansCN-Medium.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"6f8a75-HDC7XCfnvg6x0Z1tgrvTWdedfHY\"",
    "mtime": "2026-12-14T09:37:58.696Z",
    "size": 7309941,
    "path": "../public/fonts/SourceHanSansCN-Medium.otf.gz"
  },
  "/fonts/SourceHanSansCN-ExtraLight.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"73c98c-hFP+/KJSdOj0QNGcu9oM6QcvGAo\"",
    "mtime": "2026-12-14T09:29:30.961Z",
    "size": 7588236,
    "path": "../public/fonts/SourceHanSansCN-ExtraLight.otf"
  },
  "/fonts/SourceHanSansCN-Bold.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"71ecdb-1eNQ/zSBLIyR3J5DXGAVcoyYE6I\"",
    "mtime": "2026-12-14T09:37:58.754Z",
    "size": 7466203,
    "path": "../public/fonts/SourceHanSansCN-Bold.otf.gz"
  },
  "/fonts/SourceHanSansCN-Heavy.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"73dd1c-Zpo1d4bRqV9TLYbvlg70L1g6soI\"",
    "mtime": "2026-12-14T09:37:58.782Z",
    "size": 7593244,
    "path": "../public/fonts/SourceHanSansCN-Heavy.otf.gz"
  },
  "/fonts/SourceHanSansCN-Regular.otf.br": {
    "type": "font/otf",
    "encoding": "br",
    "etag": "\"5caca9-eiLcc2CrFl1+pmTJiotjOnY/vyo\"",
    "mtime": "2026-12-14T09:38:07.142Z",
    "size": 6073513,
    "path": "../public/fonts/SourceHanSansCN-Regular.otf.br"
  },
  "/svg/abouts45.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"3f4-5Px2pfaUDEjErX2MrtuWcZUmx8s\"",
    "mtime": "2026-12-14T09:37:27.573Z",
    "size": 1012,
    "path": "../public/svg/abouts45.svg.br"
  },
  "/svg/abouts45.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"448-2jK/0su9jBU0sLqSw9LmyQX+ACU\"",
    "mtime": "2026-12-14T09:37:27.573Z",
    "size": 1096,
    "path": "../public/svg/abouts45.svg.gz"
  },
  "/svg/abouts46.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"aa5-iYA/0trbvJkvINVCEAYQ0vbdh0Q\"",
    "mtime": "2026-12-14T09:29:31.378Z",
    "size": 2725,
    "path": "../public/svg/abouts46.svg"
  },
  "/svg/abouts46.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"4da-uTAaBdb7rygjGGOwtxVhYA1RL4Q\"",
    "mtime": "2026-12-14T09:37:27.574Z",
    "size": 1242,
    "path": "../public/svg/abouts46.svg.br"
  },
  "/svg/abouts46.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"542-fMIlHxb0ZFfj/N1W2vPqWqcTwLo\"",
    "mtime": "2026-12-14T09:37:27.573Z",
    "size": 1346,
    "path": "../public/svg/abouts46.svg.gz"
  },
  "/svg/android-btn.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"668-Ed1KX2nqROzFGJbPzoRDIaP+oRU\"",
    "mtime": "2026-12-14T09:37:27.603Z",
    "size": 1640,
    "path": "../public/svg/android-btn.svg.br"
  },
  "/svg/android-btn.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"1149-yjtrZkYSYxPabhP+D8yx4ttvtDE\"",
    "mtime": "2026-12-14T09:29:31.379Z",
    "size": 4425,
    "path": "../public/svg/android-btn.svg"
  },
  "/fonts/SourceHanSansCN-Medium.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"7f8bdc-YF0vK9uEgwOaKRDF4Rx7P7xDAfM\"",
    "mtime": "2026-12-14T09:29:31.193Z",
    "size": 8358876,
    "path": "../public/fonts/SourceHanSansCN-Medium.otf"
  },
  "/fonts/SourceHanSansCN-Light.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"7ed6dc-HB5aDvL9V7BW0k15NlJqT79yxKc\"",
    "mtime": "2026-12-14T09:29:31.103Z",
    "size": 8312540,
    "path": "../public/fonts/SourceHanSansCN-Light.otf"
  },
  "/fonts/SourceHanSansCN-Regular.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"7f549c-caYMBdSz+cZlLqxuWkj3rWibwAY\"",
    "mtime": "2026-12-14T09:29:31.371Z",
    "size": 8344732,
    "path": "../public/fonts/SourceHanSansCN-Regular.otf"
  },
  "/svg/android-btn.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"765-no4hWseGYjtRqNNS4zntkZL1mp8\"",
    "mtime": "2026-12-14T09:37:27.603Z",
    "size": 1893,
    "path": "../public/svg/android-btn.svg.gz"
  },
  "/fonts/SourceHanSansCN-Normal.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"7f3f64-U1K5kfxQ5zyd/UmWUwhQbUXgzdE\"",
    "mtime": "2026-12-14T09:29:31.298Z",
    "size": 8339300,
    "path": "../public/fonts/SourceHanSansCN-Normal.otf"
  },
  "/svg/android.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"c31-JyOx+xNGOYxFQUxWKfLxiV9Uq14\"",
    "mtime": "2026-12-14T09:29:31.380Z",
    "size": 3121,
    "path": "../public/svg/android.svg"
  },
  "/svg/android.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"47f-jUYlnNIlXVZ4sah2ZG9pFaby9bU\"",
    "mtime": "2026-12-14T09:37:27.670Z",
    "size": 1151,
    "path": "../public/svg/android.svg.br"
  },
  "/fonts/SourceHanSansCN-Bold.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"829038-Xtmo3cEOPuQIc4wr+WruY52UozU\"",
    "mtime": "2026-12-14T09:29:30.902Z",
    "size": 8556600,
    "path": "../public/fonts/SourceHanSansCN-Bold.otf"
  },
  "/fonts/SourceHanSansCN-Heavy.otf": {
    "type": "font/otf",
    "encoding": null,
    "etag": "\"8755f4-dBAjysDzeMiUkqAp6NPMoGsupxM\"",
    "mtime": "2026-12-14T09:29:31.036Z",
    "size": 8869364,
    "path": "../public/fonts/SourceHanSansCN-Heavy.otf"
  },
  "/svg/android.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"52d-2epIsLmYxex5Exp8oEjwq/2sUmo\"",
    "mtime": "2026-12-14T09:37:27.670Z",
    "size": 1325,
    "path": "../public/svg/android.svg.gz"
  },
  "/fonts/SourceHanSansCN-Regular.otf.gz": {
    "type": "font/otf",
    "encoding": "gzip",
    "etag": "\"6e4581-KFLQz8Hm96HiTiARdIej7EIuQdU\"",
    "mtime": "2026-12-14T09:37:58.669Z",
    "size": 7226753,
    "path": "../public/fonts/SourceHanSansCN-Regular.otf.gz"
  },
  "/svg/apple-btn.svg": {
    "type": "image/svg+xml",
    "etag": "\"2b7-HbNdpgqckrbBWl2AAW0dC057xjg\"",
    "mtime": "2026-12-14T09:29:31.380Z",
    "size": 695,
    "path": "../public/svg/apple-btn.svg"
  },
  "/svg/apple.svg": {
    "type": "image/svg+xml",
    "etag": "\"34c-UseTaP+sRYXKJZw40CSjj9y4HdY\"",
    "mtime": "2026-12-14T09:29:31.382Z",
    "size": 844,
    "path": "../public/svg/apple.svg"
  },
  "/svg/download.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"603-lCXIu4lx9lUiwci6u5lNuCzwKPc\"",
    "mtime": "2026-12-14T09:29:31.393Z",
    "size": 1539,
    "path": "../public/svg/download.svg"
  },
  "/svg/download.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2af-assZrpBvzUDF/DO5Ff/tHV+gY/I\"",
    "mtime": "2026-12-14T09:37:29.542Z",
    "size": 687,
    "path": "../public/svg/download.svg.br"
  },
  "/svg/download.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"2fa-u811/2COEdyVmKbQ4kLLZ+TppG0\"",
    "mtime": "2026-12-14T09:37:29.542Z",
    "size": 762,
    "path": "../public/svg/download.svg.gz"
  },
  "/svg/en.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"15f37-zA+m2Ka/Z2LbPRfujYXZU/ET7Go\"",
    "mtime": "2026-12-14T09:37:29.572Z",
    "size": 89911,
    "path": "../public/svg/en.svg.br"
  },
  "/svg/en.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"1d630-5gdeozcKYhY0YdCQwS/yhZXXED4\"",
    "mtime": "2026-12-14T09:29:31.394Z",
    "size": 120368,
    "path": "../public/svg/en.svg"
  },
  "/svg/en.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"160dc-y6R4e6La+eTR44DT0E9Nz/zHFBk\"",
    "mtime": "2026-12-14T09:37:29.572Z",
    "size": 90332,
    "path": "../public/svg/en.svg.gz"
  },
  "/svg/eyes.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2d8-ZE+NszeMRlQdlK21Q56rExdQ3G4\"",
    "mtime": "2026-12-14T09:37:29.595Z",
    "size": 728,
    "path": "../public/svg/eyes.svg.br"
  },
  "/svg/eyes.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"6ba-hVqUHiLYa5sxzxrPF86FBrvCvQE\"",
    "mtime": "2026-12-14T09:29:31.395Z",
    "size": 1722,
    "path": "../public/svg/eyes.svg"
  },
  "/svg/eyes.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"313-a5s5HwxPPBrLTaGT7Fh/gjvpSx4\"",
    "mtime": "2026-12-14T09:37:29.595Z",
    "size": 787,
    "path": "../public/svg/eyes.svg.gz"
  },
  "/svg/facebook.svg": {
    "type": "image/svg+xml",
    "etag": "\"3e2-IvM4hFhW45Vj9NvO7wEy+zO6PBA\"",
    "mtime": "2026-12-14T09:29:31.396Z",
    "size": 994,
    "path": "../public/svg/facebook.svg"
  },
  "/svg/form-close.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"8c0-oockbNI10xjda1T8TPI2XR+0J5g\"",
    "mtime": "2026-12-14T09:29:31.396Z",
    "size": 2240,
    "path": "../public/svg/form-close.svg"
  },
  "/svg/form-close.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2f9-DhDb/otrFhpjFrrMBL8baKyIfz4\"",
    "mtime": "2026-12-14T09:37:29.651Z",
    "size": 761,
    "path": "../public/svg/form-close.svg.br"
  },
  "/svg/form-close.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"34d-EqVHWXcpZCbNCPXILNhsn9/FxWY\"",
    "mtime": "2026-12-14T09:37:29.651Z",
    "size": 845,
    "path": "../public/svg/form-close.svg.gz"
  },
  "/svg/gift.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"7bb-yQZgdlL3WApU+ei1NPkngZiJroc\"",
    "mtime": "2026-12-14T09:29:31.396Z",
    "size": 1979,
    "path": "../public/svg/gift.svg"
  },
  "/svg/gift.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"337-4+9op1FciAbFB+Uxytfp5bf2i64\"",
    "mtime": "2026-12-14T09:37:29.654Z",
    "size": 823,
    "path": "../public/svg/gift.svg.br"
  },
  "/svg/gift.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"37f-Aa+0e2LWMFpCbP8JCMsmdS1FqAs\"",
    "mtime": "2026-12-14T09:37:29.654Z",
    "size": 895,
    "path": "../public/svg/gift.svg.gz"
  },
  "/svg/h5-list.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"761-eM93UuWTZenRiCmNtFWz9b4VPNU\"",
    "mtime": "2026-12-14T09:29:31.397Z",
    "size": 1889,
    "path": "../public/svg/h5-list.svg"
  },
  "/svg/cn.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"136855-MXba8pgRh3Qn2zKbcD1su74l2B4\"",
    "mtime": "2026-12-14T09:37:35.552Z",
    "size": 1271893,
    "path": "../public/svg/cn.svg.br"
  },
  "/svg/h5-list.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2b0-HkYnL6fiYT/kpcpmeONJkiQqz3U\"",
    "mtime": "2026-12-14T09:37:29.707Z",
    "size": 688,
    "path": "../public/svg/h5-list.svg.br"
  },
  "/svg/cn.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"137ee8-+nzdl9bttwKHohXKfNbWmc5KMsw\"",
    "mtime": "2026-12-14T09:37:35.552Z",
    "size": 1277672,
    "path": "../public/svg/cn.svg.gz"
  },
  "/svg/h5-list.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"2de-sUfMyccqivaU4jl6jPepk+mhdsM\"",
    "mtime": "2026-12-14T09:37:29.707Z",
    "size": 734,
    "path": "../public/svg/h5-list.svg.gz"
  },
  "/svg/cn.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"19e3e1-h7m5Yt8VColKr0n2kIhaH0SHu24\"",
    "mtime": "2026-12-14T09:29:31.392Z",
    "size": 1696737,
    "path": "../public/svg/cn.svg"
  },
  "/svg/header-arrow.svg": {
    "type": "image/svg+xml",
    "etag": "\"a6-MfnghTi0Tl+rD/ECc/SjMcPrv5g\"",
    "mtime": "2026-12-14T09:29:31.397Z",
    "size": 166,
    "path": "../public/svg/header-arrow.svg"
  },
  "/svg/help1.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"737-GFPcIANksXTdG/Av52CC+lsPk/E\"",
    "mtime": "2026-12-14T09:29:31.398Z",
    "size": 1847,
    "path": "../public/svg/help1.svg"
  },
  "/svg/help1.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2e9-a0cWQTTBhNiYGqvRd1AdIp7n+tA\"",
    "mtime": "2026-12-14T09:37:29.731Z",
    "size": 745,
    "path": "../public/svg/help1.svg.br"
  },
  "/svg/help1.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"333-8PrFiucKeJLsn0aJUBKoYObn868\"",
    "mtime": "2026-12-14T09:37:29.731Z",
    "size": 819,
    "path": "../public/svg/help1.svg.gz"
  },
  "/svg/help2.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"7b3-sX3BFPAREUhMR28RYGglGl1GMLU\"",
    "mtime": "2026-12-14T09:29:31.398Z",
    "size": 1971,
    "path": "../public/svg/help2.svg"
  },
  "/svg/help2.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"331-VgRn5KsCI7BHC5asb3wYVzqjvTQ\"",
    "mtime": "2026-12-14T09:37:29.754Z",
    "size": 817,
    "path": "../public/svg/help2.svg.br"
  },
  "/svg/help2.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"37d-k6ul1KgIKKyb/mpdV3WURA9mHvY\"",
    "mtime": "2026-12-14T09:37:29.754Z",
    "size": 893,
    "path": "../public/svg/help2.svg.gz"
  },
  "/svg/help3.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"218-yw2M757+BRjtbCggnRm3FhOrIWE\"",
    "mtime": "2026-12-14T09:37:29.782Z",
    "size": 536,
    "path": "../public/svg/help3.svg.gz"
  },
  "/svg/help3.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"1db-Ueveln0cBGNHkhox4I/7bDvfs2w\"",
    "mtime": "2026-12-14T09:37:29.782Z",
    "size": 475,
    "path": "../public/svg/help3.svg.br"
  },
  "/svg/help3.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"415-Y6e/3+7Hlo/jHDtGV0xgC29TCa4\"",
    "mtime": "2026-12-14T09:29:31.399Z",
    "size": 1045,
    "path": "../public/svg/help3.svg"
  },
  "/svg/help4.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"329-akXmKGdxfYZ5wvMKMhvAofAk4nQ\"",
    "mtime": "2026-12-14T09:37:32.680Z",
    "size": 809,
    "path": "../public/svg/help4.svg.br"
  },
  "/svg/help4.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"999-G23LhXdbV2z6LdfWLLjHZo9pksE\"",
    "mtime": "2026-12-14T09:29:31.399Z",
    "size": 2457,
    "path": "../public/svg/help4.svg"
  },
  "/svg/help4.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"3aa-1gGkJEnji0TMweVVYPrRnwn6Y28\"",
    "mtime": "2026-12-14T09:37:32.680Z",
    "size": 938,
    "path": "../public/svg/help4.svg.gz"
  },
  "/svg/help5.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"8be-g10TAMDqiPDAvO+7kpTaHKjpYb0\"",
    "mtime": "2026-12-14T09:29:31.400Z",
    "size": 2238,
    "path": "../public/svg/help5.svg"
  },
  "/svg/help5.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"38f-LUakT0QBjdZaR6Oz6NnEqcqPp2s\"",
    "mtime": "2026-12-14T09:37:34.627Z",
    "size": 911,
    "path": "../public/svg/help5.svg.br"
  },
  "/svg/help5.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"3ee-/g/xWGAjw/k4uLKWr9QPgCaxIRs\"",
    "mtime": "2026-12-14T09:37:34.627Z",
    "size": 1006,
    "path": "../public/svg/help5.svg.gz"
  },
  "/svg/help6.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"597-g5rKRv4QbARNiTg0Qdgy8/na0U0\"",
    "mtime": "2026-12-14T09:29:31.401Z",
    "size": 1431,
    "path": "../public/svg/help6.svg"
  },
  "/svg/help6.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"215-YlWDsxaXdocRe6Tiwxy/5VGNBMk\"",
    "mtime": "2026-12-14T09:37:34.661Z",
    "size": 533,
    "path": "../public/svg/help6.svg.br"
  },
  "/svg/help6.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"25e-VabpHZLizLupERleIrJbDOJk4a4\"",
    "mtime": "2026-12-14T09:37:34.661Z",
    "size": 606,
    "path": "../public/svg/help6.svg.gz"
  },
  "/svg/kwai.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"34f3a-a6JfHwKFft+WFKzxz8OXeoH8Sy8\"",
    "mtime": "2026-12-14T09:29:31.403Z",
    "size": 216890,
    "path": "../public/svg/kwai.svg"
  },
  "/svg/kwai.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"1d395-NizVjJK70elOQ1Uxp1tyTwqDLt0\"",
    "mtime": "2026-12-14T09:37:35.473Z",
    "size": 119701,
    "path": "../public/svg/kwai.svg.br"
  },
  "/svg/kwai.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"1e323-LnHS+woID4YBC80FOm4sZkQPGRE\"",
    "mtime": "2026-12-14T09:37:35.473Z",
    "size": 123683,
    "path": "../public/svg/kwai.svg.gz"
  },
  "/svg/language.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"add-bKlxIex/gP1YP9HV4s2TMqrDsKM\"",
    "mtime": "2026-12-14T09:29:31.403Z",
    "size": 2781,
    "path": "../public/svg/language.svg"
  },
  "/svg/language.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"4ad-6+a9hIukSY715E37qrve+QbYLxY\"",
    "mtime": "2026-12-14T09:37:35.453Z",
    "size": 1197,
    "path": "../public/svg/language.svg.br"
  },
  "/svg/language.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"50b-yyBN7AdhJlHlG+tsE3UpXV4GjfA\"",
    "mtime": "2026-12-14T09:37:35.453Z",
    "size": 1291,
    "path": "../public/svg/language.svg.gz"
  },
  "/svg/left-arrow.svg": {
    "type": "image/svg+xml",
    "etag": "\"2a7-Blv2JrnGsk7qT+ep9RTpZP3SQf8\"",
    "mtime": "2026-12-14T09:29:31.404Z",
    "size": 679,
    "path": "../public/svg/left-arrow.svg"
  },
  "/svg/like.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"542-uBFo9ky4ZLP5WHhdofYajhp04yE\"",
    "mtime": "2026-12-14T09:29:31.404Z",
    "size": 1346,
    "path": "../public/svg/like.svg"
  },
  "/svg/like.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"261-FjDonolr9X12gkAhtloWhlO8ZvQ\"",
    "mtime": "2026-12-14T09:37:35.525Z",
    "size": 609,
    "path": "../public/svg/like.svg.br"
  },
  "/svg/like.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"2aa-gCaRpD9obHq8Qr0xr4CSLixmvFI\"",
    "mtime": "2026-12-14T09:37:35.525Z",
    "size": 682,
    "path": "../public/svg/like.svg.gz"
  },
  "/svg/link-arrow.svg": {
    "type": "image/svg+xml",
    "etag": "\"2c2-TqiNJxACex/yGFHP3COXRx5txeg\"",
    "mtime": "2026-12-14T09:29:31.404Z",
    "size": 706,
    "path": "../public/svg/link-arrow.svg"
  },
  "/svg/linux.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"f6a-1LM0GVw21BiitNVimgLIuglCSec\"",
    "mtime": "2026-12-14T09:29:31.405Z",
    "size": 3946,
    "path": "../public/svg/linux.svg"
  },
  "/svg/linux.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"689-xDCqQ24qnLH99SdZkEUCbCeDg08\"",
    "mtime": "2026-12-14T09:37:35.557Z",
    "size": 1673,
    "path": "../public/svg/linux.svg.br"
  },
  "/svg/linux.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"769-xtuf9z8/GZGul+ReHN1xW5mvkhI\"",
    "mtime": "2026-12-14T09:37:35.556Z",
    "size": 1897,
    "path": "../public/svg/linux.svg.gz"
  },
  "/svg/list.svg": {
    "type": "image/svg+xml",
    "etag": "\"25a-QqXbGvkvQn7uQp54iyxjZpDrCMo\"",
    "mtime": "2026-12-14T09:29:31.405Z",
    "size": 602,
    "path": "../public/svg/list.svg"
  },
  "/svg/mac.svg": {
    "type": "image/svg+xml",
    "etag": "\"2de-c6hGHRUDjy8Ol0fUCEclrmDhWFU\"",
    "mtime": "2026-12-14T09:29:31.406Z",
    "size": 734,
    "path": "../public/svg/mac.svg"
  },
  "/svg/logo-search.svg": {
    "type": "image/svg+xml",
    "etag": "\"3e6-1a7fzg5nv5572ipd3+XcqS6mblM\"",
    "mtime": "2026-12-14T09:29:31.406Z",
    "size": 998,
    "path": "../public/svg/logo-search.svg"
  },
  "/svg/ms-my.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"4d42a-EwdH2CbUVJj+fdxLvB2bCXJuReg\"",
    "mtime": "2026-12-14T09:29:31.409Z",
    "size": 316458,
    "path": "../public/svg/ms-my.svg"
  },
  "/svg/ms-my.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"39936-D+un4Je48wHPxXSucn5n3e9Nsu8\"",
    "mtime": "2026-12-14T09:37:35.991Z",
    "size": 235830,
    "path": "../public/svg/ms-my.svg.br"
  },
  "/svg/ms-my.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"39b2b-iEJmm8yni66aeHSHlJfJ2FjyJ1g\"",
    "mtime": "2026-12-14T09:37:35.991Z",
    "size": 236331,
    "path": "../public/svg/ms-my.svg.gz"
  },
  "/svg/mt5s41.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"8ba-r8FGwT3gVHEO3RsLs/Vh4pmlpa0\"",
    "mtime": "2026-12-14T09:29:31.410Z",
    "size": 2234,
    "path": "../public/svg/mt5s41.svg"
  },
  "/svg/mt5s41.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"39a-uSNkaYEn5FXX9JPp9KL3nPKL/w0\"",
    "mtime": "2026-12-14T09:37:35.925Z",
    "size": 922,
    "path": "../public/svg/mt5s41.svg.br"
  },
  "/svg/mt5s41.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"402-aY8ddRO8OwQH049jK+rlHLEbOJg\"",
    "mtime": "2026-12-14T09:37:35.925Z",
    "size": 1026,
    "path": "../public/svg/mt5s41.svg.gz"
  },
  "/svg/mt5s42.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"950-z6uNxiC+vJzcgVCAEH7jv1Jy0xE\"",
    "mtime": "2026-12-14T09:29:31.410Z",
    "size": 2384,
    "path": "../public/svg/mt5s42.svg"
  },
  "/svg/mt5s42.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"407-fb+q8CVbcb7M3OYrnz0qMfXbcVw\"",
    "mtime": "2026-12-14T09:37:35.927Z",
    "size": 1031,
    "path": "../public/svg/mt5s42.svg.br"
  },
  "/svg/mt5s42.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"456-LVl1dOBOWBih3TuQKbAeKDBqIDc\"",
    "mtime": "2026-12-14T09:37:35.927Z",
    "size": 1110,
    "path": "../public/svg/mt5s42.svg.gz"
  },
  "/svg/mt5s43.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"14c6-NWsp5tSPtCmEfAj5Zj4TFuaNJ1E\"",
    "mtime": "2026-12-14T09:29:31.410Z",
    "size": 5318,
    "path": "../public/svg/mt5s43.svg"
  },
  "/svg/mt5s43.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"698-40SJofJAa0Bgt7onzjy5azoB2ts\"",
    "mtime": "2026-12-14T09:37:35.972Z",
    "size": 1688,
    "path": "../public/svg/mt5s43.svg.br"
  },
  "/svg/mt5s43.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"757-2TcSeMvAkCeLa66cy4iUY/jIzAA\"",
    "mtime": "2026-12-14T09:37:35.972Z",
    "size": 1879,
    "path": "../public/svg/mt5s43.svg.gz"
  },
  "/svg/mt5s44.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"818-CU8e/ReFrL5W8cqV6rQ+mwKLw4I\"",
    "mtime": "2026-12-14T09:29:31.410Z",
    "size": 2072,
    "path": "../public/svg/mt5s44.svg"
  },
  "/svg/mt5s44.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"37a-CxAnI1ycTGE5FkK0JZSTQl0rGOA\"",
    "mtime": "2026-12-14T09:37:35.974Z",
    "size": 890,
    "path": "../public/svg/mt5s44.svg.br"
  },
  "/svg/mt5s44.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"3df-eQf5r3sEuxk2qqNG85bGWiEPiUI\"",
    "mtime": "2026-12-14T09:37:35.973Z",
    "size": 991,
    "path": "../public/svg/mt5s44.svg.gz"
  },
  "/svg/mt5s45.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"48f-101yTUmeB/UbT833hzR4RJJVKuU\"",
    "mtime": "2026-12-14T09:29:31.411Z",
    "size": 1167,
    "path": "../public/svg/mt5s45.svg"
  },
  "/svg/mt5s45.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"1eb-gPM3UYaeI164LqgS6DmZRZGnUyg\"",
    "mtime": "2026-12-14T09:37:36.042Z",
    "size": 491,
    "path": "../public/svg/mt5s45.svg.br"
  },
  "/svg/mt5s45.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"22c-n43jh6aLs6V7N1CLBDFdNxNv/6I\"",
    "mtime": "2026-12-14T09:37:36.042Z",
    "size": 556,
    "path": "../public/svg/mt5s45.svg.gz"
  },
  "/svg/mt5s46.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"570-FhaEKqYDn8cE+IUuXOTylzr+QJ4\"",
    "mtime": "2026-12-14T09:29:31.411Z",
    "size": 1392,
    "path": "../public/svg/mt5s46.svg"
  },
  "/svg/mt5s46.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"248-r8jgwzquMFsjK0IbiF9Dhf87qQs\"",
    "mtime": "2026-12-14T09:37:36.046Z",
    "size": 584,
    "path": "../public/svg/mt5s46.svg.br"
  },
  "/svg/mt5s46.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"284-eq/XXEWmPBlj9l3hrg2tyFHTq20\"",
    "mtime": "2026-12-14T09:37:36.046Z",
    "size": 644,
    "path": "../public/svg/mt5s46.svg.gz"
  },
  "/svg/phone.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"8c3-P4jH7cFBe7utzSRwrlIrZtO+sPE\"",
    "mtime": "2026-12-14T09:29:31.412Z",
    "size": 2243,
    "path": "../public/svg/phone.svg"
  },
  "/svg/phone.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2f6-lGemNIPCAaYiuu/DXZIkAYwjWUM\"",
    "mtime": "2026-12-14T09:37:36.063Z",
    "size": 758,
    "path": "../public/svg/phone.svg.br"
  },
  "/svg/phone.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"33c-allyE/T8jHy9ugoO19R2HwQZxRU\"",
    "mtime": "2026-12-14T09:37:36.063Z",
    "size": 828,
    "path": "../public/svg/phone.svg.gz"
  },
  "/svg/rednote.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"1bf70-mhE6SNT1L8yfcEB+rpSHC2BZ78U\"",
    "mtime": "2026-12-14T09:29:31.413Z",
    "size": 114544,
    "path": "../public/svg/rednote.svg"
  },
  "/svg/rednote.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"9965-jR1TnWnVBNgeCNWajEuoFtwwQj0\"",
    "mtime": "2026-12-14T09:37:38.101Z",
    "size": 39269,
    "path": "../public/svg/rednote.svg.br"
  },
  "/svg/rednote.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"a3c2-cG50OVwkXAfkb8aYcM1M3gWOG9U\"",
    "mtime": "2026-12-14T09:37:38.101Z",
    "size": 41922,
    "path": "../public/svg/rednote.svg.gz"
  },
  "/svg/right-arrow.svg": {
    "type": "image/svg+xml",
    "etag": "\"2c2-PV5ev12LLH2WHrmT3/kQzLiqd3I\"",
    "mtime": "2026-12-14T09:29:31.414Z",
    "size": 706,
    "path": "../public/svg/right-arrow.svg"
  },
  "/svg/search.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"808-I09vrnwbQj0XJwSDoGiCNlE0IsU\"",
    "mtime": "2026-12-14T09:29:31.414Z",
    "size": 2056,
    "path": "../public/svg/search.svg"
  },
  "/svg/search.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"38c-Z51mw5cwLy27yR/RQsWHhVBkXG0\"",
    "mtime": "2026-12-14T09:37:38.103Z",
    "size": 908,
    "path": "../public/svg/search.svg.br"
  },
  "/svg/search.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"3d6-jWALdmJf6H9LQXBKsigQ3rf4wCc\"",
    "mtime": "2026-12-14T09:37:38.103Z",
    "size": 982,
    "path": "../public/svg/search.svg.gz"
  },
  "/svg/service.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"6f5-hLYhSFyDvB2EfndYTgF1zfqVTZI\"",
    "mtime": "2026-12-14T09:29:31.415Z",
    "size": 1781,
    "path": "../public/svg/service.svg"
  },
  "/svg/service.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"2cc-V2HbaqLJtx4+A/n6EzmIfYcPcUQ\"",
    "mtime": "2026-12-14T09:37:38.129Z",
    "size": 716,
    "path": "../public/svg/service.svg.br"
  },
  "/svg/service.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"324-5P3gdoXnlwiK03H++oE8qNYvwDk\"",
    "mtime": "2026-12-14T09:37:38.128Z",
    "size": 804,
    "path": "../public/svg/service.svg.gz"
  },
  "/svg/star.svg": {
    "type": "image/svg+xml",
    "etag": "\"33b-5/wONMDj4CfCpRCRfHSAmVGUwBc\"",
    "mtime": "2026-12-14T09:29:31.415Z",
    "size": 827,
    "path": "../public/svg/star.svg"
  },
  "/svg/swiper-next.svg": {
    "type": "image/svg+xml",
    "etag": "\"178-qarvQZWdnvUa8Kie224y31ejhvw\"",
    "mtime": "2026-12-14T09:29:31.416Z",
    "size": 376,
    "path": "../public/svg/swiper-next.svg"
  },
  "/svg/swiper-next1.svg": {
    "type": "image/svg+xml",
    "etag": "\"1dc-rnDNdSYb3SZ1IPVDCPtdiSD1YO4\"",
    "mtime": "2026-12-14T09:29:31.417Z",
    "size": 476,
    "path": "../public/svg/swiper-next1.svg"
  },
  "/svg/swiper-prev.svg": {
    "type": "image/svg+xml",
    "etag": "\"19a-FUKrEbgyJqKpHQqvKtMa48LzeCc\"",
    "mtime": "2026-12-14T09:29:31.417Z",
    "size": 410,
    "path": "../public/svg/swiper-prev.svg"
  },
  "/svg/swiper-prev1.svg": {
    "type": "image/svg+xml",
    "etag": "\"200-kAK170HUrwypG8LFcFHWWkRHw6Y\"",
    "mtime": "2026-12-14T09:29:31.417Z",
    "size": 512,
    "path": "../public/svg/swiper-prev1.svg"
  },
  "/svg/tick.svg": {
    "type": "image/svg+xml",
    "etag": "\"11d-aL6fTOD2Z64QiGwQeY64QexUnis\"",
    "mtime": "2026-12-14T09:29:31.418Z",
    "size": 285,
    "path": "../public/svg/tick.svg"
  },
  "/svg/tiktok.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"57e-KUMwcpttGDsjqEV/ZZSD2jVgKNg\"",
    "mtime": "2026-12-14T09:29:31.418Z",
    "size": 1406,
    "path": "../public/svg/tiktok.svg"
  },
  "/svg/tiktok.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"218-XNUhbGhT5+X/YKDEWRTglcCIE5E\"",
    "mtime": "2026-12-14T09:37:40.859Z",
    "size": 536,
    "path": "../public/svg/tiktok.svg.br"
  },
  "/svg/tiktok.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"24e-Me+3Myw8dVYisqhD7/YShRHoyGI\"",
    "mtime": "2026-12-14T09:37:40.859Z",
    "size": 590,
    "path": "../public/svg/tiktok.svg.gz"
  },
  "/svg/upload.svg": {
    "type": "image/svg+xml",
    "etag": "\"27e-GcC1J3qkoorrvp8/cNxijYzRAGQ\"",
    "mtime": "2026-12-14T09:29:31.418Z",
    "size": 638,
    "path": "../public/svg/upload.svg"
  },
  "/svg/user.svg": {
    "type": "image/svg+xml",
    "etag": "\"22c-bCsXDVW9iuTJJWOfEm3jB2RcPxQ\"",
    "mtime": "2026-12-14T09:29:31.419Z",
    "size": 556,
    "path": "../public/svg/user.svg"
  },
  "/svg/vn.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"176d3-RID4IikyRNZLGlnDKlisD6bGPrE\"",
    "mtime": "2026-12-14T09:29:31.420Z",
    "size": 95955,
    "path": "../public/svg/vn.svg"
  },
  "/svg/vn.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"10bd1-0tCfOV/Ao6OK4haptCJ6OnnWTsY\"",
    "mtime": "2026-12-14T09:37:41.004Z",
    "size": 68561,
    "path": "../public/svg/vn.svg.br"
  },
  "/svg/vn.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"10f54-iJEb+e2niNLGEQzhaiUaWfdFbKA\"",
    "mtime": "2026-12-14T09:37:41.004Z",
    "size": 69460,
    "path": "../public/svg/vn.svg.gz"
  },
  "/svg/webTerminal.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"4d0-C5gNmOznmSm2ZjGOXYsZzuShqUk\"",
    "mtime": "2026-12-14T09:29:31.420Z",
    "size": 1232,
    "path": "../public/svg/webTerminal.svg"
  },
  "/svg/webTerminal.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"22d-Ok+2SUtsr3VhKVr3O1som8BO9lk\"",
    "mtime": "2026-12-14T09:37:40.992Z",
    "size": 557,
    "path": "../public/svg/webTerminal.svg.br"
  },
  "/svg/webTerminal.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"263-L8YCGeEZjxpDRSLeGPqh5kifZgk\"",
    "mtime": "2026-12-14T09:37:40.992Z",
    "size": 611,
    "path": "../public/svg/webTerminal.svg.gz"
  },
  "/svg/weibo.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"d16-esLuh+PspbdDZ7/1nYpXOim/tNw\"",
    "mtime": "2026-12-14T09:29:31.421Z",
    "size": 3350,
    "path": "../public/svg/weibo.svg"
  },
  "/svg/weibo.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"55b-zB+I3ZlMS4VBMvKP43Dinrc0AVo\"",
    "mtime": "2026-12-14T09:37:41.012Z",
    "size": 1371,
    "path": "../public/svg/weibo.svg.br"
  },
  "/svg/weibo.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"612-8PYz9JUAl34A1ieF+zqdNWSCl/Q\"",
    "mtime": "2026-12-14T09:37:41.012Z",
    "size": 1554,
    "path": "../public/svg/weibo.svg.gz"
  },
  "/svg/windows.svg": {
    "type": "image/svg+xml",
    "etag": "\"173-EJENPHT/3Rm+kbqk7mQoYINxS2k\"",
    "mtime": "2026-12-14T09:29:31.421Z",
    "size": 371,
    "path": "../public/svg/windows.svg"
  },
  "/svg/youtube.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"48a-BNkCbbcj0AVPVObCKsRRwI9tfrA\"",
    "mtime": "2026-12-14T09:29:31.422Z",
    "size": 1162,
    "path": "../public/svg/youtube.svg"
  },
  "/svg/youtube.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"1e5-EafepFTLnJjp4D8GW8DUJLBJD3A\"",
    "mtime": "2026-12-14T09:37:41.112Z",
    "size": 485,
    "path": "../public/svg/youtube.svg.br"
  },
  "/svg/youtube.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"218-Na63cwG61ywFmyrCHlk5Oi4Ef3w\"",
    "mtime": "2026-12-14T09:37:41.112Z",
    "size": 536,
    "path": "../public/svg/youtube.svg.gz"
  },
  "/svg/zh.svg": {
    "type": "image/svg+xml",
    "encoding": null,
    "etag": "\"ba85-t4I9d/LvIUYulHgvadr5GNPdrYc\"",
    "mtime": "2026-12-14T09:29:31.422Z",
    "size": 47749,
    "path": "../public/svg/zh.svg"
  },
  "/svg/zh.svg.br": {
    "type": "image/svg+xml",
    "encoding": "br",
    "etag": "\"7ae8-PL1nith861cb3ROzIcVS5P7jJCE\"",
    "mtime": "2026-12-14T09:37:41.130Z",
    "size": 31464,
    "path": "../public/svg/zh.svg.br"
  },
  "/svg/zh.svg.gz": {
    "type": "image/svg+xml",
    "encoding": "gzip",
    "etag": "\"7c34-8D5cMBiHX+HHK96gxTXP4Rp4MdA\"",
    "mtime": "2026-12-14T09:37:41.130Z",
    "size": 31796,
    "path": "../public/svg/zh.svg.gz"
  },
  "/_nuxt/about.Cs06XXN-.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2d37-24LcBGXLnBiYb3oRjbb7sempkl4\"",
    "mtime": "2026-12-14T09:37:14.495Z",
    "size": 11575,
    "path": "../public/_nuxt/about.Cs06XXN-.js"
  },
  "/_nuxt/about.Cs06XXN-.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7be-xxxZhXb85ldvETcj0QJtHxLiHOQ\"",
    "mtime": "2026-12-14T09:37:41.132Z",
    "size": 1982,
    "path": "../public/_nuxt/about.Cs06XXN-.js.br"
  },
  "/_nuxt/about.Cs06XXN-.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"958-VXqf4o0IsQ11DygOph9Ll0nMplU\"",
    "mtime": "2026-12-14T09:37:41.132Z",
    "size": 2392,
    "path": "../public/_nuxt/about.Cs06XXN-.js.gz"
  },
  "/_nuxt/about.CwJew6OX.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"23cc-FNVPOPfhoEDu9HMebngtno6j4ZI\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 9164,
    "path": "../public/_nuxt/about.CwJew6OX.css"
  },
  "/_nuxt/about.CwJew6OX.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"531-Hyb9vKRXNIFovyxCC5f1A8SgoLk\"",
    "mtime": "2026-12-14T09:37:41.180Z",
    "size": 1329,
    "path": "../public/_nuxt/about.CwJew6OX.css.br"
  },
  "/_nuxt/about.CwJew6OX.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"614-DzoAbjYm0eYIrS267t1H5bf5zJ0\"",
    "mtime": "2026-12-14T09:37:41.180Z",
    "size": 1556,
    "path": "../public/_nuxt/about.CwJew6OX.css.gz"
  },
  "/_nuxt/about.CY5NQXHr.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"503-/73P4CdpP6T2iB6AyBOGMSvU1A8\"",
    "mtime": "2026-12-14T09:37:14.495Z",
    "size": 1283,
    "path": "../public/_nuxt/about.CY5NQXHr.js"
  },
  "/_nuxt/about.CY5NQXHr.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"276-9w3YejO58A9BhvTeHP4MWT97bVs\"",
    "mtime": "2026-12-14T09:37:41.197Z",
    "size": 630,
    "path": "../public/_nuxt/about.CY5NQXHr.js.br"
  },
  "/_nuxt/about.CY5NQXHr.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ae-zxR+/etBJWVc9o6ofct8hxVISBI\"",
    "mtime": "2026-12-14T09:37:41.196Z",
    "size": 686,
    "path": "../public/_nuxt/about.CY5NQXHr.js.gz"
  },
  "/_nuxt/about.C_UCxDxM.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"2785-CT848LfyYSUFoVwJfWY+DPpOTO4\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 10117,
    "path": "../public/_nuxt/about.C_UCxDxM.css"
  },
  "/_nuxt/about.C_UCxDxM.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"689-7nxe6IAmCqzqyHaUIvk/Tb9E56E\"",
    "mtime": "2026-12-14T09:37:41.211Z",
    "size": 1673,
    "path": "../public/_nuxt/about.C_UCxDxM.css.gz"
  },
  "/_nuxt/about.D44aIeKT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2e69-6pV8cMe5/Btdr18OgJSDsIl2kFE\"",
    "mtime": "2026-12-14T09:37:14.495Z",
    "size": 11881,
    "path": "../public/_nuxt/about.D44aIeKT.js"
  },
  "/_nuxt/about.C_UCxDxM.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"598-zt+eAR10sAgCOn6es2lpKrP3WJg\"",
    "mtime": "2026-12-14T09:37:41.211Z",
    "size": 1432,
    "path": "../public/_nuxt/about.C_UCxDxM.css.br"
  },
  "/_nuxt/about.D44aIeKT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7c6-dtPF08alRodup1c8wXXo8rF98pY\"",
    "mtime": "2026-12-14T09:37:41.264Z",
    "size": 1990,
    "path": "../public/_nuxt/about.D44aIeKT.js.br"
  },
  "/_nuxt/about.D44aIeKT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"98f-1H3J7la2ecqDKLCgf47rFfnWK18\"",
    "mtime": "2026-12-14T09:37:41.264Z",
    "size": 2447,
    "path": "../public/_nuxt/about.D44aIeKT.js.gz"
  },
  "/_nuxt/academy.BmOqChP8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"54c-yatAEF1vfQVrarQKY9QLOYt0M+Q\"",
    "mtime": "2026-12-14T09:37:14.496Z",
    "size": 1356,
    "path": "../public/_nuxt/academy.BmOqChP8.js"
  },
  "/_nuxt/academy.BmOqChP8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"29f-F5IMBvBu6Hk7PsFMEp+0RHNXYGY\"",
    "mtime": "2026-12-14T09:37:41.276Z",
    "size": 671,
    "path": "../public/_nuxt/academy.BmOqChP8.js.br"
  },
  "/_nuxt/academy.BmOqChP8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d5-j55otWr7/QavLpIToMczDobxBac\"",
    "mtime": "2026-12-14T09:37:41.276Z",
    "size": 725,
    "path": "../public/_nuxt/academy.BmOqChP8.js.gz"
  },
  "/_nuxt/academy.C7lXCNti.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"122a-YEw2BEuAepvDxxLCZI8FzECT21A\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 4650,
    "path": "../public/_nuxt/academy.C7lXCNti.css"
  },
  "/_nuxt/academy.C7lXCNti.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"355-7icv5Qekf/jgQCuunZ4aSYoMfQc\"",
    "mtime": "2026-12-14T09:37:41.278Z",
    "size": 853,
    "path": "../public/_nuxt/academy.C7lXCNti.css.br"
  },
  "/_nuxt/academy.C7lXCNti.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"40c-mapcnLCagmWMqqwfUQMb5Vukppc\"",
    "mtime": "2026-12-14T09:37:41.278Z",
    "size": 1036,
    "path": "../public/_nuxt/academy.C7lXCNti.css.gz"
  },
  "/_nuxt/academy.CaAhdBLr.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"122e-g716dl34EUcJBh91M+cECxOWaHE\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 4654,
    "path": "../public/_nuxt/academy.CaAhdBLr.css"
  },
  "/_nuxt/academy.CaAhdBLr.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"363-LfwmfNWTqiQF+mWQQlbrgjohkZs\"",
    "mtime": "2026-12-14T09:37:41.339Z",
    "size": 867,
    "path": "../public/_nuxt/academy.CaAhdBLr.css.br"
  },
  "/_nuxt/academy.CaAhdBLr.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"40d-SUDQ2+no6QgYB9M9vy0Q4ZlQDGk\"",
    "mtime": "2026-12-14T09:37:41.339Z",
    "size": 1037,
    "path": "../public/_nuxt/academy.CaAhdBLr.css.gz"
  },
  "/_nuxt/academy.Mk0z2mbN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6e9-SugPZAx8Vkap9yw29EyYBrFjR5I\"",
    "mtime": "2026-12-14T09:37:41.352Z",
    "size": 1769,
    "path": "../public/_nuxt/academy.Mk0z2mbN.js.br"
  },
  "/_nuxt/academy.Mk0z2mbN.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1270-CkXNp8/WeI4jo9c4GtW4I0PRfOU\"",
    "mtime": "2026-12-14T09:37:14.499Z",
    "size": 4720,
    "path": "../public/_nuxt/academy.Mk0z2mbN.js"
  },
  "/_nuxt/academy.Mk0z2mbN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"79b-ly0oW3ozKN1F56ND0ndlTS8PPzs\"",
    "mtime": "2026-12-14T09:37:41.352Z",
    "size": 1947,
    "path": "../public/_nuxt/academy.Mk0z2mbN.js.gz"
  },
  "/_nuxt/academy._5z2L7MX.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"112a-1jZxFEthHld+Mu9LUaBbBADl7Og\"",
    "mtime": "2026-12-14T09:37:14.500Z",
    "size": 4394,
    "path": "../public/_nuxt/academy._5z2L7MX.js"
  },
  "/_nuxt/academy._5z2L7MX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6a8-oSkwCVsRvANvnERT1GmXvkbYevA\"",
    "mtime": "2026-12-14T09:37:41.372Z",
    "size": 1704,
    "path": "../public/_nuxt/academy._5z2L7MX.js.br"
  },
  "/_nuxt/academy._5z2L7MX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"75c-e5QIWz7FOE58VeSBS4g+6MaNrxk\"",
    "mtime": "2026-12-14T09:37:41.372Z",
    "size": 1884,
    "path": "../public/_nuxt/academy._5z2L7MX.js.gz"
  },
  "/_nuxt/addons.Cz56cLDX.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2398-D9jr2pYGtopnEQ/1Ov/+52QjOvE\"",
    "mtime": "2026-12-14T09:37:14.500Z",
    "size": 9112,
    "path": "../public/_nuxt/addons.Cz56cLDX.js"
  },
  "/_nuxt/addons.Cz56cLDX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"c44-3kH5xLZuoOd3KMWrXA8ItQw13cg\"",
    "mtime": "2026-12-14T09:37:41.419Z",
    "size": 3140,
    "path": "../public/_nuxt/addons.Cz56cLDX.js.br"
  },
  "/_nuxt/addons.Cz56cLDX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d33-A5zpWI3PrHsppkqQm7eD82h8epk\"",
    "mtime": "2026-12-14T09:37:41.418Z",
    "size": 3379,
    "path": "../public/_nuxt/addons.Cz56cLDX.js.gz"
  },
  "/_nuxt/agreement.BtQb_t72.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"798-kBQOMDasEelcoHBbQFh5UeBkis0\"",
    "mtime": "2026-12-14T09:37:14.500Z",
    "size": 1944,
    "path": "../public/_nuxt/agreement.BtQb_t72.js"
  },
  "/_nuxt/agreement.BtQb_t72.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3a6-p2OW4/4XOqvKWQKa9ic++YFnDqk\"",
    "mtime": "2026-12-14T09:37:41.553Z",
    "size": 934,
    "path": "../public/_nuxt/agreement.BtQb_t72.js.br"
  },
  "/_nuxt/agreement.BtQb_t72.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"40c-lFWbRoavYLtz7odLoBic/1H/mCs\"",
    "mtime": "2026-12-14T09:37:41.552Z",
    "size": 1036,
    "path": "../public/_nuxt/agreement.BtQb_t72.js.gz"
  },
  "/_nuxt/agreement.CuYjxbPU.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"169-Yw26vbJLzMQ/URr9B5vVGocKJ9I\"",
    "mtime": "2026-12-14T09:37:41.567Z",
    "size": 361,
    "path": "../public/_nuxt/agreement.CuYjxbPU.css.br"
  },
  "/_nuxt/agreement.CuYjxbPU.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"540-UyUMUe1GdGddIVBWzGvN9OVjNi0\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 1344,
    "path": "../public/_nuxt/agreement.CuYjxbPU.css"
  },
  "/_nuxt/agreement.DY5Sk5pV.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7a2-XJd/fdoNmopQMV3+JyTtzzK5RV8\"",
    "mtime": "2026-12-14T09:37:14.500Z",
    "size": 1954,
    "path": "../public/_nuxt/agreement.DY5Sk5pV.js"
  },
  "/_nuxt/agreement.DY5Sk5pV.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"39f-YmR7SaeS/qFHUknwCsagtgGDxxo\"",
    "mtime": "2026-12-14T09:37:42.507Z",
    "size": 927,
    "path": "../public/_nuxt/agreement.DY5Sk5pV.js.br"
  },
  "/_nuxt/agreement.CuYjxbPU.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1cf-YUvF9M3TycJSwL6ovoxS6NyiCuI\"",
    "mtime": "2026-12-14T09:37:41.567Z",
    "size": 463,
    "path": "../public/_nuxt/agreement.CuYjxbPU.css.gz"
  },
  "/_nuxt/agreement.DY5Sk5pV.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"410-PceNjKMooa4Du3DB6Hd6RzwI1vw\"",
    "mtime": "2026-12-14T09:37:42.507Z",
    "size": 1040,
    "path": "../public/_nuxt/agreement.DY5Sk5pV.js.gz"
  },
  "/_nuxt/agreement.lMqUuW6L.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"510-Wfu2cq28sHqowJayhuAG5hIJzJ0\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 1296,
    "path": "../public/_nuxt/agreement.lMqUuW6L.css"
  },
  "/_nuxt/agreement.lMqUuW6L.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"155-KehPebAMopdAyMDdE1RMO7tykX0\"",
    "mtime": "2026-12-14T09:37:42.517Z",
    "size": 341,
    "path": "../public/_nuxt/agreement.lMqUuW6L.css.br"
  },
  "/_nuxt/agreement.lMqUuW6L.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1c8-Z0KfzFY9COAQwe1K08qhWcJ3kBA\"",
    "mtime": "2026-12-14T09:37:42.517Z",
    "size": 456,
    "path": "../public/_nuxt/agreement.lMqUuW6L.css.gz"
  },
  "/_nuxt/analyze.B-ONq-y7.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"c23-8jC36JI+8W3y7B6Tioo8/PDhbrY\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 3107,
    "path": "../public/_nuxt/analyze.B-ONq-y7.css"
  },
  "/_nuxt/analyze.B-ONq-y7.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"275-wQ4oYoG25Po/EawgxU97NMgKRwQ\"",
    "mtime": "2026-12-14T09:37:42.519Z",
    "size": 629,
    "path": "../public/_nuxt/analyze.B-ONq-y7.css.br"
  },
  "/_nuxt/analyze.B-ONq-y7.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2ff-u1ce5O+qnteU8VaSjJcXMcDUxt0\"",
    "mtime": "2026-12-14T09:37:42.519Z",
    "size": 767,
    "path": "../public/_nuxt/analyze.B-ONq-y7.css.gz"
  },
  "/_nuxt/analyze.BlRECXXO.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"df0-q4oyeW/U4HI0HyhfzSRGhnT6i/Q\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 3568,
    "path": "../public/_nuxt/analyze.BlRECXXO.css"
  },
  "/_nuxt/analyze.BlRECXXO.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2cf-wXNFMS31xH8KL1JiZ9tEP21CnxQ\"",
    "mtime": "2026-12-14T09:37:45.041Z",
    "size": 719,
    "path": "../public/_nuxt/analyze.BlRECXXO.css.br"
  },
  "/_nuxt/analyze.BlRECXXO.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"371-MPqkQNX1fRQ1Xh6x6cnyTk+DwA4\"",
    "mtime": "2026-12-14T09:37:45.041Z",
    "size": 881,
    "path": "../public/_nuxt/analyze.BlRECXXO.css.gz"
  },
  "/_nuxt/analyze.Cz_aY1k6.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f12-B4KK8sAUZP6FyYHeInRGjlplM/s\"",
    "mtime": "2026-12-14T09:37:14.500Z",
    "size": 3858,
    "path": "../public/_nuxt/analyze.Cz_aY1k6.js"
  },
  "/_nuxt/analyze.Cz_aY1k6.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c6-UGhA3XVOY/OciSTObLT/Cqr4Ac8\"",
    "mtime": "2026-12-14T09:37:45.055Z",
    "size": 1478,
    "path": "../public/_nuxt/analyze.Cz_aY1k6.js.br"
  },
  "/_nuxt/analyze.Cz_aY1k6.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"67e-n5m0gY/4UgwMhd+wmTRb+5VKrAA\"",
    "mtime": "2026-12-14T09:37:45.055Z",
    "size": 1662,
    "path": "../public/_nuxt/analyze.Cz_aY1k6.js.gz"
  },
  "/_nuxt/analyze.l4TEesm7.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f16-+1lcAoPRwLjAMKaOiI6l3FCKQ5s\"",
    "mtime": "2026-12-14T09:37:14.501Z",
    "size": 3862,
    "path": "../public/_nuxt/analyze.l4TEesm7.js"
  },
  "/_nuxt/analyze.l4TEesm7.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5a4-Csw5K+IZhA1OniUV0jbu2Tq2vLg\"",
    "mtime": "2026-12-14T09:37:45.057Z",
    "size": 1444,
    "path": "../public/_nuxt/analyze.l4TEesm7.js.br"
  },
  "/_nuxt/analyze.l4TEesm7.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"646-qmFV1NU89qhGLCpmih1S4WpfgMU\"",
    "mtime": "2026-12-14T09:37:45.057Z",
    "size": 1606,
    "path": "../public/_nuxt/analyze.l4TEesm7.js.gz"
  },
  "/_nuxt/anti-fraud.89H3pNH1.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"12fb-5Nwl4qMTrXyOhHxbQm+yUlGePYk\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 4859,
    "path": "../public/_nuxt/anti-fraud.89H3pNH1.css"
  },
  "/_nuxt/anti-fraud.89H3pNH1.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"32e-NSUHvGZLtE6lMmtWYmXyTH9m+3s\"",
    "mtime": "2026-12-14T09:37:45.127Z",
    "size": 814,
    "path": "../public/_nuxt/anti-fraud.89H3pNH1.css.br"
  },
  "/_nuxt/anti-fraud.89H3pNH1.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3d0-haoPr+gdlvCwhRKgT78D77U5LKs\"",
    "mtime": "2026-12-14T09:37:45.127Z",
    "size": 976,
    "path": "../public/_nuxt/anti-fraud.89H3pNH1.css.gz"
  },
  "/_nuxt/anti-fraud.BB5YYEvr.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"251-6cmIDM8lKxOR9lR3kyrKCkg6+fQ\"",
    "mtime": "2026-12-14T09:37:45.146Z",
    "size": 593,
    "path": "../public/_nuxt/anti-fraud.BB5YYEvr.js.br"
  },
  "/_nuxt/anti-fraud.BB5YYEvr.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4c6-n6V0in9QR2+Lq/2+jOUGOz7OLIo\"",
    "mtime": "2026-12-14T09:37:14.501Z",
    "size": 1222,
    "path": "../public/_nuxt/anti-fraud.BB5YYEvr.js"
  },
  "/_nuxt/anti-fraud.BB5YYEvr.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"280-pElDGuALnP7MtiR0EjQQqKKl+Nk\"",
    "mtime": "2026-12-14T09:37:45.146Z",
    "size": 640,
    "path": "../public/_nuxt/anti-fraud.BB5YYEvr.js.gz"
  },
  "/_nuxt/anti-fraud.BzdXER3W.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1b56-mwt9XdusMWhE1aQWOpd73DkfSls\"",
    "mtime": "2026-12-14T09:37:14.501Z",
    "size": 6998,
    "path": "../public/_nuxt/anti-fraud.BzdXER3W.js"
  },
  "/_nuxt/anti-fraud.BzdXER3W.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c3-3wy6GGoq+NzvIfzZJxrPjWASBk0\"",
    "mtime": "2026-12-14T09:37:45.147Z",
    "size": 1475,
    "path": "../public/_nuxt/anti-fraud.BzdXER3W.js.br"
  },
  "/_nuxt/anti-fraud.BzdXER3W.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6e7-ypXh9pu5qy2zBKEw6CI2UWHEtvs\"",
    "mtime": "2026-12-14T09:37:45.147Z",
    "size": 1767,
    "path": "../public/_nuxt/anti-fraud.BzdXER3W.js.gz"
  },
  "/_nuxt/anti-fraud.C60kl3sA.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"127c-RI3NwG7/pVowV1hp73GACWTIUGY\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 4732,
    "path": "../public/_nuxt/anti-fraud.C60kl3sA.css"
  },
  "/_nuxt/anti-fraud.C60kl3sA.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ee-Iu93273oQi9tiD0VvbVt+zCil9A\"",
    "mtime": "2026-12-14T09:37:46.442Z",
    "size": 750,
    "path": "../public/_nuxt/anti-fraud.C60kl3sA.css.br"
  },
  "/_nuxt/anti-fraud.C60kl3sA.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"389-GVwIeEeiFzWblJplzFWL+pjtXaY\"",
    "mtime": "2026-12-14T09:37:46.442Z",
    "size": 905,
    "path": "../public/_nuxt/anti-fraud.C60kl3sA.css.gz"
  },
  "/_nuxt/anti-fraud.CSV4b23R.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1d61-r+eq6oBJXpxXurS+hBP5zbvJBIg\"",
    "mtime": "2026-12-14T09:37:14.501Z",
    "size": 7521,
    "path": "../public/_nuxt/anti-fraud.CSV4b23R.js"
  },
  "/_nuxt/anti-fraud.CSV4b23R.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"604-sD7n9TXL97szKj/ZogB508VNON4\"",
    "mtime": "2026-12-14T09:37:46.459Z",
    "size": 1540,
    "path": "../public/_nuxt/anti-fraud.CSV4b23R.js.br"
  },
  "/_nuxt/anti-fraud.CSV4b23R.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"734-u6tI5Q1hiHzMrwo32OsIvEt/5g8\"",
    "mtime": "2026-12-14T09:37:46.459Z",
    "size": 1844,
    "path": "../public/_nuxt/anti-fraud.CSV4b23R.js.gz"
  },
  "/_nuxt/app.BTcCMUmL.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"21e3-ArlQG36zjx0o3PT95ALPrBMrTrQ\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 8675,
    "path": "../public/_nuxt/app.BTcCMUmL.js"
  },
  "/_nuxt/app.BTcCMUmL.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"660-gvoj7PdqFvT+kUwVh0fZFzhlkbU\"",
    "mtime": "2026-12-14T09:37:46.460Z",
    "size": 1632,
    "path": "../public/_nuxt/app.BTcCMUmL.js.br"
  },
  "/_nuxt/app.BTcCMUmL.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"780-2HslhtMFWODIKxbFnGgncGshRig\"",
    "mtime": "2026-12-14T09:37:46.460Z",
    "size": 1920,
    "path": "../public/_nuxt/app.BTcCMUmL.js.gz"
  },
  "/_nuxt/app.CLlsnD4s.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"217b-envq09xDcwzYCW3z8oU8otulXf0\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 8571,
    "path": "../public/_nuxt/app.CLlsnD4s.css"
  },
  "/_nuxt/app.CLlsnD4s.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"53c-z05gYPp1E7XpZxeztRjlbNgVtMk\"",
    "mtime": "2026-12-14T09:37:46.510Z",
    "size": 1340,
    "path": "../public/_nuxt/app.CLlsnD4s.css.br"
  },
  "/_nuxt/app.CLlsnD4s.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"60b-qHl00mgAhdFvaXQ+9ogGtL2GFc4\"",
    "mtime": "2026-12-14T09:37:46.510Z",
    "size": 1547,
    "path": "../public/_nuxt/app.CLlsnD4s.css.gz"
  },
  "/_nuxt/app.DUTRerNk.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4d5-8hDdXQyNxSOOkWG/4wMu6RWDm4I\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 1237,
    "path": "../public/_nuxt/app.DUTRerNk.js"
  },
  "/_nuxt/app.DUTRerNk.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"26d-CJgpBYpMWzjCm1+tHJpBtgNP24g\"",
    "mtime": "2026-12-14T09:37:46.526Z",
    "size": 621,
    "path": "../public/_nuxt/app.DUTRerNk.js.br"
  },
  "/_nuxt/app.DUTRerNk.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"29c-4uSthqMSTLk+O3f07zCI223Tk6M\"",
    "mtime": "2026-12-14T09:37:46.526Z",
    "size": 668,
    "path": "../public/_nuxt/app.DUTRerNk.js.gz"
  },
  "/_nuxt/app.DvgjUxYb.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1ddf-G4dAHTOzsfQO9WhmfGW404E48jw\"",
    "mtime": "2026-12-14T09:37:14.584Z",
    "size": 7647,
    "path": "../public/_nuxt/app.DvgjUxYb.css"
  },
  "/_nuxt/app.DvgjUxYb.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"4b2-xLBT4T4C+9fQqLSy1mIyAWncxNU\"",
    "mtime": "2026-12-14T09:37:46.541Z",
    "size": 1202,
    "path": "../public/_nuxt/app.DvgjUxYb.css.br"
  },
  "/_nuxt/app.DvgjUxYb.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"573-eYlNcyFSpjiBSfNfFZK5g12mHJg\"",
    "mtime": "2026-12-14T09:37:46.541Z",
    "size": 1395,
    "path": "../public/_nuxt/app.DvgjUxYb.css.gz"
  },
  "/_nuxt/app.ZqjJyNRB.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2570-JNMKniD38RZD/P1fFWwQnMDrdvs\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 9584,
    "path": "../public/_nuxt/app.ZqjJyNRB.js"
  },
  "/_nuxt/app.ZqjJyNRB.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6b1-jy8psLWKKqcXz98NlavwD8dVt2I\"",
    "mtime": "2026-12-14T09:37:46.594Z",
    "size": 1713,
    "path": "../public/_nuxt/app.ZqjJyNRB.js.br"
  },
  "/_nuxt/autoplay.CbYIFlEg.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"fb1-VYpuOHXspZlLcO6+fDcbR58yZsU\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 4017,
    "path": "../public/_nuxt/autoplay.CbYIFlEg.js"
  },
  "/_nuxt/app.ZqjJyNRB.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"7fc-qnp5kko4C2p3BprSB8dxwfPjYFg\"",
    "mtime": "2026-12-14T09:37:46.593Z",
    "size": 2044,
    "path": "../public/_nuxt/app.ZqjJyNRB.js.gz"
  },
  "/_nuxt/autoplay.CbYIFlEg.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"516-t9ZoEkwlS4BEVDnhfH0w7CIkRTg\"",
    "mtime": "2026-12-14T09:37:46.606Z",
    "size": 1302,
    "path": "../public/_nuxt/autoplay.CbYIFlEg.js.br"
  },
  "/_nuxt/autoplay.CbYIFlEg.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5b8-BQ523xGU2UZNmaH8iMgJcqMyc2g\"",
    "mtime": "2026-12-14T09:37:46.606Z",
    "size": 1464,
    "path": "../public/_nuxt/autoplay.CbYIFlEg.js.gz"
  },
  "/_nuxt/award-shonors.2FsE4g53.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"d08-wKE71bcjAwaLMVByC0QAYLHFPIs\"",
    "mtime": "2026-12-14T09:37:14.585Z",
    "size": 3336,
    "path": "../public/_nuxt/award-shonors.2FsE4g53.css"
  },
  "/_nuxt/award-shonors.2FsE4g53.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b4-o/XwyAOpnqaU9S9qA6y6+2LSGrg\"",
    "mtime": "2026-12-14T09:37:46.622Z",
    "size": 692,
    "path": "../public/_nuxt/award-shonors.2FsE4g53.css.br"
  },
  "/_nuxt/award-shonors.2FsE4g53.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"340-VB21C9ZC19KU109u6lYLXPneAMw\"",
    "mtime": "2026-12-14T09:37:46.622Z",
    "size": 832,
    "path": "../public/_nuxt/award-shonors.2FsE4g53.css.gz"
  },
  "/_nuxt/award-shonors.DowAUcuX.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3abb-2deLYGztT15B99eEvSNh4gLj9Oc\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 15035,
    "path": "../public/_nuxt/award-shonors.DowAUcuX.js"
  },
  "/_nuxt/award-shonors.DowAUcuX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"730-zvVvad1yJF7LK7MGOjagAsPCzdw\"",
    "mtime": "2026-12-14T09:37:46.683Z",
    "size": 1840,
    "path": "../public/_nuxt/award-shonors.DowAUcuX.js.br"
  },
  "/_nuxt/award-shonors.DowAUcuX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"942-u5lZZVYUI5QJgRWdedsqpEWoADE\"",
    "mtime": "2026-12-14T09:37:46.683Z",
    "size": 2370,
    "path": "../public/_nuxt/award-shonors.DowAUcuX.js.gz"
  },
  "/_nuxt/award-shonors.GBpRzZ3B.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4d3-tsxh8yJ/enCsmnJXVRduEPeEgb8\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 1235,
    "path": "../public/_nuxt/award-shonors.GBpRzZ3B.js"
  },
  "/_nuxt/award-shonors.GBpRzZ3B.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"251-RPExeVZhcix6+6Qdqo5/mSeGsjg\"",
    "mtime": "2026-12-14T09:37:46.695Z",
    "size": 593,
    "path": "../public/_nuxt/award-shonors.GBpRzZ3B.js.br"
  },
  "/_nuxt/award-shonors.GBpRzZ3B.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"27e-XjBe8kYjymYT6vmHz9XarLEw1oo\"",
    "mtime": "2026-12-14T09:37:46.695Z",
    "size": 638,
    "path": "../public/_nuxt/award-shonors.GBpRzZ3B.js.gz"
  },
  "/_nuxt/award-shonors.NMl9APVl.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"11a1-OBdSgGCm5p6nx+GY3lKfjZ+QKjc\"",
    "mtime": "2026-12-14T09:37:14.585Z",
    "size": 4513,
    "path": "../public/_nuxt/award-shonors.NMl9APVl.css"
  },
  "/_nuxt/award-shonors.NMl9APVl.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"357-pfB0nVnffNqWkecvh1Nc6sjGmcM\"",
    "mtime": "2026-12-14T09:37:46.711Z",
    "size": 855,
    "path": "../public/_nuxt/award-shonors.NMl9APVl.css.br"
  },
  "/_nuxt/award-shonors.NMl9APVl.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3f0-6O6CJoKFpj/D46toiQCUK/XiHMk\"",
    "mtime": "2026-12-14T09:37:46.711Z",
    "size": 1008,
    "path": "../public/_nuxt/award-shonors.NMl9APVl.css.gz"
  },
  "/_nuxt/award-shonors.TKtlLoaj.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"369c-dJrgMn240diqRg4lxn4MoaVHrjc\"",
    "mtime": "2026-12-14T09:37:14.502Z",
    "size": 13980,
    "path": "../public/_nuxt/award-shonors.TKtlLoaj.js"
  },
  "/_nuxt/award-shonors.TKtlLoaj.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"687-zNOtDz60UQfKJV/R3myVl3q7ed0\"",
    "mtime": "2026-12-14T09:37:46.785Z",
    "size": 1671,
    "path": "../public/_nuxt/award-shonors.TKtlLoaj.js.br"
  },
  "/_nuxt/award-shonors.TKtlLoaj.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"85b-NgSIEmi7NMGNWwVnv2w9QvqZFAA\"",
    "mtime": "2026-12-14T09:37:46.785Z",
    "size": 2139,
    "path": "../public/_nuxt/award-shonors.TKtlLoaj.js.gz"
  },
  "/_nuxt/bonus.CWydX7wl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ba-s7smwq9zcWZSZV5mvtwFeOKg4jU\"",
    "mtime": "2026-12-14T09:37:14.503Z",
    "size": 186,
    "path": "../public/_nuxt/bonus.CWydX7wl.js"
  },
  "/_nuxt/calendar.B6vaXwgG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"176b-JWTsyJgqL+jfkmw/Md7FyBQruGw\"",
    "mtime": "2026-12-14T09:37:14.586Z",
    "size": 5995,
    "path": "../public/_nuxt/calendar.B6vaXwgG.css"
  },
  "/_nuxt/calendar.B6vaXwgG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3d9-jQe3nFrIogPo2HFjPRkKAROVgaA\"",
    "mtime": "2026-12-14T09:37:46.800Z",
    "size": 985,
    "path": "../public/_nuxt/calendar.B6vaXwgG.css.br"
  },
  "/_nuxt/calendar.B6vaXwgG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"487-J+m00VYC+4/le4wz9I4GL+bcM+0\"",
    "mtime": "2026-12-14T09:37:46.800Z",
    "size": 1159,
    "path": "../public/_nuxt/calendar.B6vaXwgG.css.gz"
  },
  "/_nuxt/calendar.BbCcrQJP.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1de0-MdnA1KK023v/0BVCp2zi8PO/fSs\"",
    "mtime": "2026-12-14T09:37:14.503Z",
    "size": 7648,
    "path": "../public/_nuxt/calendar.BbCcrQJP.js"
  },
  "/_nuxt/calendar.BbCcrQJP.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"9e9-WWfMaFId32Kictoh2HBi393XJHM\"",
    "mtime": "2026-12-14T09:37:46.837Z",
    "size": 2537,
    "path": "../public/_nuxt/calendar.BbCcrQJP.js.br"
  },
  "/_nuxt/calendar.BbCcrQJP.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b21-483BI1z2ZvUYKGOOMNk5L2/2L0A\"",
    "mtime": "2026-12-14T09:37:46.837Z",
    "size": 2849,
    "path": "../public/_nuxt/calendar.BbCcrQJP.js.gz"
  },
  "/_nuxt/calendar.CCUZzDTO.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"565e-GS4W3VDPigB9MUXVeazbRkEjPBM\"",
    "mtime": "2026-12-14T09:37:14.586Z",
    "size": 22110,
    "path": "../public/_nuxt/calendar.CCUZzDTO.css"
  },
  "/_nuxt/calendar.CCUZzDTO.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"c83-e1ry1xqOOOPUJYK6GIqMDV7WLQ0\"",
    "mtime": "2026-12-14T09:37:46.952Z",
    "size": 3203,
    "path": "../public/_nuxt/calendar.CCUZzDTO.css.br"
  },
  "/_nuxt/calendar.CCUZzDTO.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"e3a-/3enG5FbF+PVqoUIaL4TSvAbuec\"",
    "mtime": "2026-12-14T09:37:46.952Z",
    "size": 3642,
    "path": "../public/_nuxt/calendar.CCUZzDTO.css.gz"
  },
  "/_nuxt/calendar.DGc3F3YV.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"69a-9lcojVB3Hsx/tAFX+8Sev9Ss2e0\"",
    "mtime": "2026-12-14T09:37:14.506Z",
    "size": 1690,
    "path": "../public/_nuxt/calendar.DGc3F3YV.js"
  },
  "/_nuxt/calendar.DGc3F3YV.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"330-oISfcQh0ppQljFakhY4HHBvP/RU\"",
    "mtime": "2026-12-14T09:37:46.982Z",
    "size": 816,
    "path": "../public/_nuxt/calendar.DGc3F3YV.js.br"
  },
  "/_nuxt/calendar.DGc3F3YV.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"364-eiy8u6YNqh/1v/Nqqa7vkzAMyZw\"",
    "mtime": "2026-12-14T09:37:46.982Z",
    "size": 868,
    "path": "../public/_nuxt/calendar.DGc3F3YV.js.gz"
  },
  "/_nuxt/calendar.DnVo86Am.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"630b-2z1x9DY+Qr5L+qhJjjbOYN/LM6k\"",
    "mtime": "2026-12-14T09:37:47.132Z",
    "size": 25355,
    "path": "../public/_nuxt/calendar.DnVo86Am.js.br"
  },
  "/_nuxt/calendar.DnVo86Am.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"14252-sX8HwGFgTC+CoxUSg16aOyD22eM\"",
    "mtime": "2026-12-14T09:37:14.506Z",
    "size": 82514,
    "path": "../public/_nuxt/calendar.DnVo86Am.js"
  },
  "/_nuxt/calendar.DnVo86Am.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6d82-CPTBT+AhzSMy3VFt3Mc2AUb0KMc\"",
    "mtime": "2026-12-14T09:37:47.132Z",
    "size": 28034,
    "path": "../public/_nuxt/calendar.DnVo86Am.js.gz"
  },
  "/_nuxt/cashback.D6TubNWI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ba-5s/sw2jbhm1HFDBkqh4R9rhqq0Y\"",
    "mtime": "2026-12-14T09:37:14.506Z",
    "size": 186,
    "path": "../public/_nuxt/cashback.D6TubNWI.js"
  },
  "/_nuxt/castArray.DagynbHG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8b-y6IMbFBfvUtPYAtqXAeaQGJQwrc\"",
    "mtime": "2026-12-14T09:37:14.506Z",
    "size": 139,
    "path": "../public/_nuxt/castArray.DagynbHG.js"
  },
  "/_nuxt/classroom.CWpkTupj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"151-CQ9pILjA8OTX5zsrxEOfjoMmLAM\"",
    "mtime": "2026-12-14T09:37:14.507Z",
    "size": 337,
    "path": "../public/_nuxt/classroom.CWpkTupj.js"
  },
  "/_nuxt/contact.BlwIpZkM.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"15da-vsMCnPKA2JDh66Mqg5nqR0LUiV8\"",
    "mtime": "2026-12-14T09:37:14.507Z",
    "size": 5594,
    "path": "../public/_nuxt/contact.BlwIpZkM.js"
  },
  "/_nuxt/contact.BlwIpZkM.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c3-HbHQckBq/wj751isHP3k8lweisU\"",
    "mtime": "2026-12-14T09:37:48.795Z",
    "size": 1475,
    "path": "../public/_nuxt/contact.BlwIpZkM.js.br"
  },
  "/_nuxt/contact.BlwIpZkM.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6af-HybzAOadwQWfl4xXm7SLw7r5o84\"",
    "mtime": "2026-12-14T09:37:48.795Z",
    "size": 1711,
    "path": "../public/_nuxt/contact.BlwIpZkM.js.gz"
  },
  "/_nuxt/contact.BsWHGdEC.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1718-RstBvtPpa3I5o0m2HT8OflMqmUM\"",
    "mtime": "2026-12-14T09:37:14.586Z",
    "size": 5912,
    "path": "../public/_nuxt/contact.BsWHGdEC.css"
  },
  "/_nuxt/contact.BsWHGdEC.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3c1-OPJAgVvPsK6rtWk/AgZHTKTd8a4\"",
    "mtime": "2026-12-14T09:37:48.799Z",
    "size": 961,
    "path": "../public/_nuxt/contact.BsWHGdEC.css.br"
  },
  "/_nuxt/contact.BsWHGdEC.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"46d-OqQ4kWvHt9MgWOby+7uyxhapSeU\"",
    "mtime": "2026-12-14T09:37:48.799Z",
    "size": 1133,
    "path": "../public/_nuxt/contact.BsWHGdEC.css.gz"
  },
  "/_nuxt/contact.CeopaZFR.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1479-rZ0XCl3+6DFe1L9Mru3bDbAI+Tk\"",
    "mtime": "2026-12-14T09:37:14.507Z",
    "size": 5241,
    "path": "../public/_nuxt/contact.CeopaZFR.js"
  },
  "/_nuxt/contact.CeopaZFR.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c6-YvA+csx3duGFddXBKiC47P6hYH0\"",
    "mtime": "2026-12-14T09:37:48.804Z",
    "size": 1478,
    "path": "../public/_nuxt/contact.CeopaZFR.js.br"
  },
  "/_nuxt/contact.CeopaZFR.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6a5-2AORK5J+eClBqly+7GniYvHUBp4\"",
    "mtime": "2026-12-14T09:37:48.804Z",
    "size": 1701,
    "path": "../public/_nuxt/contact.CeopaZFR.js.gz"
  },
  "/_nuxt/contact.D4cP-G5o.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4ce-Lhsdk9zDMzJNYrcPA+SWlEfL3d0\"",
    "mtime": "2026-12-14T09:37:14.507Z",
    "size": 1230,
    "path": "../public/_nuxt/contact.D4cP-G5o.js"
  },
  "/_nuxt/contact.D4cP-G5o.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"28a-T3jeK8hyRxUywcIRa2kh3QPaTDE\"",
    "mtime": "2026-12-14T09:37:48.863Z",
    "size": 650,
    "path": "../public/_nuxt/contact.D4cP-G5o.js.gz"
  },
  "/_nuxt/contact.osMVUft1.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"e8f-URNBPfj1ZzCl4DOeq7fNXYh19bk\"",
    "mtime": "2026-12-14T09:37:14.587Z",
    "size": 3727,
    "path": "../public/_nuxt/contact.osMVUft1.css"
  },
  "/_nuxt/contact.D4cP-G5o.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"258-8Ml9WvpRnttWJcaLBcQJPPoysJU\"",
    "mtime": "2026-12-14T09:37:48.863Z",
    "size": 600,
    "path": "../public/_nuxt/contact.D4cP-G5o.js.br"
  },
  "/_nuxt/contact.osMVUft1.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2f7-EwnxOBiOt2aGRkmbEQQRi9cnXQ0\"",
    "mtime": "2026-12-14T09:37:48.867Z",
    "size": 759,
    "path": "../public/_nuxt/contact.osMVUft1.css.br"
  },
  "/_nuxt/contact.osMVUft1.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"398-vin4CY6lXpgby8glkQXBYiPAD3A\"",
    "mtime": "2026-12-14T09:37:48.866Z",
    "size": 920,
    "path": "../public/_nuxt/contact.osMVUft1.css.gz"
  },
  "/_nuxt/customer-service.D4PiyjFR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"368-Ze1iWoId2rVPfUPpk9NidIIjICA\"",
    "mtime": "2026-12-14T09:37:14.508Z",
    "size": 872,
    "path": "../public/_nuxt/customer-service.D4PiyjFR.js"
  },
  "/_nuxt/customer-service.DLpAz5J7.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"3ca-ZXZbG+5C3D7O3zIFvC9cVlcyRf4\"",
    "mtime": "2026-12-14T09:37:14.589Z",
    "size": 970,
    "path": "../public/_nuxt/customer-service.DLpAz5J7.css"
  },
  "/_nuxt/dayjs.min.yw30ouOE.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1c30-ABNVP0hOJnpch+Vxtv51Rn/nuow\"",
    "mtime": "2026-12-14T09:37:14.508Z",
    "size": 7216,
    "path": "../public/_nuxt/dayjs.min.yw30ouOE.js"
  },
  "/_nuxt/dayjs.min.yw30ouOE.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"b44-unbPLuuJ9+147D2sjCVMGtagCi0\"",
    "mtime": "2026-12-14T09:37:51.769Z",
    "size": 2884,
    "path": "../public/_nuxt/dayjs.min.yw30ouOE.js.br"
  },
  "/_nuxt/default.B4t5J2yD.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4d34-km08e/I/b3l8EnjwpSr7NMC9fP4\"",
    "mtime": "2026-12-14T09:37:14.590Z",
    "size": 19764,
    "path": "../public/_nuxt/default.B4t5J2yD.css"
  },
  "/_nuxt/dayjs.min.yw30ouOE.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"c51-ievUtldG+lZqMxq6ZmA6xmW4QKg\"",
    "mtime": "2026-12-14T09:37:51.769Z",
    "size": 3153,
    "path": "../public/_nuxt/dayjs.min.yw30ouOE.js.gz"
  },
  "/_nuxt/default.B4t5J2yD.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"e40-9rm+ttEwFV482VwCC/hGtkPP39I\"",
    "mtime": "2026-12-14T09:37:52.629Z",
    "size": 3648,
    "path": "../public/_nuxt/default.B4t5J2yD.css.br"
  },
  "/_nuxt/default.B4t5J2yD.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"103e-upz69U7fneQpaNiMI4pBuNQXy3M\"",
    "mtime": "2026-12-14T09:37:52.629Z",
    "size": 4158,
    "path": "../public/_nuxt/default.B4t5J2yD.css.gz"
  },
  "/_nuxt/default.gwj6xja-.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"db55-45uiSUkRYqHIC4X7zJ0pul7DoQs\"",
    "mtime": "2026-12-14T09:37:14.508Z",
    "size": 56149,
    "path": "../public/_nuxt/default.gwj6xja-.js"
  },
  "/_nuxt/default.gwj6xja-.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4389-R8BfLX4+rwwAEraXc37EpbmCR80\"",
    "mtime": "2026-12-14T09:37:52.635Z",
    "size": 17289,
    "path": "../public/_nuxt/default.gwj6xja-.js.br"
  },
  "/_nuxt/default.gwj6xja-.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4b6e-egyFY+uv/M8MQF4qOXQPZEVWj44\"",
    "mtime": "2026-12-14T09:37:52.635Z",
    "size": 19310,
    "path": "../public/_nuxt/default.gwj6xja-.js.gz"
  },
  "/_nuxt/defu.qMiggdx0.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1674-sONoP8cChLwcsBaixBTz/y/6JV4\"",
    "mtime": "2026-12-14T09:37:14.508Z",
    "size": 5748,
    "path": "../public/_nuxt/defu.qMiggdx0.js"
  },
  "/_nuxt/defu.qMiggdx0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"89e-5lWwpleG23qtxohdgIYarS4Slbg\"",
    "mtime": "2026-12-14T09:37:52.711Z",
    "size": 2206,
    "path": "../public/_nuxt/defu.qMiggdx0.js.br"
  },
  "/_nuxt/defu.qMiggdx0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"967-OAxqRAmMFR6TDnF3ShtLBQeWRMw\"",
    "mtime": "2026-12-14T09:37:52.710Z",
    "size": 2407,
    "path": "../public/_nuxt/defu.qMiggdx0.js.gz"
  },
  "/_nuxt/detail.B73CDloy.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1494-Tr6ycX73Tk+ICYw57GI4KkKemgk\"",
    "mtime": "2026-12-14T09:37:14.509Z",
    "size": 5268,
    "path": "../public/_nuxt/detail.B73CDloy.js"
  },
  "/_nuxt/detail.B73CDloy.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"8d8-QNHKkzF396HKE/mGJm9ykYkWD+U\"",
    "mtime": "2026-12-14T09:37:52.714Z",
    "size": 2264,
    "path": "../public/_nuxt/detail.B73CDloy.js.br"
  },
  "/_nuxt/detail.B73CDloy.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a10-9aJ5MWWv0mz1ObJ0n+xvKnbVfe8\"",
    "mtime": "2026-12-14T09:37:52.714Z",
    "size": 2576,
    "path": "../public/_nuxt/detail.B73CDloy.js.gz"
  },
  "/_nuxt/detail.COo33HvE.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5b3-BUq2VABFX8lZMcmyWJXLq4k62lg\"",
    "mtime": "2026-12-14T09:37:14.590Z",
    "size": 1459,
    "path": "../public/_nuxt/detail.COo33HvE.css"
  },
  "/_nuxt/detail.COo33HvE.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"19b-AB8cz7CbLbyeIOYzr/icPDqZs2Y\"",
    "mtime": "2026-12-14T09:37:52.718Z",
    "size": 411,
    "path": "../public/_nuxt/detail.COo33HvE.css.br"
  },
  "/_nuxt/detail.COo33HvE.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1fd-HANg05EO5PMgyHtZ+zSh5yx4haY\"",
    "mtime": "2026-12-14T09:37:52.718Z",
    "size": 509,
    "path": "../public/_nuxt/detail.COo33HvE.css.gz"
  },
  "/_nuxt/detail.ePPFEzS2.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"75b-dXBQJZZBBhGuS0fwu4kqUFNATO0\"",
    "mtime": "2026-12-14T09:37:14.590Z",
    "size": 1883,
    "path": "../public/_nuxt/detail.ePPFEzS2.css"
  },
  "/_nuxt/detail.ePPFEzS2.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"23d-jqAyU+Z29VPtgTINO3N71AvB/tc\"",
    "mtime": "2026-12-14T09:37:53.077Z",
    "size": 573,
    "path": "../public/_nuxt/detail.ePPFEzS2.css.gz"
  },
  "/_nuxt/detail.ePPFEzS2.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1cd-i9jpmayahNsEqQn1U3AORYRLBg8\"",
    "mtime": "2026-12-14T09:37:53.077Z",
    "size": 461,
    "path": "../public/_nuxt/detail.ePPFEzS2.css.br"
  },
  "/_nuxt/detail.NL-qAeT8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"c14-RBme9x+z5wiojehsJIDg/03q9QQ\"",
    "mtime": "2026-12-14T09:37:14.509Z",
    "size": 3092,
    "path": "../public/_nuxt/detail.NL-qAeT8.js"
  },
  "/_nuxt/detail.NL-qAeT8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4f0-8xRgkXPIcMlgaxDi1sveHkhPxLM\"",
    "mtime": "2026-12-14T09:37:53.080Z",
    "size": 1264,
    "path": "../public/_nuxt/detail.NL-qAeT8.js.br"
  },
  "/_nuxt/detail.NL-qAeT8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"57b-Yk1s7gDw2VdhMM+hYJISitnAWJ8\"",
    "mtime": "2026-12-14T09:37:53.080Z",
    "size": 1403,
    "path": "../public/_nuxt/detail.NL-qAeT8.js.gz"
  },
  "/_nuxt/entry.BFW8Vd--.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"f557-bY0uUk3/0r0q4tVIQQNzoZ6eXqc\"",
    "mtime": "2026-12-14T09:37:53.117Z",
    "size": 62807,
    "path": "../public/_nuxt/entry.BFW8Vd--.js.br"
  },
  "/_nuxt/entry.BFW8Vd--.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"32695-4UqpboDQa74t7bFkFA4H9DOmh/I\"",
    "mtime": "2026-12-14T09:37:14.491Z",
    "size": 206485,
    "path": "../public/_nuxt/entry.BFW8Vd--.js"
  },
  "/_nuxt/entry.BFW8Vd--.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"11ae4-PNY3GlqP4DnepLKL7NPTMoonQhU\"",
    "mtime": "2026-12-14T09:37:53.121Z",
    "size": 72420,
    "path": "../public/_nuxt/entry.BFW8Vd--.js.gz"
  },
  "/_nuxt/entry.Cm4jWgEs.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"7916-SsZ5mxlIygz1M34ok43MgYcigt0\"",
    "mtime": "2026-12-14T09:37:14.590Z",
    "size": 30998,
    "path": "../public/_nuxt/entry.Cm4jWgEs.css"
  },
  "/_nuxt/entry.Cm4jWgEs.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1409-sh7pVMfwLA0zZo1+6lGNdHIesdg\"",
    "mtime": "2026-12-14T09:37:53.157Z",
    "size": 5129,
    "path": "../public/_nuxt/entry.Cm4jWgEs.css.br"
  },
  "/_nuxt/entry.Cm4jWgEs.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"166f-xiS0kj8TBPxvAf3LBJCv+dvTWOY\"",
    "mtime": "2026-12-14T09:37:53.154Z",
    "size": 5743,
    "path": "../public/_nuxt/entry.Cm4jWgEs.css.gz"
  },
  "/_nuxt/error.BozjFUt0.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1500-Wpi6YQNX0o7trn9ro2qYXIx8EHQ\"",
    "mtime": "2026-12-14T09:37:14.509Z",
    "size": 5376,
    "path": "../public/_nuxt/error.BozjFUt0.js"
  },
  "/_nuxt/error.BozjFUt0.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"893-v4QwbEE0BAfTE+Vn/2XmuEg8E0M\"",
    "mtime": "2026-12-14T09:37:53.156Z",
    "size": 2195,
    "path": "../public/_nuxt/error.BozjFUt0.js.br"
  },
  "/_nuxt/error.BozjFUt0.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"980-GwMqRMPvbMhMbpJ5ULQbJjhd0vQ\"",
    "mtime": "2026-12-14T09:37:53.155Z",
    "size": 2432,
    "path": "../public/_nuxt/error.BozjFUt0.js.gz"
  },
  "/_nuxt/event.C0UNZpuw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4d-1HY+7n5JlWiAFB9Vl/sUjpJN9/g\"",
    "mtime": "2026-12-14T09:37:14.509Z",
    "size": 77,
    "path": "../public/_nuxt/event.C0UNZpuw.js"
  },
  "/_nuxt/flash.2d4Ju5sN.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"dcb-kfRw03T6s2q+DyUz7IthsK3M2mc\"",
    "mtime": "2026-12-14T09:37:14.509Z",
    "size": 3531,
    "path": "../public/_nuxt/flash.2d4Ju5sN.js"
  },
  "/_nuxt/flash.2d4Ju5sN.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"571-j4boR70zqFKmRyHAF3z756ntBGA\"",
    "mtime": "2026-12-14T09:37:53.187Z",
    "size": 1393,
    "path": "../public/_nuxt/flash.2d4Ju5sN.js.br"
  },
  "/_nuxt/flash.2d4Ju5sN.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"60f-8s/tQTQk97ortIOTmdR8OC0shis\"",
    "mtime": "2026-12-14T09:37:53.186Z",
    "size": 1551,
    "path": "../public/_nuxt/flash.2d4Ju5sN.js.gz"
  },
  "/_nuxt/flash.9d2sv700.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"54e-xqqt4Dkp76ctE7HvOew1Fzce+h4\"",
    "mtime": "2026-12-14T09:37:14.517Z",
    "size": 1358,
    "path": "../public/_nuxt/flash.9d2sv700.js"
  },
  "/_nuxt/flash.9d2sv700.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2a2-P1ILdAod/Z8IgGU7NA2RaRhb0Ss\"",
    "mtime": "2026-12-14T09:37:53.187Z",
    "size": 674,
    "path": "../public/_nuxt/flash.9d2sv700.js.br"
  },
  "/_nuxt/flash.9d2sv700.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d8-He0vrqQhHssn6icAyk0pBEBpDHg\"",
    "mtime": "2026-12-14T09:37:53.187Z",
    "size": 728,
    "path": "../public/_nuxt/flash.9d2sv700.js.gz"
  },
  "/_nuxt/flash.BUETxrZG.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"ab9-WqeZp9H1qGRUJ0hbbqAvfQ6GqTk\"",
    "mtime": "2026-12-14T09:37:14.590Z",
    "size": 2745,
    "path": "../public/_nuxt/flash.BUETxrZG.css"
  },
  "/_nuxt/flash.BUETxrZG.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1ef-mOQX0XVVLZfsnyR5mi/EW4U5cF8\"",
    "mtime": "2026-12-14T09:37:53.188Z",
    "size": 495,
    "path": "../public/_nuxt/flash.BUETxrZG.css.br"
  },
  "/_nuxt/flash.BUETxrZG.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"24a-cj0LtpKqk5Pfdpmp07MFOEl3C/I\"",
    "mtime": "2026-12-14T09:37:53.187Z",
    "size": 586,
    "path": "../public/_nuxt/flash.BUETxrZG.css.gz"
  },
  "/_nuxt/flash.D6pbi6zg.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"996-YMyVtfk5hu5NlYxmUlm9XLC1wQ0\"",
    "mtime": "2026-12-14T09:37:14.600Z",
    "size": 2454,
    "path": "../public/_nuxt/flash.D6pbi6zg.css"
  },
  "/_nuxt/flash.D6pbi6zg.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1da-N6JXRdimB5p6df1oPKBSRiNte0k\"",
    "mtime": "2026-12-14T09:37:53.215Z",
    "size": 474,
    "path": "../public/_nuxt/flash.D6pbi6zg.css.br"
  },
  "/_nuxt/flash.D6pbi6zg.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"236-rteFouLPjde4Vc828f3xXb620z8\"",
    "mtime": "2026-12-14T09:37:53.213Z",
    "size": 566,
    "path": "../public/_nuxt/flash.D6pbi6zg.css.gz"
  },
  "/_nuxt/flash.DbZtkbZ7.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"a3b-Z+JAcWtdAoJrsrnmUNAgH3grQys\"",
    "mtime": "2026-12-14T09:37:14.534Z",
    "size": 2619,
    "path": "../public/_nuxt/flash.DbZtkbZ7.js"
  },
  "/_nuxt/flash.DbZtkbZ7.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4d3-ADQSFoOvo37tFcwW7ZQSirFe0wA\"",
    "mtime": "2026-12-14T09:37:53.247Z",
    "size": 1235,
    "path": "../public/_nuxt/flash.DbZtkbZ7.js.br"
  },
  "/_nuxt/flash.DbZtkbZ7.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"548-y0xom0BcUr75ZwYvZmAwfxx002s\"",
    "mtime": "2026-12-14T09:37:53.224Z",
    "size": 1352,
    "path": "../public/_nuxt/flash.DbZtkbZ7.js.gz"
  },
  "/_nuxt/foot.5uCxA_W-.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"79d-9XWaqjCqY4CmLS/esXgiWY3pLfM\"",
    "mtime": "2026-12-14T09:37:14.611Z",
    "size": 1949,
    "path": "../public/_nuxt/foot.5uCxA_W-.css"
  },
  "/_nuxt/foot.5uCxA_W-.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1b8-z6afATDYTFvpkpLdJvy8HENce0I\"",
    "mtime": "2026-12-14T09:37:53.216Z",
    "size": 440,
    "path": "../public/_nuxt/foot.5uCxA_W-.css.br"
  },
  "/_nuxt/foot.5uCxA_W-.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"221-mZQxTgzuoZ5IFKVOeQrQHrAVJCc\"",
    "mtime": "2026-12-14T09:37:53.215Z",
    "size": 545,
    "path": "../public/_nuxt/foot.5uCxA_W-.css.gz"
  },
  "/_nuxt/foot.B__WxQHT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"61d-reh5IbZ71e1vAAFylCyhgxQjRJs\"",
    "mtime": "2026-12-14T09:37:53.275Z",
    "size": 1565,
    "path": "../public/_nuxt/foot.B__WxQHT.js.br"
  },
  "/_nuxt/foot.B__WxQHT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f1c-VKYNhchfy+dlOX1bT4vifi+w1+4\"",
    "mtime": "2026-12-14T09:37:14.534Z",
    "size": 3868,
    "path": "../public/_nuxt/foot.B__WxQHT.js"
  },
  "/_nuxt/foot.B__WxQHT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6cc-WXGBwbSTtl3mHd4pr/03HU+g9d4\"",
    "mtime": "2026-12-14T09:37:53.275Z",
    "size": 1740,
    "path": "../public/_nuxt/foot.B__WxQHT.js.gz"
  },
  "/_nuxt/foot.JBIpuQje.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"fae-1B4cTbhQfMsuJfqZ02U3oTNVPYY\"",
    "mtime": "2026-12-14T09:37:14.535Z",
    "size": 4014,
    "path": "../public/_nuxt/foot.JBIpuQje.js"
  },
  "/_nuxt/foot.JBIpuQje.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"639-/nPckgfgdqrASkPvkn2R02TwrRw\"",
    "mtime": "2026-12-14T09:37:53.279Z",
    "size": 1593,
    "path": "../public/_nuxt/foot.JBIpuQje.js.br"
  },
  "/_nuxt/foot.JBIpuQje.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6e4-WojHfHWsa4uo4KsYxx3q7Ard0Po\"",
    "mtime": "2026-12-14T09:37:53.279Z",
    "size": 1764,
    "path": "../public/_nuxt/foot.JBIpuQje.js.gz"
  },
  "/_nuxt/foot.Qinwm4m8.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"794-d07wV5/HdQ8UyptSNxeC66X4Be4\"",
    "mtime": "2026-12-14T09:37:14.611Z",
    "size": 1940,
    "path": "../public/_nuxt/foot.Qinwm4m8.css"
  },
  "/_nuxt/foot.Qinwm4m8.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1c8-wstSDW7W9WvK7PrzhaPBsULZyMk\"",
    "mtime": "2026-12-14T09:37:53.299Z",
    "size": 456,
    "path": "../public/_nuxt/foot.Qinwm4m8.css.br"
  },
  "/_nuxt/foot.Qinwm4m8.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"222-FoTPoyWsroQRCIc4j/Z4A/bg3dA\"",
    "mtime": "2026-12-14T09:37:53.297Z",
    "size": 546,
    "path": "../public/_nuxt/foot.Qinwm4m8.css.gz"
  },
  "/_nuxt/guide.BZ0EKjGt.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"16ae-jLu6ZOoFft/FREYjQji8rvFVOsc\"",
    "mtime": "2026-12-14T09:37:14.535Z",
    "size": 5806,
    "path": "../public/_nuxt/guide.BZ0EKjGt.js"
  },
  "/_nuxt/guide.BZ0EKjGt.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"918-U25V985wVTpXWrDfss7m4YES5dM\"",
    "mtime": "2026-12-14T09:37:53.332Z",
    "size": 2328,
    "path": "../public/_nuxt/guide.BZ0EKjGt.js.br"
  },
  "/_nuxt/guide.BZ0EKjGt.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a42-gvGNJevPFFwx3Btum9oqzX+afps\"",
    "mtime": "2026-12-14T09:37:53.332Z",
    "size": 2626,
    "path": "../public/_nuxt/guide.BZ0EKjGt.js.gz"
  },
  "/_nuxt/guide.CNCxtPlw.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"176a-ozneC1XmrvGL4B119D0UHlmOKjc\"",
    "mtime": "2026-12-14T09:37:14.612Z",
    "size": 5994,
    "path": "../public/_nuxt/guide.CNCxtPlw.css"
  },
  "/_nuxt/guide.CNCxtPlw.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3b7-WZgGYjisSlcrCTRZzwqhs3oc6lQ\"",
    "mtime": "2026-12-14T09:37:53.341Z",
    "size": 951,
    "path": "../public/_nuxt/guide.CNCxtPlw.css.br"
  },
  "/_nuxt/guide.CNCxtPlw.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"46d-+huroiCOeiHJl+XnyzPLyeSjMEo\"",
    "mtime": "2026-12-14T09:37:53.341Z",
    "size": 1133,
    "path": "../public/_nuxt/guide.CNCxtPlw.css.gz"
  },
  "/_nuxt/guide.DEx6dPUy.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1658-+cI2ye4d/gP1OXWrYM4dhc0gNp0\"",
    "mtime": "2026-12-14T09:37:14.612Z",
    "size": 5720,
    "path": "../public/_nuxt/guide.DEx6dPUy.css"
  },
  "/_nuxt/guide.DEx6dPUy.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"37b-bcY7TLtVEgt4a5h1yim4O32jlYI\"",
    "mtime": "2026-12-14T09:37:53.361Z",
    "size": 891,
    "path": "../public/_nuxt/guide.DEx6dPUy.css.br"
  },
  "/_nuxt/guide.SvtbcANJ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1683-fjU/01sw/YnIJfyQHFDvLtXtUBU\"",
    "mtime": "2026-12-14T09:37:14.535Z",
    "size": 5763,
    "path": "../public/_nuxt/guide.SvtbcANJ.js"
  },
  "/_nuxt/guide.DEx6dPUy.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"434-y6bcQ+VpMpLeUFvNtaPOONOY4EQ\"",
    "mtime": "2026-12-14T09:37:53.361Z",
    "size": 1076,
    "path": "../public/_nuxt/guide.DEx6dPUy.css.gz"
  },
  "/_nuxt/guide.SvtbcANJ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"908-9fEMmof5HIGBwkd1CgZESxxt+e0\"",
    "mtime": "2026-12-14T09:37:53.626Z",
    "size": 2312,
    "path": "../public/_nuxt/guide.SvtbcANJ.js.br"
  },
  "/_nuxt/guide.SvtbcANJ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"a30-n0pGg7s4Wx3Vw7GJ5McLTret9D8\"",
    "mtime": "2026-12-14T09:37:53.626Z",
    "size": 2608,
    "path": "../public/_nuxt/guide.SvtbcANJ.js.gz"
  },
  "/_nuxt/head.BENdVqD7.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1987-EGE7X+71SimpYxDAzXVcLPI6HA8\"",
    "mtime": "2026-12-14T09:37:14.612Z",
    "size": 6535,
    "path": "../public/_nuxt/head.BENdVqD7.css"
  },
  "/_nuxt/head.BENdVqD7.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3c0-NBWB6dr2Qn/2nNvbX2GJ9RhsKn8\"",
    "mtime": "2026-12-14T09:37:53.635Z",
    "size": 960,
    "path": "../public/_nuxt/head.BENdVqD7.css.br"
  },
  "/_nuxt/head.BENdVqD7.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"473-9GepJwcbouWGeNg6IC7sij5qS4A\"",
    "mtime": "2026-12-14T09:37:53.635Z",
    "size": 1139,
    "path": "../public/_nuxt/head.BENdVqD7.css.gz"
  },
  "/_nuxt/head.BMGgNrEL.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"16f7-CDwfAkajvTi0gjDfZetvRXXkGRU\"",
    "mtime": "2026-12-14T09:37:14.612Z",
    "size": 5879,
    "path": "../public/_nuxt/head.BMGgNrEL.css"
  },
  "/_nuxt/head.BMGgNrEL.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"490-129NNTffsWImTxwBT4JHA2VsqJw\"",
    "mtime": "2026-12-14T09:37:53.657Z",
    "size": 1168,
    "path": "../public/_nuxt/head.BMGgNrEL.css.br"
  },
  "/_nuxt/head.BMGgNrEL.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"563-Kn1ldtYAaluXtDyz4SWIspKhPLQ\"",
    "mtime": "2026-12-14T09:37:53.657Z",
    "size": 1379,
    "path": "../public/_nuxt/head.BMGgNrEL.css.gz"
  },
  "/_nuxt/head.BmsyyshU.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"105b-Rlh8+f4YAB+Tl6C6uyZP86T3oMI\"",
    "mtime": "2026-12-14T09:37:14.535Z",
    "size": 4187,
    "path": "../public/_nuxt/head.BmsyyshU.js"
  },
  "/_nuxt/head.BmsyyshU.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"7c6-kcMuDan4PUX7Lo2OTgwemq9nhAM\"",
    "mtime": "2026-12-14T09:37:53.742Z",
    "size": 1990,
    "path": "../public/_nuxt/head.BmsyyshU.js.gz"
  },
  "/_nuxt/head.BmsyyshU.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"6ef-G564N5JkX3MmxZt74JQAkMEbFlw\"",
    "mtime": "2026-12-14T09:37:53.742Z",
    "size": 1775,
    "path": "../public/_nuxt/head.BmsyyshU.js.br"
  },
  "/_nuxt/head.BQWM21H-.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3917-dcKZ7NQrM/iSKaCE4c6NYIH0wYA\"",
    "mtime": "2026-12-14T09:37:14.535Z",
    "size": 14615,
    "path": "../public/_nuxt/head.BQWM21H-.js"
  },
  "/_nuxt/head.BQWM21H-.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"13fb-stXPtwfR6KDXzFJDx6TMJxW/3Gc\"",
    "mtime": "2026-12-14T09:37:53.758Z",
    "size": 5115,
    "path": "../public/_nuxt/head.BQWM21H-.js.br"
  },
  "/_nuxt/head.BQWM21H-.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"15e8-tuPU+/kJDpvMtTTT4idzerLEeYM\"",
    "mtime": "2026-12-14T09:37:53.758Z",
    "size": 5608,
    "path": "../public/_nuxt/head.BQWM21H-.js.gz"
  },
  "/_nuxt/head.BwF3nAyD.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"26c7-PyLV4UJtdZZA/tlM4I9ThK+WUww\"",
    "mtime": "2026-12-14T09:37:14.535Z",
    "size": 9927,
    "path": "../public/_nuxt/head.BwF3nAyD.js"
  },
  "/_nuxt/head.BwF3nAyD.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"e2c-Ha9aWASovwk9rohtsMMS9GPBMr8\"",
    "mtime": "2026-12-14T09:37:53.774Z",
    "size": 3628,
    "path": "../public/_nuxt/head.BwF3nAyD.js.br"
  },
  "/_nuxt/head.BwF3nAyD.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"fa7-4pPatAs2vxGk/Q84jmHT8OD86QA\"",
    "mtime": "2026-12-14T09:37:53.774Z",
    "size": 4007,
    "path": "../public/_nuxt/head.BwF3nAyD.js.gz"
  },
  "/_nuxt/header.CmuwdVKu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"238-/QAsHct7XAEIWueZOxUgbFeuAgg\"",
    "mtime": "2026-12-14T09:37:14.544Z",
    "size": 568,
    "path": "../public/_nuxt/header.CmuwdVKu.js"
  },
  "/_nuxt/help-account.BV2dY7g2.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"d9f-x/TDZuamVnJuxEF4Xa2z9K/xm50\"",
    "mtime": "2026-12-14T09:37:14.544Z",
    "size": 3487,
    "path": "../public/_nuxt/help-account.BV2dY7g2.js"
  },
  "/_nuxt/help-account.BV2dY7g2.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5d2-++tcqv/LtrlYgAygha/9h06kBNY\"",
    "mtime": "2026-12-14T09:37:55.950Z",
    "size": 1490,
    "path": "../public/_nuxt/help-account.BV2dY7g2.js.br"
  },
  "/_nuxt/help-account.BV2dY7g2.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"666-Zy7EazJlri1Mtui5BU4H0V86RNI\"",
    "mtime": "2026-12-14T09:37:55.949Z",
    "size": 1638,
    "path": "../public/_nuxt/help-account.BV2dY7g2.js.gz"
  },
  "/_nuxt/help-account.B_xdZub_.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"ddf-hYReRRWAEJQf+cZ68J640m1A3Os\"",
    "mtime": "2026-12-14T09:37:14.613Z",
    "size": 3551,
    "path": "../public/_nuxt/help-account.B_xdZub_.css"
  },
  "/_nuxt/help-account.B_xdZub_.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"241-tcgcyRJ1yj2ZhcnYZx20NZ9jG64\"",
    "mtime": "2026-12-14T09:37:55.967Z",
    "size": 577,
    "path": "../public/_nuxt/help-account.B_xdZub_.css.br"
  },
  "/_nuxt/help-account.B_xdZub_.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d8-TV3175szD0soMxug3cgK2BvRIf0\"",
    "mtime": "2026-12-14T09:37:55.967Z",
    "size": 728,
    "path": "../public/_nuxt/help-account.B_xdZub_.css.gz"
  },
  "/_nuxt/help-account.CU062E-Q.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"e0f-6FIPxVlpj981mJRR08NpSt4TZQU\"",
    "mtime": "2026-12-14T09:37:14.545Z",
    "size": 3599,
    "path": "../public/_nuxt/help-account.CU062E-Q.js"
  },
  "/_nuxt/help-account.CU062E-Q.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"60e-uFksk0nf6f1N76Bv7qpMYOCKNR4\"",
    "mtime": "2026-12-14T09:37:55.973Z",
    "size": 1550,
    "path": "../public/_nuxt/help-account.CU062E-Q.js.br"
  },
  "/_nuxt/help-account.CU062E-Q.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6b9-dVltYv8TUwoNP3yBVDTl2Hz1IqY\"",
    "mtime": "2026-12-14T09:37:55.973Z",
    "size": 1721,
    "path": "../public/_nuxt/help-account.CU062E-Q.js.gz"
  },
  "/_nuxt/help-account.CuTZhLIW.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"23d-42rxnn8D3fTbMxarIeKSW9WXjp8\"",
    "mtime": "2026-12-14T09:37:58.327Z",
    "size": 573,
    "path": "../public/_nuxt/help-account.CuTZhLIW.css.br"
  },
  "/_nuxt/help-account.CuTZhLIW.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"d60-YAu20DVIlvaJHzU7LO0quHkdevs\"",
    "mtime": "2026-12-14T09:37:14.613Z",
    "size": 3424,
    "path": "../public/_nuxt/help-account.CuTZhLIW.css"
  },
  "/_nuxt/help-account.CuTZhLIW.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c1-0FlTk0YB82e/4svKbRNFSz8p0CM\"",
    "mtime": "2026-12-14T09:37:58.327Z",
    "size": 705,
    "path": "../public/_nuxt/help-account.CuTZhLIW.css.gz"
  },
  "/_nuxt/help.ChktCD8g.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1250-Vw137OwQTCV15TAA2BrD7PvwOv8\"",
    "mtime": "2026-12-14T09:37:14.613Z",
    "size": 4688,
    "path": "../public/_nuxt/help.ChktCD8g.css"
  },
  "/_nuxt/help.ChktCD8g.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"35b-1pX7uckRqo2wK44s0D37+zwWIpU\"",
    "mtime": "2026-12-14T09:37:58.358Z",
    "size": 859,
    "path": "../public/_nuxt/help.ChktCD8g.css.br"
  },
  "/_nuxt/help.ChktCD8g.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"42f-jdTlYT5DHG+Pdwi5Y9bPMNjKTsg\"",
    "mtime": "2026-12-14T09:37:58.358Z",
    "size": 1071,
    "path": "../public/_nuxt/help.ChktCD8g.css.gz"
  },
  "/_nuxt/help.CHwSOnld.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"527-WHZqghnm9oHgHYBOg/LlXkjXL/Y\"",
    "mtime": "2026-12-14T09:37:14.546Z",
    "size": 1319,
    "path": "../public/_nuxt/help.CHwSOnld.js"
  },
  "/_nuxt/help.CHwSOnld.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"299-rbnNPePVrgIxVVNwGy7k8D9A5Gg\"",
    "mtime": "2026-12-14T09:37:58.371Z",
    "size": 665,
    "path": "../public/_nuxt/help.CHwSOnld.js.br"
  },
  "/_nuxt/help.CHwSOnld.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c9-h8v2CMRmPx9U0ZCumYt4djXI9aY\"",
    "mtime": "2026-12-14T09:37:58.371Z",
    "size": 713,
    "path": "../public/_nuxt/help.CHwSOnld.js.gz"
  },
  "/_nuxt/help.D_rq6MyS.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f88-en0QjrAcwRbjeJ4Ae2Kb7UvMJDI\"",
    "mtime": "2026-12-14T09:37:14.546Z",
    "size": 3976,
    "path": "../public/_nuxt/help.D_rq6MyS.js"
  },
  "/_nuxt/help.D_rq6MyS.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"65b-oxGAtkSmOJQzx2EESt3MrfFrwj0\"",
    "mtime": "2026-12-14T09:37:58.433Z",
    "size": 1627,
    "path": "../public/_nuxt/help.D_rq6MyS.js.br"
  },
  "/_nuxt/help.D_rq6MyS.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6f8-C5uc/+W0gLxgQMLFX0EUwu9BUkc\"",
    "mtime": "2026-12-14T09:37:58.432Z",
    "size": 1784,
    "path": "../public/_nuxt/help.D_rq6MyS.js.gz"
  },
  "/_nuxt/help.PpEd5Nb-.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"106a-Q5ISxLXNU09vzoyciTAktSi1cuU\"",
    "mtime": "2026-12-14T09:37:14.614Z",
    "size": 4202,
    "path": "../public/_nuxt/help.PpEd5Nb-.css"
  },
  "/_nuxt/help.PpEd5Nb-.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"32f-PXjyeDHp2ebQCrpOhvblmIVD0FQ\"",
    "mtime": "2026-12-14T09:37:58.438Z",
    "size": 815,
    "path": "../public/_nuxt/help.PpEd5Nb-.css.br"
  },
  "/_nuxt/help.PpEd5Nb-.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3fe-Jz4vjLdKVyzmm55Re/WSJr/oa9w\"",
    "mtime": "2026-12-14T09:37:58.438Z",
    "size": 1022,
    "path": "../public/_nuxt/help.PpEd5Nb-.css.gz"
  },
  "/_nuxt/help._mOYnXAw.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f86-icih9nbToCVnrqWlMi8jlqIbalk\"",
    "mtime": "2026-12-14T09:37:14.546Z",
    "size": 3974,
    "path": "../public/_nuxt/help._mOYnXAw.js"
  },
  "/_nuxt/help._mOYnXAw.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"64b-EV8oYWeKpJe7T6j9d/NDg6nn6lI\"",
    "mtime": "2026-12-14T09:37:58.453Z",
    "size": 1611,
    "path": "../public/_nuxt/help._mOYnXAw.js.br"
  },
  "/_nuxt/help._mOYnXAw.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6f5-3XzPwmLZhSlzYZjpuCG8WzrapWE\"",
    "mtime": "2026-12-14T09:37:58.453Z",
    "size": 1781,
    "path": "../public/_nuxt/help._mOYnXAw.js.gz"
  },
  "/_nuxt/home.CB6K3kAG.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"62a7-jnBpQQkiNcBdUB4TZCITkpNtf2U\"",
    "mtime": "2026-12-14T09:37:14.546Z",
    "size": 25255,
    "path": "../public/_nuxt/home.CB6K3kAG.js"
  },
  "/_nuxt/home.CB6K3kAG.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1910-b7u05gmIW2IYpE/tl1JDjtg5saI\"",
    "mtime": "2026-12-14T09:37:58.554Z",
    "size": 6416,
    "path": "../public/_nuxt/home.CB6K3kAG.js.gz"
  },
  "/_nuxt/home.CB6K3kAG.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1514-8W9Pu4OhY7nddVMecSqFjLlEbfM\"",
    "mtime": "2026-12-14T09:37:58.554Z",
    "size": 5396,
    "path": "../public/_nuxt/home.CB6K3kAG.js.br"
  },
  "/_nuxt/home.CEeTrYNO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"7dfa-PRQdDNP7FgxDhI3Zpvj6f0N76M4\"",
    "mtime": "2026-12-14T09:37:14.547Z",
    "size": 32250,
    "path": "../public/_nuxt/home.CEeTrYNO.js"
  },
  "/_nuxt/home.CEeTrYNO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1e37-JND/z6j8FMKutcY5X85WCnULbXI\"",
    "mtime": "2026-12-14T09:37:58.591Z",
    "size": 7735,
    "path": "../public/_nuxt/home.CEeTrYNO.js.br"
  },
  "/_nuxt/home.CEeTrYNO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"22d9-+bHFzQAmhs/4MNButV0Hi/WwpEY\"",
    "mtime": "2026-12-14T09:37:58.591Z",
    "size": 8921,
    "path": "../public/_nuxt/home.CEeTrYNO.js.gz"
  },
  "/_nuxt/home.DgrCPeu0.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5672-tWkuBAaQuj9etILRsLMGyiyHTEM\"",
    "mtime": "2026-12-14T09:37:14.614Z",
    "size": 22130,
    "path": "../public/_nuxt/home.DgrCPeu0.css"
  },
  "/_nuxt/home.DgrCPeu0.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"988-JhhnUsKM8RoItVpTpy7Lmt+vQjk\"",
    "mtime": "2026-12-14T09:37:58.590Z",
    "size": 2440,
    "path": "../public/_nuxt/home.DgrCPeu0.css.br"
  },
  "/_nuxt/home.DgrCPeu0.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ad0-SaWMH4KPOHLraHwxvZvl+rbROVY\"",
    "mtime": "2026-12-14T09:37:58.590Z",
    "size": 2768,
    "path": "../public/_nuxt/home.DgrCPeu0.css.gz"
  },
  "/_nuxt/home.oZp69SNR.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"540d-cwVeVo+TclweRBrlewu0UQeQNlU\"",
    "mtime": "2026-12-14T09:37:14.614Z",
    "size": 21517,
    "path": "../public/_nuxt/home.oZp69SNR.css"
  },
  "/_nuxt/home.oZp69SNR.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"9bf-cWf4HFz+4y5wBKfhpIYsVkZIsgA\"",
    "mtime": "2026-12-14T09:37:58.694Z",
    "size": 2495,
    "path": "../public/_nuxt/home.oZp69SNR.css.br"
  },
  "/_nuxt/home.oZp69SNR.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b27-h0v8KYdcEqhDjak7RLGOhdiqqFQ\"",
    "mtime": "2026-12-14T09:37:58.694Z",
    "size": 2855,
    "path": "../public/_nuxt/home.oZp69SNR.css.gz"
  },
  "/_nuxt/index.DZvsOz6z.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6a6-P1cti5SaDt+JaUilnJ+/0L5FVXY\"",
    "mtime": "2026-12-14T09:37:14.547Z",
    "size": 1702,
    "path": "../public/_nuxt/index.DZvsOz6z.js"
  },
  "/_nuxt/index.DZvsOz6z.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"337-gILGk/NvggkaNhAVis592wNOvDQ\"",
    "mtime": "2026-12-14T09:37:58.697Z",
    "size": 823,
    "path": "../public/_nuxt/index.DZvsOz6z.js.br"
  },
  "/_nuxt/index.DZvsOz6z.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"383-Ic3TH1pq7CsfV0xnKoJ+YMLEG7I\"",
    "mtime": "2026-12-14T09:37:58.697Z",
    "size": 899,
    "path": "../public/_nuxt/index.DZvsOz6z.js.gz"
  },
  "/_nuxt/invite.tWUdOM3h.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"408-AW4fJObbGi3llHkSMvCM+MKmObM\"",
    "mtime": "2026-12-14T09:37:14.557Z",
    "size": 1032,
    "path": "../public/_nuxt/invite.tWUdOM3h.js"
  },
  "/_nuxt/invite.tWUdOM3h.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"233-hmGEQaFaNjH41jeTfuL+RZbv8UU\"",
    "mtime": "2026-12-14T09:37:58.698Z",
    "size": 563,
    "path": "../public/_nuxt/invite.tWUdOM3h.js.br"
  },
  "/_nuxt/invite.tWUdOM3h.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"264-FWZj5gEGpbfYgcF6D0ESzfupFik\"",
    "mtime": "2026-12-14T09:37:58.698Z",
    "size": 612,
    "path": "../public/_nuxt/invite.tWUdOM3h.js.gz"
  },
  "/_nuxt/Invite.Um0FdfSf.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1bed-1w2s6Xii0umZcJOZrk7bhoD0D1c\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 7149,
    "path": "../public/_nuxt/Invite.Um0FdfSf.css"
  },
  "/_nuxt/Invite.Um0FdfSf.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"478-skXOEyxbSIrKhR9/XZuPTA0mKQo\"",
    "mtime": "2026-12-14T09:37:58.754Z",
    "size": 1144,
    "path": "../public/_nuxt/Invite.Um0FdfSf.css.br"
  },
  "/_nuxt/Invite.Um0FdfSf.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"545-vyBoXCbSbA0qv71P0Day7x59qvA\"",
    "mtime": "2026-12-14T09:37:58.754Z",
    "size": 1349,
    "path": "../public/_nuxt/Invite.Um0FdfSf.css.gz"
  },
  "/_nuxt/Invite.UVnnQ4q7.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"295c-poV0Wlcy6Vj1g6M7zVShpKC5vxk\"",
    "mtime": "2026-12-14T09:37:14.492Z",
    "size": 10588,
    "path": "../public/_nuxt/Invite.UVnnQ4q7.js"
  },
  "/_nuxt/Invite.UVnnQ4q7.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"74d-mnhkhnvSOZo+E3VKXYcftIxZ+T4\"",
    "mtime": "2026-12-14T09:37:58.755Z",
    "size": 1869,
    "path": "../public/_nuxt/Invite.UVnnQ4q7.js.br"
  },
  "/_nuxt/Invite.UVnnQ4q7.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"8e3-t6sJkiTeB//PujX6ENKWXLS+D6g\"",
    "mtime": "2026-12-14T09:37:58.755Z",
    "size": 2275,
    "path": "../public/_nuxt/Invite.UVnnQ4q7.js.gz"
  },
  "/_nuxt/lazyLoadHtmlImages.C0Flth_Z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a1-UFXxRgbt7Jz7jFsbDn0gxJUKyGg\"",
    "mtime": "2026-12-14T09:37:14.558Z",
    "size": 161,
    "path": "../public/_nuxt/lazyLoadHtmlImages.C0Flth_Z.js"
  },
  "/_nuxt/market.DcVwAAEl.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"54e-WAt+HqVxzmWwEHwdcRjhg0RztX0\"",
    "mtime": "2026-12-14T09:37:14.558Z",
    "size": 1358,
    "path": "../public/_nuxt/market.DcVwAAEl.js"
  },
  "/_nuxt/market.DcVwAAEl.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d3-Q3ShMWbq1sumt0rbw22g7nqNM/I\"",
    "mtime": "2026-12-14T09:37:58.783Z",
    "size": 723,
    "path": "../public/_nuxt/market.DcVwAAEl.js.gz"
  },
  "/_nuxt/message.BmbLH5K6.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"9ac-cfoYJsrDWlhjNEWvsZNTG/9I6OU\"",
    "mtime": "2026-12-14T09:37:58.857Z",
    "size": 2476,
    "path": "../public/_nuxt/message.BmbLH5K6.css.br"
  },
  "/_nuxt/message.BmbLH5K6.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"31eb-0UTWyxZYMlAbRr94v8pzTxE7PGw\"",
    "mtime": "2026-12-14T09:37:14.615Z",
    "size": 12779,
    "path": "../public/_nuxt/message.BmbLH5K6.css"
  },
  "/_nuxt/message.BmbLH5K6.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"b14-M6d7PfHN65/ZeExX8IBMnSAOafQ\"",
    "mtime": "2026-12-14T09:37:58.856Z",
    "size": 2836,
    "path": "../public/_nuxt/message.BmbLH5K6.css.gz"
  },
  "/_nuxt/market.DcVwAAEl.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"29b-nkMVYJMbvxDmDRyItG0m3pgwbZs\"",
    "mtime": "2026-12-14T09:37:58.783Z",
    "size": 667,
    "path": "../public/_nuxt/market.DcVwAAEl.js.br"
  },
  "/_nuxt/message.jRxqSoOK.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"408d-aCQB/U/UyBJsQn7aPSHJvLLbtR8\"",
    "mtime": "2026-12-14T09:37:58.858Z",
    "size": 16525,
    "path": "../public/_nuxt/message.jRxqSoOK.js.br"
  },
  "/_nuxt/mt5.BBwDiIzM.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"dfe-ZA+bEeWw6uCXW/qOps4GEaNZDNQ\"",
    "mtime": "2026-12-14T09:37:14.621Z",
    "size": 3582,
    "path": "../public/_nuxt/mt5.BBwDiIzM.css"
  },
  "/_nuxt/message.jRxqSoOK.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4a4d-o9ei0X7bUNx2tw+c0LTTMiSdeUM\"",
    "mtime": "2026-12-14T09:37:58.858Z",
    "size": 19021,
    "path": "../public/_nuxt/message.jRxqSoOK.js.gz"
  },
  "/_nuxt/message.jRxqSoOK.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"c265-9tphl54Tl5dLtUKjNhoSjahGSxw\"",
    "mtime": "2026-12-14T09:37:14.558Z",
    "size": 49765,
    "path": "../public/_nuxt/message.jRxqSoOK.js"
  },
  "/_nuxt/mt5.BBwDiIzM.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"2d1-d3FSbxfyB68OeQT82CGO4nNl74Y\"",
    "mtime": "2026-12-14T09:37:59.887Z",
    "size": 721,
    "path": "../public/_nuxt/mt5.BBwDiIzM.css.br"
  },
  "/_nuxt/mobile.Dlqe4hLe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"186-gFYWpZAKd1p+sc2TMWBBOQRVCf8\"",
    "mtime": "2026-12-14T09:37:14.559Z",
    "size": 390,
    "path": "../public/_nuxt/mobile.Dlqe4hLe.js"
  },
  "/_nuxt/mt5.BBwDiIzM.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"37c-UZFt3HqG5LNmd7FTuynlTGMHjAM\"",
    "mtime": "2026-12-14T09:37:59.887Z",
    "size": 892,
    "path": "../public/_nuxt/mt5.BBwDiIzM.css.gz"
  },
  "/_nuxt/mt5.BeyCITin.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1877-erf1Vf5cLT7oDqygsF4ZXQzFzSo\"",
    "mtime": "2026-12-14T09:37:14.621Z",
    "size": 6263,
    "path": "../public/_nuxt/mt5.BeyCITin.css"
  },
  "/_nuxt/mt5.BeyCITin.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"46e-olHT+EGLjc23yQEqVtGkvbCy628\"",
    "mtime": "2026-12-14T09:37:59.895Z",
    "size": 1134,
    "path": "../public/_nuxt/mt5.BeyCITin.css.br"
  },
  "/_nuxt/mt5.BeyCITin.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"531-bTOmzkoKOc6Di7c+GCx6MJKxatg\"",
    "mtime": "2026-12-14T09:37:59.895Z",
    "size": 1329,
    "path": "../public/_nuxt/mt5.BeyCITin.css.gz"
  },
  "/_nuxt/mt5.CXa0nRcm.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"21bf-F4UVJfUzBmTif5G0hB5YeDghots\"",
    "mtime": "2026-12-14T09:37:14.559Z",
    "size": 8639,
    "path": "../public/_nuxt/mt5.CXa0nRcm.js"
  },
  "/_nuxt/mt5.CXa0nRcm.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"640-32hSURciEMh0FkU+Ph1ozMOpHxQ\"",
    "mtime": "2026-12-14T09:37:59.906Z",
    "size": 1600,
    "path": "../public/_nuxt/mt5.CXa0nRcm.js.br"
  },
  "/_nuxt/mt5.CXa0nRcm.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"767-VQdVq/RuyZDichCrxKXyuXuq93Q\"",
    "mtime": "2026-12-14T09:37:59.906Z",
    "size": 1895,
    "path": "../public/_nuxt/mt5.CXa0nRcm.js.gz"
  },
  "/_nuxt/mt5.DNViiS5J.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4d5-8+rFNsLHRrGSjZHT1d4t65giyPQ\"",
    "mtime": "2026-12-14T09:37:14.559Z",
    "size": 1237,
    "path": "../public/_nuxt/mt5.DNViiS5J.js"
  },
  "/_nuxt/mt5.DNViiS5J.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"26f-AvCOLFk3Sv0EWJV5oahoX61B7x0\"",
    "mtime": "2026-12-14T09:37:59.957Z",
    "size": 623,
    "path": "../public/_nuxt/mt5.DNViiS5J.js.br"
  },
  "/_nuxt/mt5.DNViiS5J.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"299-gHMqWFQiZt1h7p39U4VUQ7GZosM\"",
    "mtime": "2026-12-14T09:37:59.957Z",
    "size": 665,
    "path": "../public/_nuxt/mt5.DNViiS5J.js.gz"
  },
  "/_nuxt/mt5.kBVYzyy-.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1584-tzudGozEWx4wmq+7Lr/lossKL1M\"",
    "mtime": "2026-12-14T09:37:14.559Z",
    "size": 5508,
    "path": "../public/_nuxt/mt5.kBVYzyy-.js"
  },
  "/_nuxt/mt5.kBVYzyy-.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"4d3-sIiMa661O6d0Fs2boyYEKZhO/Nw\"",
    "mtime": "2026-12-14T09:37:59.960Z",
    "size": 1235,
    "path": "../public/_nuxt/mt5.kBVYzyy-.js.br"
  },
  "/_nuxt/mt5.kBVYzyy-.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"5ae-4KqJ5lSnNVUeAT3vs/amm8T6+Ts\"",
    "mtime": "2026-12-14T09:37:59.960Z",
    "size": 1454,
    "path": "../public/_nuxt/mt5.kBVYzyy-.js.gz"
  },
  "/_nuxt/navigation.DowpJoEY.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"10c7-y7K5mAfXljkVmfx6pSUMTRGrM5I\"",
    "mtime": "2026-12-14T09:37:14.559Z",
    "size": 4295,
    "path": "../public/_nuxt/navigation.DowpJoEY.js"
  },
  "/_nuxt/navigation.DowpJoEY.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"608-m6ZBoeuuiUC1l2JkP6dubmgvMh8\"",
    "mtime": "2026-12-14T09:37:59.960Z",
    "size": 1544,
    "path": "../public/_nuxt/navigation.DowpJoEY.js.br"
  },
  "/_nuxt/news.B-NCZlZ6.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5c6-T63dcQVJtGyqTb2rXhBlybTh+ng\"",
    "mtime": "2026-12-14T09:37:14.559Z",
    "size": 1478,
    "path": "../public/_nuxt/news.B-NCZlZ6.js"
  },
  "/_nuxt/news.B-NCZlZ6.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2e4-E0kOgPBU/LZybxqlSFJqkecYA1M\"",
    "mtime": "2026-12-14T09:37:59.975Z",
    "size": 740,
    "path": "../public/_nuxt/news.B-NCZlZ6.js.br"
  },
  "/_nuxt/navigation.DowpJoEY.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6e1-z3gt6Wbe3PqxoZv6MRo64SIZqXw\"",
    "mtime": "2026-12-14T09:37:59.960Z",
    "size": 1761,
    "path": "../public/_nuxt/navigation.DowpJoEY.js.gz"
  },
  "/_nuxt/news.B-NCZlZ6.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"320-UWGl7HlY8HMFiIlEb+I9HNFubbo\"",
    "mtime": "2026-12-14T09:37:59.975Z",
    "size": 800,
    "path": "../public/_nuxt/news.B-NCZlZ6.js.gz"
  },
  "/_nuxt/news.C6Rt7_6K.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1d1b-db0tmzQZDXBGaYJvDoZ1nsyPDlU\"",
    "mtime": "2026-12-14T09:37:14.560Z",
    "size": 7451,
    "path": "../public/_nuxt/news.C6Rt7_6K.js"
  },
  "/_nuxt/news.C6Rt7_6K.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"bbe-yKeE/44+BU6QPwfDC824wUPVvvA\"",
    "mtime": "2026-12-14T09:38:00.014Z",
    "size": 3006,
    "path": "../public/_nuxt/news.C6Rt7_6K.js.gz"
  },
  "/_nuxt/news.CMM2jqyI.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a93-+iPPLyz7upyWk6M3+eiY6bOhIdc\"",
    "mtime": "2026-12-14T09:38:00.023Z",
    "size": 2707,
    "path": "../public/_nuxt/news.CMM2jqyI.js.br"
  },
  "/_nuxt/news.CMM2jqyI.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1d41-uDbiWKWlzm5PdNdmdIb8HjacAB0\"",
    "mtime": "2026-12-14T09:37:14.560Z",
    "size": 7489,
    "path": "../public/_nuxt/news.CMM2jqyI.js"
  },
  "/_nuxt/news.CMM2jqyI.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"bca-zEYG9KEslGeTQX8GjDesbY/wkXQ\"",
    "mtime": "2026-12-14T09:38:00.023Z",
    "size": 3018,
    "path": "../public/_nuxt/news.CMM2jqyI.js.gz"
  },
  "/_nuxt/news.Cp6Spx0R.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1db8-w5qEbg0D2oYy5M5uK7gkzIEBrfA\"",
    "mtime": "2026-12-14T09:37:14.621Z",
    "size": 7608,
    "path": "../public/_nuxt/news.Cp6Spx0R.css"
  },
  "/_nuxt/news.C6Rt7_6K.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"a87-BOq9pNF/ef9RS1eAnL8w3MIEptI\"",
    "mtime": "2026-12-14T09:38:00.014Z",
    "size": 2695,
    "path": "../public/_nuxt/news.C6Rt7_6K.js.br"
  },
  "/_nuxt/news.Cp6Spx0R.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"436-sJM7B0ELqtLKDJ3TsywwpabZ6Rc\"",
    "mtime": "2026-12-14T09:38:00.023Z",
    "size": 1078,
    "path": "../public/_nuxt/news.Cp6Spx0R.css.br"
  },
  "/_nuxt/news.Cp6Spx0R.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4e5-M4WGHfxdoeriaB6W5oeHoQSxzYY\"",
    "mtime": "2026-12-14T09:38:00.023Z",
    "size": 1253,
    "path": "../public/_nuxt/news.Cp6Spx0R.css.gz"
  },
  "/_nuxt/news.uyUopw1I.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1d8f-quYPYx/um+OgF248KQPkVYHmMxs\"",
    "mtime": "2026-12-14T09:37:14.622Z",
    "size": 7567,
    "path": "../public/_nuxt/news.uyUopw1I.css"
  },
  "/_nuxt/news.uyUopw1I.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"444-F35SOpBvTL+lhYaH2uDcNytG800\"",
    "mtime": "2026-12-14T09:38:00.024Z",
    "size": 1092,
    "path": "../public/_nuxt/news.uyUopw1I.css.br"
  },
  "/_nuxt/news.uyUopw1I.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4fa-yut6uA7ZKbhOU2BnMn/+Huh8kMk\"",
    "mtime": "2026-12-14T09:38:00.024Z",
    "size": 1274,
    "path": "../public/_nuxt/news.uyUopw1I.css.gz"
  },
  "/_nuxt/notice.CdZk_8ih.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"9b0-+Kd5bCDJkVReaDwkjHizMnux6nE\"",
    "mtime": "2026-12-14T09:37:14.626Z",
    "size": 2480,
    "path": "../public/_nuxt/notice.CdZk_8ih.css"
  },
  "/_nuxt/notice.CdZk_8ih.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"23e-EWy76P6toJTJv68Y2nHT6BKb1Bc\"",
    "mtime": "2026-12-14T09:38:00.056Z",
    "size": 574,
    "path": "../public/_nuxt/notice.CdZk_8ih.css.br"
  },
  "/_nuxt/notice.CdZk_8ih.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d3-QNyxSuKcZ5PetUXLEQToeeLqM6s\"",
    "mtime": "2026-12-14T09:38:00.056Z",
    "size": 723,
    "path": "../public/_nuxt/notice.CdZk_8ih.css.gz"
  },
  "/_nuxt/notice.CXzAmZ-d.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"a10-snpNB0iFlzcs9HyPoW2H9vNAXBE\"",
    "mtime": "2026-12-14T09:37:14.626Z",
    "size": 2576,
    "path": "../public/_nuxt/notice.CXzAmZ-d.css"
  },
  "/_nuxt/notice.CXzAmZ-d.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"237-6rzl+9skCgX+RsgpaYs64Ty7JpA\"",
    "mtime": "2026-12-14T09:38:01.173Z",
    "size": 567,
    "path": "../public/_nuxt/notice.CXzAmZ-d.css.br"
  },
  "/_nuxt/notice.CXzAmZ-d.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d3-B0Wif478li17LMDVyaEQIuUpMfE\"",
    "mtime": "2026-12-14T09:38:01.173Z",
    "size": 723,
    "path": "../public/_nuxt/notice.CXzAmZ-d.css.gz"
  },
  "/_nuxt/notice.D2heTxTU.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"572-TT8F1TMcOmd0FD/AQSOF72Ek3bA\"",
    "mtime": "2026-12-14T09:37:14.560Z",
    "size": 1394,
    "path": "../public/_nuxt/notice.D2heTxTU.js"
  },
  "/_nuxt/notice.D2heTxTU.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b1-HE3YluNQtxrG8dsnJFi7OJZUcbI\"",
    "mtime": "2026-12-14T09:38:01.174Z",
    "size": 689,
    "path": "../public/_nuxt/notice.D2heTxTU.js.br"
  },
  "/_nuxt/notice.D2heTxTU.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e8-PIq2HoxspAm7bpk1jj345b6nocA\"",
    "mtime": "2026-12-14T09:38:01.174Z",
    "size": 744,
    "path": "../public/_nuxt/notice.D2heTxTU.js.gz"
  },
  "/_nuxt/notice.D2vUV9-9.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"722-nvhgMeJj8kxD/WOsWtSz3Pzd+Pg\"",
    "mtime": "2026-12-14T09:38:01.510Z",
    "size": 1826,
    "path": "../public/_nuxt/notice.D2vUV9-9.js.gz"
  },
  "/_nuxt/notice.D2vUV9-9.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"679-VVxGQVdju6x+oXt2OaagwAAsimo\"",
    "mtime": "2026-12-14T09:38:01.510Z",
    "size": 1657,
    "path": "../public/_nuxt/notice.D2vUV9-9.js.br"
  },
  "/_nuxt/notice.D2vUV9-9.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f8d-yxON08CMtr4SZpJgMCxAXGKnjQk\"",
    "mtime": "2026-12-14T09:37:14.560Z",
    "size": 3981,
    "path": "../public/_nuxt/notice.D2vUV9-9.js"
  },
  "/_nuxt/notice.Dpf5hiaX.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"f8d-N1SzRDfIXP+FunI2APFsx8OqccY\"",
    "mtime": "2026-12-14T09:37:14.560Z",
    "size": 3981,
    "path": "../public/_nuxt/notice.Dpf5hiaX.js"
  },
  "/_nuxt/notice.Dpf5hiaX.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"723-3satGpTIJkWExL+QXqCoA+bcYRA\"",
    "mtime": "2026-12-14T09:38:02.553Z",
    "size": 1827,
    "path": "../public/_nuxt/notice.Dpf5hiaX.js.gz"
  },
  "/_nuxt/nuxt-link.Pim1t6FI.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1895-LWHdkpxZgCRiQPtuoe+RSqS0zXg\"",
    "mtime": "2026-12-14T09:38:02.560Z",
    "size": 6293,
    "path": "../public/_nuxt/nuxt-link.Pim1t6FI.js.gz"
  },
  "/_nuxt/nuxt-link.Pim1t6FI.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3dbc-R6uH4lkFR9X6X9DZQBoqw3WGiz0\"",
    "mtime": "2026-12-14T09:37:14.561Z",
    "size": 15804,
    "path": "../public/_nuxt/nuxt-link.Pim1t6FI.js"
  },
  "/_nuxt/nuxt.DXZ7nMpt.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1f8f-ZIs1yUBrUdRfec94A6QRKR99K0I\"",
    "mtime": "2026-12-14T09:37:14.561Z",
    "size": 8079,
    "path": "../public/_nuxt/nuxt.DXZ7nMpt.js"
  },
  "/_nuxt/notice.Dpf5hiaX.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"67c-+tNSFe5lbdDZO49iJED8STyL07A\"",
    "mtime": "2026-12-14T09:38:02.553Z",
    "size": 1660,
    "path": "../public/_nuxt/notice.Dpf5hiaX.js.br"
  },
  "/_nuxt/nuxt-link.Pim1t6FI.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1648-xP1oiz5AB6wNkpvEKxX+KrYXmNw\"",
    "mtime": "2026-12-14T09:38:02.560Z",
    "size": 5704,
    "path": "../public/_nuxt/nuxt-link.Pim1t6FI.js.br"
  },
  "/_nuxt/nuxt.DXZ7nMpt.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"be9-CuH96BEwzUUVUHd/9KC9UdZ5SGE\"",
    "mtime": "2026-12-14T09:38:02.560Z",
    "size": 3049,
    "path": "../public/_nuxt/nuxt.DXZ7nMpt.js.br"
  },
  "/_nuxt/nuxt.DXZ7nMpt.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"d09-clnx+QD/RhrJCCn/hhhqYIIfrVo\"",
    "mtime": "2026-12-14T09:38:02.560Z",
    "size": 3337,
    "path": "../public/_nuxt/nuxt.DXZ7nMpt.js.gz"
  },
  "/_nuxt/pagination.2S6D3OKT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1372-xV4DVwANPS26sbpSm60+AahtcgA\"",
    "mtime": "2026-12-14T09:37:14.561Z",
    "size": 4978,
    "path": "../public/_nuxt/pagination.2S6D3OKT.js"
  },
  "/_nuxt/pagination.2S6D3OKT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"73e-4Jl8Poh+Ymr2mi1Xt763XnkCL5A\"",
    "mtime": "2026-12-14T09:38:02.560Z",
    "size": 1854,
    "path": "../public/_nuxt/pagination.2S6D3OKT.js.br"
  },
  "/_nuxt/pagination.2S6D3OKT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"800-6xqOhjAUp27eG0Ci7QBWya6UoQk\"",
    "mtime": "2026-12-14T09:38:02.560Z",
    "size": 2048,
    "path": "../public/_nuxt/pagination.2S6D3OKT.js.gz"
  },
  "/_nuxt/pagination.BLR2TXqK.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"857-8k+xO1RwKMEdZzQaSK6vCd5TlDY\"",
    "mtime": "2026-12-14T09:37:14.627Z",
    "size": 2135,
    "path": "../public/_nuxt/pagination.BLR2TXqK.css"
  },
  "/_nuxt/pagination.BLR2TXqK.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1f3-Uskp6wOeP5T4R9oqHTi2/RYwseU\"",
    "mtime": "2026-12-14T09:38:03.353Z",
    "size": 499,
    "path": "../public/_nuxt/pagination.BLR2TXqK.css.br"
  },
  "/_nuxt/pagination.BLR2TXqK.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"27f-f3+yWLuNMvYYUUrZLGgTyad36y4\"",
    "mtime": "2026-12-14T09:38:03.353Z",
    "size": 639,
    "path": "../public/_nuxt/pagination.BLR2TXqK.css.gz"
  },
  "/_nuxt/pc.D0oeixpE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c3-pFcVVJq5a3OhzJpW1ZJWHabuhC4\"",
    "mtime": "2026-12-14T09:37:14.575Z",
    "size": 451,
    "path": "../public/_nuxt/pc.D0oeixpE.js"
  },
  "/_nuxt/pdf.CyHxelsm.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"62b34-P2q1UilSieqTc6161XLfcx3gSZA\"",
    "mtime": "2026-12-14T09:37:14.576Z",
    "size": 404276,
    "path": "../public/_nuxt/pdf.CyHxelsm.js"
  },
  "/_nuxt/pdf.CyHxelsm.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"182c4-f81ZkI0QNUgU0vNeT4z0EP061WE\"",
    "mtime": "2026-12-14T09:38:04.701Z",
    "size": 99012,
    "path": "../public/_nuxt/pdf.CyHxelsm.js.br"
  },
  "/_nuxt/pdf.CyHxelsm.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1cde3-DU/Rm9SOtTUYc3cCQkc9CeLOeL4\"",
    "mtime": "2026-12-14T09:38:04.701Z",
    "size": 118243,
    "path": "../public/_nuxt/pdf.CyHxelsm.js.gz"
  },
  "/_nuxt/preload-helper.DWzqetf1.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"681-ovE0riAdX/PIakDeL4jlvOnUz0k\"",
    "mtime": "2026-12-14T09:37:14.576Z",
    "size": 1665,
    "path": "../public/_nuxt/preload-helper.DWzqetf1.js"
  },
  "/_nuxt/preload-helper.DWzqetf1.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"35a-98EnT/Eob6iQl8tH0EduznNITNU\"",
    "mtime": "2026-12-14T09:38:04.668Z",
    "size": 858,
    "path": "../public/_nuxt/preload-helper.DWzqetf1.js.gz"
  },
  "/_nuxt/pdf.worker.min.Cpi8b8z3.mjs.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"38d66-c80Jv4rQLdOUfFGYPTzUS7+aB6g\"",
    "mtime": "2026-12-14T09:38:04.889Z",
    "size": 232806,
    "path": "../public/_nuxt/pdf.worker.min.Cpi8b8z3.mjs.br"
  },
  "/_nuxt/rebate.CCBIxEe2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ba-k0zuHuSIBxM6HY9zVqcJGJYGjIw\"",
    "mtime": "2026-12-14T09:37:14.576Z",
    "size": 186,
    "path": "../public/_nuxt/rebate.CCBIxEe2.js"
  },
  "/_nuxt/preload-helper.DWzqetf1.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2ea-PKdP8GHXnSfVNFMVBEe1LveMjtY\"",
    "mtime": "2026-12-14T09:38:04.668Z",
    "size": 746,
    "path": "../public/_nuxt/preload-helper.DWzqetf1.js.br"
  },
  "/_nuxt/pdf.worker.min.Cpi8b8z3.mjs.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"46eb8-Sxz+wV1F2JWHHAxWspVKIyMsumA\"",
    "mtime": "2026-12-14T09:38:04.841Z",
    "size": 290488,
    "path": "../public/_nuxt/pdf.worker.min.Cpi8b8z3.mjs.gz"
  },
  "/_nuxt/router-config.S4jdLxD5.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"74c-HXBuaibO09SBUBzUknCdqRXpo4k\"",
    "mtime": "2026-12-14T09:37:14.577Z",
    "size": 1868,
    "path": "../public/_nuxt/router-config.S4jdLxD5.js"
  },
  "/_nuxt/rolldown-runtime.CRqgUL4m.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2d7-xCFuE8ycMuhhwvisyRbzu2AGI+0\"",
    "mtime": "2026-12-14T09:37:14.576Z",
    "size": 727,
    "path": "../public/_nuxt/rolldown-runtime.CRqgUL4m.js"
  },
  "/_nuxt/router-footer.Da2Da0W8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"55d-2Nf+Y3Eh9TDKr1/bKK713gqQKH0\"",
    "mtime": "2026-12-14T09:37:14.577Z",
    "size": 1373,
    "path": "../public/_nuxt/router-footer.Da2Da0W8.js"
  },
  "/_nuxt/router-config.S4jdLxD5.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1e2-2WK0mvB/iNe3RzMtJM1JDmBrzDo\"",
    "mtime": "2026-12-14T09:38:04.759Z",
    "size": 482,
    "path": "../public/_nuxt/router-config.S4jdLxD5.js.gz"
  },
  "/_nuxt/router-footer.Da2Da0W8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"176-8uAPHx7UpibDd9/ScCiKJH+emTw\"",
    "mtime": "2026-12-14T09:38:04.801Z",
    "size": 374,
    "path": "../public/_nuxt/router-footer.Da2Da0W8.js.br"
  },
  "/_nuxt/router-config.S4jdLxD5.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1a6-SdgwcOg0IUoSiFt1PT+QPiQhgmQ\"",
    "mtime": "2026-12-14T09:38:04.760Z",
    "size": 422,
    "path": "../public/_nuxt/router-config.S4jdLxD5.js.br"
  },
  "/_nuxt/router-footer.Da2Da0W8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1ac-oS15uqT8jsNKtCFh4b3SKcQyeGo\"",
    "mtime": "2026-12-14T09:38:04.801Z",
    "size": 428,
    "path": "../public/_nuxt/router-footer.Da2Da0W8.js.gz"
  },
  "/_nuxt/runtime-core.esm-bundler.DTTymcwH.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1475a-z5NhelMGzYGzwM5+YUjuZm3fvHA\"",
    "mtime": "2026-12-14T09:37:14.577Z",
    "size": 83802,
    "path": "../public/_nuxt/runtime-core.esm-bundler.DTTymcwH.js"
  },
  "/_nuxt/runtime-core.esm-bundler.DTTymcwH.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"809c-KN8S8DyfeX+qZlyZtKfmwCHu5qE\"",
    "mtime": "2026-12-14T09:38:04.824Z",
    "size": 32924,
    "path": "../public/_nuxt/runtime-core.esm-bundler.DTTymcwH.js.gz"
  },
  "/_nuxt/runtime-core.esm-bundler.DTTymcwH.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"7445-DBKnRmjKsme49VbIA74mviIblhc\"",
    "mtime": "2026-12-14T09:38:04.889Z",
    "size": 29765,
    "path": "../public/_nuxt/runtime-core.esm-bundler.DTTymcwH.js.br"
  },
  "/_nuxt/runtime-dom.esm-bundler.4TXRYe8I.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"3da2-iQCVGVQej7Oy75SgW1NYTOTzvKQ\"",
    "mtime": "2026-12-14T09:37:14.577Z",
    "size": 15778,
    "path": "../public/_nuxt/runtime-dom.esm-bundler.4TXRYe8I.js"
  },
  "/_nuxt/runtime-dom.esm-bundler.4TXRYe8I.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1802-PWejTSfV4TjxCsXpW25DwqzoqDM\"",
    "mtime": "2026-12-14T09:38:04.843Z",
    "size": 6146,
    "path": "../public/_nuxt/runtime-dom.esm-bundler.4TXRYe8I.js.br"
  },
  "/_nuxt/pdf.worker.min.Cpi8b8z3.mjs": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"10094f-h6w+qYLbNnAGCagKJ9MgnlyRzTU\"",
    "mtime": "2026-12-14T09:37:14.627Z",
    "size": 1050959,
    "path": "../public/_nuxt/pdf.worker.min.Cpi8b8z3.mjs"
  },
  "/_nuxt/runtime-dom.esm-bundler.4TXRYe8I.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1a6e-KLTBHuqKkx3bEmcvdkT7RD0uuX4\"",
    "mtime": "2026-12-14T09:38:04.843Z",
    "size": 6766,
    "path": "../public/_nuxt/runtime-dom.esm-bundler.4TXRYe8I.js.gz"
  },
  "/_nuxt/ssr.DCJnAThZ.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1cbb-Tu2lZ4zeCThppBQMDR5PIPBr5vg\"",
    "mtime": "2026-12-14T09:37:14.578Z",
    "size": 7355,
    "path": "../public/_nuxt/ssr.DCJnAThZ.js"
  },
  "/_nuxt/ssr.DCJnAThZ.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"aae-8AmOp8A284agnkK5EHxINhb85N4\"",
    "mtime": "2026-12-14T09:38:04.874Z",
    "size": 2734,
    "path": "../public/_nuxt/ssr.DCJnAThZ.js.br"
  },
  "/_nuxt/ssr.DCJnAThZ.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"bb7-k4zQ94FY2Su1LocKYcWm2c/nAz4\"",
    "mtime": "2026-12-14T09:38:04.874Z",
    "size": 2999,
    "path": "../public/_nuxt/ssr.DCJnAThZ.js.gz"
  },
  "/_nuxt/style.BDjFP2AA.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"11965-lh/4hqxsuovZ9FIF014tg4jcczk\"",
    "mtime": "2026-12-14T09:37:14.578Z",
    "size": 72037,
    "path": "../public/_nuxt/style.BDjFP2AA.js"
  },
  "/_nuxt/style.BDjFP2AA.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"593a-CcRK03WKHo3Dgck8UkmDOSzZ7p4\"",
    "mtime": "2026-12-14T09:38:05.005Z",
    "size": 22842,
    "path": "../public/_nuxt/style.BDjFP2AA.js.br"
  },
  "/_nuxt/style.CcQ4fs2w.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"6071-gU6d8PKX6yBSQwFuQ4v4S2rTyRk\"",
    "mtime": "2026-12-14T09:37:14.578Z",
    "size": 24689,
    "path": "../public/_nuxt/style.CcQ4fs2w.js"
  },
  "/_nuxt/style.CcQ4fs2w.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"1fef-MYqbNxbb5/ZUOrXtn44Ay5eAnB4\"",
    "mtime": "2026-12-14T09:38:05.003Z",
    "size": 8175,
    "path": "../public/_nuxt/style.CcQ4fs2w.js.br"
  },
  "/_nuxt/style.CcQ4fs2w.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"23ef-DHsn9T1rUOIVS5rZirmDLI45G+c\"",
    "mtime": "2026-12-14T09:38:04.944Z",
    "size": 9199,
    "path": "../public/_nuxt/style.CcQ4fs2w.js.gz"
  },
  "/_nuxt/style.BDjFP2AA.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"630a-X8BdCt13Nw15a9pN23Yz2oaeOtQ\"",
    "mtime": "2026-12-14T09:38:04.931Z",
    "size": 25354,
    "path": "../public/_nuxt/style.BDjFP2AA.js.gz"
  },
  "/_nuxt/style.CjamaRCW.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"16c56-wt0A+6KYIgCQEktMRH0uHR7SkJ0\"",
    "mtime": "2026-12-14T09:37:14.578Z",
    "size": 93270,
    "path": "../public/_nuxt/style.CjamaRCW.js"
  },
  "/_nuxt/style.CjamaRCW.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5cc8-7KwXswmbuGyaBEMNqFsbv/KuGQA\"",
    "mtime": "2026-12-14T09:38:05.089Z",
    "size": 23752,
    "path": "../public/_nuxt/style.CjamaRCW.js.br"
  },
  "/_nuxt/style.CjamaRCW.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"69ba-ypAM7HQ1Y59dm/XucHTw213nc0U\"",
    "mtime": "2026-12-14T09:38:05.004Z",
    "size": 27066,
    "path": "../public/_nuxt/style.CjamaRCW.js.gz"
  },
  "/_nuxt/style.Cp_VhMcy.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"623-1B1+UwbllTbgmrnkmjKcJUDRSQY\"",
    "mtime": "2026-12-14T09:38:04.930Z",
    "size": 1571,
    "path": "../public/_nuxt/style.Cp_VhMcy.css.br"
  },
  "/_nuxt/style.CR3nHME1.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"306-KRzNCHhhr+laREV04POxmCNxc1k\"",
    "mtime": "2026-12-14T09:38:04.932Z",
    "size": 774,
    "path": "../public/_nuxt/style.CR3nHME1.css.br"
  },
  "/_nuxt/style.CR3nHME1.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"15c3-MdWLiBIV8K+2UZT18ZpnNONy0/g\"",
    "mtime": "2026-12-14T09:37:14.628Z",
    "size": 5571,
    "path": "../public/_nuxt/style.CR3nHME1.css"
  },
  "/_nuxt/style.Cp_VhMcy.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"76b-k4/A/bFCa8JFJipghc0aqJhILVw\"",
    "mtime": "2026-12-14T09:38:04.930Z",
    "size": 1899,
    "path": "../public/_nuxt/style.Cp_VhMcy.css.gz"
  },
  "/_nuxt/style.CR3nHME1.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3ba-+eyxLKoziLo5O8VU64A5bt2lD6Y\"",
    "mtime": "2026-12-14T09:38:04.932Z",
    "size": 954,
    "path": "../public/_nuxt/style.CR3nHME1.css.gz"
  },
  "/_nuxt/style.Cp_VhMcy.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"207d-w0NskKPhy28QjJtCmosvzNW/9qo\"",
    "mtime": "2026-12-14T09:37:14.628Z",
    "size": 8317,
    "path": "../public/_nuxt/style.Cp_VhMcy.css"
  },
  "/_nuxt/style.DhEgIaM_.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4a58-8VklTjTt49T4EzCSB04kkUKSOeM\"",
    "mtime": "2026-12-14T09:37:14.629Z",
    "size": 19032,
    "path": "../public/_nuxt/style.DhEgIaM_.css"
  },
  "/_nuxt/style.DhEgIaM_.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"690-FhVt7U6TlZ0wlSgBmFva/psmP0M\"",
    "mtime": "2026-12-14T09:38:05.003Z",
    "size": 1680,
    "path": "../public/_nuxt/style.DhEgIaM_.css.br"
  },
  "/_nuxt/style.DhEgIaM_.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"857-xss7vhByDziW0VWQHzPgw+scyBU\"",
    "mtime": "2026-12-14T09:38:05.003Z",
    "size": 2135,
    "path": "../public/_nuxt/style.DhEgIaM_.css.gz"
  },
  "/_nuxt/style.DkJFty6W.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"196d-NRUm/MKtzxGcPMnOxSBc2xMXoUg\"",
    "mtime": "2026-12-14T09:37:14.629Z",
    "size": 6509,
    "path": "../public/_nuxt/style.DkJFty6W.css"
  },
  "/_nuxt/style.DkJFty6W.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"40c-9HkGAxlQ5bJAmiVAPpOgS5nu5xY\"",
    "mtime": "2026-12-14T09:38:05.004Z",
    "size": 1036,
    "path": "../public/_nuxt/style.DkJFty6W.css.br"
  },
  "/_nuxt/style.DkJFty6W.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4c4-UZ4j1qsunoy7Mvgk8EvNvVN0Iig\"",
    "mtime": "2026-12-14T09:38:05.004Z",
    "size": 1220,
    "path": "../public/_nuxt/style.DkJFty6W.css.gz"
  },
  "/_nuxt/style.DrFGP8Hd.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4ae-MrLIY3FBm/zYPpoY4nmeEVBD1mA\"",
    "mtime": "2026-12-14T09:37:14.578Z",
    "size": 1198,
    "path": "../public/_nuxt/style.DrFGP8Hd.js"
  },
  "/_nuxt/style.DrFGP8Hd.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"24d-lKIqyjBPpTr6tGuT6bHdsjjrCHs\"",
    "mtime": "2026-12-14T09:38:05.080Z",
    "size": 589,
    "path": "../public/_nuxt/style.DrFGP8Hd.js.br"
  },
  "/_nuxt/style.DrFGP8Hd.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"26c-nc754TqD41hpqNq1z8caN8v1DiQ\"",
    "mtime": "2026-12-14T09:38:05.079Z",
    "size": 620,
    "path": "../public/_nuxt/style.DrFGP8Hd.js.gz"
  },
  "/_nuxt/style.DT7ZXqOq.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"6a7b-9N3qKjdC1pSbljVtEhcIypviPgw\"",
    "mtime": "2026-12-14T09:37:14.628Z",
    "size": 27259,
    "path": "../public/_nuxt/style.DT7ZXqOq.css"
  },
  "/_nuxt/style.DT7ZXqOq.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"e02-qGNcR2ar12bIIw+SNJiu8tmXc0I\"",
    "mtime": "2026-12-14T09:38:05.080Z",
    "size": 3586,
    "path": "../public/_nuxt/style.DT7ZXqOq.css.br"
  },
  "/_nuxt/style.DT7ZXqOq.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"ff1-AhA57yuux6AZRHIl9g7FsGF7HA4\"",
    "mtime": "2026-12-14T09:38:05.080Z",
    "size": 4081,
    "path": "../public/_nuxt/style.DT7ZXqOq.css.gz"
  },
  "/_nuxt/style.IbOPMw16.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"3767-3F860JUVKcjaYbNMlkYjjF+usec\"",
    "mtime": "2026-12-14T09:37:14.630Z",
    "size": 14183,
    "path": "../public/_nuxt/style.IbOPMw16.css"
  },
  "/_nuxt/style.IbOPMw16.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"98e-+e74tzDxwJzF2b2xuHZa+Z+BG80\"",
    "mtime": "2026-12-14T09:38:05.080Z",
    "size": 2446,
    "path": "../public/_nuxt/style.IbOPMw16.css.gz"
  },
  "/_nuxt/style.IbOPMw16.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"83a-U/hmiRmYVaVUXTf3FunDM44/R0M\"",
    "mtime": "2026-12-14T09:38:05.080Z",
    "size": 2106,
    "path": "../public/_nuxt/style.IbOPMw16.css.br"
  },
  "/_nuxt/style.qzM4-VyU.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"bd9-MTcFlxA4v0mtECnhVf5UtHXZPGg\"",
    "mtime": "2026-12-14T09:38:05.100Z",
    "size": 3033,
    "path": "../public/_nuxt/style.qzM4-VyU.js.br"
  },
  "/_nuxt/style.qzM4-VyU.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"23d2-NYRoYy0XMZg+CGDJ8VtWQEX18zw\"",
    "mtime": "2026-12-14T09:37:14.579Z",
    "size": 9170,
    "path": "../public/_nuxt/style.qzM4-VyU.js"
  },
  "/_nuxt/style.qzM4-VyU.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"cf8-/VbQ86vRaLem8bAyf2ZNHRPcsuo\"",
    "mtime": "2026-12-14T09:38:05.080Z",
    "size": 3320,
    "path": "../public/_nuxt/style.qzM4-VyU.js.gz"
  },
  "/_nuxt/style.YF03G3aG.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"836a-kCod/bonLTTlO129iC5689d3nmU\"",
    "mtime": "2026-12-14T09:37:14.579Z",
    "size": 33642,
    "path": "../public/_nuxt/style.YF03G3aG.js"
  },
  "/_nuxt/style.YF03G3aG.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"295d-Erm9MCBYQq9QNJI3uAXoKcZNud0\"",
    "mtime": "2026-12-14T09:38:05.172Z",
    "size": 10589,
    "path": "../public/_nuxt/style.YF03G3aG.js.br"
  },
  "/_nuxt/style.YF03G3aG.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2d5e-RTKyn2iaM0Mt4sAY8EpNAfUA+tA\"",
    "mtime": "2026-12-14T09:38:05.162Z",
    "size": 11614,
    "path": "../public/_nuxt/style.YF03G3aG.js.gz"
  },
  "/_nuxt/svgIcon.BdP61ll6.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"521-CYPjj3VqPeJa25wjcz016ApTIW8\"",
    "mtime": "2026-12-14T09:37:14.579Z",
    "size": 1313,
    "path": "../public/_nuxt/svgIcon.BdP61ll6.js"
  },
  "/_nuxt/svgIcon.BdP61ll6.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2c5-wF6cM6gnUqj68Sw9LQG4U+X7V7M\"",
    "mtime": "2026-12-14T09:38:05.161Z",
    "size": 709,
    "path": "../public/_nuxt/svgIcon.BdP61ll6.js.br"
  },
  "/_nuxt/svgIcon.BdP61ll6.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"322-o6a7h7DPogVBis1ILX8QR1kPSxc\"",
    "mtime": "2026-12-14T09:38:05.161Z",
    "size": 802,
    "path": "../public/_nuxt/svgIcon.BdP61ll6.js.gz"
  },
  "/_nuxt/swiper-vue.DNHyJ-9v.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1585d-QhKceWcTsMXcs3CrMK8i0MEcX3Q\"",
    "mtime": "2026-12-14T09:37:14.579Z",
    "size": 88157,
    "path": "../public/_nuxt/swiper-vue.DNHyJ-9v.js"
  },
  "/_nuxt/swiper-vue.DNHyJ-9v.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5aef-m7GQpO0Z5bTVksq1CwvlwxbzPl4\"",
    "mtime": "2026-12-14T09:38:05.309Z",
    "size": 23279,
    "path": "../public/_nuxt/swiper-vue.DNHyJ-9v.js.br"
  },
  "/_nuxt/swiper-vue.DNHyJ-9v.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"669b-vVC7Asev1oafhmA6+ZNr6M8iXuo\"",
    "mtime": "2026-12-14T09:38:05.173Z",
    "size": 26267,
    "path": "../public/_nuxt/swiper-vue.DNHyJ-9v.js.gz"
  },
  "/_nuxt/url.DQEK6Kbl.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2af8-LCmr8TGs7g9Y4B0zaUEHpYoCcCg\"",
    "mtime": "2026-12-14T09:37:14.580Z",
    "size": 11000,
    "path": "../public/_nuxt/url.DQEK6Kbl.js"
  },
  "/_nuxt/url.DQEK6Kbl.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"f8e-iV2+x7s+j3MrtSqkGDHAP3VHUVY\"",
    "mtime": "2026-12-14T09:38:05.173Z",
    "size": 3982,
    "path": "../public/_nuxt/url.DQEK6Kbl.js.br"
  },
  "/_nuxt/url.DQEK6Kbl.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"10ed-sa6rvIGkWHvk0AVBhZr0Oe2ob7U\"",
    "mtime": "2026-12-14T09:38:05.173Z",
    "size": 4333,
    "path": "../public/_nuxt/url.DQEK6Kbl.js.gz"
  },
  "/_nuxt/useCountUp.4ZjSZAgF.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"2fec-n8P4OJJn3vqcezIZnN+lQsJM8Gs\"",
    "mtime": "2026-12-14T09:37:14.581Z",
    "size": 12268,
    "path": "../public/_nuxt/useCountUp.4ZjSZAgF.js"
  },
  "/_nuxt/useCountUp.4ZjSZAgF.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"f62-yhNx2RDdt21rbJUPkOK2+tO8w34\"",
    "mtime": "2026-12-14T09:38:05.199Z",
    "size": 3938,
    "path": "../public/_nuxt/useCountUp.4ZjSZAgF.js.br"
  },
  "/_nuxt/useCountUp.4ZjSZAgF.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"10ec-RRncMWL8y2tbU+TQnIaZB3fIPFc\"",
    "mtime": "2026-12-14T09:38:05.199Z",
    "size": 4332,
    "path": "../public/_nuxt/useCountUp.4ZjSZAgF.js.gz"
  },
  "/_nuxt/useCountUp.Wtpjhv12.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"1a09-zjlEx5u2+SGX7Qkzl1k4h2+NXls\"",
    "mtime": "2026-12-14T09:37:14.630Z",
    "size": 6665,
    "path": "../public/_nuxt/useCountUp.Wtpjhv12.css"
  },
  "/_nuxt/useCountUp.Wtpjhv12.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"3e4-fIZZCnIdBn4lmQ3t9y7QW3t9dZQ\"",
    "mtime": "2026-12-14T09:38:05.273Z",
    "size": 996,
    "path": "../public/_nuxt/useCountUp.Wtpjhv12.css.br"
  },
  "/_nuxt/useCountUp.Wtpjhv12.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"493-DnJBcOZTFniHZJnimYnGLrd6sn4\"",
    "mtime": "2026-12-14T09:38:05.273Z",
    "size": 1171,
    "path": "../public/_nuxt/useCountUp.Wtpjhv12.css.gz"
  },
  "/_nuxt/useDebounceFn.HtGrEZbi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10f-TeKyVupk98IYZ5Mae3gDt15lGZE\"",
    "mtime": "2026-12-14T09:37:14.581Z",
    "size": 271,
    "path": "../public/_nuxt/useDebounceFn.HtGrEZbi.js"
  },
  "/_nuxt/useDragScroll.CYNfEHOx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a6-3Ce2uCYDKrDkHKKAEApLSOF5sv0\"",
    "mtime": "2026-12-14T09:37:14.581Z",
    "size": 422,
    "path": "../public/_nuxt/useDragScroll.CYNfEHOx.js"
  },
  "/_nuxt/useQRCode.Di8TULFO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"5eba-CBg5RBfzjvYShM5yBuvNU4TYH7M\"",
    "mtime": "2026-12-14T09:37:14.581Z",
    "size": 24250,
    "path": "../public/_nuxt/useQRCode.Di8TULFO.js"
  },
  "/_nuxt/useQRCode.Di8TULFO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2087-6jCMZrJ/LYry1uHvdavYrohbWGo\"",
    "mtime": "2026-12-14T09:38:05.485Z",
    "size": 8327,
    "path": "../public/_nuxt/useQRCode.Di8TULFO.js.br"
  },
  "/_nuxt/useQRCode.Di8TULFO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2514-SoqWIjGccZN4XMEojiglxAdRco4\"",
    "mtime": "2026-12-14T09:38:05.485Z",
    "size": 9492,
    "path": "../public/_nuxt/useQRCode.Di8TULFO.js.gz"
  },
  "/_nuxt/useRegister.CVLQFtVN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ac-QZ2zJp9l9liuE2nk/yM6L2bSnw8\"",
    "mtime": "2026-12-14T09:37:14.581Z",
    "size": 172,
    "path": "../public/_nuxt/useRegister.CVLQFtVN.js"
  },
  "/_nuxt/useWebSocket.CJZ-Nnf4.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"1d664-WnKwbB6zCxJdGLUBblkfn+OBc+Q\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 120420,
    "path": "../public/_nuxt/useWebSocket.CJZ-Nnf4.js"
  },
  "/_nuxt/useWebSocket.CJZ-Nnf4.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"76d7-kf9wcTJmjhqtQh6/ArZf7gNYr6k\"",
    "mtime": "2026-12-14T09:38:05.494Z",
    "size": 30423,
    "path": "../public/_nuxt/useWebSocket.CJZ-Nnf4.js.br"
  },
  "/_nuxt/useWebSocket.CJZ-Nnf4.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"873c-p6y2eEmJfp6+SwOu5GAXj4kt+dQ\"",
    "mtime": "2026-12-14T09:38:05.495Z",
    "size": 34620,
    "path": "../public/_nuxt/useWebSocket.CJZ-Nnf4.js.gz"
  },
  "/_nuxt/video-text.B26KYn_n.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"958-5U5MqUK+Yh0dngKItXKpQQOH6+0\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 2392,
    "path": "../public/_nuxt/video-text.B26KYn_n.js"
  },
  "/_nuxt/video-text.B26KYn_n.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"48b-XTSmWmfV5dUeImACMVE1TV0iMkQ\"",
    "mtime": "2026-12-14T09:38:05.494Z",
    "size": 1163,
    "path": "../public/_nuxt/video-text.B26KYn_n.js.br"
  },
  "/_nuxt/video-text.B26KYn_n.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"4fb-aFmdz51YNffkGv30xJkz0uG3/Yw\"",
    "mtime": "2026-12-14T09:38:05.494Z",
    "size": 1275,
    "path": "../public/_nuxt/video-text.B26KYn_n.js.gz"
  },
  "/_nuxt/video-text.BPJoblVU.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4b1-9jQqBltg+ZnmL8wDGoynWBhdnv4\"",
    "mtime": "2026-12-14T09:37:14.631Z",
    "size": 1201,
    "path": "../public/_nuxt/video-text.BPJoblVU.css"
  },
  "/_nuxt/video-text.BPJoblVU.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"15b-LQZaVXvuvDVL3rWJffzjCtdJW9U\"",
    "mtime": "2026-12-14T09:38:05.502Z",
    "size": 347,
    "path": "../public/_nuxt/video-text.BPJoblVU.css.br"
  },
  "/_nuxt/video-text.BPJoblVU.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1b4-dplrmvQtpshA/11HPEyZO1RLTGY\"",
    "mtime": "2026-12-14T09:38:05.502Z",
    "size": 436,
    "path": "../public/_nuxt/video-text.BPJoblVU.css.gz"
  },
  "/_nuxt/video-text.CibRRXe1.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"b30-eFyFqqWyMNIrmdyYkaMSJNYaipY\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 2864,
    "path": "../public/_nuxt/video-text.CibRRXe1.js"
  },
  "/_nuxt/video-text.CibRRXe1.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"508-cZLR5hgJSfVKgp1VzltSagCXqMY\"",
    "mtime": "2026-12-14T09:38:05.502Z",
    "size": 1288,
    "path": "../public/_nuxt/video-text.CibRRXe1.js.br"
  },
  "/_nuxt/video-text.CibRRXe1.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"593-FMeGV0NXLrhT+q7i2I1bZUK0364\"",
    "mtime": "2026-12-14T09:38:05.502Z",
    "size": 1427,
    "path": "../public/_nuxt/video-text.CibRRXe1.js.gz"
  },
  "/_nuxt/video-text.zsbyVzWn.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"4b0-VzsVdyH/iLmWWJiWEV4ez5P7v9g\"",
    "mtime": "2026-12-14T09:37:14.632Z",
    "size": 1200,
    "path": "../public/_nuxt/video-text.zsbyVzWn.css"
  },
  "/_nuxt/video-text.zsbyVzWn.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"15e-2RL0KeGNjRt4PRN7crT82Krllco\"",
    "mtime": "2026-12-14T09:38:05.537Z",
    "size": 350,
    "path": "../public/_nuxt/video-text.zsbyVzWn.css.br"
  },
  "/_nuxt/video-text.zsbyVzWn.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"1b8-5nxmxel373NKhIO37fV/RzoGhVw\"",
    "mtime": "2026-12-14T09:38:05.537Z",
    "size": 440,
    "path": "../public/_nuxt/video-text.zsbyVzWn.css.gz"
  },
  "/_nuxt/video.92VwZcZ8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"564-SZk7+jpm2c/uCwwANlQAe7d7KLk\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 1380,
    "path": "../public/_nuxt/video.92VwZcZ8.js"
  },
  "/_nuxt/video.92VwZcZ8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b2-DFZ+Xqo/N4uy4fDqPmolxd42bvk\"",
    "mtime": "2026-12-14T09:38:05.549Z",
    "size": 690,
    "path": "../public/_nuxt/video.92VwZcZ8.js.br"
  },
  "/_nuxt/video.92VwZcZ8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e4-pmwSnYmJhJw3bX/fAuV1V/3s2a0\"",
    "mtime": "2026-12-14T09:38:05.549Z",
    "size": 740,
    "path": "../public/_nuxt/video.92VwZcZ8.js.gz"
  },
  "/_nuxt/video.B1fFZmja.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"e34-i3MkBGunOUDnJ3aLFNuy0LhieNI\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 3636,
    "path": "../public/_nuxt/video.B1fFZmja.js"
  },
  "/_nuxt/video.B1fFZmja.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"623-O0BwkU8mF+F7vWPm26W3QDkSyt4\"",
    "mtime": "2026-12-14T09:38:05.549Z",
    "size": 1571,
    "path": "../public/_nuxt/video.B1fFZmja.js.br"
  },
  "/_nuxt/video.CGeliq-z.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"d8a-npWTFK5T4WdG53dmnxIn/VZDnsA\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 3466,
    "path": "../public/_nuxt/video.CGeliq-z.js"
  },
  "/_nuxt/video.CGeliq-z.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"5c2-pcZlVzLtqn6i8wEkrpLQQQ+1rqo\"",
    "mtime": "2026-12-14T09:38:05.549Z",
    "size": 1474,
    "path": "../public/_nuxt/video.CGeliq-z.js.br"
  },
  "/_nuxt/video.B1fFZmja.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"6ba-7mgCh5pRbLaawgsM/c+X8uE9LVo\"",
    "mtime": "2026-12-14T09:38:05.549Z",
    "size": 1722,
    "path": "../public/_nuxt/video.B1fFZmja.js.gz"
  },
  "/_nuxt/video.CGeliq-z.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"65d-VzHwL/tHYidojKRXkS/zVyhSnrs\"",
    "mtime": "2026-12-14T09:38:05.549Z",
    "size": 1629,
    "path": "../public/_nuxt/video.CGeliq-z.js.gz"
  },
  "/_nuxt/video.DaUys82E.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"9f7-JNq2Tv55U6L0DraydUxWsRVdZbw\"",
    "mtime": "2026-12-14T09:37:14.633Z",
    "size": 2551,
    "path": "../public/_nuxt/video.DaUys82E.css"
  },
  "/_nuxt/video.DaUys82E.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"261-3KkpWADjXBxJYLe26YG9yljykg0\"",
    "mtime": "2026-12-14T09:38:05.550Z",
    "size": 609,
    "path": "../public/_nuxt/video.DaUys82E.css.br"
  },
  "/_nuxt/video.DaUys82E.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2f4-WvP3AyKpVerNJZRd6wLPE25+WnM\"",
    "mtime": "2026-12-14T09:38:05.550Z",
    "size": 756,
    "path": "../public/_nuxt/video.DaUys82E.css.gz"
  },
  "/_nuxt/video.DB2FzXNP.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"a08-+QKRnnYr3n+iZ3fr7c4hxmmLE3A\"",
    "mtime": "2026-12-14T09:37:14.632Z",
    "size": 2568,
    "path": "../public/_nuxt/video.DB2FzXNP.css"
  },
  "/_nuxt/video.DB2FzXNP.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"264-Ex41HznUSoiPBEu96nP1a82ZYzQ\"",
    "mtime": "2026-12-14T09:38:05.604Z",
    "size": 612,
    "path": "../public/_nuxt/video.DB2FzXNP.css.br"
  },
  "/_nuxt/video.DB2FzXNP.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2f7-Qo4HkAE3gw72PH7Awg/Qj5hgSjY\"",
    "mtime": "2026-12-14T09:38:05.604Z",
    "size": 759,
    "path": "../public/_nuxt/video.DB2FzXNP.css.gz"
  },
  "/_nuxt/vip.BYccvbH1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ba-2RUKLhlcJdTZ4YQfR3VyokmVYJY\"",
    "mtime": "2026-12-14T09:37:14.582Z",
    "size": 186,
    "path": "../public/_nuxt/vip.BYccvbH1.js"
  },
  "/_nuxt/web.DDx9MzbI.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"d5e-H8hy6861zKJeiPGudmAiV9gTmQc\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 3422,
    "path": "../public/_nuxt/web.DDx9MzbI.js"
  },
  "/_nuxt/web.DDx9MzbI.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"451-DYYiAoOfFlmopTY8b9+/2A0NIvQ\"",
    "mtime": "2026-12-14T09:38:05.627Z",
    "size": 1105,
    "path": "../public/_nuxt/web.DDx9MzbI.js.br"
  },
  "/_nuxt/web.DDx9MzbI.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"52e-OUyK35rZHfRhUqTAgqru1g+b7aA\"",
    "mtime": "2026-12-14T09:38:05.627Z",
    "size": 1326,
    "path": "../public/_nuxt/web.DDx9MzbI.js.gz"
  },
  "/_nuxt/_...DNHNErQf.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"5ee-s6pz6KRFEckfXVYqOg1zIAyP0IY\"",
    "mtime": "2026-12-14T09:37:14.583Z",
    "size": 1518,
    "path": "../public/_nuxt/_...DNHNErQf.css"
  },
  "/_nuxt/_...DNHNErQf.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"1c0-W9l9rpOWv//FSdHf5uyDmFCeW4Q\"",
    "mtime": "2026-12-14T09:38:05.627Z",
    "size": 448,
    "path": "../public/_nuxt/_...DNHNErQf.css.br"
  },
  "/_nuxt/_...DNHNErQf.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"242-H4jhWKoZtYmMH4w4hRtMSDB4RIg\"",
    "mtime": "2026-12-14T09:38:05.627Z",
    "size": 578,
    "path": "../public/_nuxt/_...DNHNErQf.css.gz"
  },
  "/_nuxt/_...slug_.BNKyRivL.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"455-BWC1w05/UISCkNRq2gzYXuLt8A0\"",
    "mtime": "2026-12-14T09:37:14.492Z",
    "size": 1109,
    "path": "../public/_nuxt/_...slug_.BNKyRivL.js"
  },
  "/_nuxt/_...slug_.BNKyRivL.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"295-2P7fRDwy5SLVo8qoo+zzs5AQw2M\"",
    "mtime": "2026-12-14T09:38:05.628Z",
    "size": 661,
    "path": "../public/_nuxt/_...slug_.BNKyRivL.js.br"
  },
  "/_nuxt/_...slug_.BNKyRivL.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"301-hpjOT3D9jHa4CTQcg58J7Muze9w\"",
    "mtime": "2026-12-14T09:38:05.627Z",
    "size": 769,
    "path": "../public/_nuxt/_...slug_.BNKyRivL.js.gz"
  },
  "/_nuxt/_category_.2OdYO5au.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"940-Z5WqGUo5riJFNyKMKx35m/CaFB0\"",
    "mtime": "2026-12-14T09:37:14.492Z",
    "size": 2368,
    "path": "../public/_nuxt/_category_.2OdYO5au.js"
  },
  "/_nuxt/_category_.2OdYO5au.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"36c-fQdg+w4yYXK9inHFGw0yU2Se4dU\"",
    "mtime": "2026-12-14T09:38:05.663Z",
    "size": 876,
    "path": "../public/_nuxt/_category_.2OdYO5au.js.br"
  },
  "/_nuxt/_category_.2OdYO5au.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"3bc-Uf+fLCdQmoDTGwHc9F8/03y5d0M\"",
    "mtime": "2026-12-14T09:38:05.663Z",
    "size": 956,
    "path": "../public/_nuxt/_category_.2OdYO5au.js.gz"
  },
  "/_nuxt/_category_.Co2pj3IO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"533-A6Go/i2GubcAkjQV+Ued7oXbVSM\"",
    "mtime": "2026-12-14T09:37:14.492Z",
    "size": 1331,
    "path": "../public/_nuxt/_category_.Co2pj3IO.js"
  },
  "/_nuxt/_category_.Co2pj3IO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"28a-DrZVSp6XkCkX34nR91f/kx9xJb0\"",
    "mtime": "2026-12-14T09:38:05.665Z",
    "size": 650,
    "path": "../public/_nuxt/_category_.Co2pj3IO.js.br"
  },
  "/_nuxt/_category_.Co2pj3IO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2bc-39wOJ6+NdofOcns4ycFTmCd1+4U\"",
    "mtime": "2026-12-14T09:38:05.665Z",
    "size": 700,
    "path": "../public/_nuxt/_category_.Co2pj3IO.js.gz"
  },
  "/_nuxt/_code_.suvp2ot8.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"26a-V++Nu2RlYvHM6Z67YhFy32Hfpdw\"",
    "mtime": "2026-12-14T09:38:05.676Z",
    "size": 618,
    "path": "../public/_nuxt/_code_.suvp2ot8.js.br"
  },
  "/_nuxt/_code_.suvp2ot8.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"4f5-MRHJt/7d0LUyBrscurgvok9zNGA\"",
    "mtime": "2026-12-14T09:37:14.493Z",
    "size": 1269,
    "path": "../public/_nuxt/_code_.suvp2ot8.js"
  },
  "/_nuxt/_code_.suvp2ot8.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"29e-rljSMslrT76gk0yhb7qaX53xiEo\"",
    "mtime": "2026-12-14T09:38:05.676Z",
    "size": 670,
    "path": "../public/_nuxt/_code_.suvp2ot8.js.gz"
  },
  "/_nuxt/_id_.1yzyYNnT.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"601-MWpL6uoPg2STsScSzAjRFipKvj8\"",
    "mtime": "2026-12-14T09:37:14.493Z",
    "size": 1537,
    "path": "../public/_nuxt/_id_.1yzyYNnT.js"
  },
  "/_nuxt/_id_.1yzyYNnT.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2c5-nJsf+CYCZaghb3QqQqnKzVwJ33A\"",
    "mtime": "2026-12-14T09:38:05.693Z",
    "size": 709,
    "path": "../public/_nuxt/_id_.1yzyYNnT.js.br"
  },
  "/_nuxt/_id_.B4OVs-qf.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"75c-u9giXGBf0FoWB+D2wM/Di955s94\"",
    "mtime": "2026-12-14T09:37:14.493Z",
    "size": 1884,
    "path": "../public/_nuxt/_id_.B4OVs-qf.js"
  },
  "/_nuxt/_id_.1yzyYNnT.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"307-MVFsJVuauE3BLsf5jHa+NVZt2pg\"",
    "mtime": "2026-12-14T09:38:05.693Z",
    "size": 775,
    "path": "../public/_nuxt/_id_.1yzyYNnT.js.gz"
  },
  "/_nuxt/_id_.B4OVs-qf.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"34c-8+3uH2CyBMe2sP4hbuTZ5EL8/IY\"",
    "mtime": "2026-12-14T09:38:05.693Z",
    "size": 844,
    "path": "../public/_nuxt/_id_.B4OVs-qf.js.br"
  },
  "/_nuxt/_id_.B4OVs-qf.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"39f-t//e2qanf5njaK7r3ZTvqmQhhRM\"",
    "mtime": "2026-12-14T09:38:05.693Z",
    "size": 927,
    "path": "../public/_nuxt/_id_.B4OVs-qf.js.gz"
  },
  "/_nuxt/_id_.BE9HmPpO.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"711-USwevfBolVAdpwstmoulwbh6Fcc\"",
    "mtime": "2026-12-14T09:37:14.493Z",
    "size": 1809,
    "path": "../public/_nuxt/_id_.BE9HmPpO.js"
  },
  "/_nuxt/_id_.BE9HmPpO.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"32b-/xssV40NHtIDXO2FxiAL4dctg9E\"",
    "mtime": "2026-12-14T09:38:05.693Z",
    "size": 811,
    "path": "../public/_nuxt/_id_.BE9HmPpO.js.br"
  },
  "/_nuxt/_id_.BE9HmPpO.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"380-jtMYSgaKbGnTsi1kBvBGYSXTxZw\"",
    "mtime": "2026-12-14T09:38:05.693Z",
    "size": 896,
    "path": "../public/_nuxt/_id_.BE9HmPpO.js.gz"
  },
  "/_nuxt/_id_.BTHbaEV4.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"865-NX4yDJSplkic5Vp78XK8zmfri3s\"",
    "mtime": "2026-12-14T09:37:14.494Z",
    "size": 2149,
    "path": "../public/_nuxt/_id_.BTHbaEV4.js"
  },
  "/_nuxt/_id_.BTHbaEV4.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"3da-mNdh5GtwrFUoZNikY35SqdQvNQo\"",
    "mtime": "2026-12-14T09:38:05.721Z",
    "size": 986,
    "path": "../public/_nuxt/_id_.BTHbaEV4.js.br"
  },
  "/_nuxt/_id_.BTHbaEV4.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"437-RdaPe3CYpt83ULzCEcDWDOKjq+4\"",
    "mtime": "2026-12-14T09:38:05.720Z",
    "size": 1079,
    "path": "../public/_nuxt/_id_.BTHbaEV4.js.gz"
  },
  "/_nuxt/_id_.BvCGjP8i.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"717-jMQuWP7Yw9/2EoHntQgBXkM9FRI\"",
    "mtime": "2026-12-14T09:37:14.494Z",
    "size": 1815,
    "path": "../public/_nuxt/_id_.BvCGjP8i.js"
  },
  "/_nuxt/_id_.BvCGjP8i.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"343-sMF3Q1zJ13zm6RuAoOLd7o/xQjY\"",
    "mtime": "2026-12-14T09:38:05.723Z",
    "size": 835,
    "path": "../public/_nuxt/_id_.BvCGjP8i.js.br"
  },
  "/_nuxt/_id_.BvCGjP8i.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"384-wrlIySZDMsgrkigL33BOrwGDm3M\"",
    "mtime": "2026-12-14T09:38:05.723Z",
    "size": 900,
    "path": "../public/_nuxt/_id_.BvCGjP8i.js.gz"
  },
  "/_nuxt/_id_.CdRtKoyq.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"712-zzBIVtokTib6SYlJcXtE46L/ctw\"",
    "mtime": "2026-12-14T09:37:14.494Z",
    "size": 1810,
    "path": "../public/_nuxt/_id_.CdRtKoyq.js"
  },
  "/_nuxt/_id_.CdRtKoyq.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"32e-aYlzwwmRYS7Sc8kEESh5LhkUiq0\"",
    "mtime": "2026-12-14T09:38:05.732Z",
    "size": 814,
    "path": "../public/_nuxt/_id_.CdRtKoyq.js.br"
  },
  "/_nuxt/_id_.CdRtKoyq.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"382-0O9pjBdtkRMr1Ltzfh1kSFBKlfg\"",
    "mtime": "2026-12-14T09:38:05.732Z",
    "size": 898,
    "path": "../public/_nuxt/_id_.CdRtKoyq.js.gz"
  },
  "/_nuxt/_typeId_.Dd9qI0jy.js": {
    "type": "text/javascript; charset=utf-8",
    "encoding": null,
    "etag": "\"564-jD1J7qIZdH1tMyo4NDGJT9JmixY\"",
    "mtime": "2026-12-14T09:37:14.495Z",
    "size": 1380,
    "path": "../public/_nuxt/_typeId_.Dd9qI0jy.js"
  },
  "/_nuxt/_typeId_.Dd9qI0jy.js.br": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "br",
    "etag": "\"2b2-W1bdJkdPJxdt8JGrDI4pGGfRTZk\"",
    "mtime": "2026-12-14T09:38:06.081Z",
    "size": 690,
    "path": "../public/_nuxt/_typeId_.Dd9qI0jy.js.br"
  },
  "/_nuxt/_typeId_.Dd9qI0jy.js.gz": {
    "type": "text/javascript; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2e4-tQMczoO7+rrcNTsXXW6nfp+X67U\"",
    "mtime": "2026-12-14T09:38:06.081Z",
    "size": 740,
    "path": "../public/_nuxt/_typeId_.Dd9qI0jy.js.gz"
  },
  "/css/mobile/main.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"24a-1Qg9ALuBv/HzxiKqVEJxippEnUU\"",
    "mtime": "2026-12-14T09:37:20.531Z",
    "size": 586,
    "path": "../public/css/mobile/main.css.br"
  },
  "/css/mobile/main.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"2c9-9u4buvVCn3uMY4OZFesvLacsLQ8\"",
    "mtime": "2026-12-14T09:37:20.530Z",
    "size": 713,
    "path": "../public/css/mobile/main.css.gz"
  },
  "/css/mobile/main.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"95b-irAvQ/YktzAvle+MQhk5LakcVMI\"",
    "mtime": "2026-12-14T09:29:30.836Z",
    "size": 2395,
    "path": "../public/css/mobile/main.css"
  },
  "/css/pc/main.css": {
    "type": "text/css; charset=utf-8",
    "encoding": null,
    "etag": "\"820-J5R3u0MdgOY4m+7lfWPdP/TYdSo\"",
    "mtime": "2026-12-14T09:29:30.836Z",
    "size": 2080,
    "path": "../public/css/pc/main.css"
  },
  "/css/pc/main.css.br": {
    "type": "text/css; charset=utf-8",
    "encoding": "br",
    "etag": "\"213-/8cD6lTrYOCo7Cp10WQ0xhiXsZ8\"",
    "mtime": "2026-12-14T09:37:20.531Z",
    "size": 531,
    "path": "../public/css/pc/main.css.br"
  },
  "/css/pc/main.css.gz": {
    "type": "text/css; charset=utf-8",
    "encoding": "gzip",
    "etag": "\"296-qivCGyi54R9OhkinJ5Aif+Qp4D8\"",
    "mtime": "2026-12-14T09:37:20.530Z",
    "size": 662,
    "path": "../public/css/pc/main.css.gz"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-x7d5x5PFfsSBmO62HluRtsiCUfw\"",
    "mtime": "2026-12-14T09:37:20.356Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/builds/meta/128cfe51-df0c-4e6d-b983-6fc0e6d4eb8e.json": {
    "type": "application/json",
    "etag": "\"58-viy2JrJoDTHWnEFswzAJg0GYtdU\"",
    "mtime": "2026-12-14T09:37:20.357Z",
    "size": 88,
    "path": "../public/_nuxt/builds/meta/128cfe51-df0c-4e6d-b983-6fc0e6d4eb8e.json"
  }
};

const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
  if (!input) {
    return input;
  }
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
const _ROOT_FOLDER_RE = /^\/([A-Za-z]:)?$/;
function cwd() {
  if (typeof process !== "undefined" && typeof process.cwd === "function") {
    return process.cwd().replace(/\\/g, "/");
  }
  return "/";
}
const resolve$1 = function(...arguments_) {
  arguments_ = arguments_.map((argument) => normalizeWindowsPath(argument));
  let resolvedPath = "";
  let resolvedAbsolute = false;
  for (let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--) {
    const path = index >= 0 ? arguments_[index] : cwd();
    if (!path || path.length === 0) {
      continue;
    }
    resolvedPath = `${path}/${resolvedPath}`;
    resolvedAbsolute = isAbsolute(path);
  }
  resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
  if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
    return `/${resolvedPath}`;
  }
  return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let char = null;
  for (let index = 0; index <= path.length; ++index) {
    if (index < path.length) {
      char = path[index];
    } else if (char === "/") {
      break;
    } else {
      char = "/";
    }
    if (char === "/") {
      if (lastSlash === index - 1 || dots === 1) ; else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
            }
            lastSlash = index;
            dots = 0;
            continue;
          } else if (res.length > 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = index;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `/${path.slice(lastSlash + 1, index)}`;
        } else {
          res = path.slice(lastSlash + 1, index);
        }
        lastSegmentLength = index - lastSlash - 1;
      }
      lastSlash = index;
      dots = 0;
    } else if (char === "." && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
const isAbsolute = function(p) {
  return _IS_ABSOLUTE_RE.test(p);
};
const relative = function(from, to) {
  const _from = resolve$1(from).replace(_ROOT_FOLDER_RE, "$1").split("/");
  const _to = resolve$1(to).replace(_ROOT_FOLDER_RE, "$1").split("/");
  if (_to[0][1] === ":" && _from[0][1] === ":" && _from[0] !== _to[0]) {
    return _to.join("/");
  }
  const _fromCopy = [..._from];
  for (const segment of _fromCopy) {
    if (_to[0] !== segment) {
      break;
    }
    _from.shift();
    _to.shift();
  }
  return [..._from.map(() => ".."), ..._to].join("/");
};
const dirname = function(p) {
  const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
  if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
    segments[0] += "/";
  }
  return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve$1(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1},"/_fonts/":{"maxAge":31536000},"/_nuxt/":{"maxAge":31536000}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _sO7xKK = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError$1({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError$1({ statusCode: 404 });
  }
  return data;
}

const PORT_SUFFIX_RE = /:\d+$/;
const _iSiHOV = eventHandler(async (e) => {
  if (e.context._initedSiteConfig)
    return;
  const runtimeConfig = useRuntimeConfig(e);
  const config = runtimeConfig["nuxt-site-config"];
  const nitroApp = useNitroApp();
  const siteConfig = e.context.siteConfig || createSiteConfigStack({
    debug: config.debug
  });
  const nitroOrigin = getNitroOrigin(e);
  e.context.siteConfigNitroOrigin = nitroOrigin;
  {
    siteConfig.push({
      _context: "nitro:init",
      _priority: SiteConfigPriority.nitro,
      url: nitroOrigin
    });
  }
  siteConfig.push({
    _context: "runtimeEnv",
    _priority: SiteConfigPriority.runtime,
    ...runtimeConfig.site || {},
    ...runtimeConfig.public.site || {},
    ...envSiteConfig(globalThis._importMeta_.env || {})
    // just in-case, shouldn't be needed
  });
  const buildStack = config.stack || [];
  buildStack.forEach((c) => siteConfig.push(c));
  if (e.context._nitro.routeRules.site) {
    siteConfig.push({
      _context: "route-rules",
      ...e.context._nitro.routeRules.site
    });
  }
  if (config.multiTenancy) {
    const host = parseURL(nitroOrigin).host?.replace(PORT_SUFFIX_RE, "") || "";
    const tenant = config.multiTenancy?.find((t) => t.hosts.includes(host));
    if (tenant) {
      siteConfig.push({
        _context: `multi-tenancy:${host}`,
        _priority: SiteConfigPriority.runtime,
        ...tenant.config
      });
    }
  }
  const ctx = { siteConfig, event: e };
  await nitroApp.hooks.callHook("site-config:init", ctx);
  e.context.siteConfig = ctx.siteConfig;
  e.context._initedSiteConfig = true;
});

const _y8VJF9 = defineEventHandler(async (e) => {
  if (e.path === "/robots.txt" || e.path.startsWith("/__") || e.path.startsWith("/api") || e.path.startsWith("/_nuxt"))
    return;
  const nuxtRobotsConfig = useRuntimeConfigNuxtRobots(e);
  if (nuxtRobotsConfig) {
    const { header } = nuxtRobotsConfig;
    const robotConfig = getPathRobotConfig(e, { skipSiteIndexable: Boolean(getQuery(e)?.mockProductionEnv) });
    if (header) {
      setHeader(e, "X-Robots-Tag", robotConfig.rule);
    }
    e.context.robots = robotConfig;
  }
});

const staticConfig = {"isI18nMapped":true,"sitemapName":"sitemap.xml","isMultiSitemap":true,"excludeAppSources":[],"cacheMaxAgeSeconds":600,"autoLastmod":true,"defaultSitemapsChunkSize":1000,"minify":false,"sortEntries":true,"discoverImages":true,"discoverVideos":true,"sitemapsPathPrefix":"/__sitemap__/","isNuxtContentDocumentDriven":false,"xsl":"/__sitemap__/style.xsl","xslTips":true,"xslColumns":[{"label":"URL","width":"50%"},{"label":"Images","width":"25%","select":"count(image:image)"},{"label":"Last Updated","width":"25%","select":"concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))"}],"credits":true,"version":"8.2.1","sitemaps":{"index":{"sitemapName":"index","_route":"/marco-website/sitemap_index.xml","sitemaps":[],"include":[],"exclude":[]},"zh-CN":{"include":[],"exclude":["/_**","/_nuxt/**"],"includeAppSources":true,"sitemapName":"zh-CN","_route":"/marco-website/__sitemap__/zh-CN.xml"},"zh-TW":{"include":[],"exclude":["/_**","/_nuxt/**"],"includeAppSources":true,"sitemapName":"zh-TW","_route":"/marco-website/__sitemap__/zh-TW.xml"},"en-US":{"include":[],"exclude":["/_**","/_nuxt/**"],"includeAppSources":true,"sitemapName":"en-US","_route":"/marco-website/__sitemap__/en-US.xml"},"vi-VN":{"include":[],"exclude":["/_**","/_nuxt/**"],"includeAppSources":true,"sitemapName":"vi-VN","_route":"/marco-website/__sitemap__/vi-VN.xml"}},"autoI18n":{"differentDomains":false,"defaultLocale":"zh-CN","locales":[{"code":"zh-CN","language":"zh-CN","name":"简体中文","file":"zh-CN.json","_hreflang":"zh-CN","_sitemap":"zh-CN"},{"code":"zh-TW","language":"zh-TW","name":"繁體中文","file":"zh-TW.json","_hreflang":"zh-TW","_sitemap":"zh-TW"},{"code":"en-US","language":"en-US","name":"English","file":"en-US.json","_hreflang":"en-US","_sitemap":"en-US"},{"code":"vi-VN","language":"vi-VN","name":"Việt Nam","file":"vi-VN.json","_hreflang":"vi-VN","_sitemap":"vi-VN"}],"strategy":"prefix_except_default","pages":{}}};

const logger = createConsola({
  defaults: {
    tag: "@nuxt/sitemap"
  }
});
const merger = createDefu((obj, key, value) => {
  if (Array.isArray(obj[key]) && Array.isArray(value))
    obj[key] = Array.from(/* @__PURE__ */ new Set([...obj[key], ...value]));
  return obj[key];
});
function mergeOnKey(arr, key) {
  const seen = /* @__PURE__ */ new Map();
  let resultLength = 0;
  const result = Array.from({ length: arr.length });
  for (const item of arr) {
    const k = item[key];
    if (seen.has(k)) {
      const existingIndex = seen.get(k);
      result[existingIndex] = merger(item, result[existingIndex]);
    } else {
      seen.set(k, resultLength);
      result[resultLength++] = item;
    }
  }
  result.length = resultLength;
  return result;
}
function splitForLocales(path, locales) {
  const prefix = withLeadingSlash(path).split("/")[1];
  if (prefix && locales.includes(prefix))
    return [prefix, path.replace(`/${prefix}`, "")];
  return [null, path];
}
function resolveI18nSitemapLocaleKey(sitemapName, localeSitemapKeys) {
  let best = null;
  for (const key of localeSitemapKeys) {
    if (sitemapName === key || sitemapName.startsWith(`${key}-`)) {
      if (best === null || key.length > best.length)
        best = key;
    }
  }
  return best;
}
const StringifiedRegExpPattern = /\/(.*?)\/([gimsuy]*)$/;
function normalizeRuntimeFilters(input) {
  return (input || []).map((rule) => {
    if (rule instanceof RegExp || typeof rule === "string")
      return rule;
    const match = rule.regex.match(StringifiedRegExpPattern);
    if (match)
      return new RegExp(match[1], match[2]);
    return false;
  }).filter(Boolean);
}
function createPathFilter(options = {}, baseURL) {
  const urlFilter = createFilter({
    include: normalizeRuntimeFilters(options.include),
    exclude: normalizeRuntimeFilters(options.exclude)
  });
  const hasBase = baseURL !== "/";
  return (loc) => {
    let path = loc;
    try {
      path = parseURL(loc).pathname;
    } catch {
      return false;
    }
    if (hasBase)
      path = withoutBase(path, baseURL);
    return urlFilter(path);
  };
}
function findPageMapping(pathWithoutPrefix, pages) {
  const stripped = pathWithoutPrefix[0] === "/" ? pathWithoutPrefix.slice(1) : pathWithoutPrefix;
  const pageKey = stripped.endsWith("/index") ? stripped.slice(0, -6) || "index" : stripped || "index";
  if (pages[pageKey])
    return { mappings: pages[pageKey], paramSegments: [] };
  const sortedKeys = Object.keys(pages).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    if (pageKey.startsWith(`${key}/`)) {
      const paramPath = pageKey.slice(key.length + 1);
      return { mappings: pages[key], paramSegments: paramPath.split("/") };
    }
  }
  return null;
}
function applyDynamicParams(customPath, paramSegments) {
  if (!paramSegments.length)
    return customPath;
  let i = 0;
  return customPath.replace(/\[[^\]]+\]/g, () => paramSegments[i++] || "");
}

function xmlEscape(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function useSitemapRuntimeConfig(e) {
  const clone = JSON.parse(JSON.stringify(staticConfig));
  for (const k in clone.sitemaps) {
    const sitemap = clone.sitemaps[k];
    sitemap.include = normalizeRuntimeFilters(sitemap.include);
    sitemap.exclude = normalizeRuntimeFilters(sitemap.exclude);
    clone.sitemaps[k] = sitemap;
  }
  Object.assign(clone, useRuntimeConfig(e).sitemap);
  return Object.freeze(clone);
}

const _nKNggS = defineEventHandler(async (e) => {
  const fixPath = createSitePathResolver(e, { absolute: false, withBase: true });
  const { sitemapName: fallbackSitemapName, cacheMaxAgeSeconds, version, xslColumns, xslTips } = useSitemapRuntimeConfig();
  setHeader(e, "Content-Type", "application/xslt+xml");
  if (cacheMaxAgeSeconds)
    setHeader(e, "Cache-Control", `public, max-age=${cacheMaxAgeSeconds}, must-revalidate`);
  else
    setHeader(e, "Cache-Control", `no-cache, no-store`);
  const { name: siteName, url: siteUrl } = getSiteConfig(e);
  const referrer = getHeader(e, "Referer") || "/";
  const referrerPath = parseURL(referrer).pathname;
  const isNotIndexButHasIndex = referrerPath !== "/sitemap.xml" && referrerPath !== "/sitemap_index.xml" && referrerPath.endsWith(".xml");
  const sitemapName = parseURL(referrer).pathname.split("/").pop()?.split("-sitemap")[0] || fallbackSitemapName;
  const title = `${siteName}${sitemapName !== "sitemap.xml" ? ` - ${sitemapName === "sitemap_index.xml" ? "index" : sitemapName}` : ""}`.replace(/&/g, "&amp;");
  getQuery$1(referrer).canonical;
  const debugUrl = xmlEscape(withQuery("/__sitemap__/debug.json", { sitemap: sitemapName }));
  xmlEscape(referrerPath);
  xmlEscape(withQuery(referrerPath, { canonical: "" }));
  const fetchErrors = [];
  const xslQuery = getQuery(e);
  if (xslQuery.error_messages) {
    const errorMessages = xslQuery.error_messages;
    const errorUrls = xslQuery.error_urls;
    if (errorMessages) {
      const messages = Array.isArray(errorMessages) ? errorMessages : [errorMessages];
      const urls = Array.isArray(errorUrls) ? errorUrls : errorUrls ? [errorUrls] : [];
      messages.forEach((msg, i) => {
        const errorParts = [xmlEscape(msg)];
        if (urls[i])
          errorParts.push(xmlEscape(urls[i]));
        fetchErrors.push(`<span class="error-item">${errorParts.join(" \u2014 ")}</span>`);
      });
    }
  }
  const hasRuntimeErrors = fetchErrors.length > 0;
  let columns = [...xslColumns];
  if (!columns.length) {
    columns = [
      { label: "URL", width: "50%" },
      { label: "Images", width: "25%", select: "count(image:image)" },
      { label: "Last Updated", width: "25%", select: "concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))" }
    ];
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xhtml="http://www.w3.org/1999/xhtml"
                xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>XML Sitemap</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
        <style type="text/css">
          :root {
            --accent: #00dc82;
            --accent-hover: #00b86b;
            --bg: #0a0a0a;
            --bg-elevated: #141414;
            --bg-subtle: #1a1a1a;
            --border: #262626;
            --border-subtle: #1f1f1f;
            --text: #e5e5e5;
            --text-muted: #737373;
            --text-faint: #525252;
            --error: #ef4444;
            --error-bg: rgba(239,68,68,0.1);
            --warning: #f59e0b;
          }
          * { box-sizing: border-box; }
          body {
            font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
            font-size: 13px;
            color: var(--text);
            background: var(--bg);
            margin: 0;
            padding: 0;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
          }
          a { color: inherit; transition: color 0.15s; }
          a:hover { color: var(--accent); }

          /* Debug bar (dev only) */
          .debug-bar {
            position: fixed;
            bottom: 0.75rem;
            left: 50%;
            transform: translateX(-50%);
            width: 80%;
            background: var(--bg-elevated);
            border: 1px solid var(--border);
            border-radius: 10px;
            padding: 0 1rem;
            height: 2.5rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 100;
            font-size: 11px;
          }
          .debug-bar-brand {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-muted);
            text-decoration: none;
          }
          .debug-bar-brand:hover { color: var(--text); }
          .debug-bar-brand svg { flex-shrink: 0; }
          .debug-bar-hint {
            color: var(--text-faint);
            margin-right: auto;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .debug-bar-hint code {
            background: var(--bg-subtle);
            padding: 0.1rem 0.3rem;
            border-radius: 3px;
            font-size: 10px;
          }
          .mode-badge {
            font-size: 9px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            padding: 0.2rem 0.4rem;
            border-radius: 3px;
          }
          .mode-dev { background: rgba(245,158,11,0.15); color: var(--warning); }
          .mode-prod { background: rgba(0,220,130,0.12); color: var(--accent); }
          .mode-toggle {
            display: inline-flex;
            border-radius: 4px;
            overflow: hidden;
            background: var(--bg-subtle);
            padding: 2px;
            gap: 1px;
          }
          .mode-toggle a {
            padding: 0.2rem 0.4rem;
            font-size: 9px;
            font-weight: 500;
            text-decoration: none;
            color: var(--text-muted);
            border-radius: 2px;
            transition: all 0.15s;
          }
          .mode-toggle a:hover { color: var(--text); }
          .mode-toggle a.active {
            background: var(--accent);
            color: #0a0a0a;
          }
          .btn {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            text-decoration: none;
            font-size: 10px;
            font-weight: 500;
            transition: all 0.15s;
          }
          .btn-primary {
            background: var(--accent);
            color: #0a0a0a;
          }
          .btn-primary:hover { background: var(--accent-hover); color: #0a0a0a; }
          .btn svg { width: 12px; height: 12px; }

          /* Error banner */
          .error-banner {
            background: var(--error-bg);
            border-bottom: 1px solid rgba(239,68,68,0.2);
            padding: 0.75rem 1.5rem;
            color: #fca5a5;
            font-size: 12px;
          }
          .error-banner strong { color: var(--error); }
          .error-item { display: block; margin-top: 0.375rem; color: #fca5a5; }
          .error-debug-link {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            margin-top: 0.625rem;
            padding: 0.25rem 0.5rem;
            background: var(--error);
            color: #fff;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 500;
            text-decoration: none;
            transition: background 0.15s;
          }
          .error-debug-link:hover { background: #dc2626; color: #fff; }

          /* Main content */
          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1.5rem;
          }
          .header {
            margin-bottom: 1.25rem;
          }
          .header h1 {
            font-size: 1rem;
            font-weight: 600;
            margin: 0 0 0.25rem 0;
            color: var(--text);
          }
          .header-meta {
            color: var(--text-muted);
            font-size: 12px;
          }
          .header-meta a {
            color: var(--text-muted);
            text-decoration: underline;
            text-decoration-color: var(--border);
            text-underline-offset: 2px;
          }
          .header-meta a:hover { color: var(--accent); text-decoration-color: var(--accent); }

          /* Table */
          .table-wrap {
            border: 1px solid var(--border);
            border-radius: 8px;
            overflow: hidden;
            background: var(--bg-elevated);
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th {
            text-align: left;
            padding: 0.625rem 1rem;
            font-size: 10px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--text-muted);
            background: var(--bg-subtle);
            border-bottom: 1px solid var(--border);
          }
          td {
            padding: 0.5rem 1rem;
            border-bottom: 1px solid var(--border-subtle);
            font-size: 12px;
            color: var(--text);
          }
          tr:last-child td { border-bottom: none; }
          tr:hover td { background: rgba(255,255,255,0.02); }
          td a {
            text-decoration: none;
            word-break: break-all;
            color: var(--text);
          }
          td a:hover { color: var(--accent); }
          .inline-warning {
            font-size: 11px;
            color: var(--warning);
            margin-top: 0.25rem;
            line-height: 1.4;
          }
          .inline-warning::before {
            content: "\u26A0 ";
          }
          .count {
            display: inline-block;
            min-width: 1.25rem;
            padding: 0.125rem 0.375rem;
            background: var(--bg-subtle);
            border-radius: 4px;
            text-align: center;
            font-size: 11px;
            color: var(--text-muted);
            font-variant-numeric: tabular-nums;
          }
          .count:empty::before { content: "0"; }

          /* Light mode */
          @media (prefers-color-scheme: light) {
            :root {
              --accent: #00a963;
              --accent-hover: #008f54;
              --bg: #ffffff;
              --bg-elevated: #f5f5f5;
              --bg-subtle: #ebebeb;
              --border: #d4d4d4;
              --border-subtle: #e5e5e5;
              --text: #171717;
              --text-muted: #525252;
              --text-faint: #737373;
              --error: #dc2626;
              --error-bg: rgba(220,38,38,0.08);
              --warning: #b45309;
            }
            tr:hover td { background: rgba(0,0,0,0.02); }
            .btn-primary { color: #fff; }
            .btn-primary:hover { color: #fff; }
            .mode-toggle a.active { color: #fff; }
            .error-banner { color: #991b1b; }
            .error-item { color: #b91c1c; }
            .error-debug-link { color: #fff; }
            .error-debug-link:hover { color: #fff; }
          }

          .debug-bar-version {
            color: var(--text-faint);
            font-size: 10px;
          }

          /* Responsive */
          @media (max-width: 640px) {
            .debug-bar { padding: 0 0.75rem; gap: 0.5rem; width: 95%; }
            .debug-bar-brand span { display: none; }
            .debug-bar-hint { display: none; }
            .debug-bar-version { display: none; }
            .mode-badge { display: none; }
            .container { padding: 1rem; }
            th, td { padding: 0.5rem 0.75rem; }
          }
          ${""}
        </style>
      </head>
      <body>
        ${hasRuntimeErrors ? `<div class="error-banner">
            <strong>Sitemap Generation Errors</strong>
            ${fetchErrors.join("")}
            <a href="${debugUrl}" target="_blank" class="error-debug-link">View Debug Info \u2192</a>
          </div>` : ""}
        <div class="container">
          <div class="header">
            <h1>${xmlEscape(title)}</h1>
            <div class="header-meta">
              ${isNotIndexButHasIndex ? `Part of <a href="${xmlEscape(fixPath("/sitemap_index.xml"))}">${xmlEscape(fixPath("/sitemap_index.xml"))}</a> \xB7 ` : ""}
              <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &gt; 0">
                <xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/> sitemaps
              </xsl:if>
              <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &lt; 1">
                <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URLs
              </xsl:if>
            </div>
          </div>
          <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &gt; 0">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th style="width:70%">Sitemap</th>
                    <th style="width:30%">Last Modified</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                    <xsl:variable name="sitemapURL">
                      <xsl:value-of select="sitemap:loc"/>
                    </xsl:variable>
                    <tr>
                      <td>
                        <a href="{$sitemapURL}">
                          <xsl:value-of select="sitemap:loc"/>
                        </a>
                      </td>
                      <td>
                        <xsl:value-of
                          select="concat(substring(sitemap:lastmod,0,11),concat(' ', substring(sitemap:lastmod,12,5)),concat(' ', substring(sitemap:lastmod,20,6)))"/>
                      </td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>
          </xsl:if>
          <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &lt; 1">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    ${columns.map((c) => `<th style="width:${c.width}">${c.label}</th>`).join("\n")}
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td>
                        <xsl:variable name="itemURL">
                          <xsl:value-of select="sitemap:loc"/>
                        </xsl:variable>
                        <a href="{$itemURL}">
                          <xsl:value-of select="sitemap:loc"/>
                        </a>
                        ${""}
                      </td>
                      ${columns.filter((c) => c.label !== "URL").map((c) => `<td><span class="count"><xsl:value-of select="${c.select}"/></span></td>`).join("\n")}
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>
          </xsl:if>
        </div>
        ${""}
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
`;
});

function resolve(s, resolvers) {
  if (typeof s === "undefined")
    return void 0;
  const str = typeof s === "string" ? s : s.toString();
  if (!resolvers)
    return str;
  if (hasProtocol(str, { acceptRelative: true, strict: false }))
    return resolvers.fixSlashes(str);
  return resolvers.canonicalUrlResolver(str);
}
function removeTrailingSlash(s) {
  return s.replace(/\/(\?|#|$)/, "$1");
}
function preNormalizeEntry(_e, resolvers) {
  const input = typeof _e === "string" ? { loc: _e } : { ..._e };
  if (input.url && !input.loc) {
    input.loc = input.url;
  }
  delete input.url;
  if (typeof input.loc !== "string") {
    input.loc = "";
  }
  const skipEncoding = input._encoded === true;
  const e = input;
  e.loc = removeTrailingSlash(e.loc);
  e._abs = hasProtocol(e.loc, { acceptRelative: false, strict: false });
  try {
    e._path = e._abs ? parseURL(e.loc) : parsePath(e.loc);
  } catch {
    e._path = null;
  }
  if (e._path) {
    const search = e._path.search;
    const qs = search && search.length > 1 ? stringifyQuery(parseQuery(search)) : "";
    const pathname = skipEncoding ? e._path.pathname : encodePath(e._path.pathname);
    e._relativeLoc = `${pathname}${qs.length ? `?${qs}` : ""}`;
    if (e._path.host) {
      e.loc = stringifyParsedURL(e._path);
    } else {
      e.loc = e._relativeLoc;
    }
  } else if (!skipEncoding && !isEncoded(e.loc)) {
    e.loc = encodeURI(e.loc);
  }
  if (e.loc === "")
    e.loc = `/`;
  e.loc = resolve(e.loc, resolvers);
  e._key = `${e._sitemap || ""}${withoutTrailingSlash(e.loc)}`;
  return e;
}
function isEncoded(url) {
  try {
    return url !== decodeURIComponent(url);
  } catch {
    return false;
  }
}
function normaliseEntry(_e, defaults, resolvers) {
  const e = defu(_e, defaults);
  if (e.lastmod) {
    const date = normaliseDate(e.lastmod);
    if (date)
      e.lastmod = date;
    else
      delete e.lastmod;
  }
  if (!e.lastmod)
    delete e.lastmod;
  e.loc = resolve(e.loc, resolvers);
  if (e.alternatives) {
    const alternatives = e.alternatives.map((a) => ({ ...a }));
    for (const alt of alternatives) {
      if (typeof alt.href === "string") {
        alt.href = resolve(alt.href, resolvers);
      } else if (typeof alt.href === "object" && alt.href) {
        alt.href = resolve(alt.href.href, resolvers);
      }
    }
    e.alternatives = mergeOnKey(alternatives, "hreflang");
  }
  if (e.images) {
    const images = e.images.map((i) => ({ ...i }));
    for (const img of images) {
      img.loc = resolve(img.loc, resolvers);
    }
    e.images = mergeOnKey(images, "loc");
  }
  if (e.videos) {
    const videos = e.videos.map((v) => ({ ...v }));
    for (const video of videos) {
      if (video.content_loc) {
        video.content_loc = resolve(video.content_loc, resolvers);
      }
    }
    e.videos = mergeOnKey(videos, "content_loc");
  }
  return e;
}
const IS_VALID_W3C_DATE = [
  /(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))/,
  /^\d{4}-[01]\d-[0-3]\d$/,
  /^\d{4}-[01]\d$/,
  /^\d{4}$/
];
function isValidW3CDate(d) {
  return IS_VALID_W3C_DATE.some((r) => r.test(d));
}
function normaliseDate(d) {
  if (typeof d === "string") {
    const tIdx = d.indexOf("T");
    if (tIdx !== -1) {
      const t = d.slice(tIdx + 1);
      if (!t.includes("+") && !t.includes("-") && !t.includes("Z")) {
        d += "Z";
      }
    }
    if (!isValidW3CDate(d))
      return false;
    d = new Date(d);
    d.setMilliseconds(0);
    if (Number.isNaN(d.getTime()))
      return false;
  }
  const z = (n) => `0${n}`.slice(-2);
  const date = `${d.getUTCFullYear()}-${z(d.getUTCMonth() + 1)}-${z(d.getUTCDate())}`;
  if (d.getUTCHours() > 0 || d.getUTCMinutes() > 0 || d.getUTCSeconds() > 0) {
    return `${date}T${z(d.getUTCHours())}:${z(d.getUTCMinutes())}:${z(d.getUTCSeconds())}Z`;
  }
  return date;
}

function sortInPlace(urls) {
  urls.sort((a, b) => {
    const aLoc = typeof a === "string" ? a : a.loc;
    const bLoc = typeof b === "string" ? b : b.loc;
    const aSegments = aLoc.split("/").length;
    const bSegments = bLoc.split("/").length;
    if (aSegments !== bSegments) {
      return aSegments - bSegments;
    }
    return aLoc.localeCompare(bLoc, void 0, { numeric: true });
  });
  return urls;
}

function isValidString(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function parseNumber(value) {
  if (typeof value === "number")
    return value;
  if (typeof value === "string" && value.trim()) {
    const num = Number.parseFloat(value.trim());
    return Number.isNaN(num) ? void 0 : num;
  }
  return void 0;
}
function parseInteger(value) {
  if (typeof value === "number")
    return Math.floor(value);
  if (typeof value === "string" && value.trim()) {
    const num = Number.parseInt(value.trim(), 10);
    return Number.isNaN(num) ? void 0 : num;
  }
  return void 0;
}
function extractUrlFromParsedElement(urlElement, warnings) {
  if (!isValidString(urlElement.loc)) {
    warnings.push({
      type: "validation",
      message: "URL entry missing required loc element",
      context: { url: String(urlElement.loc || "undefined") }
    });
    return null;
  }
  const urlObj = { loc: urlElement.loc };
  if (isValidString(urlElement.lastmod)) {
    urlObj.lastmod = urlElement.lastmod;
  }
  if (isValidString(urlElement.changefreq)) {
    const validFreqs = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"];
    if (validFreqs.includes(urlElement.changefreq)) {
      urlObj.changefreq = urlElement.changefreq;
    } else {
      warnings.push({
        type: "validation",
        message: "Invalid changefreq value",
        context: { url: urlElement.loc, field: "changefreq", value: urlElement.changefreq }
      });
    }
  }
  const priority = parseNumber(urlElement.priority);
  if (priority !== void 0 && !Number.isNaN(priority)) {
    if (priority < 0 || priority > 1) {
      warnings.push({
        type: "validation",
        message: "Priority value should be between 0.0 and 1.0, clamping to valid range",
        context: { url: urlElement.loc, field: "priority", value: priority }
      });
    }
    urlObj.priority = Math.max(0, Math.min(1, priority));
  } else if (urlElement.priority !== void 0) {
    warnings.push({
      type: "validation",
      message: "Invalid priority value",
      context: { url: urlElement.loc, field: "priority", value: urlElement.priority }
    });
  }
  if (urlElement.image) {
    const images = Array.isArray(urlElement.image) ? urlElement.image : [urlElement.image];
    const validImages = images.map((img) => {
      if (isValidString(img.loc)) {
        return { loc: img.loc };
      } else {
        warnings.push({
          type: "validation",
          message: "Image missing required loc element",
          context: { url: urlElement.loc, field: "image.loc" }
        });
        return null;
      }
    }).filter((img) => img !== null);
    if (validImages.length > 0) {
      urlObj.images = validImages;
    }
  }
  if (urlElement.video) {
    const videos = Array.isArray(urlElement.video) ? urlElement.video : [urlElement.video];
    const validVideos = videos.map((video) => {
      const missingFields = [];
      if (!isValidString(video.title))
        missingFields.push("title");
      if (!isValidString(video.thumbnail_loc))
        missingFields.push("thumbnail_loc");
      if (!isValidString(video.description))
        missingFields.push("description");
      if (!isValidString(video.content_loc))
        missingFields.push("content_loc");
      if (missingFields.length > 0) {
        warnings.push({
          type: "validation",
          message: `Video missing required fields: ${missingFields.join(", ")}`,
          context: { url: urlElement.loc, field: "video" }
        });
        return null;
      }
      const videoObj = {
        title: video.title,
        thumbnail_loc: video.thumbnail_loc,
        description: video.description,
        content_loc: video.content_loc
      };
      if (isValidString(video.player_loc)) {
        videoObj.player_loc = video.player_loc;
      }
      const duration = parseInteger(video.duration);
      if (duration !== void 0) {
        videoObj.duration = duration;
      } else if (video.duration !== void 0) {
        warnings.push({
          type: "validation",
          message: "Invalid video duration value",
          context: { url: urlElement.loc, field: "video.duration", value: video.duration }
        });
      }
      if (isValidString(video.expiration_date)) {
        videoObj.expiration_date = video.expiration_date;
      }
      const rating = parseNumber(video.rating);
      if (rating !== void 0) {
        if (rating < 0 || rating > 5) {
          warnings.push({
            type: "validation",
            message: "Video rating should be between 0.0 and 5.0",
            context: { url: urlElement.loc, field: "video.rating", value: rating }
          });
        }
        videoObj.rating = rating;
      } else if (video.rating !== void 0) {
        warnings.push({
          type: "validation",
          message: "Invalid video rating value",
          context: { url: urlElement.loc, field: "video.rating", value: video.rating }
        });
      }
      const viewCount = parseInteger(video.view_count);
      if (viewCount !== void 0) {
        videoObj.view_count = viewCount;
      } else if (video.view_count !== void 0) {
        warnings.push({
          type: "validation",
          message: "Invalid video view_count value",
          context: { url: urlElement.loc, field: "video.view_count", value: video.view_count }
        });
      }
      if (isValidString(video.publication_date)) {
        videoObj.publication_date = video.publication_date;
      }
      if (isValidString(video.family_friendly)) {
        const validValues = ["yes", "no"];
        if (validValues.includes(video.family_friendly)) {
          videoObj.family_friendly = video.family_friendly;
        } else {
          warnings.push({
            type: "validation",
            message: 'Invalid video family_friendly value, should be "yes" or "no"',
            context: { url: urlElement.loc, field: "video.family_friendly", value: video.family_friendly }
          });
        }
      }
      if (isValidString(video.requires_subscription)) {
        const validValues = ["yes", "no"];
        if (validValues.includes(video.requires_subscription)) {
          videoObj.requires_subscription = video.requires_subscription;
        } else {
          warnings.push({
            type: "validation",
            message: 'Invalid video requires_subscription value, should be "yes" or "no"',
            context: { url: urlElement.loc, field: "video.requires_subscription", value: video.requires_subscription }
          });
        }
      }
      if (isValidString(video.live)) {
        const validValues = ["yes", "no"];
        if (validValues.includes(video.live)) {
          videoObj.live = video.live;
        } else {
          warnings.push({
            type: "validation",
            message: 'Invalid video live value, should be "yes" or "no"',
            context: { url: urlElement.loc, field: "video.live", value: video.live }
          });
        }
      }
      if (video.restriction && typeof video.restriction === "object") {
        const restriction = video.restriction;
        if (isValidString(restriction.relationship) && isValidString(restriction["#text"])) {
          const validRelationships = ["allow", "deny"];
          if (validRelationships.includes(restriction.relationship)) {
            videoObj.restriction = {
              relationship: restriction.relationship,
              restriction: restriction["#text"]
            };
          } else {
            warnings.push({
              type: "validation",
              message: 'Invalid video restriction relationship, should be "allow" or "deny"',
              context: { url: urlElement.loc, field: "video.restriction.relationship", value: restriction.relationship }
            });
          }
        }
      }
      if (video.platform && typeof video.platform === "object") {
        const platform = video.platform;
        if (isValidString(platform.relationship) && isValidString(platform["#text"])) {
          const validRelationships = ["allow", "deny"];
          if (validRelationships.includes(platform.relationship)) {
            videoObj.platform = {
              relationship: platform.relationship,
              platform: platform["#text"]
            };
          } else {
            warnings.push({
              type: "validation",
              message: 'Invalid video platform relationship, should be "allow" or "deny"',
              context: { url: urlElement.loc, field: "video.platform.relationship", value: platform.relationship }
            });
          }
        }
      }
      if (video.price) {
        const prices = Array.isArray(video.price) ? video.price : [video.price];
        const validPrices = prices.map((price) => {
          const priceValue = price["#text"];
          if (priceValue == null || typeof priceValue !== "string" && typeof priceValue !== "number") {
            warnings.push({
              type: "validation",
              message: "Video price missing value",
              context: { url: urlElement.loc, field: "video.price" }
            });
            return null;
          }
          const validTypes = ["rent", "purchase", "package", "subscription"];
          if (price.type && !validTypes.includes(price.type)) {
            warnings.push({
              type: "validation",
              message: `Invalid video price type "${price.type}", should be one of: ${validTypes.join(", ")}`,
              context: { url: urlElement.loc, field: "video.price.type", value: price.type }
            });
          }
          return {
            price: String(priceValue),
            currency: price.currency,
            type: price.type
          };
        }).filter((p) => p !== null);
        if (validPrices.length > 0) {
          videoObj.price = validPrices;
        }
      }
      if (video.uploader && typeof video.uploader === "object") {
        const uploader = video.uploader;
        if (isValidString(uploader.info) && isValidString(uploader["#text"])) {
          videoObj.uploader = {
            uploader: uploader["#text"],
            info: uploader.info
          };
        } else {
          warnings.push({
            type: "validation",
            message: "Video uploader missing required info or name",
            context: { url: urlElement.loc, field: "video.uploader" }
          });
        }
      }
      if (video.tag) {
        const tags = Array.isArray(video.tag) ? video.tag : [video.tag];
        const validTags = tags.filter(isValidString);
        if (validTags.length > 0) {
          videoObj.tag = validTags;
        }
      }
      return videoObj;
    }).filter((video) => video !== null);
    if (validVideos.length > 0) {
      urlObj.videos = validVideos;
    }
  }
  if (urlElement.link) {
    const links = Array.isArray(urlElement.link) ? urlElement.link : [urlElement.link];
    const alternatives = links.map((link) => {
      if (link.rel === "alternate" && isValidString(link.hreflang) && isValidString(link.href)) {
        return {
          hreflang: link.hreflang,
          href: link.href
        };
      } else {
        warnings.push({
          type: "validation",
          message: 'Alternative link missing required rel="alternate", hreflang, or href',
          context: { url: urlElement.loc, field: "link" }
        });
        return null;
      }
    }).filter((alt) => alt !== null);
    if (alternatives.length > 0) {
      urlObj.alternatives = alternatives;
    }
  }
  if (urlElement.news && typeof urlElement.news === "object") {
    const news = urlElement.news;
    if (isValidString(news.title) && isValidString(news.publication_date) && news.publication && isValidString(news.publication.name) && isValidString(news.publication.language)) {
      urlObj.news = {
        title: news.title,
        publication_date: news.publication_date,
        publication: {
          name: news.publication.name,
          language: news.publication.language
        }
      };
    } else {
      warnings.push({
        type: "validation",
        message: "News entry missing required fields (title, publication_date, publication.name, publication.language)",
        context: { url: urlElement.loc, field: "news" }
      });
    }
  }
  return Object.fromEntries(
    Object.entries(urlObj).filter(
      ([_, value]) => value != null && (!Array.isArray(value) || value.length > 0)
    )
  );
}
async function parseSitemapXml(xml) {
  const warnings = [];
  if (!xml) {
    throw new Error("Empty XML input provided");
  }
  const { XMLParser } = await import('fast-xml-parser');
  const parser = new XMLParser({
    isArray: (tagName) => ["url", "image", "video", "link", "tag", "price"].includes(tagName),
    removeNSPrefix: true,
    parseAttributeValue: false,
    ignoreAttributes: false,
    attributeNamePrefix: "",
    trimValues: true
  });
  try {
    const parsed = parser.parse(xml);
    if (!parsed?.urlset) {
      throw new Error("XML does not contain a valid urlset element");
    }
    if (!parsed.urlset.url) {
      throw new Error("Sitemap contains no URL entries");
    }
    const urls = Array.isArray(parsed.urlset.url) ? parsed.urlset.url : [parsed.urlset.url];
    const validUrls = urls.map((url) => extractUrlFromParsedElement(url, warnings)).filter((url) => url !== null);
    if (validUrls.length === 0 && urls.length > 0) {
      warnings.push({
        type: "validation",
        message: "No valid URLs found in sitemap after validation"
      });
    }
    return { urls: validUrls, warnings };
  } catch (error) {
    if (error instanceof Error && (error.message === "Empty XML input provided" || error.message === "XML does not contain a valid urlset element" || error.message === "Sitemap contains no URL entries")) {
      throw error;
    }
    throw new Error(`Failed to parse XML: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function normalizeSourceInput(source) {
  if (typeof source === "string") {
    return { context: { name: "hook" }, fetch: source };
  }
  if (Array.isArray(source)) {
    return { context: { name: "hook" }, fetch: source };
  }
  return source;
}
async function tryFetchWithFallback(url, options, event) {
  const isExternalUrl = !url.startsWith("/");
  if (isExternalUrl) {
    const strategies = [
      // Strategy 1: Use globalThis.$fetch (original approach)
      () => globalThis.$fetch(url, options),
      // Strategy 2: If event is available, try using event context even for external URLs
      event ? () => event.$fetch(url, options) : null,
      // Strategy 3: Use native fetch as last resort
      () => $fetch(url, options)
    ].filter(Boolean);
    let lastError = null;
    for (const strategy of strategies) {
      try {
        return await strategy();
      } catch (error) {
        lastError = error;
        continue;
      }
    }
    throw lastError;
  }
  const fetchContainer = url.startsWith("/") && event ? event : globalThis;
  return await fetchContainer.$fetch(url, options);
}
async function fetchDataSource(input, event) {
  const context = typeof input.context === "string" ? { name: input.context } : input.context || { name: "fetch" };
  const url = typeof input.fetch === "string" ? input.fetch : input.fetch[0];
  const options = typeof input.fetch === "string" ? {} : input.fetch[1];
  const start = Date.now();
  const isExternalUrl = !url.startsWith("/");
  const timeout = isExternalUrl ? 1e4 : options.timeout || 5e3;
  const timeoutController = new AbortController();
  const abortRequestTimeout = setTimeout(() => timeoutController.abort(), timeout);
  try {
    let isMaybeErrorResponse = false;
    const isXmlRequest = parseURL(url).pathname.endsWith(".xml");
    const mergedHeaders = defu(
      options?.headers,
      {
        Accept: isXmlRequest ? "text/xml" : "application/json"
      },
      event && !isExternalUrl ? { host: getRequestHost$1(event, { xForwardedHost: true }) } : {}
    );
    const fetchOptions = {
      ...options,
      responseType: isXmlRequest ? "text" : "json",
      signal: timeoutController.signal,
      headers: mergedHeaders,
      // Use ofetch's built-in retry for external sources
      ...isExternalUrl && {
        retry: 2,
        retryDelay: 200
      },
      // @ts-expect-error untyped
      onResponse({ response }) {
        if (typeof response._data === "string" && response._data.startsWith("<!DOCTYPE html>"))
          isMaybeErrorResponse = true;
      }
    };
    const res = await tryFetchWithFallback(url, fetchOptions, event);
    const timeTakenMs = Date.now() - start;
    if (isMaybeErrorResponse) {
      return {
        ...input,
        context,
        urls: [],
        timeTakenMs,
        error: "Received HTML response instead of JSON"
      };
    }
    let urls = [];
    if (typeof res === "object") {
      urls = res.urls || res;
    } else if (typeof res === "string" && parseURL(url).pathname.endsWith(".xml")) {
      const result = await parseSitemapXml(res);
      urls = result.urls;
    }
    return {
      ...input,
      context,
      timeTakenMs,
      urls
    };
  } catch (_err) {
    const error = _err;
    if (isExternalUrl) {
      const errorInfo = {
        url,
        timeout,
        error: error.message,
        statusCode: error.response?.status,
        statusText: error.response?.statusText,
        method: options?.method || "GET"
      };
      logger.error("Failed to fetch external source.", errorInfo);
    } else {
      logger.error("Failed to fetch source.", { url, error: error.message });
    }
    return {
      ...input,
      context,
      urls: [],
      error: error.message,
      _isFailure: true
      // Mark as failure to prevent caching
    };
  } finally {
    if (abortRequestTimeout) {
      clearTimeout(abortRequestTimeout);
    }
  }
}
async function globalSitemapSources() {
  const m = await import('../virtual/global-sources.mjs');
  return [...m.sources];
}
async function childSitemapSources(definition) {
  if (!definition?._hasSourceChunk)
    return [];
  const m = await import('../virtual/child-sources.mjs');
  return [...m.sources[definition.sitemapName] || []];
}
async function resolveSitemapSources(sources, event) {
  return (await Promise.all(
    sources.map((source) => {
      const normalized = normalizeSourceInput(source);
      if ("urls" in normalized) {
        return {
          timeTakenMs: 0,
          ...normalized,
          urls: normalized.urls
        };
      }
      if (normalized.fetch)
        return fetchDataSource(normalized, event);
      return {
        ...normalized,
        error: "Invalid source"
      };
    })
  )).flat();
}

function parseChunkInfo(sitemapName, sitemaps, defaultChunkSize) {
  defaultChunkSize = defaultChunkSize || 1e3;
  if (typeof sitemaps.chunks !== "undefined" && !Number.isNaN(Number(sitemapName))) {
    return {
      isChunked: true,
      baseSitemapName: "sitemap",
      chunkIndex: Number(sitemapName),
      chunkSize: defaultChunkSize
    };
  }
  if (sitemapName.includes("-")) {
    const parts = sitemapName.split("-");
    const lastPart = parts.pop();
    if (!Number.isNaN(Number(lastPart))) {
      const baseSitemapName = parts.join("-");
      const baseSitemap = sitemaps[baseSitemapName];
      if (baseSitemap && (baseSitemap.chunks || baseSitemap._isChunking)) {
        const chunkSize = typeof baseSitemap.chunks === "number" ? baseSitemap.chunks : baseSitemap.chunkSize || defaultChunkSize;
        return {
          isChunked: true,
          baseSitemapName,
          chunkIndex: Number(lastPart),
          chunkSize
        };
      }
    }
  }
  return {
    isChunked: false,
    baseSitemapName: sitemapName,
    chunkIndex: void 0,
    chunkSize: defaultChunkSize
  };
}
function getSitemapConfig(sitemapName, sitemaps, defaultChunkSize = 1e3) {
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, defaultChunkSize);
  if (chunkInfo.isChunked) {
    if (chunkInfo.baseSitemapName === "sitemap" && typeof sitemaps.chunks !== "undefined") {
      return {
        ...sitemaps.chunks,
        sitemapName,
        _isChunking: true,
        _chunkSize: chunkInfo.chunkSize
      };
    }
    const baseSitemap = sitemaps[chunkInfo.baseSitemapName];
    if (baseSitemap) {
      return {
        ...baseSitemap,
        sitemapName,
        // Use the full name with chunk index
        _isChunking: true,
        _chunkSize: chunkInfo.chunkSize
      };
    }
  }
  return sitemaps[sitemapName];
}
function sliceUrlsForChunk(urls, sitemapName, sitemaps, defaultChunkSize = 1e3) {
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, defaultChunkSize);
  if (chunkInfo.isChunked && chunkInfo.chunkIndex !== void 0) {
    const startIndex = chunkInfo.chunkIndex * chunkInfo.chunkSize;
    const endIndex = (chunkInfo.chunkIndex + 1) * chunkInfo.chunkSize;
    return urls.slice(startIndex, endIndex);
  }
  return urls;
}

function escapeValueForXml(value) {
  if (value === true || value === false)
    return value ? "yes" : "no";
  return xmlEscape(String(value));
}
function yesNo(v) {
  return v === "yes" || v === true ? "yes" : "no";
}
const URLSET_OPENING_TAG = '<urlset xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd http://www.google.com/schemas/sitemap-image/1.1 http://www.google.com/schemas/sitemap-image/1.1/sitemap-image.xsd" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
function buildUrlXml(url, NL, I1, I2, I3, I4) {
  let xml = `${I1}<url>${NL}`;
  if (url.loc)
    xml += `${I2}<loc>${xmlEscape(url.loc)}</loc>${NL}`;
  if (url.lastmod)
    xml += `${I2}<lastmod>${xmlEscape(url.lastmod)}</lastmod>${NL}`;
  if (url.changefreq)
    xml += `${I2}<changefreq>${xmlEscape(url.changefreq)}</changefreq>${NL}`;
  if (url.priority !== void 0) {
    const p = typeof url.priority === "number" ? url.priority : Number.parseFloat(url.priority);
    xml += `${I2}<priority>${p.toFixed(1)}</priority>${NL}`;
  }
  if (url.alternatives) {
    for (const alt of url.alternatives) {
      let attrs = "";
      for (const [k, v] of Object.entries(alt)) attrs += ` ${k}="${xmlEscape(String(v))}"`;
      xml += `${I2}<xhtml:link rel="alternate"${attrs} />${NL}`;
    }
  }
  if (url.images) {
    for (const img of url.images) {
      xml += `${I2}<image:image>${NL}${I3}<image:loc>${xmlEscape(img.loc)}</image:loc>${NL}`;
      if (img.title)
        xml += `${I3}<image:title>${xmlEscape(img.title)}</image:title>${NL}`;
      if (img.caption)
        xml += `${I3}<image:caption>${xmlEscape(img.caption)}</image:caption>${NL}`;
      if (img.geo_location)
        xml += `${I3}<image:geo_location>${xmlEscape(img.geo_location)}</image:geo_location>${NL}`;
      if (img.license)
        xml += `${I3}<image:license>${xmlEscape(img.license)}</image:license>${NL}`;
      xml += `${I2}</image:image>${NL}`;
    }
  }
  if (url.videos) {
    for (const video of url.videos) {
      xml += `${I2}<video:video>${NL}${I3}<video:title>${xmlEscape(video.title)}</video:title>${NL}`;
      if (video.thumbnail_loc)
        xml += `${I3}<video:thumbnail_loc>${xmlEscape(video.thumbnail_loc)}</video:thumbnail_loc>${NL}`;
      xml += `${I3}<video:description>${xmlEscape(video.description)}</video:description>${NL}`;
      if (video.content_loc)
        xml += `${I3}<video:content_loc>${xmlEscape(video.content_loc)}</video:content_loc>${NL}`;
      if (video.player_loc)
        xml += `${I3}<video:player_loc>${xmlEscape(video.player_loc)}</video:player_loc>${NL}`;
      if (video.duration !== void 0)
        xml += `${I3}<video:duration>${escapeValueForXml(video.duration)}</video:duration>${NL}`;
      if (video.expiration_date)
        xml += `${I3}<video:expiration_date>${xmlEscape(video.expiration_date)}</video:expiration_date>${NL}`;
      if (video.rating !== void 0)
        xml += `${I3}<video:rating>${escapeValueForXml(video.rating)}</video:rating>${NL}`;
      if (video.view_count !== void 0)
        xml += `${I3}<video:view_count>${escapeValueForXml(video.view_count)}</video:view_count>${NL}`;
      if (video.publication_date)
        xml += `${I3}<video:publication_date>${xmlEscape(video.publication_date)}</video:publication_date>${NL}`;
      if (video.family_friendly !== void 0)
        xml += `${I3}<video:family_friendly>${yesNo(video.family_friendly)}</video:family_friendly>${NL}`;
      if (video.restriction)
        xml += `${I3}<video:restriction relationship="${xmlEscape(video.restriction.relationship || "allow")}">${xmlEscape(video.restriction.restriction)}</video:restriction>${NL}`;
      if (video.platform)
        xml += `${I3}<video:platform relationship="${xmlEscape(video.platform.relationship || "allow")}">${xmlEscape(video.platform.platform)}</video:platform>${NL}`;
      if (video.requires_subscription !== void 0)
        xml += `${I3}<video:requires_subscription>${yesNo(video.requires_subscription)}</video:requires_subscription>${NL}`;
      if (video.price) {
        for (const price of video.price) {
          const c = price.currency ? ` currency="${xmlEscape(price.currency)}"` : "";
          const t = price.type ? ` type="${xmlEscape(price.type)}"` : "";
          xml += `${I3}<video:price${c}${t}>${xmlEscape(String(price.price ?? ""))}</video:price>${NL}`;
        }
      }
      if (video.uploader) {
        const info = video.uploader.info ? ` info="${xmlEscape(video.uploader.info)}"` : "";
        xml += `${I3}<video:uploader${info}>${xmlEscape(video.uploader.uploader)}</video:uploader>${NL}`;
      }
      if (video.live !== void 0)
        xml += `${I3}<video:live>${yesNo(video.live)}</video:live>${NL}`;
      if (video.tag) {
        const tags = Array.isArray(video.tag) ? video.tag : [video.tag];
        for (const t of tags) xml += `${I3}<video:tag>${xmlEscape(t)}</video:tag>${NL}`;
      }
      if (video.category)
        xml += `${I3}<video:category>${xmlEscape(video.category)}</video:category>${NL}`;
      if (video.gallery_loc)
        xml += `${I3}<video:gallery_loc>${xmlEscape(video.gallery_loc)}</video:gallery_loc>${NL}`;
      xml += `${I2}</video:video>${NL}`;
    }
  }
  if (url.news) {
    xml += `${I2}<news:news>${NL}${I3}<news:publication>${NL}`;
    xml += `${I4}<news:name>${xmlEscape(url.news.publication.name)}</news:name>${NL}`;
    xml += `${I4}<news:language>${xmlEscape(url.news.publication.language)}</news:language>${NL}`;
    xml += `${I3}</news:publication>${NL}`;
    if (url.news.title)
      xml += `${I3}<news:title>${xmlEscape(url.news.title)}</news:title>${NL}`;
    if (url.news.publication_date)
      xml += `${I3}<news:publication_date>${xmlEscape(url.news.publication_date)}</news:publication_date>${NL}`;
    xml += `${I2}</news:news>${NL}`;
  }
  xml += `${I1}</url>`;
  return xml;
}
function urlsToXml(urls, resolvers, { version, xsl, credits, minify }, errorInfo) {
  let xslHref = xsl ? resolvers.relativeBaseUrlResolver(xsl) : false;
  if (xslHref && errorInfo?.messages.length) {
    xslHref = withQuery(xslHref, {
      errors: "true",
      error_messages: errorInfo.messages,
      error_urls: errorInfo.urls
    });
  }
  const NL = minify ? "" : "\n";
  const I1 = minify ? "" : "    ";
  const I2 = minify ? "" : "        ";
  const I3 = minify ? "" : "            ";
  const I4 = minify ? "" : "                ";
  let xml = xslHref ? `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="${escapeValueForXml(xslHref)}"?>${NL}` : `<?xml version="1.0" encoding="UTF-8"?>${NL}`;
  xml += URLSET_OPENING_TAG + NL;
  for (const url of urls) {
    xml += buildUrlXml(url, NL, I1, I2, I3, I4) + NL;
  }
  xml += "</urlset>";
  if (credits) {
    xml += `${NL}<!-- XML Sitemap generated by @nuxtjs/sitemap v${version} at ${(/* @__PURE__ */ new Date()).toISOString()} -->`;
  }
  return xml;
}

const SERVER_CACHE_MAX_AGE$2 = staticConfig.cacheMaxAgeSeconds || 60 * 10;
function resolveSitemapEntries(sitemap, urls, runtimeConfig, resolvers, baseURL) {
  const {
    autoI18n,
    isI18nMapped
  } = runtimeConfig;
  const filterPath = createPathFilter({
    include: sitemap.include,
    exclude: sitemap.exclude
  }, baseURL || "/");
  const _urls = urls.map((_e) => {
    const e = preNormalizeEntry(_e, resolvers);
    if (!e.loc || !filterPath(e.loc))
      return false;
    return e;
  }).filter(Boolean);
  let validI18nUrlsForTransform = [];
  const withoutPrefixPaths = {};
  if (autoI18n && autoI18n.strategy !== "no_prefix") {
    const localeCodes = autoI18n.locales.map((l) => l.code);
    const localeByCode = new Map(autoI18n.locales.map((l) => [l.code, l]));
    const isPrefixStrategy = autoI18n.strategy === "prefix";
    const isPrefixExceptOrAndDefault = autoI18n.strategy === "prefix_and_default" || autoI18n.strategy === "prefix_except_default";
    const xDefaultAndLocales = [{ code: "x-default", _hreflang: "x-default" }, ...autoI18n.locales];
    const defaultLocale = autoI18n.defaultLocale;
    const hasPages = !!autoI18n.pages;
    const hasDifferentDomains = !!autoI18n.differentDomains;
    validI18nUrlsForTransform = _urls.map((_e, i) => {
      if (_e._abs)
        return false;
      const split = splitForLocales(_e._relativeLoc, localeCodes);
      let localeCode = split[0];
      const pathWithoutPrefix = split[1];
      if (!localeCode)
        localeCode = defaultLocale;
      const e = _e;
      e._pathWithoutPrefix = pathWithoutPrefix;
      const locale = localeByCode.get(localeCode);
      if (!locale)
        return false;
      e._locale = locale;
      e._index = i;
      e._key = `${e._sitemap || ""}${e._path?.pathname || "/"}${e._path?.search || ""}`;
      withoutPrefixPaths[pathWithoutPrefix] = withoutPrefixPaths[pathWithoutPrefix] || [];
      if (!withoutPrefixPaths[pathWithoutPrefix].some((e2) => e2._locale.code === locale.code))
        withoutPrefixPaths[pathWithoutPrefix].push(e);
      return e;
    }).filter(Boolean);
    for (const e of validI18nUrlsForTransform) {
      if (!e._i18nTransform && !e.alternatives?.length) {
        const alternatives = (withoutPrefixPaths[e._pathWithoutPrefix] || []).map((u) => {
          const entries = [];
          if (u._locale.code === defaultLocale) {
            entries.push({
              href: u.loc,
              hreflang: "x-default"
            });
          }
          entries.push({
            href: u.loc,
            hreflang: u._locale._hreflang || defaultLocale
          });
          return entries;
        }).flat().filter(Boolean);
        if (alternatives.length)
          e.alternatives = alternatives;
      } else if (e._i18nTransform) {
        delete e._i18nTransform;
        if (hasDifferentDomains) {
          const defLocale = localeByCode.get(defaultLocale);
          e.alternatives = [
            {
              ...defLocale,
              code: "x-default"
            },
            ...autoI18n.locales.filter((l) => !!l.domain)
          ].map((locale) => {
            return {
              hreflang: locale._hreflang,
              href: joinURL(withHttps(locale.domain), e._pathWithoutPrefix)
            };
          });
        } else {
          const pageMatch = hasPages ? findPageMapping(e._pathWithoutPrefix, autoI18n.pages) : null;
          const pathSearch = e._path?.search || "";
          const pathWithoutPrefix = e._pathWithoutPrefix;
          for (const l of autoI18n.locales) {
            let loc = pathWithoutPrefix;
            if (pageMatch && pageMatch.mappings[l.code] !== void 0) {
              const customPath = pageMatch.mappings[l.code];
              if (customPath === false)
                continue;
              if (typeof customPath === "string") {
                loc = customPath[0] === "/" ? customPath : `/${customPath}`;
                loc = applyDynamicParams(loc, pageMatch.paramSegments);
                if (isPrefixStrategy || isPrefixExceptOrAndDefault && l.code !== defaultLocale)
                  loc = joinURL(`/${l.code}`, loc);
              }
            } else if (!hasDifferentDomains && !(isPrefixExceptOrAndDefault && l.code === defaultLocale)) {
              loc = joinURL(`/${l.code}`, pathWithoutPrefix);
            }
            const _sitemap = isI18nMapped ? l._sitemap : void 0;
            const alternatives = [];
            for (const locale of xDefaultAndLocales) {
              const code = locale.code === "x-default" ? defaultLocale : locale.code;
              const isDefault = locale.code === "x-default" || locale.code === defaultLocale;
              let href = pathWithoutPrefix;
              if (pageMatch && pageMatch.mappings[code] !== void 0) {
                const customPath = pageMatch.mappings[code];
                if (customPath === false)
                  continue;
                if (typeof customPath === "string") {
                  href = customPath[0] === "/" ? customPath : `/${customPath}`;
                  href = applyDynamicParams(href, pageMatch.paramSegments);
                  if (isPrefixStrategy || isPrefixExceptOrAndDefault && !isDefault)
                    href = joinURL("/", code, href);
                }
              } else if (isPrefixStrategy) {
                href = joinURL("/", code, pathWithoutPrefix);
              } else if (isPrefixExceptOrAndDefault && !isDefault) {
                href = joinURL("/", code, pathWithoutPrefix);
              }
              if (!filterPath(href))
                continue;
              alternatives.push({
                hreflang: locale._hreflang,
                href
              });
            }
            const { _index: _, ...rest } = e;
            const newEntry = preNormalizeEntry({
              _sitemap,
              ...rest,
              _key: `${_sitemap || ""}${loc || "/"}${pathSearch}`,
              _locale: l,
              loc,
              alternatives
            }, resolvers);
            if (e._locale.code === newEntry._locale.code) {
              _urls[e._index] = newEntry;
              e._index = void 0;
            } else {
              _urls.push(newEntry);
            }
          }
        }
      }
      if (isI18nMapped) {
        e._sitemap = e._sitemap || e._locale._sitemap;
        e._key = `${e._sitemap || ""}${e.loc || "/"}${e._path?.search || ""}`;
      }
      if (e._index)
        _urls[e._index] = e;
    }
  }
  return _urls;
}
async function buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) {
  const { sitemaps, autoI18n, isI18nMapped, isMultiSitemap, sortEntries } = runtimeConfig;
  let sourcesInput = effectiveSitemap.includeAppSources ? [...await globalSitemapSources(), ...await childSitemapSources(effectiveSitemap)] : await childSitemapSources(effectiveSitemap);
  if (nitro && resolvers.event) {
    const ctx = {
      event: resolvers.event,
      sitemapName: matchName,
      sources: sourcesInput
    };
    await nitro.hooks.callHook("sitemap:sources", ctx);
    sourcesInput = ctx.sources;
  }
  const sources = await resolveSitemapSources(sourcesInput, resolvers.event);
  const failedSources = sources.filter((source) => source.error && source._isFailure).map((source) => ({
    url: typeof source.fetch === "string" ? source.fetch : source.fetch?.[0] || "unknown",
    error: source.error || "Unknown error"
  }));
  const resolvedCtx = {
    urls: sources.flatMap((s) => s.urls),
    sitemapName: matchName,
    event: resolvers.event
  };
  await nitro?.hooks.callHook("sitemap:input", resolvedCtx);
  const enhancedUrls = resolveSitemapEntries(effectiveSitemap, resolvedCtx.urls, { autoI18n, isI18nMapped }, resolvers, useRuntimeConfig().app.baseURL);
  const localeSitemapKeys = isI18nMapped && autoI18n ? autoI18n.locales.map((l) => l._sitemap) : [];
  if (isMultiSitemap) {
    const sitemapNames = Object.keys(sitemaps).filter((k) => k !== "index");
    const warnedSitemaps = nitro?._sitemapWarnedSitemaps || /* @__PURE__ */ new Set();
    for (const e of enhancedUrls) {
      const hasMatchingSitemap = typeof e._sitemap === "string" && (sitemapNames.includes(e._sitemap) || isI18nMapped && sitemapNames.some((name) => resolveI18nSitemapLocaleKey(name, localeSitemapKeys) === e._sitemap));
      if (typeof e._sitemap === "string" && !hasMatchingSitemap) {
        if (!warnedSitemaps.has(e._sitemap)) {
          warnedSitemaps.add(e._sitemap);
          logger.error(`Sitemap \`${e._sitemap}\` not found in sitemap config. Available sitemaps: ${sitemapNames.join(", ")}. Entry \`${e.loc}\` will be omitted.`);
        }
      }
    }
    if (nitro) {
      nitro._sitemapWarnedSitemaps = warnedSitemaps;
    }
  }
  const filteredUrls = enhancedUrls.filter((e) => {
    if (e._sitemap === false)
      return false;
    if (isMultiSitemap && e._sitemap && matchName) {
      if (isChunked)
        return e._sitemap === matchName;
      if (e._sitemap === matchName)
        return true;
      if (isI18nMapped)
        return e._sitemap === resolveI18nSitemapLocaleKey(matchName, localeSitemapKeys);
      return false;
    }
    return true;
  });
  const urls = sortEntries ? sortInPlace(filteredUrls) : filteredUrls;
  return { urls, failedSources };
}
const buildResolvedSitemapUrlsCached = defineCachedFunction(
  async (_event, effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) => buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro),
  {
    name: "sitemap:resolved-urls",
    group: "sitemap",
    base: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE$2,
    getKey: (event, _effectiveSitemap, matchName, isChunked) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      return `resolved-${isChunked ? "chunked-" : ""}${matchName}-${proto}-${host}`;
    },
    swr: true
  }
);
async function getResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro) {
  const event = resolvers.event;
  const shouldCache = typeof runtimeConfig.cacheMaxAgeSeconds === "number" && runtimeConfig.cacheMaxAgeSeconds > 0;
  if (shouldCache && event) {
    return buildResolvedSitemapUrlsCached(event, effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro);
  }
  return buildResolvedSitemapUrls(effectiveSitemap, matchName, isChunked, resolvers, runtimeConfig, nitro);
}
async function buildSitemapUrls(sitemap, resolvers, runtimeConfig, nitro) {
  const { sitemaps, autoI18n, defaultSitemapsChunkSize } = runtimeConfig;
  const chunkSize = defaultSitemapsChunkSize || void 0;
  const chunkInfo = parseChunkInfo(sitemap.sitemapName, sitemaps, chunkSize);
  if (autoI18n?.differentDomains) {
    const domain = autoI18n.locales.find((e) => e.language === sitemap.sitemapName || e.code === sitemap.sitemapName)?.domain;
    if (domain) {
      const _tester = resolvers.canonicalUrlResolver;
      resolvers.canonicalUrlResolver = (path) => resolveSitePath(path, {
        absolute: true,
        withBase: false,
        siteUrl: withHttps(domain),
        trailingSlash: _tester("/test/").endsWith("/"),
        base: "/"
      });
    }
  }
  let effectiveSitemap = sitemap;
  const baseSitemapName = chunkInfo.baseSitemapName;
  if (chunkInfo.isChunked && baseSitemapName !== sitemap.sitemapName && sitemaps[baseSitemapName]) {
    effectiveSitemap = sitemaps[baseSitemapName];
  }
  const matchName = chunkInfo.isChunked ? baseSitemapName : sitemap.sitemapName;
  const resolved = await getResolvedSitemapUrls(effectiveSitemap, matchName, chunkInfo.isChunked, resolvers, runtimeConfig, nitro);
  const urls = sliceUrlsForChunk(resolved.urls, sitemap.sitemapName, sitemaps, chunkSize);
  return { urls, failedSources: resolved.failedSources };
}

const SERVER_CACHE_MAX_AGE$1 = staticConfig.cacheMaxAgeSeconds || 60 * 10;
const buildSitemapIndexCached = defineCachedFunction(
  async (event, resolvers, runtimeConfig, nitro) => {
    return buildSitemapIndexInternal(resolvers, runtimeConfig, nitro);
  },
  {
    name: "sitemap:index",
    group: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE$1,
    base: "sitemap",
    // Use the sitemap storage
    getKey: (event) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      return `sitemap-index-${proto}-${host}`;
    },
    swr: true
    // Enable stale-while-revalidate
  }
);
async function buildSitemapIndexInternal(resolvers, runtimeConfig, nitro) {
  const {
    sitemaps,
    autoLastmod,
    defaultSitemapsChunkSize,
    sitemapsPathPrefix
  } = runtimeConfig;
  if (!sitemaps)
    throw new Error("Attempting to build a sitemap index without required `sitemaps` configuration.");
  const nonChunkedNames = [];
  const allFailedSources = [];
  for (const sitemapName in sitemaps) {
    if (sitemapName === "index" || sitemapName === "chunks")
      continue;
    const sitemapConfig = sitemaps[sitemapName];
    if (sitemapConfig.chunks || sitemapConfig._isChunking) {
      sitemapConfig._isChunking = true;
      sitemapConfig._chunkSize = sitemapConfig.chunkSize || (typeof sitemapConfig.chunks === "number" ? sitemapConfig.chunks : defaultSitemapsChunkSize || 1e3);
    } else {
      nonChunkedNames.push(sitemapName);
    }
  }
  const indexLastmod = autoLastmod ? normaliseDate(/* @__PURE__ */ new Date()) : void 0;
  const entries = [];
  if (typeof sitemaps.chunks !== "undefined") {
    const sitemap = sitemaps.chunks;
    const resolved = await getResolvedSitemapUrls(sitemap, "sitemap", true, resolvers, runtimeConfig, nitro);
    allFailedSources.push(...resolved.failedSources);
    const chunkCount = Math.ceil(resolved.urls.length / defaultSitemapsChunkSize);
    for (let i = 0; i < chunkCount; i++) {
      const entry = {
        _sitemapName: String(i),
        sitemap: resolvers.canonicalUrlResolver(joinURL(sitemapsPathPrefix || "", `/${i}.xml`))
      };
      if (indexLastmod)
        entry.lastmod = indexLastmod;
      entries.push(entry);
    }
  }
  for (const name of nonChunkedNames) {
    const entry = {
      _sitemapName: name,
      sitemap: resolvers.canonicalUrlResolver(joinURL(sitemapsPathPrefix || "", `/${name}.xml`))
    };
    if (indexLastmod)
      entry.lastmod = indexLastmod;
    entries.push(entry);
  }
  for (const sitemapName in sitemaps) {
    const sitemapConfig = sitemaps[sitemapName];
    if (sitemapName !== "index" && sitemapConfig._isChunking) {
      const chunkSize = sitemapConfig._chunkSize || defaultSitemapsChunkSize || 1e3;
      let chunkCount;
      if (typeof sitemapConfig.chunkCount === "number" && sitemapConfig.chunkCount > 0) {
        chunkCount = sitemapConfig.chunkCount;
      } else {
        const resolved = await getResolvedSitemapUrls(sitemapConfig, sitemapName, true, resolvers, runtimeConfig, nitro);
        allFailedSources.push(...resolved.failedSources);
        chunkCount = Math.ceil(resolved.urls.length / chunkSize);
      }
      sitemapConfig._chunkCount = chunkCount;
      for (let i = 0; i < chunkCount; i++) {
        const chunkName = `${sitemapName}-${i}`;
        const entry = {
          _sitemapName: chunkName,
          sitemap: resolvers.canonicalUrlResolver(joinURL(sitemapsPathPrefix || "", `/${chunkName}.xml`))
        };
        if (indexLastmod)
          entry.lastmod = indexLastmod;
        entries.push(entry);
      }
    }
  }
  if (sitemaps.index) {
    entries.push(...sitemaps.index.sitemaps.map((entry) => {
      return typeof entry === "string" ? { sitemap: entry } : entry;
    }));
  }
  return { entries, failedSources: allFailedSources };
}
function urlsToIndexXml(sitemaps, resolvers, { version, xsl, credits, minify }, errorInfo) {
  const sitemapXml = sitemaps.map((e) => [
    "    <sitemap>",
    `        <loc>${escapeValueForXml(e.sitemap)}</loc>`,
    // lastmod is optional
    e.lastmod ? `        <lastmod>${escapeValueForXml(e.lastmod)}</lastmod>` : false,
    "    </sitemap>"
  ].filter(Boolean).join("\n")).join("\n");
  const xmlParts = [
    '<?xml version="1.0" encoding="UTF-8"?>'
  ];
  if (xsl) {
    let relativeBaseUrl = resolvers.relativeBaseUrlResolver?.(xsl) ?? xsl;
    if (errorInfo && errorInfo.messages.length > 0) {
      relativeBaseUrl = withQuery(relativeBaseUrl, {
        errors: "true",
        error_messages: errorInfo.messages,
        error_urls: errorInfo.urls
      });
    }
    xmlParts.push(`<?xml-stylesheet type="text/xsl" href="${escapeValueForXml(relativeBaseUrl)}"?>`);
  }
  xmlParts.push(
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapXml,
    "</sitemapindex>"
  );
  if (credits) {
    xmlParts.push(`<!-- XML Sitemap Index generated by @nuxtjs/sitemap v${version} at ${(/* @__PURE__ */ new Date()).toISOString()} -->`);
  }
  return minify ? xmlParts.join("").replace(/(?<!<[^>]*)\s(?![^<]*>)/g, "") : xmlParts.join("\n");
}
async function buildSitemapIndex(resolvers, runtimeConfig, nitro) {
  if (typeof runtimeConfig.cacheMaxAgeSeconds === "number" && runtimeConfig.cacheMaxAgeSeconds > 0 && resolvers.event) {
    return buildSitemapIndexCached(resolvers.event, resolvers, runtimeConfig, nitro);
  }
  return buildSitemapIndexInternal(resolvers, runtimeConfig, nitro);
}

function withoutQuery(path) {
  return path.split("?")[0];
}
function createNitroRouteRuleMatcher() {
  const { nitro, app } = useRuntimeConfig();
  const _routeRulesMatcher = toRouteMatcher(
    createRouter$1({
      routes: Object.fromEntries(
        Object.entries(nitro?.routeRules || {}).map(([path, rules]) => [withoutTrailingSlash(path), rules])
      )
    })
  );
  return (pathOrUrl) => {
    const path = pathOrUrl[0] === "/" ? pathOrUrl : parseURL(pathOrUrl, app.baseURL).pathname;
    return defu({}, ..._routeRulesMatcher.matchAll(
      withoutBase(withoutTrailingSlash(withoutQuery(path)), app.baseURL)
    ).reverse());
  };
}

const SERVER_CACHE_MAX_AGE = staticConfig.cacheMaxAgeSeconds || 60 * 10;
function useNitroUrlResolvers(e) {
  const canonicalQuery = getQuery(e).canonical;
  const isShowingCanonical = typeof canonicalQuery !== "undefined" && canonicalQuery !== "false";
  const siteConfig = getSiteConfig(e);
  return {
    event: e,
    fixSlashes: (path) => fixSlashes(siteConfig.trailingSlash, path),
    // we need these as they depend on the nitro event
    canonicalUrlResolver: createSitePathResolver(e, {
      canonical: isShowingCanonical || true,
      absolute: true,
      withBase: true
    }),
    relativeBaseUrlResolver: createSitePathResolver(e, { absolute: false, withBase: true })
  };
}
async function buildSitemapXml(event, definition, resolvers, runtimeConfig) {
  const { sitemapName } = definition;
  const nitro = useNitroApp();
  const { urls: sitemapUrls, failedSources } = await buildSitemapUrls(definition, resolvers, runtimeConfig, nitro);
  const routeRuleMatcher = createNitroRouteRuleMatcher();
  const { autoI18n } = runtimeConfig;
  let validCount = 0;
  for (let i = 0; i < sitemapUrls.length; i++) {
    const u = sitemapUrls[i];
    const path = u._path?.pathname || u.loc;
    if (!getPathRobotConfig(event, { path, skipSiteIndexable: true }).indexable)
      continue;
    let routeRules = routeRuleMatcher(path);
    if (autoI18n?.locales && autoI18n?.strategy !== "no_prefix") {
      const match = splitForLocales(path, autoI18n.locales.map((l) => l.code));
      const pathWithoutPrefix = match[1];
      if (pathWithoutPrefix && pathWithoutPrefix !== path)
        routeRules = defu(routeRules, routeRuleMatcher(pathWithoutPrefix));
    }
    if (routeRules.sitemap === false)
      continue;
    if (typeof routeRules.robots !== "undefined" && !routeRules.robots)
      continue;
    const hasRobotsDisabled = Object.entries(routeRules.headers || {}).some(([name, value]) => name.toLowerCase() === "x-robots-tag" && value.toLowerCase().includes("noindex"));
    if (routeRules.redirect || hasRobotsDisabled)
      continue;
    sitemapUrls[validCount++] = routeRules.sitemap ? defu(u, routeRules.sitemap) : u;
  }
  sitemapUrls.length = validCount;
  const locSize = sitemapUrls.length;
  const resolvedCtx = {
    urls: sitemapUrls,
    sitemapName,
    event
  };
  await nitro.hooks.callHook("sitemap:resolved", resolvedCtx);
  if (resolvedCtx.urls.length !== locSize) {
    resolvedCtx.urls = resolvedCtx.urls.map((e) => preNormalizeEntry(e, resolvers));
  }
  const maybeSort = (urls2) => runtimeConfig.sortEntries ? sortInPlace(urls2) : urls2;
  const defaults = definition.defaults || {};
  const normalizedPreDedupe = resolvedCtx.urls.map((e) => normaliseEntry(e, defaults, resolvers));
  const urls = maybeSort(mergeOnKey(normalizedPreDedupe, "_key").map((e) => normaliseEntry(e, defaults, resolvers)));
  if (definition._isChunking && definition.sitemapName.includes("-")) {
    const parts = definition.sitemapName.split("-");
    const lastPart = parts.pop();
    if (!Number.isNaN(Number(lastPart))) {
      const chunkIndex = Number(lastPart);
      const baseSitemapName = parts.join("-");
      if (urls.length === 0 && chunkIndex > 0) {
        throw createError$1({
          statusCode: 404,
          message: `Sitemap chunk ${chunkIndex} for "${baseSitemapName}" does not exist.`
        });
      }
    }
  }
  const errorInfo = failedSources.length > 0 ? {
    messages: failedSources.map((f) => f.error),
    urls: failedSources.map((f) => f.url)
  } : void 0;
  const sitemap = urlsToXml(urls, resolvers, runtimeConfig, errorInfo);
  const ctx = { sitemap, sitemapName, event };
  await nitro.hooks.callHook("sitemap:output", ctx);
  return ctx.sitemap;
}
const buildSitemapXmlCached = defineCachedFunction(
  buildSitemapXml,
  {
    name: "sitemap:xml",
    group: "sitemap",
    maxAge: SERVER_CACHE_MAX_AGE,
    base: "sitemap",
    // Use the sitemap storage
    getKey: (event, definition) => {
      const host = getHeader(event, "host") || getHeader(event, "x-forwarded-host") || "";
      const proto = getHeader(event, "x-forwarded-proto") || "https";
      const sitemapName = definition.sitemapName || "default";
      return `${sitemapName}-${proto}-${host}`;
    },
    swr: true
    // Enable stale-while-revalidate
  }
);
async function createSitemap(event, definition, runtimeConfig) {
  const resolvers = useNitroUrlResolvers(event);
  const shouldCache = typeof runtimeConfig.cacheMaxAgeSeconds === "number" && runtimeConfig.cacheMaxAgeSeconds > 0;
  const xml = shouldCache ? await buildSitemapXmlCached(event, definition, resolvers, runtimeConfig) : await buildSitemapXml(event, definition, resolvers, runtimeConfig);
  setHeader(event, "Content-Type", "text/xml; charset=UTF-8");
  if (runtimeConfig.cacheMaxAgeSeconds) {
    setHeader(event, "Cache-Control", `public, max-age=${runtimeConfig.cacheMaxAgeSeconds}, s-maxage=${runtimeConfig.cacheMaxAgeSeconds}, stale-while-revalidate=3600`);
    const now = /* @__PURE__ */ new Date();
    setHeader(event, "X-Sitemap-Generated", now.toISOString());
    setHeader(event, "X-Sitemap-Cache-Duration", `${runtimeConfig.cacheMaxAgeSeconds}s`);
    const expiryTime = new Date(now.getTime() + runtimeConfig.cacheMaxAgeSeconds * 1e3);
    setHeader(event, "X-Sitemap-Cache-Expires", expiryTime.toISOString());
    const remainingSeconds = Math.floor((expiryTime.getTime() - now.getTime()) / 1e3);
    setHeader(event, "X-Sitemap-Cache-Remaining", `${remainingSeconds}s`);
  } else {
    setHeader(event, "Cache-Control", `no-cache, no-store`);
  }
  event.context._isSitemap = true;
  return xml;
}

async function sitemapXmlEventHandler(e) {
  const runtimeConfig = useSitemapRuntimeConfig();
  const { sitemaps } = runtimeConfig;
  if ("index" in sitemaps)
    return sendRedirect(e, withBase("/sitemap_index.xml", useRuntimeConfig().app.baseURL), 301);
  return createSitemap(e, Object.values(sitemaps)[0], runtimeConfig);
}
async function sitemapIndexXmlEventHandler(e) {
  const runtimeConfig = useSitemapRuntimeConfig();
  const nitro = useNitroApp();
  const resolvers = useNitroUrlResolvers(e);
  const { entries: sitemaps, failedSources } = await buildSitemapIndex(resolvers, runtimeConfig, nitro);
  const indexResolvedCtx = { sitemaps, event: e };
  await nitro.hooks.callHook("sitemap:index-resolved", indexResolvedCtx);
  const errorInfo = failedSources.length > 0 ? { messages: failedSources.map((f) => f.error), urls: failedSources.map((f) => f.url) } : void 0;
  const output = urlsToIndexXml(indexResolvedCtx.sitemaps, resolvers, runtimeConfig, errorInfo);
  const ctx = { sitemap: output, sitemapName: "sitemap", event: e };
  await nitro.hooks.callHook("sitemap:output", ctx);
  setHeader(e, "Content-Type", "text/xml; charset=UTF-8");
  if (runtimeConfig.cacheMaxAgeSeconds) {
    setHeader(e, "Cache-Control", `public, max-age=${runtimeConfig.cacheMaxAgeSeconds}, s-maxage=${runtimeConfig.cacheMaxAgeSeconds}, stale-while-revalidate=3600`);
    const now = /* @__PURE__ */ new Date();
    setHeader(e, "X-Sitemap-Generated", now.toISOString());
    setHeader(e, "X-Sitemap-Cache-Duration", `${runtimeConfig.cacheMaxAgeSeconds}s`);
    const expiryTime = new Date(now.getTime() + runtimeConfig.cacheMaxAgeSeconds * 1e3);
    setHeader(e, "X-Sitemap-Cache-Expires", expiryTime.toISOString());
    const remainingSeconds = Math.floor((expiryTime.getTime() - now.getTime()) / 1e3);
    setHeader(e, "X-Sitemap-Cache-Remaining", `${remainingSeconds}s`);
  } else {
    setHeader(e, "Cache-Control", `no-cache, no-store`);
  }
  return ctx.sitemap;
}
async function sitemapChildXmlEventHandler(e) {
  if (!e.path.endsWith(".xml"))
    return;
  const runtimeConfig = useSitemapRuntimeConfig(e);
  const { sitemaps } = runtimeConfig;
  let sitemapName = getRouterParam(e, "sitemap");
  if (!sitemapName) {
    const path = e.path;
    const match = path.match(/(?:\/__sitemap__\/)?(.+)\.xml$/);
    if (match)
      sitemapName = match[1];
  }
  if (!sitemapName)
    throw createError$1({ statusCode: 400, message: "Invalid sitemap request" });
  sitemapName = sitemapName.replace(/\.xml$/, "");
  sitemapName = withLeadingSlash(sitemapName);
  if (sitemapName.startsWith("/__sitemap__/"))
    sitemapName = sitemapName.replace("/__sitemap__/", "/");
  if (runtimeConfig.sitemapsPathPrefix) {
    const prefix = withLeadingSlash(runtimeConfig.sitemapsPathPrefix);
    if (sitemapName.startsWith(prefix))
      sitemapName = sitemapName.replace(prefix, "/");
  }
  sitemapName = withoutLeadingSlash(withoutTrailingSlash(sitemapName));
  const chunkInfo = parseChunkInfo(sitemapName, sitemaps, runtimeConfig.defaultSitemapsChunkSize);
  const isAutoChunked = typeof sitemaps.chunks !== "undefined" && !Number.isNaN(Number(sitemapName));
  const sitemapExists = sitemapName in sitemaps || chunkInfo.baseSitemapName in sitemaps || isAutoChunked;
  if (!sitemapExists)
    throw createError$1({ statusCode: 404, message: `Sitemap "${sitemapName}" not found.` });
  if (chunkInfo.isChunked && chunkInfo.chunkIndex !== void 0) {
    const baseSitemap = sitemaps[chunkInfo.baseSitemapName];
    if (baseSitemap && !baseSitemap.chunks && !baseSitemap._isChunking)
      throw createError$1({ statusCode: 404, message: `Sitemap "${chunkInfo.baseSitemapName}" does not support chunking.` });
    if (baseSitemap?._chunkCount !== void 0 && chunkInfo.chunkIndex >= baseSitemap._chunkCount)
      throw createError$1({ statusCode: 404, message: `Chunk ${chunkInfo.chunkIndex} does not exist for sitemap "${chunkInfo.baseSitemapName}".` });
  }
  const sitemapConfig = getSitemapConfig(sitemapName, sitemaps, runtimeConfig.defaultSitemapsChunkSize || void 0);
  return createSitemap(e, sitemapConfig, runtimeConfig);
}

const _Ecg8ER = defineEventHandler(sitemapXmlEventHandler);

const _messagesHandler = defineEventHandler(async (event) => {
  const locale = getRouterParam(event, "locale");
  if (!locale) {
    throw createError$1({ status: 400, message: "Locale not specified." });
  }
  const ctx = useI18nContext(event);
  if (ctx.localeConfigs && locale in ctx.localeConfigs === false) {
    throw createError$1({ status: 404, message: `Locale '${locale}' not found.` });
  }
  const messages = await ctx.loadMessages(locale);
  return messages;
});
const getCacheKey = (event) => [getRouterParam(event, "locale") ?? "null", getRouterParam(event, "hash") ?? "null"].join("-");
async function shouldBypassCache(event) {
  const locale = getRouterParam(event, "locale");
  if (locale == null) {
    return false;
  }
  const ctx = tryUseI18nContext(event) || await initializeI18nContext(event);
  return !ctx.localeConfigs?.[locale]?.cacheable;
}
const _cachedMessageLoader = defineCachedFunction(_messagesHandler, {
  name: "i18n:messages-internal",
  maxAge: 60 * 60 * 24,
  getKey: getCacheKey,
  shouldBypassCache
});
const _messagesHandlerCached = defineCachedEventHandler(_cachedMessageLoader, {
  name: "i18n:messages",
  maxAge: 10,
  swr: false,
  getKey: getCacheKey,
  shouldBypassCache
});
const _b9MiOg = _messagesHandlerCached;

//#region ../nuxt/src/app/island-hash.ts
/**
* Strip Vue scoped-style attributes (`data-v-*`) from island props before hashing
* or rendering. Scoped-id markers leak in from parent components and are not part
* of the logical island input.
*
* Used before island props are serialized and sent to the island handler.
*
* @internal
*/
function filterIslandProps(props) {
	if (!props) return {};
	const out = {};
	for (const key in props) if (!key.startsWith("data-v-")) out[key] = props[key];
	return out;
}
/**
* Compute the `hashId` segment embedded in an island URL (`/__nuxt_island/<Name>_<hashId>.json`).
*
* The hash binds the response to the requested `(name, props, context, source)` tuple, so the
* server can reject requests whose URL hash does not match the supplied query/body. Use this
* from island clients if you need to ensure a hash stays in step with Nuxt's implementation.
*
* `props` may be passed either as the raw props object or as the JSON string that will be sent
* over the wire; the two produce the same hash when the round-trip is identity.
*
* @since 4.5.0
*/
function getIslandHash(input) {
	const props = typeof input.props === "string" ? parseSerializedProps(input.props) : input.props ?? {};
	return hash$1([
		input.name,
		props,
		input.context ?? {},
		input.source
	]).replace(/[-_]/g, "");
}
function parseSerializedProps(serializedProps) {
	try {
		return JSON.parse(serializedProps);
	} catch {
		return serializedProps;
	}
}

//#region src/runtime/utils/island-props.ts
/** @internal */
const MAX_ISLAND_BODY_BYTES = 65536;
/**
* Whether the bracket nesting of a JSON-ish string exceeds `maxDepth`, in a single linear
* pass. Brackets inside string values are ignored.
*
* @internal
*/
function exceedsMaxDepth(raw, maxDepth = 64) {
	let depth = 0;
	let inString = false;
	let escaped = false;
	for (let i = 0; i < raw.length; i++) {
		const ch = raw[i];
		if (inString) {
			if (escaped) escaped = false;
			else if (ch === "\\") escaped = true;
			else if (ch === "\"") inString = false;
			continue;
		}
		if (ch === "\"") inString = true;
		else if (ch === "{" || ch === "[") {
			if (++depth > maxDepth) return true;
		} else if (ch === "}" || ch === "]") {
			if (depth > 0) depth--;
		}
	}
	return false;
}
/** @internal */
function exceedsMaxBytes(raw, maxBytes = MAX_ISLAND_BODY_BYTES) {
	return Buffer.byteLength(raw, "utf8") > maxBytes;
}

//#region src/runtime/utils/island-head.ts
const TAG_CONFIG_KEYS = [
	"key",
	"tagPosition",
	"tagPriority"
];
/**
* Apply the `useHeadSafe` allowlist to resolved head input, returning input that renders
* the same tags when pushed without it.
*/
function toSafeHeadInput(input) {
	const { titleTemplate, ...rest } = input;
	const head = createHead({
		disableDefaults: true,
		plugins: [SafeInputPlugin]
	});
	head.push(rest, { _safe: true });
	const safe = {};
	if (typeof titleTemplate === "string" || titleTemplate === null) safe.titleTemplate = titleTemplate;
	for (const tag of resolveTags(head)) {
		if (tag.tag === "title") {
			safe.title = tag.textContent;
			continue;
		}
		const value = toInputValue(tag);
		if (tag.tag === "htmlAttrs" || tag.tag === "bodyAttrs" || tag.tag === "base") safe[tag.tag] = value;
		else (safe[tag.tag] ||= []).push(value);
	}
	return safe;
}
function toInputValue(tag) {
	const value = {};
	for (const [name, prop] of Object.entries(tag.props)) value[name] = prop instanceof Set ? [...prop].join(" ") : prop instanceof Map ? [...prop].map(([property, propertyValue]) => `${property}:${propertyValue}`).join(";") : prop;
	if (tag.textContent !== void 0) value.textContent = tag.textContent;
	for (const key of TAG_CONFIG_KEYS) if (tag[key] !== void 0) value[key] = tag[key];
	return value;
}

//#region src/runtime/utils/response.ts
/**
* The response the renderer builds, keeping its body as the renderer produced it.
*
* A real `Response` turns every body into a `ReadableStream`, which would send a rendered
* document as a chunked stream where nitro sends the string it was given. The renderer only
* reads the fields below back, so this describes just those.
*/
var NodeRenderResponse = class {
	body;
	status;
	statusText;
	headers;
	constructor(body, init) {
		this.body = body;
		this.status = init?.status || 200;
		this.statusText = init?.statusText || "";
		this.headers = init?.headers instanceof Headers ? init.headers : new Headers(init?.headers);
	}
};
/**
* The headers of a node response as the record nitro's `render:response` hook passes,
* read from and written to the node response itself. `set-cookie` is omitted, as it
* cannot be represented as one string. The proxy target is kept as a snapshot for
* `util.inspect`, which bypasses the traps.
*/
function createResponseHeaderRecord(res) {
	const read = (name) => {
		if (typeof name !== "string" || name.toLowerCase() === "set-cookie") return;
		const value = res.getHeader(name);
		if (value === void 0) return;
		return Array.isArray(value) ? value.join(", ") : String(value);
	};
	const snapshot = {};
	const sync = (name) => {
		const value = read(name);
		if (value === void 0) delete snapshot[name.toLowerCase()];
		else snapshot[name.toLowerCase()] = value;
	};
	for (const name of res.getHeaderNames()) sync(name);
	return new Proxy(snapshot, {
		get: (_, name) => read(name),
		has: (_, name) => read(name) !== void 0,
		set(_, name, value) {
			if (typeof name === "string") {
				if (value === void 0 || value === null) res.removeHeader(name);
				else res.setHeader(name, value);
				sync(name);
			}
			return true;
		},
		deleteProperty(_, name) {
			if (typeof name === "string") {
				res.removeHeader(name);
				sync(name);
			}
			return true;
		},
		ownKeys: () => res.getHeaderNames().filter((name) => name !== "set-cookie"),
		getOwnPropertyDescriptor(_, name) {
			const value = read(name);
			return value === void 0 ? void 0 : {
				value,
				writable: true,
				enumerable: true,
				configurable: true
			};
		}
	});
}

//#region src/runtime/server/renderer/cache.ts
function lazyCachedFunction(fn) {
	let res = null;
	return () => {
		if (res === null) res = fn().catch((err) => {
			res = null;
			throw err;
		});
		return res;
	};
}

/**
* E8xxx
* SSR rendering diagnostics, sharing the range with the server runtime that
* hosts the renderer.
*/
const docsBase = (code) => `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
const rendererDiagnostics = /* #__PURE__ */ defineDiagnostics({
	docsBase,
	reporters: [/* @__PURE__ */ createConsoleReporter(void 0)],
	codes: {
		NUXT_E8001: {
			why: (p) => `\`render:html\` mutated \`body\`/\`bodyAppend\` while streaming (\`${p.path}\`). These fields are silently dropped because the body is about to stream.`,
			fix: "Use the `render:html:close` hook instead.",
			docs: false
		},
		NUXT_E8002: {
			why: (p) => `SSR streaming committed the response before render completed (\`${p.path}\`). The following mutations did not reach the client and were dropped:\n  - ${p.mutations}`,
			fix: (p) => `Move the mutation into a plugin (which runs before the shell is flushed), or opt this route out of streaming with \`routeRules: { '${p.path}': { streaming: false } }\` or the \`render:route\` hook.`,
			docs: false
		},
		NUXT_E8004: {
			why: "The server bundle is not available.",
			fix: "Ensure the Nuxt build completed successfully and the server entry was emitted by your builder.",
			docs: false
		},
		NUXT_E8006: {
			why: (p) => `The payload for \`${p.path}\` is ${p.size}, which will increase the page size and slow down hydration.${p.keys ? ` Largest payload keys:\n  - ${p.keys}` : ""}`,
			fix: "Use the `pick` or `transform` options of `useAsyncData`/`useFetch` to strip out data the client does not need.",
			docs: false
		},
		NUXT_E8007: {
			why: (p) => `\`${p.path}\` relies on client-side JavaScript, but \`features.noScripts: 'production'\` will strip scripts from this route in production:\n  - ${p.reasons}`,
			fix: "Remove the client-side dependency from this route, or scope script stripping with the `noScripts` route rule instead of enabling it globally."
		},
		NUXT_E8009: {
			why: (p) => `A page error interrupted the stream for \`${p.path}\`, and ${p.what} also failed while rendering the error response.\n  ${p.cause}`,
			fix: "Fix the page error first. If it keeps happening, report the failure below - the browser will show a blank or partial page instead of the error page."
		}
	}
});

//#region src/runtime/server/renderer/build-files.ts
const APP_ROOT_OPEN_TAG = `<${appRootTag}${propsToString(appRootAttrs)}>`;
const APP_ROOT_CLOSE_TAG = `</${appRootTag}>`;
const getServerEntry = () => import('../virtual/entry.mjs').then(function (n) { return n.aJ; }).then((r) => r.default || r);
const getPrecomputedDependencies = () => import('../virtual/precomputed.mjs').then((r) => "default" in r ? r.default : r).then((r) => typeof r === "function" ? r() : r);
/** Load the build artifacts for a set of renderer options, caching each of them on the returned object. */
function createBuildFiles(options) {
	const buildAssetsURL = (...path) => options.buildAssetsURL(...path);
	const getSSRRenderer = lazyCachedFunction(async () => {
		const createSSRApp = await getServerEntry();
		if (!createSSRApp) throw rendererDiagnostics.NUXT_E8004();
		const precomputed = await getPrecomputedDependencies();
		const renderer = createRenderer(createSSRApp, {
			precomputed,
			manifest: void 0,
			renderToString: renderToString$1,
			buildAssetsURL
		});
		async function renderToString$1(input, context) {
			const html = await renderToString(input, context);
			return APP_ROOT_OPEN_TAG + html + APP_ROOT_CLOSE_TAG;
		}
		return renderer;
	});
	const getSPARenderer = lazyCachedFunction(async () => {
		const precomputed = await getPrecomputedDependencies();
		const template = renderSPATemplate();
		const renderer = createRenderer(() => () => {}, {
			precomputed,
			manifest: void 0,
			renderToString: () => template,
			buildAssetsURL
		});
		const result = await renderer.renderToString({});
		const renderToString = (ssrContext) => {
			const config = ssrContext.runtimeConfig;
			ssrContext.modules ||= /* @__PURE__ */ new Set();
			ssrContext.payload.serverRendered = false;
			ssrContext.config = {
				public: config.public,
				app: config.app
			};
			return Promise.resolve(result);
		};
		return {
			rendererContext: renderer.rendererContext,
			renderToString
		};
	});
	return {
		getRenderer: (ssrContext) => ssrContext.noSSR ? getSPARenderer() : getSSRRenderer(),
		getSSRRenderer,
		getServerApp: lazyCachedFunction(getServerEntry)
	};
}
function renderSPATemplate() {
	{
		`<${appSpaLoaderTag}${propsToString(appSpaLoaderAttrs)}>`;
		return APP_ROOT_OPEN_TAG + APP_ROOT_CLOSE_TAG + ("");
	}
}
const getSSRStyles = lazyCachedFunction(() => import('../virtual/styles.mjs').then((r) => r.default || r));

//#region src/runtime/server/renderer/instance.ts
/**
* Create the renderer state for a set of options.
*
* Called by `createNuxtRenderer()`; call it directly only to render against the same
* artifacts as a renderer created elsewhere (an island handler sharing the server bundle
* loaded for page renders), and pass the result to `createNuxtRenderer()`.
*/
function createRendererInstance(options) {
	return {
		options,
		...createBuildFiles(options)
	};
}

//#region src/runtime/server/renderer/runtime.ts
/** The event to pass to application code and to the render hooks. */
function appEvent(event) {
	return event["~app"] ?? event;
}
function getRequestState(event) {
	return event.context.nuxt;
}

//#region src/runtime/utils/renderer/options.ts
globalThis.__buildAssetsURL = buildAssetsURL;
globalThis.__publicAssetsURL = publicAssetsURL;
/** The capabilities a nitropack v2 host provides to the Nuxt renderer. */
const rendererOptions = {
	runtimeConfig: (event) => useRuntimeConfig(appEvent(event)),
	buildAssetsURL,
	publicAssetsURL,
	getRouteRules: (event) => getRouteRules(appEvent(event)),
	hooks: () => useNitroApp().hooks,
	createResponse: (body, init) => new NodeRenderResponse(body, init),
	createError: (init) => createError$1({
		statusCode: init.status,
		statusMessage: init.statusText,
		message: init.statusText,
		data: init.data
	}),
	writeEarlyHints: (event, hints) => writeEarlyHints(appEvent(event), hints.link),
	onRenderSuccess: void 0,
	prerender: void 0
};
/**
* The renderer the page and island handlers share, so that both render against a single
* load of the server bundle and its manifest.
*/
const rendererInstance = createRendererInstance(rendererOptions);

//#region src/runtime/server/renderer/url.ts
/**
* The fragment of a request URL, avoiding the lazy URL parse that reading `hash` triggers when
* there is none. A fragment is never sent over the wire, so it can only appear on a URL the
* server constructed itself.
*/
function urlHash(url) {
	return url.href.includes("#") ? url.hash : "";
}

//#region src/runtime/server/renderer/app.ts
new Set(NUXT_PRERENDER_NO_SSR_ROUTES);
function createServerHead() {
	return createHead(unheadOptions);
}
function createSSRContext(options, event) {
	const url = event.url.pathname + event.url.search + urlHash(event.url);
	const ssrContext = {
		url,
		event: appEvent(event),
		runtimeConfig: options.runtimeConfig(event),
		noSSR: getRequestState(event)?.noSSR || (false),
		head: createServerHead(),
		error: false,
		nuxt: void 0,
		payload: {},
		["~payloadReducers"]: Object.create(null),
		modules: /* @__PURE__ */ new Set()
	};
	return ssrContext;
}
/**
* Turn the response the renderer assembled into a web-standard `Response`, carrying the
* headers queued on the event alongside the ones the response names for itself.
*/
function returnRenderResponse(options, event, response) {
	const headers = new Headers(event.res.headers);
	for (const name in response.headers) headers.set(name, response.headers[name]);
	return options.createResponse(response.body ?? null, {
		status: response.statusCode ?? event.res.status,
		statusText: response.statusMessage ?? event.res.statusText,
		headers
	});
}
function setSSRError(ssrContext, error) {
	ssrContext.error = true;
	ssrContext.payload = { error };
	ssrContext.url = error.url;
}

//#region src/runtime/server/renderer/inline-styles.ts
async function renderInlineStyles(usedModules) {
	const styleMap = await getSSRStyles();
	const inlinedStyles = /* @__PURE__ */ new Set();
	const promises = [];
	for (const mod of usedModules) if (mod in styleMap && styleMap[mod]) promises.push(styleMap[mod]());
	for (const styles of await Promise.all(promises)) for (const style of styles) inlinedStyles.add(style);
	return Array.from(inlinedStyles).map((style) => ({ innerHTML: style }));
}

//#region src/runtime/server/renderer/islands.ts
const ROOT_NODE_REGEX = new RegExp(`^<${appRootTag}[^>]*>([\\s\\S]*)<\\/${appRootTag}>$`);
/**
* remove the root node from the html body
*/
function getServerComponentHTML(body) {
	return body.match(ROOT_NODE_REGEX)?.[1] || body;
}
const SSR_SLOT_TELEPORT_MARKER = /^uid=([^;]*);slot=(.*)$/;
const SSR_CLIENT_TELEPORT_MARKER = /^uid=([^;]*);client=(.*)$/;
const SSR_CLIENT_SLOT_MARKER = /^island-slot=([^;]*);(.*)$/;
function getSlotIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.slots).length) return;
	const response = {};
	for (const [name, slot] of Object.entries(ssrContext.islandContext.slots)) response[name] = {
		...slot,
		fallback: ssrContext.teleports?.[`island-fallback=${name}`]
	};
	return response;
}
function getClientIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.components).length) return;
	const response = {};
	for (const [clientUid, component] of Object.entries(ssrContext.islandContext.components)) {
		let html = ssrContext.teleports?.[clientUid]?.replaceAll("<!--teleport start anchor-->", "") || "";
		if (!html && ssrContext.teleports) for (const [key, value] of Object.entries(ssrContext.teleports)) {
			const [, , componentUid] = key.match(SSR_CLIENT_TELEPORT_MARKER) ?? [];
			if (componentUid === clientUid) {
				html = value.replaceAll("<!--teleport start anchor-->", "");
				break;
			}
		}
		response[clientUid] = {
			...component,
			html,
			slots: getComponentSlotTeleport(clientUid, ssrContext.teleports ?? {})
		};
	}
	return response;
}
function getComponentSlotTeleport(clientUid, teleports) {
	const entries = Object.entries(teleports);
	const slots = {};
	for (const [key, value] of entries) {
		const match = key.match(SSR_CLIENT_SLOT_MARKER);
		if (match) {
			const [, id, slot] = match;
			if (!slot || clientUid !== id) continue;
			slots[slot] = value;
		}
	}
	return slots;
}
const ISLAND_TELEPORT_ANCHOR_RE = / data-island-uid="([^"]*)" data-island-(component|slot)="([^"]*)"[^>]*>/g;
function replaceIslandTeleports(ssrContext, html) {
	const { teleports, islandContext } = ssrContext;
	if (islandContext || !teleports) return html;
	const contentsByAnchor = /* @__PURE__ */ new Map();
	const uids = /* @__PURE__ */ new Set();
	for (const key in teleports) {
		const matchClientComp = key.match(SSR_CLIENT_TELEPORT_MARKER);
		if (matchClientComp) {
			const [, uid, clientId] = matchClientComp;
			if (!uid || !clientId) continue;
			contentsByAnchor.set(`${uid};component;${clientId}`, teleports[key]);
			uids.add(uid);
			continue;
		}
		const matchSlot = key.match(SSR_SLOT_TELEPORT_MARKER);
		if (matchSlot) {
			const [, uid, slot] = matchSlot;
			if (!uid || !slot) continue;
			contentsByAnchor.set(`${uid};slot;${slot}`, teleports[key]);
			uids.add(uid);
		}
	}
	if (!contentsByAnchor.size) return html;
	const stitch = (html) => {
		const anchorRE = new RegExp(ISLAND_TELEPORT_ANCHOR_RE);
		let out = "";
		let cursor = 0;
		let m;
		while (contentsByAnchor.size && (m = anchorRE.exec(html))) {
			if (!uids.has(m[1])) continue;
			const anchor = `${m[1]};${m[2]};${m[3]}`;
			const content = contentsByAnchor.get(anchor);
			if (content === void 0) continue;
			contentsByAnchor.delete(anchor);
			const end = m.index + m[0].length;
			out += html.slice(cursor, end) + stitch(content);
			cursor = end;
		}
		return cursor ? out + html.slice(cursor) : html;
	};
	return stitch(html);
}

//#region src/runtime/handlers/island.ts
const ISLAND_SUFFIX_RE = /\.json(?:\?.*)?$/;
const handler = defineEventHandler(async (event) => {
	setResponseHeaders(event, {
		"content-type": "application/json;charset=utf-8",
		"x-powered-by": "Nuxt"
	});
	return toResponse(event, await renderIsland(event));
});
function toResponse(event, result) {
	return "raw" in result ? returnIslandResponse(event, result.raw) : result;
}
async function renderIsland(event) {
	const nitroApp = useNitroApp();
	const islandContext = await getIslandContext(event);
	const ssrContext = {
		...createSSRContext(rendererInstance.options, toRequestEvent(event)),
		islandContext,
		noSSR: false,
		url: islandContext.url
	};
	const renderer = await rendererInstance.getSSRRenderer();
	const renderResult = await (renderer.renderToString(ssrContext)).catch(async (err) => {
		if (ssrContext["~renderResponse"] && err?.message === "skipping render") return {};
		await ssrContext.nuxt?.hooks.callHook("app:error", err);
		throw err;
	});
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult
	});
	if (ssrContext["~renderResponse"]) {
		const response = ssrContext["~renderResponse"];
		if (response.statusCode && response.statusCode >= 400) throw createError$1({
			statusCode: response.statusCode,
			statusMessage: response.statusMessage
		});
		return { raw: response };
	}
	if (ssrContext.payload?.error) throw ssrContext.payload.error;
	const inlinedStyles = await renderInlineStyles(ssrContext.modules ?? []);
	if (inlinedStyles.length) ssrContext.head.push({ style: inlinedStyles });
	const islandHead = {};
	for (const entry of ssrContext.head.entries.values()) {
		const input = walkResolver(entry.input, VueResolver);
		for (const [key, value] of Object.entries(entry.options?._safe ? toSafeHeadInput(input) : input)) {
			const currentValue = islandHead[key];
			if (Array.isArray(currentValue)) currentValue.push(...value);
			else islandHead[key] = value;
		}
	}
	const islandResponse = {
		id: islandContext.id,
		head: islandHead,
		html: getServerComponentHTML(renderResult.html),
		components: getClientIslandResponse(ssrContext),
		slots: getSlotIslandResponse(ssrContext)
	};
	await nitroApp.hooks.callHook("render:island", islandResponse, {
		event,
		islandContext
	});
	return islandResponse;
}
function returnIslandResponse(event, response) {
	for (const header in response.headers || {}) setResponseHeader(event, header, response.headers[header]);
	if (response.statusCode) setResponseStatus(event, response.statusCode, response.statusMessage);
	return response.body;
}
const ISLAND_PATH_PREFIX = "/__nuxt_island/";
const VALID_COMPONENT_NAME_RE = /^[a-z][\w.-]*$/i;
async function drainBody(event) {
	const stream = getRequestWebStream(event);
	if (!stream) return;
	const reader = stream.getReader();
	try {
		for (;;) {
			const { done } = await reader.read();
			if (done) break;
		}
	} finally {
		reader.releaseLock();
	}
}
async function readGuardedIslandBody(event) {
	const contentLength = Number(getRequestHeader(event, "content-length"));
	if (contentLength > 65536) {
		if (contentLength <= 4194304) await drainBody(event);
		throw createError$1({
			statusCode: 413,
			statusMessage: "Island request body too large"
		});
	}
	let received = 0;
	let raw = "";
	let overflowed = false;
	const stream = getRequestWebStream(event);
	if (stream) {
		const decoder = new TextDecoder();
		const reader = stream.getReader();
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				received += value.byteLength;
				if (received > 65536) {
					overflowed = true;
					continue;
				}
				raw += decoder.decode(value, { stream: true });
			}
		} finally {
			reader.releaseLock();
		}
		raw += decoder.decode();
	}
	if (overflowed) throw createError$1({
		statusCode: 413,
		statusMessage: "Island request body too large"
	});
	if (!raw) return {};
	if (exceedsMaxDepth(raw)) throw createError$1({
		statusCode: 400,
		statusMessage: "Island request body too deeply nested"
	});
	return destr(raw) || {};
}
async function getIslandContext(event) {
	let url = event.path || "";
	url.replace(/\?.*$/, "");
	if (!url.startsWith(ISLAND_PATH_PREFIX)) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request path"
	});
	const componentParts = url.substring(15).replace(ISLAND_SUFFIX_RE, "").split("_");
	const hashId = componentParts.length > 1 ? componentParts.pop() : void 0;
	const componentName = componentParts.join("_");
	if (!componentName || !VALID_COMPONENT_NAME_RE.test(componentName)) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island component name"
	});
	const rawContext = event.method === "GET" ? getQuery(event) : await readGuardedIslandBody(event);
	const serializedProps = typeof rawContext?.props === "string" ? rawContext.props : "{}";
	if (exceedsMaxBytes(serializedProps)) throw createError$1({
		statusCode: 413,
		statusMessage: "Island request props too large"
	});
	if (exceedsMaxDepth(serializedProps)) throw createError$1({
		statusCode: 400,
		statusMessage: "Island request props too deeply nested"
	});
	const clientContext = {};
	if (rawContext && typeof rawContext === "object") {
		for (const key in rawContext) if (key !== "props") clientContext[key] = rawContext[key];
	}
	const parsed = destr(serializedProps);
	if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request props"
	});
	const parsedProps = filterIslandProps(parsed);
	const expectedHash = getIslandHash({
		name: componentName,
		props: parsedProps,
		context: clientContext
	});
	if (!hashId || hashId !== expectedHash) throw createError$1({
		statusCode: 400,
		statusMessage: "Invalid island request hash"
	});
	return {
		url: typeof rawContext?.url === "string" ? rawContext.url : "/",
		id: hashId,
		name: componentName,
		props: parsedProps,
		slots: {},
		components: {}
	};
}

const _r94eI9 = lazyEventHandler(() => {
  const opts = useRuntimeConfig().ipx || {};
  const fsDir = opts?.fs?.dir ? (Array.isArray(opts.fs.dir) ? opts.fs.dir : [opts.fs.dir]).map((dir) => isAbsolute(dir) ? dir : fileURLToPath(new URL(dir, globalThis._importMeta_.url))) : void 0;
  const fsStorage = opts.fs?.dir ? ipxFSStorage({ ...opts.fs, dir: fsDir }) : void 0;
  const httpStorage = opts.http?.domains ? ipxHttpStorage({ ...opts.http }) : void 0;
  if (!fsStorage && !httpStorage) {
    throw new Error("IPX storage is not configured!");
  }
  const ipxOptions = {
    ...opts,
    storage: fsStorage || httpStorage,
    httpStorage
  };
  const ipx = createIPX(ipxOptions);
  const ipxHandler = createIPXH3Handler(ipx);
  return useBase(opts.baseURL, ipxHandler);
});

const _lazy_2jDsc2 = () => import('../routes/api/pdf-proxy.get.mjs');
const _lazy_wDrxtx = () => import('../routes/api/sitemap.mjs');
const _lazy_CIkvgE = () => import('../routes/ping.get.mjs');
const _lazy_Feurho = () => import('../routes/renderer.mjs');
const _lazy_sfBkkM = () => import('../routes/sitemap_index.xml.mjs');
const _lazy_tmrzmT = () => import('../routes/__sitemap__/_sitemap_.xml.mjs');

const handlers = [
  { route: '', handler: _sO7xKK, lazy: false, middleware: true, method: undefined },
  { route: '/api/pdf-proxy', handler: _lazy_2jDsc2, lazy: true, middleware: false, method: "get" },
  { route: '/api/sitemap', handler: _lazy_wDrxtx, lazy: true, middleware: false, method: undefined },
  { route: '/ping', handler: _lazy_CIkvgE, lazy: true, middleware: false, method: "get" },
  { route: '/__nuxt_error', handler: _lazy_Feurho, lazy: true, middleware: false, method: undefined },
  { route: '', handler: _iSiHOV, lazy: false, middleware: true, method: undefined },
  { route: '', handler: _y8VJF9, lazy: false, middleware: true, method: undefined },
  { route: '/sitemap_index.xml', handler: _lazy_sfBkkM, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/**:sitemap', handler: _lazy_tmrzmT, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__', handler: _lazy_tmrzmT, lazy: true, middleware: false, method: undefined },
  { route: '/__sitemap__/style.xsl', handler: _nKNggS, lazy: false, middleware: false, method: undefined },
  { route: '/sitemap.xml', handler: _Ecg8ER, lazy: false, middleware: false, method: undefined },
  { route: '/_i18n/:hash/:locale/messages.json', handler: _b9MiOg, lazy: false, middleware: false, method: undefined },
  { route: '/__nuxt_island/**', handler: handler, lazy: false, middleware: false, method: undefined },
  { route: '/_ipx/**', handler: _r94eI9, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_Feurho, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(false),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => b$1(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return C(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp = createNitroApp();
function useNitroApp() {
  return nitroApp;
}
runNitroPlugins(nitroApp);

const debug = (...args) => {
};
function GracefulShutdown(server, opts) {
  opts = opts || {};
  const options = Object.assign(
    {
      signals: "SIGINT SIGTERM",
      timeout: 3e4,
      development: false,
      forceExit: true,
      onShutdown: (signal) => Promise.resolve(signal),
      preShutdown: (signal) => Promise.resolve(signal)
    },
    opts
  );
  let isShuttingDown = false;
  const connections = {};
  let connectionCounter = 0;
  const secureConnections = {};
  let secureConnectionCounter = 0;
  let failed = false;
  let finalRun = false;
  function onceFactory() {
    let called = false;
    return (emitter, events, callback) => {
      function call() {
        if (!called) {
          called = true;
          return Reflect.apply(callback, this, arguments);
        }
      }
      for (const e of events) {
        emitter.on(e, call);
      }
    };
  }
  const signals = options.signals.split(" ").map((s) => s.trim()).filter((s) => s.length > 0);
  const once = onceFactory();
  once(process, signals, (signal) => {
    debug("received shut down signal", signal);
    shutdown(signal).then(() => {
      if (options.forceExit) {
        process.exit(failed ? 1 : 0);
      }
    }).catch((error) => {
      debug("server shut down error occurred", error);
      process.exit(1);
    });
  });
  function isFunction(functionToCheck) {
    const getType = Object.prototype.toString.call(functionToCheck);
    return /^\[object\s([A-Za-z]+)?Function]$/.test(getType);
  }
  function destroy(socket, force = false) {
    if (socket._isIdle && isShuttingDown || force) {
      socket.destroy();
      if (socket.server instanceof Jt.Server) {
        delete connections[socket._connectionId];
      } else {
        delete secureConnections[socket._connectionId];
      }
    }
  }
  function destroyAllConnections(force = false) {
    debug("Destroy Connections : " + (force ? "forced close" : "close"));
    let counter = 0;
    let secureCounter = 0;
    for (const key of Object.keys(connections)) {
      const socket = connections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        counter++;
        destroy(socket);
      }
    }
    debug("Connections destroyed : " + counter);
    debug("Connection Counter    : " + connectionCounter);
    for (const key of Object.keys(secureConnections)) {
      const socket = secureConnections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        secureCounter++;
        destroy(socket);
      }
    }
    debug("Secure Connections destroyed : " + secureCounter);
    debug("Secure Connection Counter    : " + secureConnectionCounter);
  }
  server.on("request", (req, res) => {
    req.socket._isIdle = false;
    if (isShuttingDown && !res.headersSent) {
      res.setHeader("connection", "close");
    }
    res.on("finish", () => {
      req.socket._isIdle = true;
      destroy(req.socket);
    });
  });
  server.on("connection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = connectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      connections[id] = socket;
      socket.once("close", () => {
        delete connections[socket._connectionId];
      });
    }
  });
  server.on("secureConnection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = secureConnectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      secureConnections[id] = socket;
      socket.once("close", () => {
        delete secureConnections[socket._connectionId];
      });
    }
  });
  process.on("close", () => {
    debug("closed");
  });
  function shutdown(sig) {
    function cleanupHttp() {
      destroyAllConnections();
      debug("Close http server");
      return new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) {
            return reject(err);
          }
          return resolve(true);
        });
      });
    }
    debug("shutdown signal - " + sig);
    if (options.development) {
      debug("DEV-Mode - immediate forceful shutdown");
      return process.exit(0);
    }
    function finalHandler() {
      if (!finalRun) {
        finalRun = true;
        if (options.finally && isFunction(options.finally)) {
          debug("executing finally()");
          options.finally();
        }
      }
      return Promise.resolve();
    }
    function waitForReadyToShutDown(totalNumInterval) {
      debug(`waitForReadyToShutDown... ${totalNumInterval}`);
      if (totalNumInterval === 0) {
        debug(
          `Could not close connections in time (${options.timeout}ms), will forcefully shut down`
        );
        return Promise.resolve(true);
      }
      const allConnectionsClosed = Object.keys(connections).length === 0 && Object.keys(secureConnections).length === 0;
      if (allConnectionsClosed) {
        debug("All connections closed. Continue to shutting down");
        return Promise.resolve(false);
      }
      debug("Schedule the next waitForReadyToShutdown");
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(waitForReadyToShutDown(totalNumInterval - 1));
        }, 250);
      });
    }
    if (isShuttingDown) {
      return Promise.resolve();
    }
    debug("shutting down");
    return options.preShutdown(sig).then(() => {
      isShuttingDown = true;
      cleanupHttp();
    }).then(() => {
      const pollIterations = options.timeout ? Math.round(options.timeout / 250) : 0;
      return waitForReadyToShutDown(pollIterations);
    }).then((force) => {
      debug("Do onShutdown now");
      if (force) {
        destroyAllConnections(force);
      }
      return options.onShutdown(sig);
    }).then(finalHandler).catch((error) => {
      const errString = typeof error === "string" ? error : JSON.stringify(error);
      debug(errString);
      failed = true;
      throw errString;
    });
  }
  function shutdownManual() {
    return shutdown("manual");
  }
  return shutdownManual;
}

function getGracefulShutdownConfig() {
  return {
    disabled: !!process.env.NITRO_SHUTDOWN_DISABLED,
    signals: (process.env.NITRO_SHUTDOWN_SIGNALS || "SIGTERM SIGINT").split(" ").map((s) => s.trim()),
    timeout: Number.parseInt(process.env.NITRO_SHUTDOWN_TIMEOUT || "", 10) || 3e4,
    forceExit: !process.env.NITRO_SHUTDOWN_NO_FORCE_EXIT
  };
}
function setupGracefulShutdown(listener, nitroApp) {
  const shutdownConfig = getGracefulShutdownConfig();
  if (shutdownConfig.disabled) {
    return;
  }
  GracefulShutdown(listener, {
    signals: shutdownConfig.signals.join(" "),
    timeout: shutdownConfig.timeout,
    forceExit: shutdownConfig.forceExit,
    onShutdown: async () => {
      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.warn("Graceful shutdown timeout, force exiting...");
          resolve();
        }, shutdownConfig.timeout);
        nitroApp.hooks.callHook("close").catch((error) => {
          console.error(error);
        }).finally(() => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }
  });
}

export { NUXT_PAGE_PATTERNS as A, createRendererInstance as B, defineRenderHandler as C, toRequestEvent as D, createResponseHeaderRecord as E, rendererInstance as F, sitemapIndexXmlEventHandler as G, sitemapChildXmlEventHandler as H, baseURL as I, NUXT_SSR_STREAMING as N, trapUnhandledNodeErrors as a, useNitroApp as b, defineEventHandler as c, destr as d, createError$1 as e, getRequestHeader as f, getQuery as g, setResponseHeader as h, appId as i, getRequestState as j, getQuery$1 as k, appEvent as l, createSSRContext as m, appHead as n, setSSRError as o, renderSSRHeadOptions as p, replaceIslandTeleports as q, returnRenderResponse as r, setupGracefulShutdown as s, toNodeListener as t, useRuntimeConfig as u, appTeleportAttrs as v, NUXT_NO_SCRIPTS_PATTERNS as w, relative as x, joinURL as y, appTeleportTag as z };
//# sourceMappingURL=nitro.mjs.map
