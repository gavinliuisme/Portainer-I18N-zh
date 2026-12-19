// ==UserScript==
// @name         网页汉化
// @namespace    https://github.com/gavinliuisme/Web-I18N-zh
// @version      1.0.5
// @description  已加入网站的界面汉化：内置词库按网站选择，未翻译文本可收集补译。document-start 注入、绘制前同步替换。
// @author       bygavin
// @icon         https://quantil.jsdelivr.net/gh/gavinliuisme/Web-I18N-zh@main/icon.png
// @icon64       https://quantil.jsdelivr.net/gh/gavinliuisme/Web-I18N-zh@main/icon.png
// @match        http://*/*
// @match        https://*/*
// @run-at       document-start
// @resource     zhPackList https://quantil.jsdelivr.net/gh/gavinliuisme/Web-I18N-zh@main/builtin-packs.json?v=1.0.5
// @connect      api.github.com
// @connect      quantil.jsdelivr.net
// @connect      fastly.jsdelivr.net
// @connect      gcore.jsdelivr.net
// @connect      gh-proxy.com
// @connect      open.bigmodel.cn
// @grant        GM_getResourceText
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        unsafeWindow
// @noframes
// @license      MIT；词库部分 Apache License 2.0（见下）
// @homepageURL  https://greasyfork.org/zh-CN/scripts/610268
// ==/UserScript==

// ---------------------------------------------------------------------------
// 词库来源与许可声明 (Attribution & Licensing)
// 内置词库提取自 https://github.com/eysp/portainer-ce
// （commit d106013464，Apache License 2.0），已作提取与清洗修改，
// 该部分内容遵循 Apache License 2.0（全文副本见仓库 LICENSE.eysp-apache.txt）。
// 本脚本其余代码以 MIT 许可发布（全文见仓库 LICENSE）。
// ---------------------------------------------------------------------------


(function () {
  'use strict';

  const VERSION = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '1.0.5';

  const DICT = {};
  let packReady = false;

  function buildLower(dict) {
    const has = Object.prototype.hasOwnProperty;
    const lower = {};
    const amb = new Set();
    const keys = Object.keys(dict);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const lk = k.toLowerCase();
      if (lk === k) continue;
      if (has.call(lower, lk)) {
        if (lower[lk] !== dict[k]) amb.add(lk);
      } else lower[lk] = dict[k];
    }
    for (const lk of amb) delete lower[lk];
    return lower;
  }
  let LOWER = {};

  const UNITS = {
    second: '秒', seconds: '秒', sec: '秒', secs: '秒',
    minute: '分钟', minutes: '分钟', min: '分钟', mins: '分钟',
    hour: '小时', hours: '小时', hr: '小时', hrs: '小时',
    day: '天', days: '天',
    week: '周', weeks: '周',
    month: '个月', months: '个月',
    year: '年', years: '年'
  };
  const zhUnit = (u) => UNITS[u.toLowerCase()] || u;
  const zhNum = (n) => { n = String(n).trim(); return (n === 'a' || n === 'an') ? '1' : n; };

  function durZh(s) {
    return s
      .replace(/\s*\bago\b\s*/gi, '前')
      .replace(/\b(an?|\d+(?:\.\d+)?)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?|secs?|mins?|hrs?)\b/gi,
        (_, n, u) => zhNum(n) + ' ' + zhUnit(u))
      .replace(/\bless than\b/gi, '不足')
      .replace(/\babout\b/gi, '约')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const VERBS = {
    started: '已启动', created: '创建于', updated: '更新于', deployed: '已部署',
    deleted: '已删除', removed: '已移除', refreshed: '刷新于', checked: '检查于',
    synced: '同步于', modified: '修改于', published: '发布于'
  };

  const REGEX_RULES = [
    [/^up\s+(.+?)(?:\s*\((healthy|unhealthy)\))?$/i, (m) =>
      '已运行 ' + durZh(m[1]) + (m[2] ? (m[2].toLowerCase() === 'healthy' ? '（健康）' : '（不健康）') : '')],

    [/^exited\s*\((.+?)\)\s+(.+)$/i, (m) => '已退出 (' + m[1] + ') ' + durZh(m[2])],

    [/^(?:(about|almost|less\s+than)\s+)?(an?\s+|\d+(?:\.\d+)?\s*)(second|minute|hour|day|week|month|year)s?\s+ago$/i, (m) => {
      const pre = m[1]
        ? ({ 'about': '约', 'almost': '将近', 'less than': '不足' }[m[1].toLowerCase().replace(/\s+/g, ' ')] || '')
        : '';
      return (pre ? pre + ' ' : '') + zhNum(m[2]) + ' ' + zhUnit(m[3]) + '前';
    }],

    [/^a few seconds ago$/i, () => '几秒前'],
    [/^just now$/i, () => '刚刚'],

    [/^in\s+(an?\s+|\d+(?:\.\d+)?\s*)(second|minute|hour|day|week|month|year)s?$/i, (m) =>
      zhNum(m[1]) + ' ' + zhUnit(m[2]) + '后'],

    [/^(started|created|updated|deployed|deleted|removed|refreshed|checked|synced|modified|published)\s+(.+)\s+ago$/i, (m) =>
      (VERBS[m[1].toLowerCase()] || m[1]) + ' ' + durZh(m[2]) + '前'],

    [/^(?:\s*(?:an?\s+|\d+(?:\.\d+)?\s+)(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?|secs?|mins?|hrs?)\s*)+$/i,
      (m) => durZh(m[0])],

    [/^showing\s+(\d+)\s+(?:to|-|–)\s+(\d+)\s+of\s+(\d+)\s+(entries|items|rows|results|records)$/i, (m) =>
      '显示第 ' + m[1] + ' - ' + m[2] + ' 条，共 ' + m[3] + ' 条'],

    [/^(\d+)\s*-\s*(\d+)\s+of\s+(\d+)$/i, (m) => m[1] + ' - ' + m[2] + ' / 共 ' + m[3]],

    [/^page\s+(\d+)\s+of\s+(\d+)$/i, (m) => '第 ' + m[1] + ' 页，共 ' + m[2] + ' 页'],

    [/^(\d+)\s+of\s+(\d+)\s+selected$/i, (m) => '已选 ' + m[1] + ' / 共 ' + m[2]],
    [/^(\d+)\s+selected$/i, (m) => '已选 ' + m[1]],

    [/^select is focused ,type to refine list, press down to open the menu,?( press left to focus selected values)?$/i,
      (m) => '选择框已获焦点，输入内容可筛选列表，按向下键打开菜单，' + (m[1] ? '按向左键聚焦已选值' : '')],
    [/^tags is focused ,type to refine list, press down to open the menu,?( press left to focus selected values)?$/i,
      (m) => '标签已处于焦点状态，输入内容可筛选列表，按向下键可打开菜单，' + (m[1] ? '按向左键聚焦已选值' : '')],
    [/^(.+?) \(business feature\)$/i, (m) => (lookup(m[1]) || m[1]) + '（商业版）']
  ];

  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const CACHE = new Map();
  const hasLower = Object.prototype.hasOwnProperty;
  const WILD_LIST = [];
  const WILD_IGN = [];

  function wildHas(s) { return /\{\{\d+\}\}/.test(s); }

  function lookup(raw) {
    const key = norm(raw);
    if (!key || key.length > 500 || !/[A-Za-z]/.test(key)) return null;
    if (USER_DICT.size) {
      const u = USER_DICT.get(key);
      if (u) return u;
      if (WILD_LIST.length) {
        const w = wildMatchUser(key);
        if (w != null) return w;
      }
    }
    if (CACHE.has(key)) return CACHE.get(key);

    let res = null;
    if (hasLower.call(DICT, key)) {
      res = DICT[key];
    } else if (hasLower.call(LOWER, key.toLowerCase())) {
      res = LOWER[key.toLowerCase()] || null;
    } else {
      for (let i = 0; i < REGEX_RULES.length; i++) {
        const m = key.match(REGEX_RULES[i][0]);
        if (m) { res = REGEX_RULES[i][1](m, key); break; }
      }
    }
    if (res != null && res === key) res = null;
    if (CACHE.size > 8000) CACHE.clear();
    CACHE.set(key, res);
    return res;
  }

  const STORE_USER = '__webZhUserDict__';
  const STORE_PENDING = '__webZhPending__';
  const STORE_IGNORE = '__webZhIgnore__';
  const STORE_ATTR_ON = '__webZhAttrOn__';
  const STORE_ATTR_NAMES = 'webZhAttrNames';
  const ATTR_DEFAULTS = ['placeholder', 'title', 'aria-label', 'data-original-title'];
  const ATTR_BLOCKED = { class: 1, id: 1, style: 1, href: 1, src: 1, srcset: 1, value: 1, action: 1, formaction: 1 };
  const ATTR_NAME_RE = /^[a-z_][a-z0-9_.:-]*$/;
  const STORE_FAB = '__webZhShowFab__';
  const STORE_COLLECT = '__webZhCollect__';
  const STORE_ZH = '__webZhShowZh__';
  const PENDING_MAX = 800;
  const IGNORE_MAX = 2000;
  const USER_DICT = new Map();
  const PENDING = new Map();
  const IGNORED = new Map();
  let savePendingTimer = 0;
  let collectOn = true;
  let zhOn = true;

  function loadCollectPref() {
    try { if (localStorage.getItem(STORE_COLLECT) === '0') collectOn = false; } catch (e) { }
  }

  function loadZhPref() {
    try { if (localStorage.getItem(STORE_ZH) === '0') zhOn = false; } catch (e) { }
  }

  function wildRe(pat) {
    let out = '';
    const slot = {};
    let groups = 0;
    for (let i = 0; i < pat.length; i++) {
      const named = pat.slice(i).match(/^\{\{(\d+)\}\}/);
      if (named) {
        const n = named[1];
        if (slot[n]) out += '\\' + slot[n];
        else { groups++; slot[n] = groups; out += '(.*)'; }
        i += named[0].length - 1;
        continue;
      }
      const c = pat[i];
      out += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    return { re: new RegExp('^' + out + '$', 'i'), groups: groups, slot: slot };
  }

  function fillWild(zh, m, slot) {
    if (/\{\{\d+\}\}/.test(zh)) {
      return zh.replace(/\{\{(\d+)\}\}/g, function (_, n) {
        const g = slot && slot[n] ? slot[n] : Number(n);
        return m[g] || '';
      });
    }
    if (zh.indexOf('*') === -1) return zh;
    let idx = 1;
    return zh.replace(/\*/g, function () { return m[idx++] || ''; });
  }

  const REGEX_BASE_LEN = REGEX_RULES.length;
  const FUZZY = [];
  function installPackWildcards(list) {
    REGEX_RULES.length = REGEX_BASE_LEN;
    FUZZY.length = 0;
    const rows = Array.isArray(list) ? list : [];
    for (let i = 0; i < rows.length; i++) {
      (function (pat, zh) {
        if (!pat || typeof zh !== 'string') return;
        pat = String(pat);
        FUZZY.push([pat, zh]);
        const c = wildRe(pat);
        REGEX_RULES.push([c.re, function (m) { return fillWild(zh, m, c.slot); }]);
      })(rows[i][0], rows[i][1]);
    }
  }

  function rebuildWild() {
    WILD_LIST.length = 0;
    WILD_IGN.length = 0;
    USER_DICT.forEach(function (v, k) {
      if (wildHas(k)) { const w = wildRe(k); WILD_LIST.push({ re: w.re, slot: w.slot, zh: v }); }
    });
    IGNORED.forEach(function (v, k) { if (wildHas(k)) WILD_IGN.push(wildRe(k)); });
  }

  function wildMatchUser(key) {
    for (let i = 0; i < WILD_LIST.length; i++) {
      const w = WILD_LIST[i];
      const m = key.match(w.re);
      if (!m) continue;
      return fillWild(w.zh, m, w.slot);
    }
    return null;
  }

  function isIgnoredKey(key) {
    if (IGNORED.has(key)) return true;
    for (let i = 0; i < WILD_IGN.length; i++) if (WILD_IGN[i].re.test(key)) return true;
    return false;
  }

  function purgePendingByWildIgn() {
    if (!WILD_IGN.length) return;
    const victims = [];
    PENDING.forEach(function (ts, pk) {
      for (let i = 0; i < WILD_IGN.length; i++) {
        if (WILD_IGN[i].re.test(pk)) { victims.push(pk); break; }
      }
    });
    for (let i = 0; i < victims.length; i++) PENDING.delete(victims[i]);
  }

  function autoWild(s) {
    const re = /\b\d{4}-\d{1,2}-\d{1,2}(?:[T ]\d{1,2}:\d{2}(?::\d{2})?)?\b|\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?(?:,?\s*\d{4})?\b|\b\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?(?:\s*\d{4})?\b|\b\d{1,2}:\d{2}(?::\d{2})?\b|\b\d+(?:,\d{3})*(?:\.\d+)?(?:st|nd|rd|th)?\b/gi;
    let src = String(s == null ? '' : s).replace(/\{+(\{\{\d+\}\})\}+/g, '$1');
    const parts = src.split(/(\{\{\d+\}\})/);
    let n = 0;
    for (let i = 0; i < parts.length; i++) {
      const hit = parts[i].match(/^\{\{(\d+)\}\}$/);
      if (hit) n = Math.max(n, Number(hit[1]) || 0);
    }
    for (let i = 0; i < parts.length; i++) {
      if (/^\{\{\d+\}\}$/.test(parts[i])) continue;
      re.lastIndex = 0;
      parts[i] = parts[i].replace(re, function () { n++; return '{{' + n + '}}'; });
    }
    return parts.join('');
  }

  function renumberWild(en, zh, words) {
    const wordSet = {};
    for (let i = 0; i < words.length; i++) wordSet[words[i].toLowerCase()] = true;
    const numMap = {};
    const wordMap = {};
    let n = 0;
    function slotNum(old) {
      if (!numMap[old]) { n++; numMap[old] = n; }
      return numMap[old];
    }
    function slotWord(tok) {
      const key = tok.toLowerCase();
      if (!wordMap[key]) { n++; wordMap[key] = n; }
      return wordMap[key];
    }
    const tokenRe = /\{\{(\d+)\}\}|[A-Za-z][A-Za-z0-9_-]*/g;
    const enOut = String(en).replace(tokenRe, function (tok, num) {
      if (num) return '{{' + slotNum(num) + '}}';
      if (wordSet[tok.toLowerCase()]) return '{{' + slotWord(tok) + '}}';
      return tok;
    });
    tokenRe.lastIndex = 0;
    const zhOut = String(zh).replace(tokenRe, function (tok, num) {
      if (num) {
        if (!numMap[num]) { n++; numMap[num] = n; }
        return '{{' + numMap[num] + '}}';
      }
      const key = tok.toLowerCase();
      if (wordMap[key]) return '{{' + wordMap[key] + '}}';
      return tok;
    });
    return { en: enOut, zh: zhOut };
  }

  function sharedWildWords(en, zh) {
    const wordRe = /[A-Za-z][A-Za-z0-9_-]*/g;
    const zhSet = new Set();
    const zhMasked = String(zh).replace(/\{\{\d+\}\}/g, ' ');
    let m;
    while ((m = wordRe.exec(zhMasked))) {
      if (m[0].length >= 2) zhSet.add(m[0].toLowerCase());
    }
    const words = [];
    const seen = new Set();
    const enMasked = String(en).replace(/\{\{\d+\}\}/g, ' ');
    wordRe.lastIndex = 0;
    while ((m = wordRe.exec(enMasked))) {
      const key = m[0].toLowerCase();
      if (m[0].length < 2 || seen.has(key) || !zhSet.has(key)) continue;
      seen.add(key);
      words.push(m[0]);
    }
    return words;
  }

  const hasZh = (s) => { for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if (c >= 0x4e00 && c <= 0x9fff) return true; } return false; };

  function lsGet(key) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { } }

  function saveUserDict() { const o = {}; USER_DICT.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_USER, o); }
  function savePendingNow() { const o = {}; PENDING.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_PENDING, o); updateBadge(); }
  function scheduleSavePending() {
    if (savePendingTimer) return;
    savePendingTimer = setTimeout(function () { savePendingTimer = 0; savePendingNow(); }, 1000);
  }

  function pendingTime(v) {
    if (v && typeof v === 'object') return Number(v.t) || 0;
    return Number(v) || 0;
  }
  function pendingAttrList(v) {
    if (!v || typeof v !== 'object' || !Array.isArray(v.a)) return [];
    const out = [];
    for (let i = 0; i < v.a.length; i++) {
      const n = String(v.a[i] || '').trim().toLowerCase();
      if (n && out.indexOf(n) === -1) out.push(n);
    }
    return out;
  }
  function pendingFromText(v) {
    return !!(v && typeof v === 'object' && v.x);
  }
  function packPending(t, attrs, fromText) {
    const rec = { t: Number(t) || Date.now() };
    if (attrs && attrs.length) rec.a = attrs.slice();
    if (fromText) rec.x = 1;
    return rec;
  }
  function readPendingValue(raw) {
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      return packPending(raw.t, pendingAttrList(raw), !!raw.x);
    }
    if (raw && typeof raw === 'object') return null;
    return Number(raw) || 0;
  }

  function readAttrNames() {
    try {
      if (typeof GM_getValue !== 'function') return [];
      const v = GM_getValue(STORE_ATTR_NAMES, []);
      if (!Array.isArray(v)) return [];
      const out = [];
      for (let i = 0; i < v.length; i++) {
        const n = String(v[i] || '').trim().toLowerCase();
        if (!n || ATTR_DEFAULTS.indexOf(n) !== -1 || out.indexOf(n) !== -1) continue;
        if (!ATTR_NAME_RE.test(n) || ATTR_BLOCKED[n] || n.indexOf('on') === 0) continue;
        out.push(n);
      }
      return out;
    } catch (e) { return []; }
  }
  function writeAttrNames(list) {
    try { if (typeof GM_setValue === 'function') GM_setValue(STORE_ATTR_NAMES, list); } catch (e) { }
  }
  function readAttrOn() {
    const v = lsGet(STORE_ATTR_ON);
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    return v;
  }
  function writeAttrOn(map) { lsSet(STORE_ATTR_ON, map); }
  function allAttrNames() {
    return ATTR_DEFAULTS.concat(readAttrNames());
  }
  function attrEnabled(name) {
    const n = String(name || '').trim().toLowerCase();
    if (!n) return false;
    const known = allAttrNames();
    if (known.indexOf(n) === -1) return false;
    const on = readAttrOn();
    if (Object.prototype.hasOwnProperty.call(on, n)) return !!on[n];
    return ATTR_DEFAULTS.indexOf(n) !== -1;
  }
  function enabledAttrs() {
    const names = allAttrNames();
    const out = [];
    for (let i = 0; i < names.length; i++) if (attrEnabled(names[i])) out.push(names[i]);
    return out;
  }
  function attrNameError(name) {
    if (!name) return '名称不能为空';
    if (!ATTR_NAME_RE.test(name)) return '属性名不合法';
    if (ATTR_BLOCKED[name] || name.indexOf('on') === 0) return '该属性不能加入';
    if (ATTR_DEFAULTS.indexOf(name) !== -1 || readAttrNames().indexOf(name) !== -1) return '该属性已存在';
    return '';
  }

  function loadStores() {
    const u = lsGet(STORE_USER);
    if (u && typeof u === 'object' && !Array.isArray(u)) {
      Object.keys(u).forEach(function (k) { const v = u[k]; if (k && typeof v === 'string' && v) USER_DICT.set(norm(k), v); });
    }
    const p = lsGet(STORE_PENDING);
    if (p && typeof p === 'object' && !Array.isArray(p)) {
      Object.keys(p).forEach(function (k) {
        if (!k || !shouldCollect(k)) return;
        const rec = readPendingValue(p[k]);
        if (rec == null) return;
        PENDING.set(k, rec);
      });
    }
    const g = lsGet(STORE_IGNORE);
    if (g && typeof g === 'object' && !Array.isArray(g)) {
      Object.keys(g).forEach(function (k) { if (k && typeof g[k] !== 'object') IGNORED.set(k, Number(g[k]) || 0); });
    }
    const xp = lsGet(STORE_XPATH);
    if (xp && typeof xp === 'object' && !Array.isArray(xp)) {
      Object.keys(xp).forEach(function (k) { if (k && typeof xp[k] !== 'object') XPATH_IGN.set(k, Number(xp[k]) || 0); });
    }
    rebuildWild();
    rebuildXpathList();
  }

  const MONTH_NUM = {
    jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
    may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8,
    sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11,
    dec: 12, december: 12
  };
  const MONTH_SRC = 'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
  const MONTH_ATOM = '(?:' + MONTH_SRC + ')';
  const WD_SRC = '(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tues|thurs|thur|mon|tue|wed|thu|fri|sat|sun)\\.?,?\\s+';
  const ORD_SRC = '(?:st|nd|rd|th)?';
  const TZ_SRC = '(?:UTC|GMT)(?:\\s*[+-]\\d{1,2}(?::?\\d{2})?)?|[+-]\\d{2}:?\\d{2}|EST|EDT|CST|CDT|MST|MDT|PST|PDT|HST|AKST|AKDT|BST|CET|CEST|IST|JST|KST|AEST|AEDT|NZST|NZDT|WET|WEST|EET|EEST|MSK|HKT|SGT|AST|ADT|NST|NDT|Z';
  const ABS_DATE_RE = new RegExp(
    '(?<![\\w/])\\d{4}-\\d{2}-\\d{2}(?:[T ]\\d{2}:\\d{2}(?::\\d{2})?(?:\\.\\d{1,3})?(?:Z|[+-]\\d{2}:?\\d{2})?)?(?![\\w-])' +
    '|(?<![\\w/])(?:' + WD_SRC + ')?(?:' +
      MONTH_ATOM + '\\.?\\s+\\d{1,2}' + ORD_SRC + '(?:,\\s*|\\s+)\\d{4}' +
      '|' + MONTH_ATOM + '\\.?\\s+\\d{1,2}' + ORD_SRC +
      '|' + '\\d{1,2}' + ORD_SRC + '\\s+' + MONTH_ATOM + '\\.?,?\\s+\\d{4}' +
      '|' + '\\d{1,2}' + ORD_SRC + '\\s+' + MONTH_ATOM + '\\.?' +
    ')(?:(?:\\s+at)?\\s+\\d{1,2}:\\d{2}(?::\\d{2})?(?:\\.\\d{1,3})?(?:\\s*[AaPp][Mm])?(?:\\s+(?:' + TZ_SRC + '))?)?(?![\\w])' +
    '|(?<![\\w/:T-])\\d{1,2}:\\d{2}(?::\\d{2})?(?:\\.\\d{1,3})?(?:\\s*[AaPp][Mm])?(?:\\s+(?:' + TZ_SRC + '))?(?![\\w])',
    'gi'
  );

  function pad2(n) {
    n = String(n);
    return n.length >= 2 ? n : '0' + n;
  }

  function glueTz(tz) {
    if (!tz) return '';
    const t = tz.replace(/\s+/g, '');
    if (/^(?:Z|[+-]\d{2}:?\d{2})$/i.test(t)) return t.toUpperCase();
    return ' ' + t.toUpperCase();
  }

  function formatClock(h, mi, se, ap) {
    h = +h;
    mi = +mi;
    if (h < 0 || mi > 59) return null;
    if (se != null && se !== '' && +se > 59) return null;
    if (ap) {
      const a = String(ap).toUpperCase();
      if (h < 1 || h > 12) return null;
      if (a === 'AM') h = h === 12 ? 0 : h;
      else if (a === 'PM') h = h === 12 ? 12 : h + 12;
      else return null;
    } else if (h > 23) return null;
    let out = pad2(h) + ':' + pad2(mi);
    if (se != null && se !== '') out += ':' + pad2(+se);
    return out;
  }

  function formatIso(s) {
    const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d{1,3})?(Z|[+-]\d{2}:?\d{2})?)?$/);
    if (!m) return null;
    const month = +m[2];
    const day = +m[3];
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    let out = m[1] + '-' + pad2(month) + '-' + pad2(day);
    if (m[4] != null) {
      const clock = formatClock(m[4], m[5], m[6] || '', '');
      if (!clock) return null;
      out += ' ' + clock;
      if (m[7]) out += glueTz(m[7]);
    }
    return out;
  }

  function formatTimeOnly(s) {
    const tm = String(s).match(new RegExp('^(\\d{1,2}):(\\d{2})(?::(\\d{2}))?(?:\\.\\d{1,3})?(?:\\s*([AaPp][Mm]))?(?:\\s+(' + TZ_SRC + '))?$', 'i'));
    if (!tm) return null;
    const clock = formatClock(tm[1], tm[2], tm[3] || '', tm[4] || '');
    if (!clock) return null;
    return clock + (tm[5] ? glueTz(tm[5]) : '');
  }

  function formatAbsSpan(s) {
    const iso = formatIso(s);
    if (iso) return iso;
    let rest = String(s).replace(/^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tues|thurs|thur|mon|tue|wed|thu|fri|sat|sun)\.?,?\s+/i, '');
    let dm = rest.match(new RegExp('^(' + MONTH_SRC + ')\\.?\\s+(\\d{1,2})' + ORD_SRC + '(?:,\\s*|\\s+)(\\d{4})', 'i'));
    let year = '';
    let month = 0;
    let day = 0;
    if (dm) {
      month = MONTH_NUM[dm[1].toLowerCase()] || 0;
      day = +dm[2];
      year = dm[3];
      rest = rest.slice(dm[0].length);
    } else if ((dm = rest.match(new RegExp('^(' + MONTH_SRC + ')\\.?\\s+(\\d{1,2})' + ORD_SRC, 'i')))) {
      month = MONTH_NUM[dm[1].toLowerCase()] || 0;
      day = +dm[2];
      rest = rest.slice(dm[0].length);
    } else if ((dm = rest.match(new RegExp('^(\\d{1,2})' + ORD_SRC + '\\s+(' + MONTH_SRC + ')\\.?\\s*,?\\s+(\\d{4})', 'i')))) {
      day = +dm[1];
      month = MONTH_NUM[dm[2].toLowerCase()] || 0;
      year = dm[3];
      rest = rest.slice(dm[0].length);
    } else if ((dm = rest.match(new RegExp('^(\\d{1,2})' + ORD_SRC + '\\s+(' + MONTH_SRC + ')\\.?', 'i')))) {
      day = +dm[1];
      month = MONTH_NUM[dm[2].toLowerCase()] || 0;
      rest = rest.slice(dm[0].length);
    } else {
      return formatTimeOnly(s);
    }
    if (!month || day < 1 || day > 31) return null;
    if (year && !/^\d{4}$/.test(year)) return null;
    let out = year ? year + '-' + pad2(month) + '-' + pad2(day) : month + '月' + day + '日';
    if (!rest) return out;
    const tm = rest.match(new RegExp('^(?:\\s+at)?\\s+(\\d{1,2}):(\\d{2})(?::(\\d{2}))?(?:\\.\\d{1,3})?(?:\\s*([AaPp][Mm]))?(?:\\s+(' + TZ_SRC + '))?$', 'i'));
    if (!tm) return null;
    const clock = formatClock(tm[1], tm[2], tm[3] || '', tm[4] || '');
    if (!clock) return null;
    return out + ' ' + clock + (tm[5] ? glueTz(tm[5]) : '');
  }

  function formatAbsDates(s) {
    ABS_DATE_RE.lastIndex = 0;
    return String(s).replace(ABS_DATE_RE, function (span) {
      const next = formatAbsSpan(span);
      return next == null ? span : next;
    });
  }

  function fullyDateText(s) {
    const n = norm(s);
    if (!n) return false;
    ABS_DATE_RE.lastIndex = 0;
    let saw = false;
    const rest = n.replace(ABS_DATE_RE, function (span) {
      if (formatAbsSpan(span) == null) return span;
      saw = true;
      return ' ';
    });
    return saw && !/[A-Za-z]/.test(rest);
  }

  const MACHINE_RE = /[0-9a-f]{16,}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
  function shouldCollect(s) {
    if (s.length < 2 || s.length > 500) return false;
    if (hasZh(s)) return false;
    if (fullyDateText(s)) return false;
    if (/\d$/.test(s)) {
      ABS_DATE_RE.lastIndex = 0;
      const rest = s.replace(ABS_DATE_RE, function (span) {
        return formatAbsSpan(span) == null ? span : ' ';
      });
      if (/\d$/.test(rest.trim()) || !/[A-Za-z]/.test(rest)) return false;
    }
    if (MACHINE_RE.test(s)) return false;
    if (/^https?:\/\//i.test(s)) return false;
    if (s.replace(/[^A-Za-z]/g, '').length < 2) return false;
    if (/^[\w./~@:+-]*\/[\w./~@:+-]*$/.test(s)) return false;
    if (/^\w+(_\w+)+$/.test(s)) return false;
    if (/^\d[\d.,]*\s?(b|kb|mb|gb|tb|kib|mib|gib|tib)$/i.test(s)) return false;
    return true;
  }

  function isHiddenEl(el) {
    if (el.hidden) return true;
    if (typeof el.checkVisibility === 'function') {
      try { return !el.checkVisibility({ checkVisibilityCSS: true }); } catch (eIgn) { }
    }
    try {
      for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
        const cs = window.getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return true;
      }
    } catch (eCs) {  }
    return false;
  }

  function mergePendingOrigin(key, attrName, fromText) {
    const cur = PENDING.get(key);
    const attrs = pendingAttrList(cur);
    let text = pendingFromText(cur);
    let changed = false;
    if (cur && typeof cur !== 'object') {
      text = true;
      changed = true;
    }
    if (fromText && !text) { text = true; changed = true; }
    if (attrName && attrs.indexOf(attrName) === -1) { attrs.push(attrName); changed = true; }
    if (!changed) return;
    PENDING.set(key, packPending(pendingTime(cur) || Date.now(), attrs, text));
    scheduleSavePending();
  }

  function collectPending(raw, el, attrName) {
    if (!collectOn) return;
    const key = norm(raw);
    if (!key || USER_DICT.has(key) || isIgnoredKey(key) || !shouldCollect(key)) return;
    if (el && el.nodeType === 1 && isHiddenEl(el)) return;
    if (PENDING.has(key)) {
      mergePendingOrigin(key, attrName || '', !attrName);
      return;
    }
    PENDING.set(key, packPending(Date.now(), attrName ? [attrName] : [], !attrName));
    if (PENDING.size > PENDING_MAX) {
      let excess = PENDING.size - PENDING_MAX;
      for (const k of PENDING.keys()) { if (excess <= 0) break; PENDING.delete(k); excess--; }
    }
    updateBadge();
    scheduleSavePending();
  }

  function pruneDisabledPending() {
    let changed = false;
    const drop = [];
    PENDING.forEach(function (v, k) {
      if (!v || typeof v !== 'object') return;
      const attrs = pendingAttrList(v);
      const next = [];
      for (let i = 0; i < attrs.length; i++) if (attrEnabled(attrs[i])) next.push(attrs[i]);
      const fromText = pendingFromText(v);
      if (!next.length && !fromText) { drop.push(k); return; }
      if (next.length !== attrs.length) {
        PENDING.set(k, packPending(pendingTime(v), next, fromText));
        changed = true;
      }
    });
    for (let i = 0; i < drop.length; i++) { PENDING.delete(drop[i]); changed = true; }
    if (changed) savePendingNow();
  }

  function addUserTranslation(en, zh, nosave) {
    const k = norm(String(en == null ? '' : en));
    const v = String(zh == null ? '' : zh).trim();
    if (!k || !v || k === v || !/[A-Za-z]/.test(k) || k.length > 500 || v.length > 500) return false;
    USER_DICT.delete(k);
    USER_DICT.set(k, v);
    rebuildWild();
    PENDING.delete(k);
    if (WILD_LIST.length) {
      const victims = [];
      PENDING.forEach(function (v, pk) { if (wildMatchUser(pk) != null) victims.push(pk); });
      for (let i = 0; i < victims.length; i++) PENDING.delete(victims[i]);
    }
    CACHE.clear();
    if (!nosave) { saveUserDict(); savePendingNow(); }
    return true;
  }

  function removeUserTranslation(en) {
    const k = norm(String(en == null ? '' : en));
    if (!USER_DICT.delete(k)) return false;
    rebuildWild();
    CACHE.clear();
    saveUserDict();
    return true;
  }

  function saveIgnore() { const o = {}; IGNORED.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_IGNORE, o); }

  function ignoreKeys(keys) {
    let n = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = norm(String(keys[i] == null ? '' : keys[i]));
      if (!k) continue;
      PENDING.delete(k);
      if (!IGNORED.has(k)) { IGNORED.set(k, Date.now()); n++; }
    }
    if (IGNORED.size > IGNORE_MAX) {
      let excess = IGNORED.size - IGNORE_MAX;
      for (const k of IGNORED.keys()) { if (excess <= 0) break; IGNORED.delete(k); excess--; }
    }
    rebuildWild();
    purgePendingByWildIgn();
    if (n) saveIgnore();
    savePendingNow();
    return n;
  }

  function addIgnorePattern(pat) {
    const k = norm(String(pat == null ? '' : pat));
    if (!k || k.length > 500) return false;
    IGNORED.set(k, Date.now());
    rebuildWild();
    purgePendingByWildIgn();
    saveIgnore();
    savePendingNow();
    return true;
  }

  function removeIgnorePattern(pat) {
    const k = norm(String(pat == null ? '' : pat));
    if (!IGNORED.delete(k)) return false;
    rebuildWild();
    saveIgnore();
    return true;
  }

  const STORE_XPATH = '__webZhXPath__';
  const XPATH_MAX = 200;
  const XPATH_IGN = new Map();
  const XPATH_LIST = [];
  const XPATH_HITS = new Set();
  let XPATH_BUILTIN = [];
  const XPATH_BUILTIN_TIP = '内置规则：从组件名锚定表格列，外层 div 序号变化不影响命中；随脚本分发、不依赖本地存储；"清空 XPath"不会清除内置规则';
  let XPATH_DIRTY = true;
  let XPATH_TS = 0;

  function saveXPath() { const o = {}; XPATH_IGN.forEach(function (v, k) { o[k] = v; }); lsSet(STORE_XPATH, o); }

  function normXpathExpr(expr) {
    return String(expr).replace(/([a-zA-Z][a-zA-Z0-9_-]*|\*)\[\*\]/g, '$1');
  }

  function normBuiltinXpath(expr) {
    const s = normXpathExpr(String(expr == null ? '' : expr).replace(/\/tr\[\d+\]\//g, '/tr[*]/'));
    const anchorRe = /\/(docker-container-inspect-view|environment-registries-view|docker-stacks-datatable|host-details-panel|engine-details-panel|images-list-view|networks-list-view|containers-view|registries-view|rd-widget-body)(?=\/|\[|$)/;
    const am = s.match(anchorRe);
    if (!am) return s;
    const rest = s.slice(am.index + am[0].length);
    const tm = rest.match(/\/table\/tbody\/tr\/td\[\d+\](?:\/(?:a|span))?/);
    if (tm) return am[1] + tm[0];
    if (rest.indexOf('/form') !== -1 && /\/span(?:\[\d+\])?/.test(rest)) return am[1] + '/form/span';
    const sm = rest.match(/\/section\/div\[\d+\]/);
    if (sm) return am[1] + sm[0];
    return am[1] + rest;
  }

  function rebuildXpathList() {
    XPATH_LIST.length = 0;
    XPATH_IGN.forEach(function (v, k) {
      const ex = normXpathExpr(k);
      try { document.createExpression(ex, null); XPATH_LIST.push(ex); } catch (e) {  }
    });
    for (let i = 0; i < XPATH_BUILTIN.length; i++) {
      try { document.createExpression(XPATH_BUILTIN[i], null); XPATH_LIST.push(XPATH_BUILTIN[i]); } catch (e) {  }
    }
    XPATH_HITS.clear();
    XPATH_DIRTY = true;
    XPATH_TS = 0;
  }

  function evalXpathHits() {
    XPATH_DIRTY = false;
    XPATH_TS = Date.now();
    XPATH_HITS.clear();
    if (!XPATH_LIST.length) return;
    for (let i = 0; i < XPATH_LIST.length; i++) {
      try {
        const r = document.evaluate(XPATH_LIST[i], document, null, 7, null);
        for (let j = 0; j < r.snapshotLength; j++) {
          const el = r.snapshotItem(j);
          if (el && el.nodeType === 1) XPATH_HITS.add(el);
        }
      } catch (e) {  }
    }
    if (purgePendingUnderHits()) savePendingNow();
  }

  function xpathFresh() {
    if (!XPATH_LIST.length) return;
    const now = Date.now();
    if (XPATH_DIRTY ? (now - XPATH_TS >= 250) : (now - XPATH_TS >= 1500)) evalXpathHits();
  }

  function xpathSkipped(el) {
    if (!XPATH_LIST.length || !el) return false;
    xpathFresh();
    for (let e = el; e; e = e.parentElement) if (XPATH_HITS.has(e)) return true;
    return false;
  }

  function purgePendingUnderHits() {
    if (!XPATH_HITS.size || !PENDING.size) return 0;
    const victims = new Set();
    XPATH_HITS.forEach(function (el) {
      try {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
        while (w.nextNode()) {
          const t = norm(w.currentNode.nodeValue || '');
          if (t && PENDING.has(t)) victims.add(t);
        }
      } catch (e) {  }
    });
    let n = 0;
    victims.forEach(function (t) { PENDING.delete(t); n++; });
    return n;
  }

  function countXpathHits(expr) {
    try { return document.evaluate(normXpathExpr(expr), document, null, 7, null).snapshotLength; } catch (e) { return -1; }
  }

  function addXPathIgnore(path) {
    const k = String(path == null ? '' : path).trim();
    if (!k || k.length > 500 || !/^[(\//]/.test(k)) return false;
    try { document.createExpression(normXpathExpr(k), null); } catch (e) { return false; }
    XPATH_IGN.set(k, Date.now());
    if (XPATH_IGN.size > XPATH_MAX) {
      let excess = XPATH_IGN.size - XPATH_MAX;
      for (const dk of XPATH_IGN.keys()) { if (excess <= 0) break; XPATH_IGN.delete(dk); excess--; }
    }
    rebuildXpathList();
    evalXpathHits();
    purgePendingUnderHits();
    saveXPath();
    savePendingNow();
    translateAll();
    return true;
  }

  function removeXPathIgnore(path) {
    const k = String(path == null ? '' : path).trim();
    if (!XPATH_IGN.delete(k)) return false;
    rebuildXpathList();
    saveXPath();
    translateAll();
    return true;
  }

  function clearXPathIgnores() {
    const n = XPATH_IGN.size;
    if (!n) return 0;
    XPATH_IGN.clear();
    rebuildXpathList();
    evalXpathHits();
    saveXPath();
    savePendingNow();
    translateAll();
    return n;
  }

  function buildXpath(el) {
    if (!(el && el.nodeType === 1)) return '';
    const segs = [];
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      let before = 0, after = 0;
      for (let s = e.previousElementSibling; s; s = s.previousElementSibling) if (s.tagName === e.tagName) before++;
      for (let s = e.nextElementSibling; s; s = s.nextElementSibling) if (s.tagName === e.tagName) after++;
      const tag = e.tagName.toLowerCase();
      segs.unshift((e === document.documentElement || tag === 'body' || (!before && !after)) ? tag : tag + '[' + (before + 1) + ']');
    }
    return '/' + segs.join('/');
  }

  function attrEnglish(el, name) {
    const rec = el.__ptzAttr && el.__ptzAttr[name];
    if (rec && rec.en != null) return norm(rec.en);
    const v = el.getAttribute(name);
    return v ? norm(v) : '';
  }
  function elementHasAttrText(el, text) {
    const names = enabledAttrs();
    for (let i = 0; i < names.length; i++) {
      if (el.hasAttribute(names[i]) || (el.__ptzAttr && el.__ptzAttr[names[i]])) {
        if (attrEnglish(el, names[i]) === text) return true;
      }
    }
    return false;
  }
  function findTextElement(text) {
    const t = norm(String(text == null ? '' : text));
    if (!t || !document.body) return null;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.closest && n.closest('.ptz-ui')) return NodeFilter.FILTER_REJECT;
        if (elementHasAttrText(n, t)) return NodeFilter.FILTER_ACCEPT;
        for (let i = 0; i < n.childNodes.length; i++) {
          const c = n.childNodes[i];
          if (c.nodeType === 3 && norm(c.nodeValue || '') === t) return NodeFilter.FILTER_ACCEPT;
          if (c.nodeType === 3 && c.__ptzEn != null && norm(c.__ptzEn) === t) return NodeFilter.FILTER_ACCEPT;
        }
        return n.childNodes.length ? NodeFilter.FILTER_SKIP : NodeFilter.FILTER_REJECT;
      }
    });
    return walker.nextNode();
  }

  function xpathForText(text) {
    const n = findTextElement(text);
    return n ? buildXpath(n) : '';
  }

  function isElVisible(el) {
    if (typeof el.checkVisibility === 'function') {
      try { return el.checkVisibility(); } catch (eIgn) {  }
    }
    if (el.getClientRects) return el.getClientRects().length > 0;
    return true;
  }

  function scrollToElCenter(el) {
    if (typeof el.scrollIntoView !== 'function') return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }); }
    catch (e) { try { el.scrollIntoView(); } catch (e2) {  } }
  }

  function flashHighlightEl(el) {
    const prev = el.__ptzHlPrev != null ? el.__ptzHlPrev : el.style.boxShadow;
    el.__ptzHlPrev = prev;
    if (el.__ptzHlTimer) clearTimeout(el.__ptzHlTimer);
    el.style.boxShadow = '0 0 0 3px #f5a623, 0 0 16px 5px rgba(245,166,35,.55)';
    el.__ptzHlTimer = setTimeout(function () {
      el.style.boxShadow = el.__ptzHlPrev;
      delete el.__ptzHlPrev;
      el.__ptzHlTimer = 0;
    }, 2000);
  }

  function highlightTextOnPage(text) {
    const el = findTextElement(text);
    if (!el) { setHint('未能在当前页面找到该文本（元素可能已卸载或已被页面重绘替换）'); return false; }
    if (!isElVisible(el)) { setHint('已找到元素但它当前不可见（隐藏区域），无法高亮'); return false; }
    scrollToElCenter(el);
    flashHighlightEl(el);
    setHint('已定位文本所在元素，高亮显示 2 秒');
    return true;
  }

  function highlightXpathOnPage(expr) {
    const ex = normXpathExpr(String(expr == null ? '' : expr));
    let hits = -1;
    const els = [];
    try {
      const r = document.evaluate(ex, document, null, 7, null);
      hits = r.snapshotLength;
      for (let j = 0; j < hits; j++) {
        const n = r.snapshotItem(j);
        if (n && n.nodeType === 1 && !(n.closest && n.closest('.ptz-ui'))) els.push(n);
      }
    } catch (e) { hits = -1; }
    if (!els.length) {
      setHint(hits === 0 ? '该 XPath 当前未命中任何元素（路径与页面结构不一致，或元素尚未渲染）'
        : hits > 0 ? '未能定位：命中的节点不是元素或位于脚本面板内'
        : 'XPath 求值失败：表达式无效或页面环境异常');
      return false;
    }
    const visible = [];
    for (let i = 0; i < els.length; i++) if (isElVisible(els[i])) visible.push(els[i]);
    if (!visible.length) { setHint('已命中 ' + els.length + ' 个元素，但当前都不可见（隐藏区域），无法高亮'); return false; }
    scrollToElCenter(visible[0]);
    for (let i = 0; i < visible.length; i++) flashHighlightEl(visible[i]);
    const hidden = els.length - visible.length;
    setHint('已定位 ' + visible.length + ' 个元素' + (hidden ? '，另有 ' + hidden + ' 个当前不可见' : '') + '，高亮显示 2 秒');
    return true;
  }

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'PRE', 'CODE',
    'IFRAME', 'CANVAS', 'SVG', 'OBJECT', 'EMBED', 'KBD', 'SAMP', 'VAR', 'MATH'
  ]);
  const SKIP_SELECTOR = '.ptz-ui, .cm-editor, .CodeMirror, .monaco-editor, [contenteditable="true"], [contenteditable=""]';
  const SKIP_CLOSEST = SKIP_SELECTOR +
    ', script, style, noscript, template, pre, code, iframe, canvas, svg, kbd, samp, var, math, object, embed';
  function isSkippedNode(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    if (el.closest(SKIP_CLOSEST)) return true;
    return xpathSkipped(el);
  }
  const YAML_SHAPE_RE = /^[a-z0-9_.-]+:(\s|$)/;
  const YAML_LIST_RE = /^-\s+\S/;

  function translateAttr(el, name) {
    if (!siteOn || !zhOn) return;
    if (!attrEnabled(name)) return;
    const v = el.getAttribute(name);
    if (!v || v.length > 500) return;
    if (!/[A-Za-z]/.test(v) && !/\d{1,2}:\d{2}/.test(v)) return;
    if (!el.__ptzAttr) el.__ptzAttr = {};
    if (el.__ptzAttr[name] && el.__ptzAttr[name].zh === v) return;
    const known = attrEnabled(name);
    const ignored = isIgnoredKey(norm(v));
    const t = lookup(v);
    const body = (!known || ignored) ? t : formatAbsDates(t || v);
    if (!t && !ignored && !(known && fullyDateText(v))) collectPending(v, el, name);
    if (!body || body === v) return;
    el.__ptzAttr[name] = { en: v, zh: body };
    el.setAttribute(name, body);
  }

  function applyText(node, raw, body) {
    const lead = raw.slice(0, raw.length - raw.trimStart().length);
    const trail = raw.slice(raw.trimEnd().length);
    const next = lead + body + trail;
    if (next === raw) return;
    node.__ptzEn = raw;
    node.__ptzZh = next;
    node.nodeValue = next;
  }

  function translateText(node) {
    if (!siteOn || !zhOn) return;
    if (node.parentElement && node.parentElement.tagName === 'TEXTAREA') return;
    const raw = node.nodeValue;
    if (!raw || raw === node.__ptzZh) return;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 500) return;
    if (!/[A-Za-z]/.test(trimmed) && !/\d{1,2}:\d{2}/.test(trimmed)) return;
    if (YAML_SHAPE_RE.test(trimmed) || YAML_LIST_RE.test(trimmed)) return;
    const ignored = isIgnoredKey(norm(raw));
    const t = lookup(raw);
    const body = ignored ? t : formatAbsDates(t || trimmed);
    if (!t && !ignored && !fullyDateText(trimmed)) collectPending(raw, node.parentElement);
    if (!body || body === trimmed) return;
    applyText(node, raw, body);
  }

  function restoreEnglish(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (node.nodeType === 1 && node.closest && node.closest('.ptz-ui')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n = walker.root;
    do {
      if (n.nodeType === 3) {
        if (n.__ptzEn != null) n.nodeValue = n.__ptzEn;
      } else if (n.nodeType === 1 && n.__ptzAttr) {
        restoreAttrEnglish(n, null);
      }
    } while ((n = walker.nextNode()));
  }

  function translateSubtree(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!isSkippedNode(root)) translateText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.closest(SKIP_CLOSEST) || xpathSkipped(root)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === 3) {
          if (node.parentElement && node.parentElement.tagName === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
        if (SKIP_TAGS.has(node.tagName)) return NodeFilter.FILTER_REJECT;
        if (node.matches(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
        if (XPATH_LIST.length && XPATH_HITS.has(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n = walker.root;
    do {
      if (n.nodeType === 3) translateText(n);
      else {
        const attrs = enabledAttrs();
        for (let i = 0; i < attrs.length; i++) if (n.hasAttribute(attrs[i])) translateAttr(n, attrs[i]);
      }
    } while ((n = walker.nextNode()));
  }

  let scanning = false;
  function scanMutations(mutations) {
    if (scanning) return;
    if (XPATH_LIST.length) {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type !== 'childList') continue;
        let structural = false;
        for (let j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) { structural = true; break; }
        if (!structural) {
          for (let j = 0; j < m.removedNodes.length; j++) if (m.removedNodes[j].nodeType === 1) { structural = true; break; }
        }
        if (structural) { evalXpathHits(); break; }
      }
    }
    scanning = true;
    try {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'characterData') {
          if (!isSkippedNode(m.target)) translateText(m.target);
          continue;
        }
        if (m.type === 'attributes') {
          if (m.target.nodeType === 1 && m.attributeName && !isSkippedNode(m.target))
            translateAttr(m.target, m.attributeName);
          continue;
        }
        const added = m.addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n.nodeType === 3) { if (!isSkippedNode(n)) translateText(n); }
          else if (n.nodeType === 1) translateSubtree(n);
        }
      }
    } finally {
      scanning = false;
    }
  }

  const observer = new MutationObserver(scanMutations);
  let observed = false;

  function restoreAttrEnglish(el, onlyDisabled) {
    if (!el || !el.__ptzAttr) return;
    const names = Object.keys(el.__ptzAttr);
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      if (onlyDisabled && attrEnabled(name)) continue;
      const rec = el.__ptzAttr[name];
      if (rec && rec.en != null) el.setAttribute(name, rec.en);
      if (onlyDisabled) delete el.__ptzAttr[name];
    }
  }
  function restoreDisabledAttrs(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (node) {
        if (node.closest && node.closest('.ptz-ui')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n = walker.currentNode;
    if (n && n.nodeType === 1) restoreAttrEnglish(n, true);
    while ((n = walker.nextNode())) restoreAttrEnglish(n, true);
  }
  function observe() {
    if (observed) return;
    observed = true;
    const opt = {
      childList: true,
      subtree: true,
      characterData: true
    };
    const attrs = enabledAttrs();
    if (attrs.length) {
      opt.attributes = true;
      opt.attributeFilter = attrs;
    }
    observer.observe(document.documentElement || document, opt);
  }
  function reobserve() {
    observer.disconnect();
    observed = false;
    observe();
  }
  function applyAttrRuntime() {
    restoreDisabledAttrs(document.documentElement);
    pruneDisabledPending();
    reobserve();
    if (zhOn) translateAll();
  }

  function translateAll() {
    if (!siteOn || !zhOn) return;
    if (XPATH_LIST.length) { XPATH_DIRTY = true; XPATH_TS = 0; }
    try { translateSubtree(document.documentElement); } catch (e) {  }
  }

  function boot() {
    if (!siteOn) return;
    if (!document.documentElement) {
      document.addEventListener('readystatechange', function onRsc() {
        if (!document.documentElement) return;
        document.removeEventListener('readystatechange', onRsc);
        observe();
        if (document.readyState !== 'loading') translateAll();
        else document.addEventListener('DOMContentLoaded', translateAll, { once: true });
      });
      return;
    }
    observe();
    if (document.readyState !== 'loading') translateAll();
    else document.addEventListener('DOMContentLoaded', translateAll, { once: true });
  }

  let panelEl = null, fabEl = null, fabIcoEl = null, badgeEl = null, fileInput = null;
  let listScrollEl = null;
  let searchInputEl = null, searchWrapEl = null, footEl = null, settingsEl = null, packSelectEl = null, packFaceEl = null, packMenuEl = null, packSelectWrap = null, cntPendingEl = null, cntUserEl = null, cntBuiltinEl = null, cntIgnoreEl = null;
  let btnSearchIgnore = null;
  let addRowUserEl = null, addRowIgnoreEl = null, addEnInputEl = null, addZhInputEl = null, addPatInputEl = null;
  let btnClearPendingEl = null, btnIgnoreAllEl = null, btnClearIgnoreEl = null, btnClearDictEl = null;
  let btnClearXpathEl = null;
  let btnAiTranslateEl = null, btnAiSaveEl = null, aiConfigRowEl = null;
  let btnCollectEl = null;
  let btnFabEl = null;
  let btnZhEl = null;
  let activeTab = 'pending';
  let hintTimer = 0;
  let fabVisible = false;
  let siteOn = false;
  let featuresStarted = false;
  let menuApi = null, menuIdOpen = null, menuIdJoin = null, menuIdFab = null, menuIdCollect = null, menuIdZh = null;
  let builtinShown = 200, lastQuery = null;
  const TAB_BTNS = {};

  const UI_CSS = [
    '#ptz-fab{position:fixed;right:22px;bottom:22px;width:46px!important;height:46px!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;border-radius:50%;',
    'background:linear-gradient(135deg,#2f7ce1,#245bb3);color:#fff;font-size:20px;font-weight:700;',
    'display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:2147483600;float:none!important;',
    'box-shadow:0 4px 14px rgba(0,0,0,.35);user-select:none;font-family:Segoe UI,Microsoft YaHei,sans-serif;}',
    '#ptz-fab:hover{transform:scale(1.05);}',
    '#ptz-fab,#ptz-panel{pointer-events:auto!important;}',
    '#ptz-fab .ptz-fab-ico{line-height:1;pointer-events:none;}',
    '.ptz-badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;',
    'border-radius:10px;background:#e5484d;color:#fff;font-size:12px;font-weight:600;',
    'display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.4);}',
    '#ptz-panel{position:fixed;right:22px;bottom:78px;width:560px;max-width:calc(100vw - 44px);',
    'height:640px;max-height:calc(100vh - 110px);background:#171b24;color:#dfe3ea;',
    'border:1px solid #2c3342;border-radius:12px;box-shadow:0 16px 48px rgba(0,0,0,.5);',
    'display:flex;flex-direction:column;font-size:13px;line-height:1.5;overflow:hidden;z-index:2147483601;',
    'font-family:Segoe UI,Microsoft YaHei,sans-serif;}',
    '#ptz-panel[hidden]{display:none!important;}',
    '.ptz-badge[hidden]{display:none!important;}',
    '.ptz-btn[hidden]{display:none!important;}',
    '.ptz-ui[hidden]{display:none!important;}',
    '#ptz-file{display:none!important;position:absolute;left:-9999px;}',
    '#ptz-panel .ptz-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #2c3342;gap:8px;}',
    '#ptz-panel .ptz-title{flex:1 1 auto;font-size:14px;font-weight:600;white-space:nowrap;}',
    '#ptz-panel .ptz-close{flex:0 0 auto;min-width:28px!important;padding:4px 8px!important;}',
    '#ptz-panel .ptz-head-btns{flex:1 0 100%;display:flex;gap:6px;flex-wrap:wrap;align-items:center;min-width:0;}',
    '#ptz-panel .ptz-head-toggles,#ptz-panel .ptz-head-actions{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}',
    '#ptz-panel .ptz-head-actions{margin-left:auto;}',
    '#ptz-panel .ptz-toggle{min-width:64px!important;}',
    '.ptz-btn{background:#2a3342;color:#dfe3ea;border:1px solid #3a455a;border-radius:6px;padding:4px 10px;',
    'cursor:pointer;font-size:12px;white-space:nowrap;font-family:inherit;text-align:center;}',
    '.ptz-btn:hover{background:#33405a;}',
    '.ptz-btn:disabled{opacity:.55;cursor:default;}',
    '.ptz-save{background:#245bb3;border-color:#2f7ce1;}',
    '.ptz-save:hover{background:#2f7ce1;}',
    '#ptz-panel button.ptz-btn.ptz-translate{background:#1e4a3a!important;color:#c9f0dc!important;border-color:#2f7a5a!important;}',
    '#ptz-panel button.ptz-btn.ptz-translate:hover{background:#25634c!important;}',
    '#ptz-panel button.ptz-btn.ptz-danger{background:#4a2a2e!important;color:#fff!important;border-color:#8a4a50!important;}',
    '#ptz-panel button.ptz-btn.ptz-danger:hover{background:#5c3438!important;}',
    '.ptz-btn.ptz-off{color:#e8a75c;border-color:#5c4a33;}',
    '.ptz-del{color:#ff9b9b;}',
    '#ptz-panel .ptz-tabs{display:flex;overflow-x:auto;border-bottom:1px solid #2c3342;}',
    '#ptz-panel .ptz-tabs button{flex:1 0 auto!important;white-space:nowrap;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;float:none!important;box-sizing:border-box!important;background:none;border:none;color:#9aa3b2;padding:9px 8px!important;cursor:pointer;font-size:13px;font-family:inherit;text-align:center;}',
    '#ptz-panel .ptz-tabs button.active{color:#fff;border-bottom:2px solid #2f7ce1;}',
    '#ptz-panel .ptz-pack{position:relative;padding:8px 14px 0;}',
    '#ptz-panel .ptz-pack[hidden]{display:none!important;}',
    '#ptz-panel .ptz-pack-btn{display:flex!important;align-items:center;justify-content:space-between;width:100%!important;height:auto!important;min-height:0!important;margin:0!important;float:none!important;box-sizing:border-box;background:#20262f;border:1px solid #333c4d;border-radius:6px;color:#e8e8e8;padding:5px 8px!important;font-size:13px;cursor:pointer;font-family:inherit;text-align:left;}',
    '#ptz-panel .ptz-pack-btn:disabled{opacity:.55;cursor:default;}',
    '#ptz-panel .ptz-pack-caret{width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:5px solid #9aa3b2;flex:0 0 auto;}',
    '#ptz-panel .ptz-pack-menu{position:absolute;left:14px;right:14px;top:100%;z-index:5;margin-top:4px;background:#171b24;border:1px solid #3a455a;border-radius:6px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,.45);}',
    '#ptz-panel .ptz-pack-menu[hidden]{display:none!important;}',
    '#ptz-panel .ptz-pack-menu button{display:block!important;width:100%!important;height:auto!important;min-height:0!important;margin:0!important;float:none!important;box-sizing:border-box;background:transparent;border:none;color:#dfe3ea;padding:7px 10px!important;font-size:13px;cursor:pointer;font-family:inherit;text-align:left;}',
    '#ptz-panel .ptz-pack-menu button:hover{background:#2a3342;}',
    '#ptz-panel .ptz-pack-menu button.ptz-on{background:#2f7ce1;color:#fff;}',
    '#ptz-panel .ptz-pack-menu button.ptz-on:hover{background:#245bb3;}',
    '#ptz-panel .ptz-search{display:flex;gap:6px;align-items:center;padding:8px 14px;border-bottom:1px solid #232936;}',
    '#ptz-panel .ptz-search[hidden],#ptz-panel .ptz-list[hidden],#ptz-panel .ptz-foot[hidden],#ptz-panel .ptz-settings[hidden]{display:none!important;}',
    '#ptz-panel .ptz-search .ptz-input{flex:1;min-width:0;box-sizing:border-box;}',
    '#ptz-panel .ptz-settings{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px 14px 14px;}',
    '#ptz-panel .ptz-set-title{color:#9aa3b2;font-size:12px;margin:4px 0 8px;}',
    '#ptz-panel .ptz-attr-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #232936;}',
    '#ptz-panel .ptz-attr-name{flex:1;min-width:0;font-family:Consolas,Menlo,monospace;font-size:12px;color:#8ab4f8;word-break:break-all;}',
    '#ptz-panel .ptz-attr-add{display:flex;gap:6px;margin:10px 0 8px;}',
    '#ptz-panel .ptz-attr-add .ptz-input{flex:1;min-width:0;}',
    '.ptz-input{flex:1;background:#20262f;border:1px solid #333c4d;border-radius:6px;color:#e8e8e8;',
    'padding:5px 8px;font-size:13px;outline:none;font-family:inherit;min-width:0;}',
    '.ptz-input:focus{border-color:#2f7ce1;}',
    '#ptz-panel .ptz-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;}',
    '.ptz-row{position:relative;padding:10px 14px;border-bottom:1px solid #232936;}',
    '.ptz-row.ptz-row-open{z-index:4;}',
    '.ptz-en{color:#8ab4f8;word-break:break-all;font-family:Consolas,Menlo,monospace;font-size:12px;margin-bottom:6px;}',
    '.ptz-more-wrap{position:relative;flex:0 0 auto;}',
    '#ptz-panel .ptz-menu{position:fixed;z-index:2147483603;display:flex;flex-direction:column;align-items:stretch;gap:2px;margin:0;padding:4px;min-width:88px;background:#171b24;border:1px solid #3a455a;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.45);}',
    '#ptz-panel .ptz-menu[hidden]{display:none!important;}',
    '#ptz-panel .ptz-menu button.ptz-btn{width:100%!important;justify-content:center;}',
    '.ptz-edit{display:flex;gap:6px;}',
    '.ptz-add{display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid #232936;background:#1c2230;}',
    '#ptz-panel .ptz-add-ignore{flex-wrap:wrap;}',
    '.ptz-xpath-warn{flex:1 0 100%;color:#e8a75c;font-size:12px;line-height:1.45;}',
    '.ptz-xpath-warn[hidden]{display:none!important;}',
    '#ptz-panel .ptz-ai{display:flex;flex-direction:column;gap:8px;align-items:stretch;padding:8px 14px;border-top:1px solid #2c3342;}',
    '#ptz-panel .ptz-ai[hidden]{display:none!important;}',
    '#ptz-panel .ptz-ai-line{display:flex!important;align-items:center;gap:8px;width:auto!important;margin:0!important;}',
    '#ptz-panel .ptz-ai-line span{flex:0 0 64px;color:#9aa3b2;font-size:12px;line-height:1.4;}',
    '#ptz-panel .ptz-ai input.ptz-input{flex:1;min-width:0;width:100%!important;}',
    '#ptz-panel .ptz-ai-actions{display:flex;justify-content:center;}',
    '#ptz-panel .ptz-foot{display:flex;gap:8px;align-items:center;padding:8px 14px;border-top:1px solid #2c3342;flex-wrap:wrap;}',
    '#ptz-panel .ptz-foot-end{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;}',
    '#ptz-hint,#ptz-ask{position:fixed;left:max(22px,calc(100vw - 582px));right:80px;top:calc(100vh - 78px + 8px);z-index:2147483601;box-sizing:border-box;',
    'display:flex;align-items:center;gap:8px;background:#171b24;color:#dfe3ea;border:1px solid #2c3342;border-radius:12px;',
    'box-shadow:0 16px 48px rgba(0,0,0,.5);padding:8px 14px;font:13px/1.5 Segoe UI,Microsoft YaHei,sans-serif;}',
    '#ptz-hint{cursor:pointer;}',
    '#ptz-ask{z-index:2147483602;}',
    '#ptz-ask .ptz-ask-msg{flex:1;min-width:0;}',
    '#ptz-ask .ptz-ask-btns{display:contents;}',
    '#ptz-ask.ptz-ask-stack{top:auto;bottom:8px;flex-direction:column;align-items:stretch;gap:8px;}',
    '#ptz-ask.ptz-ask-stack .ptz-ask-msg{flex:none;width:100%;}',
    '#ptz-ask.ptz-ask-stack .ptz-ask-btns{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;}',
    '#ptz-ask button{width:auto!important;min-width:0!important;height:auto!important;min-height:0!important;margin:0!important;padding:4px 10px!important;',
    'display:inline-flex!important;align-items:center;justify-content:center;flex:0 0 auto!important;float:none!important;box-sizing:border-box!important;',
    'background:#2a3342!important;color:#dfe3ea!important;border:1px solid #3a455a!important;border-radius:6px;font:12px/1.4 Segoe UI,Microsoft YaHei,sans-serif;cursor:pointer;white-space:nowrap;}',
    '#ptz-ask button.ptz-save{background:#245bb3!important;border-color:#2f7ce1!important;}',
    '#ptz-ask button[hidden]{display:none!important;}',
    '#ptz-hint[hidden],#ptz-ask[hidden]{display:none!important;}',
    '.ptz-empty{padding:40px 20px;text-align:center;color:#7a8394;}',
    '.ptz-more{padding:10px;text-align:center;color:#7a8394;font-size:12px;}',
    '.ptz-add[hidden]{display:none!important;}',
    '.ptz-wtag{display:inline-block;margin-left:6px;padding:0 5px;border-radius:4px;background:#24344d;color:#8ab4f8;font-size:10px;vertical-align:1px;}',
    '.ptz-wtag[title]{cursor:help;}',
    '.ptz-zh{color:#c9cfdb;flex:1;min-width:0;word-break:break-all;}',
    '#ptz-panel button.ptz-btn:not([hidden]){width:auto!important;min-width:0!important;max-width:100%;height:auto!important;min-height:0!important;margin:0!important;padding:4px 10px!important;display:inline-flex!important;align-items:center;justify-content:center;line-height:1.4!important;letter-spacing:normal!important;text-transform:none!important;float:none!important;flex:0 0 auto!important;box-sizing:border-box!important;}',
    '#ptz-panel button.ptz-btn[hidden]{display:none!important;}',
    '#ptz-panel input.ptz-input{height:30px!important;min-height:0!important;max-height:30px!important;margin:0!important;background:#20262f!important;color:#e8e8e8!important;border:1px solid #333c4d!important;border-radius:6px!important;padding:5px 8px!important;box-sizing:border-box!important;box-shadow:none!important;width:auto!important;}'
  ].join('\n');

  function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function updateBadge() {
    if (!badgeEl) return;
    badgeEl.textContent = String(PENDING.size);
    badgeEl.hidden = PENDING.size === 0;
  }

  function setHint(msg, ms) {
    const el = document.getElementById('ptz-hint');
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = 0;
    const wait = ms == null ? 4000 : ms;
    if (wait > 0) hintTimer = setTimeout(function () { el.textContent = ''; el.hidden = true; hintTimer = 0; }, wait);
  }

  let askYes = null, askAlt = null;
  function closeAsk() {
    const el = document.getElementById('ptz-ask');
    if (el) el.hidden = true;
    askYes = null;
    askAlt = null;
  }
  function askConfirm(msg, onYes, extra) {
    const el = document.getElementById('ptz-ask');
    const text = el && el.querySelector('.ptz-ask-msg');
    if (!el || !text) return;
    text.textContent = msg;
    askYes = onYes;
    askAlt = extra && extra.onAlt ? extra.onAlt : null;
    const yesBtn = el.querySelector('.ptz-ask-yes');
    const altBtn = el.querySelector('.ptz-ask-alt');
    const noBtn = el.querySelector('.ptz-ask-no');
    if (yesBtn) yesBtn.textContent = extra && extra.yesLabel ? extra.yesLabel : '确定';
    if (altBtn) {
      altBtn.hidden = !askAlt;
      altBtn.textContent = extra && extra.altLabel ? extra.altLabel : '';
    }
    if (noBtn) noBtn.textContent = extra && extra.noLabel ? extra.noLabel : '取消';
    el.classList.toggle('ptz-ask-stack', !!askAlt);
    el.hidden = false;
  }

  function makePendingRow(en) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    const enLine = h('div', 'ptz-en', en);
    const attrNames = pendingAttrList(PENDING.get(en));
    for (let ai = 0; ai < attrNames.length; ai++) enLine.appendChild(h('span', 'ptz-wtag', attrNames[ai]));
    row.appendChild(enLine);
    const edit = h('div', 'ptz-edit');
    const input = h('input', 'ptz-input', '');
    input.type = 'text';
    input.placeholder = '输入中文翻译…';
    if (AI_DRAFT.has(en)) input.value = AI_DRAFT.get(en);
    const btnSave = h('button', 'ptz-btn ptz-save', '保存');
    const btnDel = h('button', 'ptz-btn ptz-del', '忽略');
    const btnLoc = h('button', 'ptz-btn', '定位');
    btnLoc.title = '在页面中定位该文本所在元素：滚动到可视区并高亮显示 2 秒（每次点击重新查找，React 重绘后仍可用）';
    btnLoc.addEventListener('click', function () { highlightTextOnPage(en); });
    const moreWrap = h('div', 'ptz-more-wrap');
    const menu = h('div', 'ptz-menu');
    menu.hidden = true;
    function menuItem(label, tip, fn) {
      const b = h('button', 'ptz-btn', label);
      b.title = tip;
      b.addEventListener('click', fn);
      return b;
    }
    menu.appendChild(menuItem('转自定义', '把英文和已填译文填充到"自定义"输入框并切换过去（含数字可先点 N→{{n}} 转通配符）', function () {
      const zh = input.value;
      if (addEnInputEl) addEnInputEl.value = en;
      if (addZhInputEl) addZhInputEl.value = zh;
      switchTab('user');
      if (zh && addZhInputEl) addZhInputEl.focus();
      else if (addEnInputEl) addEnInputEl.focus();
      setHint(/\d/.test(en) ? '已填充到自定义：可先点 N→{{n}} 把数字转为通配符（译文数字同步转换），再点"添加"'
                            : (zh ? '已带上英文和译文，确认后点"添加"' : '已填充到自定义输入框，输入译文后点"添加"'));
    }));
    menu.appendChild(menuItem('转忽略', '把英文填充到"已忽略"输入框并切换过去（可点 N→{{n}} 后再添加）', function () {
      if (addPatInputEl) addPatInputEl.value = en;
      switchTab('ignore');
      if (addPatInputEl) addPatInputEl.focus();
      setHint('已填充到忽略输入框：可点 N→{{n}} 把数字变成 {{1}} 后再添加，命中同类文本');
    }));
    menu.appendChild(menuItem('转 XPath', '定位当前页面包含该文本的元素，生成 XPath 填入"已忽略"输入框（行序号如 tr[2] 改成 tr[*] 可忽略所有行同位置元素）', function () {
      const px = xpathForText(en);
      if (!px) { setHint('未能在当前页面定位到该文本，无法生成 XPath（元素可能已卸载）'); return; }
      if (addPatInputEl) addPatInputEl.value = px;
      switchTab('ignore');
      if (addPatInputEl) addPatInputEl.focus();
      setHint('已生成 XPath（当前命中 ' + countXpathHits(px) + ' 个元素）：可直接点"忽略"；把行序号改成 [*] 可忽略所有行');
    }));
    const btnMore = h('button', 'ptz-btn ptz-morebtn', '⋯');
    btnMore.title = '悬浮此按钮或点击展开更多操作：转自定义 / 转忽略 / 转 XPath（鼠标移出所在行自动收起）';
    function setMenuOpen(open) {
      if (open) {
        if (panelEl) {
          const openMenus = panelEl.querySelectorAll('.ptz-menu:not([hidden])');
          for (let i = 0; i < openMenus.length; i++) {
            if (openMenus[i] !== menu) {
              openMenus[i].hidden = true;
              const t = openMenus[i].parentElement.querySelector('.ptz-morebtn');
              if (t) t.textContent = '⋯';
              const otherRow = openMenus[i].closest('.ptz-row');
              if (otherRow) otherRow.classList.remove('ptz-row-open');
            }
          }
        }
        menu.hidden = false;
        const anchor = btnMore.getBoundingClientRect();
        const mh = menu.offsetHeight;
        const mw = menu.offsetWidth;
        let top = anchor.bottom + 4;
        if (top + mh > window.innerHeight - 8) top = Math.max(8, anchor.top - mh - 4);
        let left = anchor.right - mw;
        if (left < 8) left = 8;
        menu.style.top = top + 'px';
        menu.style.left = left + 'px';
        row.classList.add('ptz-row-open');
      } else {
        menu.hidden = true;
        row.classList.remove('ptz-row-open');
      }
    }
    btnMore.addEventListener('mouseenter', function () { if (menu.hidden) setMenuOpen(true); });
    btnMore.addEventListener('click', function () { setMenuOpen(menu.hidden); });
    row.addEventListener('mouseleave', function () { if (!menu.hidden) setMenuOpen(false); });
    btnSave.addEventListener('click', function () {
      if (addUserTranslation(en, input.value)) {
        translateAll();
        if (/\d/.test(en)) setHint('提示：含数字的文本可在"自定义"页签用 N→{{n}} 转为通配符，匹配同类文本');
        renderPanel();
      }
      else { input.style.borderColor = '#e5484d'; input.focus(); }
    });
    btnDel.addEventListener('click', function () {
      ignoreKeys([en]);
      setHint('已移入"已忽略"，可在已忽略页签恢复');
      renderPanel();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') btnSave.click(); });
    edit.appendChild(input);
    if (readAiConfig().key) {
      const btnTr = h('button', 'ptz-btn ptz-translate', '翻译');
      btnTr.title = '用智谱只翻译这一条，译文填入输入框，不自动保存';
      btnTr.disabled = aiBusy;
      btnTr.addEventListener('click', function () { runAiTranslateOne(en); });
      edit.appendChild(btnTr);
    }
    edit.appendChild(btnSave);
    edit.appendChild(btnDel);
    edit.appendChild(btnLoc);
    moreWrap.appendChild(btnMore);
    moreWrap.appendChild(menu);
    edit.appendChild(moreWrap);
    row.appendChild(edit);
    return row;
  }

  function makeUserRow(en, zh) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    const enLine = h('div', 'ptz-en', en);
    if (wildHas(en)) enLine.appendChild(h('span', 'ptz-wtag', '通配'));
    row.appendChild(enLine);
    const edit = h('div', 'ptz-edit');
    const input = h('input', 'ptz-input', '');
    input.type = 'text';
    input.value = zh;
    const btnSave = h('button', 'ptz-btn ptz-save', '保存');
    const btnDel = h('button', 'ptz-btn ptz-del', '删除');
    btnSave.addEventListener('click', function () {
      if (addUserTranslation(en, input.value)) { translateAll(); renderPanel(); }
      else { input.style.borderColor = '#e5484d'; input.focus(); }
    });
    btnDel.addEventListener('click', function () {
      removeUserTranslation(en);
      translateAll();
      renderPanel();
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') btnSave.click(); });
    edit.appendChild(input);
    edit.appendChild(btnSave);
    edit.appendChild(btnDel);
    row.appendChild(edit);
    return row;
  }

  function makeIgnoreRow(en, mode) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    const enLine = h('div', 'ptz-en', en);
    if (mode === 2) {
      const tag = h('span', 'ptz-wtag', 'XPath 内置');
      tag.title = XPATH_BUILTIN_TIP;
      enLine.appendChild(tag);
    } else if (mode === 1) enLine.appendChild(h('span', 'ptz-wtag', 'XPath'));
    else if (wildHas(en)) enLine.appendChild(h('span', 'ptz-wtag', '通配'));
    row.appendChild(enLine);
    const edit = h('div', 'ptz-edit');
    if (mode !== 0) {
      const btnLoc = h('button', 'ptz-btn', '定位');
      btnLoc.title = '在页面中定位该规则命中的全部元素：滚到第一个并全部高亮 2 秒（规则命中区域内的文本保持原文不翻译）';
      btnLoc.addEventListener('click', function () { highlightXpathOnPage(en); });
      edit.appendChild(btnLoc);
    }
    if (mode !== 2) {
      const btnForget = h('button', 'ptz-btn ptz-del', '彻底删除');
      btnForget.addEventListener('click', function () {
        if (mode === 1) removeXPathIgnore(en); else removeIgnorePattern(en);
        renderPanel();
      });
      if (mode === 0 && !wildHas(en)) {
        const btnRestore = h('button', 'ptz-btn ptz-save', '恢复');
        btnRestore.addEventListener('click', function () {
          removeIgnorePattern(en);
          PENDING.set(en, Date.now());
          savePendingNow();
          renderPanel();
        });
        edit.appendChild(btnRestore);
      }
      edit.appendChild(btnForget);
    }
    row.appendChild(edit);
    return row;
  }

  function makeAddRowCustom() {
    const add = h('div', 'ptz-add');
    const enInput = h('input', 'ptz-input', '');
    enInput.type = 'text';
    enInput.placeholder = '英文原文（模糊只用 {{1}}、{{2}}）';
    const zhInput = h('input', 'ptz-input', '');
    zhInput.type = 'text';
    zhInput.placeholder = '中文译文';
    const btnWild = h('button', 'ptz-btn', 'N→{{n}}');
    btnWild.title = '把英文中的数字/日期从左到右变成 {{1}}、{{2}}；译文同步编号。两边相同的单词确认后，按英文从左到右和数字一起重新编号';
    btnWild.addEventListener('click', function () {
      enInput.value = autoWild(enInput.value);
      if (zhInput.value) zhInput.value = autoWild(zhInput.value);
      if (!zhInput.value) return;
      const words = sharedWildWords(enInput.value, zhInput.value);
      if (!words.length) return;
      askConfirm('英文和译文里都有这些词：' + words.join('、') + '。要转成 {{n}} 吗？', function () {
        const next = renumberWild(enInput.value, zhInput.value, words);
        enInput.value = next.en;
        zhInput.value = next.zh;
      });
    });
    const btnAdd = h('button', 'ptz-btn ptz-save', '添加');
    function submit() {
      if (addUserTranslation(enInput.value, zhInput.value)) {
        translateAll();
        enInput.value = '';
        zhInput.value = '';
        renderPanel();
        setHint('已添加自定义词条');
      } else {
        enInput.style.borderColor = '#e5484d';
        enInput.focus();
      }
    }
    btnAdd.addEventListener('click', submit);
    enInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') zhInput.focus(); });
    zhInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    add.appendChild(enInput);
    add.appendChild(zhInput);
    add.appendChild(btnWild);
    add.appendChild(btnAdd);
    addEnInputEl = enInput;
    addZhInputEl = zhInput;
    return add;
  }

  function makeAddRowIgnore() {
    const add = h('div', 'ptz-add ptz-add-ignore');
    const patInput = h('input', 'ptz-input', '');
    patInput.type = 'text';
    patInput.placeholder = '英文 / {{1}} / XPath（以 / 开头，tr[*] 匹配所有行）';
    const btnWild = h('button', 'ptz-btn', 'N→{{n}}');
    btnWild.title = '把数字/日期从左到右变成 {{1}}、{{2}}（仅对文本规则有效）';
    btnWild.addEventListener('click', function () {
      if (/^[(\//]/.test(patInput.value.trim())) { setHint('XPath 规则不需要转换通配符'); return; }
      patInput.value = autoWild(patInput.value);
    });
    const warn = h('div', 'ptz-xpath-warn', '');
    warn.hidden = true;
    function clearWarn() {
      warn.hidden = true;
      warn.textContent = '';
      patInput.style.borderColor = '';
    }
    const btnAdd = h('button', 'ptz-btn ptz-save', '忽略');
    btnAdd.addEventListener('click', function () {
      if (/^[(\//]/.test(patInput.value.trim())) {
        const raw = patInput.value.trim();
        if (addXPathIgnore(raw)) {
          const n = countXpathHits(raw);
          if (n > 0) {
            clearWarn();
            patInput.value = '';
            renderPanel();
            setHint('已添加 XPath 忽略规则：命中 ' + n + ' 个元素，区域内文本保持原文不收集（已翻译的文本待页面刷新后恢复）');
          } else {
            patInput.style.borderColor = '#e8a75c';
            warn.hidden = false;
            warn.textContent = n < 0
              ? '规则已保存，但当前无法统计命中（表达式在本页求值失败）。'
              : '规则已保存，但当前命中 0 个元素：按现在的页面结构不会忽略任何内容。请核对路径（外层 div 序号一变就会落空），或等目标区域渲染后再点该条的「定位」。';
            renderPanel();
            setHint('XPath 已保存，当前命中 0 个元素');
          }
        } else {
          patInput.style.borderColor = '#e5484d';
          warn.hidden = false;
          warn.textContent = 'XPath 语法无效，规则未保存。';
          setHint('XPath 语法无效');
          patInput.focus();
        }
      } else if (addIgnorePattern(patInput.value)) {
        clearWarn();
        patInput.value = '';
        renderPanel();
        setHint('已添加忽略规则，命中的未翻译条目已移除');
      } else {
        patInput.style.borderColor = '#e5484d';
        patInput.focus();
      }
    });
    patInput.addEventListener('input', function () { if (!warn.hidden) clearWarn(); });
    patInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') btnAdd.click(); });
    add.appendChild(patInput);
    add.appendChild(btnWild);
    add.appendChild(btnAdd);
    add.appendChild(warn);
    addPatInputEl = patInput;
    return add;
  }

  function makeBuiltRow(en, zh) {
    const row = h('div', 'ptz-row');
    row.dataset.en = en;
    const enLine = h('div', 'ptz-en', en);
    if (wildHas(en)) {
      const tag = h('span', 'ptz-wtag', '模糊');
      tag.title = '内置模糊匹配：{{1}}、{{2}} 对应各段内容，同一编号可重复，译文里可以换序';
      enLine.appendChild(tag);
    }
    row.appendChild(enLine);
    const edit = h('div', 'ptz-edit');
    const zhSpan = h('span', 'ptz-zh', zh);
    const btnCopy = h('button', 'ptz-btn', '复制');
    btnCopy.title = '复制到自定义词库（自定义优先级高于内置，可修改后保存）';
    btnCopy.addEventListener('click', function () {
      if (addUserTranslation(en, zh)) {
        translateAll();
        if (addEnInputEl) addEnInputEl.value = en;
        if (addZhInputEl) addZhInputEl.value = zh;
        switchTab('user');
        setHint('已复制到自定义词库，可修改译文后点"添加"覆盖');
      } else {
        setHint('复制失败：译文为空或与原文相同');
      }
    });
    edit.appendChild(zhSpan);
    edit.appendChild(btnCopy);
    row.appendChild(edit);
    return row;
  }

  function switchTab(name) {
    activeTab = name;
    builtinShown = 200;
    for (const k in TAB_BTNS) {
      if (Object.prototype.hasOwnProperty.call(TAB_BTNS, k)) TAB_BTNS[k].classList.toggle('active', k === name);
    }
    renderPanel();
  }

  function renderPanel() {
    if (!panelEl || panelEl.hidden) return;
    if (cntPendingEl) cntPendingEl.textContent = String(PENDING.size);
    if (cntUserEl) cntUserEl.textContent = String(USER_DICT.size);
    if (cntBuiltinEl) cntBuiltinEl.textContent = String(Object.keys(DICT).length + FUZZY.length);
    if (cntIgnoreEl) cntIgnoreEl.textContent = String(IGNORED.size + XPATH_IGN.size);
    const listEl = panelEl.querySelector('.ptz-list');
    if (!listEl) return;
    const q = (searchInputEl && searchInputEl.value ? searchInputEl.value : '').trim().toLowerCase();
    if (q !== lastQuery) { builtinShown = 200; lastQuery = q; }
    if (addRowUserEl) addRowUserEl.hidden = activeTab !== 'user';
    if (addRowIgnoreEl) addRowIgnoreEl.hidden = activeTab !== 'ignore';
    if (btnClearPendingEl) btnClearPendingEl.hidden = activeTab !== 'pending';
    if (btnIgnoreAllEl) btnIgnoreAllEl.hidden = activeTab !== 'pending';
    if (btnClearIgnoreEl) btnClearIgnoreEl.hidden = activeTab !== 'ignore';
    if (btnClearXpathEl) btnClearXpathEl.hidden = activeTab !== 'ignore' || XPATH_IGN.size === 0;
    if (btnClearDictEl) btnClearDictEl.hidden = activeTab !== 'user';
    const onSettings = activeTab === 'settings';
    const aiKey = !!readAiConfig().key;
    if (btnAiTranslateEl) btnAiTranslateEl.hidden = activeTab !== 'pending' || !aiKey;
    if (btnAiSaveEl) btnAiSaveEl.hidden = activeTab !== 'pending';
    if (packSelectWrap) packSelectWrap.hidden = activeTab !== 'builtin';
    if (packMenuEl && activeTab !== 'builtin') packMenuEl.hidden = true;
    if (searchWrapEl) searchWrapEl.hidden = onSettings;
    if (footEl) footEl.hidden = onSettings;
    if (settingsEl) settingsEl.hidden = !onSettings;
    listEl.hidden = onSettings;
    if (onSettings) {
      if (addRowUserEl) addRowUserEl.hidden = true;
      if (addRowIgnoreEl) addRowIgnoreEl.hidden = true;
      if (btnClearPendingEl) btnClearPendingEl.hidden = true;
      if (btnIgnoreAllEl) btnIgnoreAllEl.hidden = true;
      if (btnClearIgnoreEl) btnClearIgnoreEl.hidden = true;
      if (btnClearXpathEl) btnClearXpathEl.hidden = true;
      if (btnClearDictEl) btnClearDictEl.hidden = true;
      if (btnSearchIgnore) btnSearchIgnore.hidden = true;
      renderSettings();
      return;
    }
    listEl.textContent = '';
    let entries;
    if (activeTab === 'pending') {
      entries = [];
      PENDING.forEach(function (v, k) { if (!q || k.toLowerCase().indexOf(q) !== -1) entries.push([k, pendingTime(v)]); });
      entries.sort(function (a, b) { return b[1] - a[1]; });
    } else if (activeTab === 'user') {
      entries = [];
      USER_DICT.forEach(function (v, k) { if (!q || k.toLowerCase().indexOf(q) !== -1 || v.toLowerCase().indexOf(q) !== -1) entries.push([k, v]); });
      entries.reverse();
    } else if (activeTab === 'builtin') {
      entries = [];
      for (let i = 0; i < FUZZY.length; i++) {
        const k = FUZZY[i][0];
        const v = FUZZY[i][1];
        if (!q || k.toLowerCase().indexOf(q) !== -1 || v.toLowerCase().indexOf(q) !== -1) entries.push([k, v]);
      }
      for (const k in DICT) {
        if (!q || k.toLowerCase().indexOf(q) !== -1 || DICT[k].toLowerCase().indexOf(q) !== -1) entries.push([k, DICT[k]]);
      }
    } else {
      entries = [];
      IGNORED.forEach(function (ts, k) { if (!q || k.toLowerCase().indexOf(q) !== -1) entries.push([k, ts, 0]); });
      XPATH_IGN.forEach(function (ts, k) { if (!q || k.toLowerCase().indexOf(q) !== -1) entries.push([k, ts, 1]); });
      entries.sort(function (a, b) { return b[1] - a[1]; });
      if (XPATH_BUILTIN.length) {
        const userNorms = new Set();
        XPATH_IGN.forEach(function (v, k) { userNorms.add(normBuiltinXpath(k)); });
        for (let i = 0; i < XPATH_BUILTIN.length; i++) {
          const bx = XPATH_BUILTIN[i];
          if (q && bx.toLowerCase().indexOf(q) === -1) continue;
          if (!userNorms.has(normBuiltinXpath(bx))) entries.push([bx, 0, 2]);
        }
      }
    }
    if (btnSearchIgnore) {
      const show = activeTab === 'pending' && q && entries.length > 0;
      btnSearchIgnore.hidden = !show;
      if (show) btnSearchIgnore.textContent = '忽略 ' + entries.length + ' 条';
    }
    const cap = activeTab === 'builtin' ? Math.min(entries.length, builtinShown) : Math.min(entries.length, 200);
    for (let i = 0; i < cap; i++) {
      if (activeTab === 'pending') listEl.appendChild(makePendingRow(entries[i][0]));
      else if (activeTab === 'user') listEl.appendChild(makeUserRow(entries[i][0], entries[i][1]));
      else if (activeTab === 'builtin') listEl.appendChild(makeBuiltRow(entries[i][0], entries[i][1]));
      else listEl.appendChild(makeIgnoreRow(entries[i][0], entries[i][2]));
    }
    if (activeTab === 'builtin' && entries.length > cap) {
      const more = h('div', 'ptz-more');
      const btnMore = h('button', 'ptz-btn', '显示更多（还有 ' + (entries.length - cap) + ' 条）');
      btnMore.addEventListener('click', function () {
        builtinShown += 500;
        const st = listEl.scrollTop;
        renderPanel();
        listEl.scrollTop = st;
      });
      more.appendChild(btnMore);
      listEl.appendChild(more);
    }
    if (activeTab !== 'builtin' && entries.length > 200) listEl.appendChild(h('div', 'ptz-more', '仅显示前 200 条，请用搜索过滤'));
    if (!entries.length) {
      listEl.appendChild(h('div', 'ptz-empty', q ? '没有匹配的条目' :
        (activeTab === 'pending' ? (collectOn ? '当前页面暂未发现未翻译文本' : '收集已暂停：点击头部"收集 ✓"恢复收集未翻译文本') :
         activeTab === 'user' ? '还没有自定义翻译，可在上方直接输入添加' :
         activeTab === 'builtin' ? '还没有选择内置库，请在上方下拉框选择' : '没有已忽略的条目')));
    }
  }

  function openPanelFn() {
    if (!panelEl) ensureUI();
    if (!panelEl) return;
    panelEl.hidden = false;
    renderPanel();
    if (!packReady) setHint('未加载内置词库。请打开「内置」页签选择，或点「导入」');
  }

  function closePanelFn() { if (panelEl) panelEl.hidden = true; }

  function syncFabBtn() {
    if (!btnFabEl) return;
    btnFabEl.textContent = fabVisible ? '悬浮 ✓' : '悬浮 ✗';
    btnFabEl.classList.toggle('ptz-off', !fabVisible);
    btnFabEl.title = fabVisible
      ? '右下角悬浮按钮当前显示，点击隐藏（记住选择，可用脚本菜单恢复）'
      : '右下角悬浮按钮当前隐藏，点击显示（记住选择）；隐藏时可用脚本菜单"打开汉化管理"打开本面板';
  }
  function loadFabPref() {
    try { if (localStorage.getItem(STORE_FAB) === '1') fabVisible = true; } catch (e) { }
  }
  function applyFabVisibility() {
    if (!fabEl) return;
    if (!siteOn) { fabEl.style.display = 'none'; return; }
    fabEl.style.display = (fabVisible || !packReady) ? '' : 'none';
  }
  function setFabVisible(v) {
    fabVisible = !!v;
    try { localStorage.setItem(STORE_FAB, fabVisible ? '1' : '0'); } catch (e) { }
    applyFabVisibility();
    syncFabBtn();
    refreshMenu();
  }

  function syncCollectBtn() {
    if (!btnCollectEl) return;
    btnCollectEl.textContent = collectOn ? '收集 ✓' : '收集 ✗';
    btnCollectEl.classList.toggle('ptz-off', !collectOn);
    btnCollectEl.title = collectOn
      ? '正在收集词库未命中的英文文本，点击暂停收集（翻译不受影响）'
      : '收集已暂停：不再收集未翻译文本（翻译不受影响），点击恢复收集';
  }
  function setCollect(v) {
    collectOn = !!v;
    try { localStorage.setItem(STORE_COLLECT, collectOn ? '1' : '0'); } catch (e) { }
    syncCollectBtn();
    refreshMenu();
    setHint(collectOn ? '已恢复收集未翻译文本' : '已暂停收集未翻译文本（翻译不受影响）');
  }
  function syncZhBtn() {
    if (!btnZhEl) return;
    btnZhEl.textContent = zhOn ? '译文 ✓' : '译文 ✗';
    btnZhEl.classList.toggle('ptz-off', !zhOn);
    btnZhEl.title = zhOn
      ? '当前显示译文，点击切换为英文（记住选择）'
      : '当前显示英文，点击切换为译文（记住选择）';
  }
  function setShowZh(v) {
    zhOn = !!v;
    try { localStorage.setItem(STORE_ZH, zhOn ? '1' : '0'); } catch (e) { }
    if (zhOn) translateAll();
    else restoreEnglish(document.documentElement);
    syncZhBtn();
    refreshMenu();
    setHint(zhOn ? '已显示译文' : '已显示英文');
  }
  function detectMenuApi() {
    if (typeof GM_registerMenuCommand === 'function') return GM_registerMenuCommand;
    if (typeof GM !== 'undefined' && GM && typeof GM.registerMenuCommand === 'function') return GM.registerMenuCommand.bind(GM);
    return null;
  }
  function dropMenu(id) {
    if (id == null || typeof GM_unregisterMenuCommand !== 'function') return;
    try { GM_unregisterMenuCommand(id); } catch (e) { }
  }
  function refreshMenu() {
    if (!menuApi) menuApi = detectMenuApi();
    if (!menuApi) return;
    dropMenu(menuIdOpen); menuIdOpen = null;
    dropMenu(menuIdJoin); menuIdJoin = null;
    dropMenu(menuIdFab); menuIdFab = null;
    dropMenu(menuIdCollect); menuIdCollect = null;
    dropMenu(menuIdZh); menuIdZh = null;
    if (!siteOn) {
      try { menuIdJoin = menuApi('加入本站', function () { joinCurrentSite(); }); } catch (e) { menuIdJoin = null; }
      return;
    }
    try { menuIdOpen = menuApi('打开汉化管理', function () { openPanelFn(); }); } catch (e) { menuIdOpen = null; }
    try {
      menuIdFab = menuApi(fabVisible ? '悬浮按钮：✓' : '悬浮按钮：✗', function () { setFabVisible(!fabVisible); });
    } catch (e) { menuIdFab = null; }
    try {
      menuIdCollect = menuApi(collectOn ? '收集未翻译项：✓' : '收集未翻译项：✗', function () { setCollect(!collectOn); });
    } catch (e) { menuIdCollect = null; }
    try {
      menuIdZh = menuApi(zhOn ? '显示译文：✓' : '显示译文：✗', function () { setShowZh(!zhOn); });
    } catch (e) { menuIdZh = null; }
  }
  function registerMenu() {
    menuApi = detectMenuApi();
    refreshMenu();
  }

  function exportData() {
    const local = readLocalPack();
    const id = siteKey();
    const cfg = readAiConfig();
    const brief = cfg.sites && typeof cfg.sites[id] === 'string' ? cfg.sites[id] : '';
    const payload = {
      app: 'web-zh', version: VERSION, exportedAt: new Date().toISOString(),
      site: {
        key: id,
        host: location.host,
        title: document.title || '',
        brief: brief
      },
      builtin: local ? { id: local.id, title: local.title, ver: local.ver, sha: local.sha } : null,
      userDict: (function () {
        const exact = {}, fuzzy = {};
        USER_DICT.forEach(function (v, k) { if (wildHas(k)) fuzzy[k] = v; else exact[k] = v; });
        return { exact: exact, fuzzy: fuzzy };
      })(),
      pending: (function () { const o = {}; PENDING.forEach(function (v, k) { o[k] = v; }); return o; })(),
      ignored: (function () { const o = {}; IGNORED.forEach(function (v, k) { o[k] = v; }); return o; })(),
      xpaths: (function () { const o = {}; XPATH_IGN.forEach(function (v, k) { o[k] = v; }); return o; })()
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'web-zh-user-dict.json';
      a.className = 'ptz-ui';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
      setHint('已导出 web-zh-user-dict.json');
    } catch (e) { setHint('导出失败：' + e.message); }
  }

  function importData(data) {
    const pack = parsePack(data);
    if (pack) {
      const id = data && typeof data.app === 'string' ? data.app : '';
      const entry = catalogById(id);
      const ver = data && typeof data.version === 'string' ? data.version : '';
      writeLocalPack(id, entry ? entry.title : id, pack, ver, '');
      showPack(pack, ver, id);
      translateAll();
      syncPackSelect();
      return Object.keys(DICT).length;
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return 0;
    let n = 0;
    const hasWrapper = Object.prototype.hasOwnProperty.call(data, 'userDict') || Object.prototype.hasOwnProperty.call(data, 'pending');
    const ud = hasWrapper ? (data.userDict && typeof data.userDict === 'object' ? data.userDict : {}) : data;
    function takeUserMap(obj) {
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
      Object.keys(obj).forEach(function (k) {
        const v = obj[k];
        if (typeof v === 'string' && addUserTranslation(k, v, true)) n++;
      });
    }
    if (ud.exact && typeof ud.exact === 'object' && !Array.isArray(ud.exact)) {
      takeUserMap(ud.exact);
      takeUserMap(ud.fuzzy);
    } else takeUserMap(ud);
    if (data.pending && typeof data.pending === 'object' && !Array.isArray(data.pending)) {
      Object.keys(data.pending).forEach(function (k) {
        const key = norm(k);
        if (key && !USER_DICT.has(key) && !PENDING.has(key) && shouldCollect(key)) {
          const rec = readPendingValue(data.pending[k]);
          PENDING.set(key, rec == null ? Date.now() : rec);
          n++;
        }
      });
      if (PENDING.size > PENDING_MAX) {
        let excess = PENDING.size - PENDING_MAX;
        for (const k of PENDING.keys()) { if (excess <= 0) break; PENDING.delete(k); excess--; }
      }
    }
    if (data.ignored && typeof data.ignored === 'object' && !Array.isArray(data.ignored)) {
      Object.keys(data.ignored).forEach(function (k) {
        const key = norm(k);
        if (key && !IGNORED.has(key)) { IGNORED.set(key, Number(data.ignored[k]) || Date.now()); n++; }
      });
      if (IGNORED.size > IGNORE_MAX) {
        let excess = IGNORED.size - IGNORE_MAX;
        for (const k of IGNORED.keys()) { if (excess <= 0) break; IGNORED.delete(k); excess--; }
      }
      if (n) saveIgnore();
    }
    if (data.xpaths && typeof data.xpaths === 'object') {
      const arr = Array.isArray(data.xpaths) ? data.xpaths : Object.keys(data.xpaths);
      let nx = 0;
      arr.forEach(function (k) {
        const kk = String(k == null ? '' : k).trim();
        if (!kk || kk.length > 500 || !/^[(\//]/.test(kk)) return;
        try { document.createExpression(kk, null); } catch (e) { return; }
        XPATH_IGN.set(kk, Date.now()); nx++;
      });
      if (nx) {
        if (XPATH_IGN.size > XPATH_MAX) {
          let excess = XPATH_IGN.size - XPATH_MAX;
          for (const dk of XPATH_IGN.keys()) { if (excess <= 0) break; XPATH_IGN.delete(dk); excess--; }
        }
        rebuildXpathList();
        purgePendingUnderHits();
        saveXPath();
        n += nx;
      }
    }
    if (n) { CACHE.clear(); rebuildWild(); saveUserDict(); savePendingNow(); translateAll(); }
    return n;
  }

  function syncFabFace() {
    if (!fabEl || !fabIcoEl) return;
    fabIcoEl.textContent = '译';
    fabEl.title = '网页汉化 · 汉化管理';
    applyFabVisibility();
  }

  function ensureFab() {
    if (fabEl || !document.body) return;
    let style = document.getElementById('ptz-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'ptz-style';
      style.textContent = UI_CSS;
      (document.head || document.documentElement).appendChild(style);
    }
    const fab = h('div', 'ptz-ui', '');
    fabEl = fab;
    fab.id = 'ptz-fab';
    fabIcoEl = h('span', 'ptz-fab-ico', '');
    fab.appendChild(fabIcoEl);
    badgeEl = h('span', 'ptz-badge', '0');
    badgeEl.hidden = true;
    fab.appendChild(badgeEl);
    fab.addEventListener('click', function () {
      if (!siteOn) return;
      if (!panelEl || panelEl.hidden) openPanelFn();
      else closePanelFn();
    });
    document.body.appendChild(fab);
    syncFabFace();
  }

  function ensureUI() {
    if (!document.body) return;
    ensureFab();
    if (panelEl) return;

    panelEl = h('div', 'ptz-ui', '');
    panelEl.id = 'ptz-panel';
    panelEl.hidden = true;

    const head = h('div', 'ptz-head');
    head.appendChild(h('div', 'ptz-title', '汉化管理'));
    const headBtns = h('div', 'ptz-head-btns');
    const btnExport = h('button', 'ptz-btn', '导出');
    const btnImport = h('button', 'ptz-btn', '导入');
    const btnLeave = h('button', 'ptz-btn', '移出本站');
    const btnClose = h('button', 'ptz-btn ptz-close', '×');
    btnCollectEl = h('button', 'ptz-btn ptz-toggle', '');
    btnCollectEl.addEventListener('click', function () { setCollect(!collectOn); });
    syncCollectBtn();
    btnZhEl = h('button', 'ptz-btn ptz-toggle', '');
    btnZhEl.addEventListener('click', function () { setShowZh(!zhOn); });
    syncZhBtn();
    btnFabEl = h('button', 'ptz-btn ptz-toggle', '');
    btnFabEl.addEventListener('click', function () { setFabVisible(!fabVisible); });
    syncFabBtn();
    btnLeave.title = '此网站不再汉化。译文恢复英文，之后从脚本菜单「加入本站」再启用';
    btnLeave.addEventListener('click', function () {
      askConfirm('移出当前网站？页面上的译文会恢复成英文。', leaveCurrentSite);
    });
    btnExport.addEventListener('click', exportData);
    btnImport.addEventListener('click', function () { fileInput.click(); });
    btnClose.addEventListener('click', closePanelFn);
    const headToggles = h('div', 'ptz-head-toggles');
    const headActions = h('div', 'ptz-head-actions');
    headToggles.appendChild(btnZhEl);
    headToggles.appendChild(btnCollectEl);
    headToggles.appendChild(btnFabEl);
    headActions.appendChild(btnLeave);
    headActions.appendChild(btnExport);
    headActions.appendChild(btnImport);
    headBtns.appendChild(headToggles);
    headBtns.appendChild(headActions);
    head.appendChild(btnClose);
    head.appendChild(headBtns);

    const tabs = h('div', 'ptz-tabs');
    const tabPending = h('button', 'active', '');
    tabPending.dataset.tab = 'pending';
    cntPendingEl = h('span', '', '0');
    tabPending.appendChild(document.createTextNode('未翻译 ('));
    tabPending.appendChild(cntPendingEl);
    tabPending.appendChild(document.createTextNode(')'));
    const tabUser = h('button', '', '');
    tabUser.dataset.tab = 'user';
    cntUserEl = h('span', '', '0');
    tabUser.appendChild(document.createTextNode('自定义 ('));
    tabUser.appendChild(cntUserEl);
    tabUser.appendChild(document.createTextNode(')'));
    const tabBuiltin = h('button', '', '');
    tabBuiltin.dataset.tab = 'builtin';
    cntBuiltinEl = h('span', '', '0');
    tabBuiltin.appendChild(document.createTextNode('内置 ('));
    tabBuiltin.appendChild(cntBuiltinEl);
    tabBuiltin.appendChild(document.createTextNode(')'));
    const tabIgnore = h('button', '', '');
    tabIgnore.dataset.tab = 'ignore';
    cntIgnoreEl = h('span', '', '0');
    tabIgnore.appendChild(document.createTextNode('已忽略 ('));
    tabIgnore.appendChild(cntIgnoreEl);
    tabIgnore.appendChild(document.createTextNode(')'));
    tabPending.addEventListener('click', function () { switchTab('pending'); });
    tabUser.addEventListener('click', function () { switchTab('user'); });
    tabBuiltin.addEventListener('click', function () { switchTab('builtin'); });
    tabIgnore.addEventListener('click', function () { switchTab('ignore'); });
    const tabSettings = h('button', '', '设置');
    tabSettings.dataset.tab = 'settings';
    tabSettings.addEventListener('click', function () { switchTab('settings'); });
    tabs.appendChild(tabPending);
    tabs.appendChild(tabUser);
    tabs.appendChild(tabBuiltin);
    tabs.appendChild(tabIgnore);
    tabs.appendChild(tabSettings);
    TAB_BTNS.pending = tabPending;
    TAB_BTNS.user = tabUser;
    TAB_BTNS.builtin = tabBuiltin;
    TAB_BTNS.ignore = tabIgnore;
    TAB_BTNS.settings = tabSettings;

    packSelectWrap = h('div', 'ptz-pack');
    packSelectWrap.hidden = true;
    packSelectEl = h('button', 'ptz-pack-btn', '');
    packSelectEl.type = 'button';
    packSelectEl.title = '选择本站使用的内置库';
    packFaceEl = h('span', '', '未选择');
    packSelectEl.appendChild(packFaceEl);
    packSelectEl.appendChild(h('span', 'ptz-pack-caret', ''));
    packMenuEl = h('div', 'ptz-pack-menu', '');
    packMenuEl.hidden = true;
    packSelectEl.addEventListener('click', function () {
      if (packSelectEl.disabled) return;
      packMenuEl.hidden = !packMenuEl.hidden;
    });
    packSelectWrap.appendChild(packSelectEl);
    packSelectWrap.appendChild(packMenuEl);
    syncPackSelect();

    const searchWrap = h('div', 'ptz-search');
    searchWrapEl = searchWrap;
    searchInputEl = h('input', 'ptz-input', '');
    searchInputEl.type = 'text';
    searchInputEl.placeholder = '搜索过滤…';
    searchInputEl.addEventListener('input', renderPanel);
    searchWrap.appendChild(searchInputEl);
    btnSearchIgnore = h('button', 'ptz-btn', '忽略');
    btnSearchIgnore.hidden = true;
    btnSearchIgnore.title = '把全部搜索结果移入已忽略';
    btnSearchIgnore.addEventListener('click', function () {
      const qv = (searchInputEl.value || '').trim().toLowerCase();
      if (!qv) return;
      const hits = [];
      PENDING.forEach(function (ts, k) { if (k.toLowerCase().indexOf(qv) !== -1) hits.push(k); });
      if (hits.length) { ignoreKeys(hits); setHint('已忽略 ' + hits.length + ' 条搜索结果'); renderPanel(); }
    });
    searchWrap.appendChild(btnSearchIgnore);

    const foot = h('div', 'ptz-foot');
    footEl = foot;
    btnAiTranslateEl = h('button', 'ptz-btn ptz-translate', '全翻译');
    btnAiTranslateEl.title = '用智谱把未翻译条目译成中文，只填入译文框，不自动保存';
    btnAiTranslateEl.addEventListener('click', function () { runAiTranslate(); });
    btnAiSaveEl = h('button', 'ptz-btn ptz-save', '全保存');
    btnAiSaveEl.title = '把已填写译文的未翻译条目存入自定义词库，空译文不保存';
    btnAiSaveEl.addEventListener('click', function () { saveFilledPending(); });
    const footEnd = h('div', 'ptz-foot-end');
    const hint = h('div', '', '');
    hint.id = 'ptz-hint';
    hint.hidden = true;
    hint.addEventListener('click', function () { setHint(''); });
    const ask = h('div', '', '');
    ask.id = 'ptz-ask';
    ask.hidden = true;
    ask.appendChild(h('span', 'ptz-ask-msg', ''));
    const askBtns = h('div', 'ptz-ask-btns');
    const askYesBtn = h('button', 'ptz-btn ptz-save ptz-ask-yes', '确定');
    const askAltBtn = h('button', 'ptz-btn ptz-ask-alt', '');
    askAltBtn.hidden = true;
    const askNoBtn = h('button', 'ptz-btn ptz-ask-no', '取消');
    askYesBtn.addEventListener('click', function () {
      const fn = askYes;
      closeAsk();
      if (fn) fn();
    });
    askAltBtn.addEventListener('click', function () {
      const fn = askAlt;
      closeAsk();
      if (fn) fn();
    });
    askNoBtn.addEventListener('click', closeAsk);
    askBtns.appendChild(askYesBtn);
    askBtns.appendChild(askAltBtn);
    askBtns.appendChild(askNoBtn);
    ask.appendChild(askBtns);
    btnClearPendingEl = h('button', 'ptz-btn ptz-danger', '清空未翻译');
    btnClearPendingEl.title = '直接清空未翻译列表（不加入忽略，相同文本再次出现会重新收集）';
    btnClearPendingEl.addEventListener('click', function () {
      if (!PENDING.size) return;
      askConfirm('清空全部未翻译条目（' + PENDING.size + ' 条）？相同文本再次出现会重新收集。', function () {
        PENDING.clear();
        savePendingNow();
        renderPanel();
      });
    });
    btnIgnoreAllEl = h('button', 'ptz-btn', '忽略全部');
    btnIgnoreAllEl.title = '把全部未翻译条目移入已忽略，之后不再重新收集';
    btnIgnoreAllEl.addEventListener('click', function () {
      if (!PENDING.size) return;
      askConfirm('把全部未翻译条目（' + PENDING.size + ' 条）移入已忽略？', function () {
        ignoreKeys(Array.from(PENDING.keys()));
        renderPanel();
      });
    });
    btnClearIgnoreEl = h('button', 'ptz-btn ptz-danger', '清空已忽略');
    btnClearIgnoreEl.addEventListener('click', function () {
      if (!IGNORED.size) return;
      askConfirm('清空全部已忽略条目（含通配符规则）？仍在页面上的文本会重新收集。', function () {
        IGNORED.clear();
        rebuildWild();
        saveIgnore();
        renderPanel();
      });
    });
    btnClearDictEl = h('button', 'ptz-btn ptz-danger', '清空词库');
    btnClearDictEl.addEventListener('click', function () {
      if (!USER_DICT.size) return;
      askConfirm('清空全部自定义翻译？页面将恢复内置译文。', function () {
        USER_DICT.clear();
        rebuildWild();
        CACHE.clear();
        saveUserDict();
        translateAll();
        renderPanel();
      });
    });
    btnClearXpathEl = h('button', 'ptz-btn ptz-danger', '清空 XPath');
    btnClearXpathEl.title = '清空自己添加的全部 XPath 规则（文本忽略与内置 XPath 规则不受影响），命中区域恢复翻译并重新收集';
    btnClearXpathEl.addEventListener('click', function () {
      if (!XPATH_IGN.size) return;
      askConfirm('清空自己添加的全部 XPath 规则（' + XPATH_IGN.size + ' 条）？内置规则不受影响，命中区域内的文本会重新翻译并重新收集。', function () {
        const n = clearXPathIgnores();
        setHint('已清空 ' + n + ' 条 XPath 规则');
        renderPanel();
      });
    });
    foot.appendChild(btnAiTranslateEl);
    foot.appendChild(btnAiSaveEl);
    footEnd.appendChild(btnClearPendingEl);
    footEnd.appendChild(btnIgnoreAllEl);
    footEnd.appendChild(btnClearIgnoreEl);
    footEnd.appendChild(btnClearXpathEl);
    footEnd.appendChild(btnClearDictEl);
    foot.appendChild(footEnd);

    fileInput = h('input', 'ptz-ui', '');
    fileInput.id = 'ptz-file';
    fileInput.type = 'file';
    fileInput.accept = '.json,application/json';
    fileInput.setAttribute('hidden', '');
    fileInput.style.display = 'none';
    fileInput.addEventListener('change', function () {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        let data = null;
        try { data = JSON.parse(String(reader.result)); }
        catch (e) { setHint('导入失败：JSON 解析错误'); renderPanel(); return; }
        const pack = parsePack(data);
        const n = importData(data);
        setHint(pack ? ('已导入内置词库：精确 ' + Object.keys(DICT).length + ' 条，模糊 ' + FUZZY.length + ' 条') : (n > 0 ? '导入成功：' + n + ' 条' : '没有可导入的新条目'));
        renderPanel();
      };
      reader.readAsText(f);
      fileInput.value = '';
    });

    addRowUserEl = makeAddRowCustom();
    addRowIgnoreEl = makeAddRowIgnore();
    addRowUserEl.hidden = true;
    addRowIgnoreEl.hidden = true;
    panelEl.appendChild(head);
    panelEl.appendChild(tabs);
    panelEl.appendChild(packSelectWrap);
    panelEl.appendChild(searchWrap);
    panelEl.appendChild(addRowUserEl);
    panelEl.appendChild(addRowIgnoreEl);
    listScrollEl = h('div', 'ptz-list', '');
    listScrollEl.addEventListener('scroll', function () {
      const openMenus = panelEl.querySelectorAll('.ptz-menu:not([hidden])');
      for (let i = 0; i < openMenus.length; i++) {
        openMenus[i].hidden = true;
        const t = openMenus[i].parentElement && openMenus[i].parentElement.querySelector('.ptz-morebtn');
        if (t) t.textContent = '⋯';
        const otherRow = openMenus[i].closest('.ptz-row');
        if (otherRow) otherRow.classList.remove('ptz-row-open');
      }
    });
    panelEl.appendChild(listScrollEl);
    settingsEl = makeSettingsPage();
    settingsEl.hidden = true;
    panelEl.appendChild(settingsEl);
    panelEl.appendChild(foot);
    panelEl.appendChild(fileInput);

    document.body.appendChild(panelEl);
    document.body.appendChild(hint);
    document.body.appendChild(ask);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panelEl && !panelEl.hidden) closePanelFn();
    });
    document.addEventListener('mousedown', function (e) {
      if (packMenuEl && !packMenuEl.hidden && packSelectWrap && !packSelectWrap.contains(e.target)) packMenuEl.hidden = true;
      if (!panelEl || panelEl.hidden) return;
      if (!fabVisible) return;
      const t = e.target;
      if (t && (panelEl.contains(t) || (fabEl && fabEl.contains(t)) || hint.contains(t) || ask.contains(t))) return;
      closePanelFn();
    });
    document.addEventListener('wheel', function (e) {
      const list = listScrollEl;
      if (!list || !panelEl || panelEl.hidden) return;
      if (!list.contains(e.target)) return;
      const max = list.scrollHeight - list.clientHeight;
      if (max <= 0) return;
      if ((list.scrollTop <= 0 && e.deltaY < 0) || (list.scrollTop >= max && e.deltaY > 0)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      list.scrollTop += e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
    }, { capture: true, passive: false });

    updateBadge();
    renderPanel();
    applyFabVisibility();
  }

  function readDictMap(obj, dict, wildcards, forceWild) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return;
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
      const v = obj[keys[i]];
      if (typeof v !== 'string' || !v) continue;
      if (/\{\{\d+\}\}/.test(keys[i])) wildcards.push([keys[i], v]);
      else dict[keys[i]] = v;
    }
  }

  function parsePack(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data) || data.builtin !== true) return null;
    if (data.dict && typeof data.dict === 'object' && !Array.isArray(data.dict) && Array.isArray(data.xpathBuiltin) && Array.isArray(data.wildcards)) return data;
    if (!data.userDict || typeof data.userDict !== 'object' || Array.isArray(data.userDict)) return null;
    const dict = {};
    const wildcards = [];
    const ud = data.userDict;
    if (ud.exact && typeof ud.exact === 'object' && !Array.isArray(ud.exact)) {
      readDictMap(ud.exact, dict, wildcards, false);
      readDictMap(ud.fuzzy, dict, wildcards, true);
    } else readDictMap(ud, dict, wildcards, false);
    if (!Object.keys(dict).length) return null;
    return { builtin: true, dict: dict, wildcards: wildcards, xpathBuiltin: Array.isArray(data.xpaths) ? data.xpaths : [] };
  }

  function applyPack(pack) {
    const oldKeys = Object.keys(DICT);
    for (let i = 0; i < oldKeys.length; i++) delete DICT[oldKeys[i]];
    const d = pack.dict;
    const dk = Object.keys(d);
    for (let i = 0; i < dk.length; i++) {
      if (typeof d[dk[i]] === 'string') DICT[dk[i]] = d[dk[i]];
    }
    LOWER = buildLower(DICT);
    XPATH_BUILTIN = [];
    for (let i = 0; i < pack.xpathBuiltin.length; i++) {
      if (typeof pack.xpathBuiltin[i] === 'string' && pack.xpathBuiltin[i]) XPATH_BUILTIN.push(pack.xpathBuiltin[i]);
    }
    installPackWildcards(pack.wildcards);
    CACHE.clear();
    packReady = Object.keys(DICT).length > 0;
    try { rebuildXpathList(); } catch (e) { }
    try { applyFabVisibility(); } catch (e) { }
  }

  let appliedVer = '';
  let appliedId = '';
  const STORE_BUILTIN = '__webZhBuiltinPack__';
  const STORE_BUILTIN_OFF = '__webZhBuiltinOff__';
  const PACK_REPO = 'gavinliuisme/Web-I18N-zh';
  const CATALOG_FILE = 'builtin-packs.json';
  const STORE_CATALOG = 'webZhCatalog';
  const PACK_VER = '?v=' + encodeURIComponent(VERSION);
  let CATALOG = [];
  let packTicket = 0;

  function showPack(pack, ver, id) {
    applyPack(pack);
    appliedVer = ver || '';
    appliedId = id || '';
  }

  function readLocalPack() {
    const v = lsGet(STORE_BUILTIN);
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const pack = parsePack(v.pack);
    if (!pack) return null;
    return {
      id: typeof v.id === 'string' ? v.id : '',
      title: typeof v.title === 'string' ? v.title : '',
      ver: typeof v.ver === 'string' ? v.ver : '',
      sha: typeof v.sha === 'string' ? v.sha : '',
      pack: pack
    };
  }

  function writeLocalPack(id, title, pack, ver, sha) {
    lsSet(STORE_BUILTIN, {
      id: id || '',
      title: title || '',
      ver: ver || '',
      sha: sha || '',
      pack: { builtin: true, dict: pack.dict, wildcards: pack.wildcards, xpathBuiltin: pack.xpathBuiltin }
    });
  }

  function builtinOptOut() {
    try { return localStorage.getItem(STORE_BUILTIN_OFF) === '1'; } catch (e) { return false; }
  }
  function setBuiltinOptOut(on) {
    try {
      if (on) localStorage.setItem(STORE_BUILTIN_OFF, '1');
      else localStorage.removeItem(STORE_BUILTIN_OFF);
    } catch (e) { }
  }

  function parseCatalog(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.packs)) return [];
    const out = [];
    for (let i = 0; i < data.packs.length; i++) {
      const p = data.packs[i];
      if (!p || typeof p.id !== 'string' || !p.id || typeof p.file !== 'string' || !p.file) continue;
      const match = [];
      if (Array.isArray(p.match)) {
        for (let j = 0; j < p.match.length; j++) {
          if (typeof p.match[j] === 'string' && p.match[j]) match.push(p.match[j]);
        }
      }
      out.push({
        id: p.id,
        file: p.file,
        title: typeof p.title === 'string' && p.title ? p.title : p.id,
        match: match,
        hash: typeof p.hash === 'string' && /^[0-9a-f]{40}$/i.test(p.hash) ? p.hash : ''
      });
    }
    return out;
  }

  function setCatalog(list) {
    if (list && list.length) CATALOG = list;
  }

  function catalogById(id) {
    if (!id) return null;
    for (let i = 0; i < CATALOG.length; i++) if (CATALOG[i].id === id) return CATALOG[i];
    return null;
  }

  function matchCatalogEntry() {
    const key = siteKey();
    for (let i = 0; i < CATALOG.length; i++) {
      const m = CATALOG[i].match;
      for (let j = 0; j < m.length; j++) if (m[j] === key) return CATALOG[i];
    }
    return null;
  }

  function choosePack(id) {
    if (packMenuEl) packMenuEl.hidden = true;
    if (!id) { syncPackSelect(); return; }
    const entry = catalogById(id);
    if (!entry) { syncPackSelect(); return; }
    const local = readLocalPack();
    if (local && local.id === id) return;
    packSelectEl.disabled = true;
    setHint('正在加载内置库…', 0);
    refreshPackFile(entry, true, function (ok) {
      packSelectEl.disabled = false;
      syncPackSelect();
      setHint(ok ? ('已使用「' + entry.title + '」') : '内置库下载失败');
      renderPanel();
    });
  }

  function syncPackSelect() {
    if (!packMenuEl || !packFaceEl) return;
    const local = readLocalPack();
    const selected = local && local.id ? local.id : '';
    const items = [{ id: '', title: '未选择' }];
    let found = !selected;
    let face = '未选择';
    for (let i = 0; i < CATALOG.length; i++) {
      items.push({ id: CATALOG[i].id, title: CATALOG[i].title });
      if (CATALOG[i].id === selected) { found = true; face = CATALOG[i].title; }
    }
    if (selected && !found) {
      face = (local && local.title) || selected;
      items.push({ id: selected, title: face });
    }
    packFaceEl.textContent = face;
    packMenuEl.textContent = '';
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const btn = h('button', item.id === selected ? 'ptz-on' : '', item.title);
      btn.type = 'button';
      btn.addEventListener('click', function () { choosePack(item.id); });
      packMenuEl.appendChild(btn);
    }
  }

  function usePack(pack, sha, entry) {
    if (!pack || !entry) return;
    writeLocalPack(entry.id, entry.title, pack, '', sha);
    showPack(pack, '', entry.id);
    translateAll();
    syncPackSelect();
    if (panelEl && !panelEl.hidden) renderPanel();
  }

  function packUrlsFor(file, ref) {
    return [
      'https://quantil.jsdelivr.net/gh/' + PACK_REPO + '@' + ref + '/' + file,
      'https://fastly.jsdelivr.net/gh/' + PACK_REPO + '@' + ref + '/' + file,
      'https://gcore.jsdelivr.net/gh/' + PACK_REPO + '@' + ref + '/' + file,
      'https://gh-proxy.com/https://raw.githubusercontent.com/' + PACK_REPO + '/' + ref + '/' + file
    ];
  }

  function readCatalogResource() {
    try {
      if (typeof GM_getResourceText !== 'function') return null;
      const raw = GM_getResourceText('zhPackList');
      if (!raw) return null;
      return parseCatalog(JSON.parse(raw));
    } catch (e) { return null; }
  }

  function fetchUrls(urls, onOne, onDone) {
    if (typeof GM_xmlhttpRequest !== 'function' || !urls.length) { onDone(); return; }
    let pending = urls.length;
    function finish() { if (--pending === 0) onDone(); }
    for (let i = 0; i < urls.length; i++) {
      (function (idx) {
        GM_xmlhttpRequest({
          method: 'GET',
          url: urls[idx],
          timeout: 15000,
          onload: function (res) {
            let data = null;
            try {
              if (res.status === 200 && res.responseText) data = JSON.parse(res.responseText);
            } catch (e) { data = null; }
            onOne(data, idx);
            finish();
          },
          onerror: finish,
          ontimeout: finish
        });
      })(i);
    }
  }

  function logCommitReq(file, url, detail) {
    try { console.info('[网页汉化] 查询提交', file, url, detail); } catch (e) { }
  }

  function responseHeader(raw, name) {
    const lines = String(raw || '').split(/\r?\n/);
    const key = name.toLowerCase();
    for (let i = 0; i < lines.length; i++) {
      const p = lines[i].indexOf(':');
      if (p > 0 && lines[i].slice(0, p).trim().toLowerCase() === key) return lines[i].slice(p + 1).trim();
    }
    return '';
  }

  const GH_PROXY = 'https://gh-proxy.com/';

  function requestCommitSha(file, url, done) {
    if (typeof GM_xmlhttpRequest !== 'function') {
      logCommitReq(file, url, '没有 GM_xmlhttpRequest');
      done('', 0);
      return;
    }
    logCommitReq(file, url, '发出');
    GM_xmlhttpRequest({
      method: 'GET',
      url: url,
      headers: { 'Accept': 'application/vnd.github+json' },
      timeout: 15000,
      onload: function (res) {
        let sha = '';
        try {
          if (res.status === 200 && res.responseText) {
            const data = JSON.parse(res.responseText);
            if (data && data[0] && typeof data[0].sha === 'string' && /^[0-9a-f]{40}$/i.test(data[0].sha)) sha = data[0].sha;
          }
        } catch (e) { sha = ''; }
        const headers = res.responseHeaders;
        logCommitReq(file, url, {
          status: res.status,
          sha: sha,
          cacheControl: responseHeader(headers, 'cache-control'),
          age: responseHeader(headers, 'age'),
          etag: responseHeader(headers, 'etag'),
          date: responseHeader(headers, 'date'),
          rateRemaining: responseHeader(headers, 'x-ratelimit-remaining')
        });
        done(sha, res.status);
      },
      onerror: function () { logCommitReq(file, url, '失败'); done('', 0); },
      ontimeout: function () { logCommitReq(file, url, '超时'); done('', 0); }
    });
  }

  function fetchCommitSha(file, done) {
    const url = 'https://api.github.com/repos/' + PACK_REPO + '/commits?path=' + encodeURIComponent(file) + '&sha=main&per_page=1';
    requestCommitSha(file, url, function (sha, status) {
      if (sha || status !== 403) { done(sha); return; }
      requestCommitSha(file, GH_PROXY + url, function (again) { done(again); });
    });
  }

  function readStoredCatalog() {
    try {
      if (typeof GM_getValue !== 'function') return null;
      const v = GM_getValue(STORE_CATALOG, null);
      if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
      const sha = typeof v.sha === 'string' && /^[0-9a-f]{40}$/i.test(v.sha) ? v.sha.toLowerCase() : '';
      const list = parseCatalog({ packs: v.packs });
      if (!sha || !list.length) return null;
      return { sha: sha, list: list };
    } catch (e) { return null; }
  }

  function writeStoredCatalog(sha, list) {
    if (!sha || !/^[0-9a-f]{40}$/i.test(sha) || !list || !list.length) return;
    if (typeof GM_setValue !== 'function') return;
    const packs = [];
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      packs.push({ id: p.id, file: p.file, title: p.title, hash: p.hash, match: p.match });
    }
    try { GM_setValue(STORE_CATALOG, { sha: sha.toLowerCase(), packs: packs }); } catch (e) { }
  }

  function refreshCatalog(done) {
    fetchCommitSha(CATALOG_FILE, function (sha) {
      if (sha) sha = sha.toLowerCase();
      const stored = readStoredCatalog();
      if (sha && stored && stored.sha === sha) {
        setCatalog(stored.list);
        syncPackSelect();
        if (done) done();
        return;
      }
      const urls = sha ? packUrlsFor(CATALOG_FILE, sha) : packUrlsFor(CATALOG_FILE, 'main').map(function (url) { return url + PACK_VER; });
      let got = null;
      fetchUrls(urls, function (data) {
        if (got) return;
        const list = parseCatalog(data);
        if (list.length) got = list;
      }, function () {
        if (got) {
          setCatalog(got);
          if (sha) writeStoredCatalog(sha, got);
        }
        syncPackSelect();
        if (done) done();
      });
    });
  }

  function fetchPackAt(entry, ref, sha, ticket, done) {
    let settled = false;
    const urls = ref === 'main'
      ? packUrlsFor(entry.file, 'main').map(function (url) { return url + PACK_VER; })
      : packUrlsFor(entry.file, ref);
    fetchUrls(urls, function (data) {
      if (settled || ticket !== packTicket || !data) return;
      const pack = parsePack(data);
      if (!pack) return;
      settled = true;
      usePack(pack, sha, entry);
    }, function () {
      if (ticket !== packTicket) return;
      if (done) done(settled);
    });
  }

  function fetchPackLatest(entry, ticket, done) {
    fetchCommitSha(entry.file, function (sha) {
      if (ticket !== packTicket) return;
      const local = readLocalPack();
      if (sha && local && local.id === entry.id && local.sha === sha) {
        if (done) done(true);
        return;
      }
      if (!sha) {
        fetchPackAt(entry, 'main', '', ticket, done);
        return;
      }
      fetchPackAt(entry, sha, sha, ticket, function (ok) {
        if (ticket !== packTicket) return;
        if (ok) { if (done) done(true); return; }
        fetchPackAt(entry, 'main', '', ticket, done);
      });
    });
  }

  function refreshPackFile(entry, force, done) {
    if (!entry) { if (done) done(false); return; }
    const ticket = ++packTicket;
    const hash = entry.hash || '';
    const local = readLocalPack();
    if (!force && hash && local && local.id === entry.id && local.sha === hash) {
      if (done) done(true);
      return;
    }
    if (!hash) { fetchPackLatest(entry, ticket, done); return; }
    fetchPackAt(entry, hash, hash, ticket, function (ok) {
      if (ticket !== packTicket) return;
      if (ok) { if (done) done(true); return; }
      fetchPackLatest(entry, ticket, done);
    });
  }

  const AI_STORE = 'webZhAi';
  const AI_DEFAULT_BASE = 'https://open.bigmodel.cn/api/paas/v4';
  const AI_DEFAULT_MODEL = 'glm-4-flash';
  const AI_DRAFT = new Map();
  let aiBusy = false;

  function readAiConfig() {
    const cfg = { key: '', base: AI_DEFAULT_BASE, model: AI_DEFAULT_MODEL, sites: {} };
    try {
      if (typeof GM_getValue !== 'function') return cfg;
      const v = GM_getValue(AI_STORE, null);
      if (!v || typeof v !== 'object' || Array.isArray(v)) return cfg;
      if (typeof v.key === 'string') cfg.key = v.key;
      if (typeof v.base === 'string' && v.base.trim()) cfg.base = v.base.trim();
      if (typeof v.model === 'string' && v.model.trim()) cfg.model = v.model.trim();
      if (v.sites && typeof v.sites === 'object' && !Array.isArray(v.sites)) cfg.sites = v.sites;
    } catch (e) { }
    return cfg;
  }
  function writeAiConfig(cfg) {
    try { if (typeof GM_setValue === 'function') GM_setValue(AI_STORE, cfg); } catch (e) { }
  }
  function setAttrSwitch(name, on) {
    const map = readAttrOn();
    map[name] = !!on;
    writeAttrOn(map);
    applyAttrRuntime();
    renderPanel();
  }
  function addAttrName(raw) {
    const name = String(raw == null ? '' : raw).trim().toLowerCase();
    const err = attrNameError(name);
    if (err) { setHint(err); return false; }
    const list = readAttrNames();
    list.push(name);
    writeAttrNames(list);
    const map = readAttrOn();
    map[name] = true;
    writeAttrOn(map);
    applyAttrRuntime();
    setHint('已添加属性 ' + name);
    renderPanel();
    return true;
  }
  function deleteAttrName(name) {
    askConfirm('删除属性 ' + name + '？其它网站也会去掉这一项。', function () {
      const list = readAttrNames().filter(function (n) { return n !== name; });
      writeAttrNames(list);
      applyAttrRuntime();
      setHint('已删除属性 ' + name);
      renderPanel();
    });
  }
  function restoreAttrDefaults() {
    askConfirm('恢复本站属性默认？四个默认属性会重新启用，手动添加的属性在本站会关掉。', function () {
      try { localStorage.removeItem(STORE_ATTR_ON); } catch (e) { }
      applyAttrRuntime();
      setHint('已恢复本站属性默认');
      renderPanel();
    });
  }
  function renderSettings() {
    if (!settingsEl) return;
    const list = settingsEl.querySelector('.ptz-attr-list');
    if (!list) return;
    list.textContent = '';
    const names = allAttrNames();
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const row = h('div', 'ptz-attr-row');
      row.appendChild(h('div', 'ptz-attr-name', name));
      const on = attrEnabled(name);
      const btnOn = h('button', 'ptz-btn ptz-toggle' + (on ? '' : ' ptz-off'), on ? '启用 ✓' : '启用 ✗');
      btnOn.addEventListener('click', function () { setAttrSwitch(name, !attrEnabled(name)); });
      row.appendChild(btnOn);
      if (ATTR_DEFAULTS.indexOf(name) === -1) {
        const btnDel = h('button', 'ptz-btn ptz-del', '删除');
        btnDel.addEventListener('click', function () { deleteAttrName(name); });
        row.appendChild(btnDel);
      }
      list.appendChild(row);
    }
  }
  function makeSettingsPage() {
    const page = h('div', 'ptz-settings', '');
    page.appendChild(h('div', 'ptz-set-title', '元素属性'));
    page.appendChild(h('div', 'ptz-attr-list', ''));
    const add = h('div', 'ptz-attr-add');
    const input = h('input', 'ptz-input', '');
    input.type = 'text';
    input.placeholder = '添加属性名';
    const btnAdd = h('button', 'ptz-btn ptz-save', '添加');
    function submitAdd() {
      if (addAttrName(input.value)) input.value = '';
    }
    btnAdd.addEventListener('click', submitAdd);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitAdd(); });
    add.appendChild(input);
    add.appendChild(btnAdd);
    page.appendChild(add);
    const btnReset = h('button', 'ptz-btn', '恢复默认');
    btnReset.addEventListener('click', restoreAttrDefaults);
    page.appendChild(btnReset);
    page.appendChild(h('div', 'ptz-set-title', '智谱'));
    aiConfigRowEl = makeAiConfigRow();
    page.appendChild(aiConfigRowEl);
    return page;
  }

  function makeAiConfigRow() {
    const row = h('div', 'ptz-ai', '');
    const keyInput = h('input', 'ptz-input', '');
    keyInput.type = 'password';
    keyInput.placeholder = 'API Key';
    keyInput.autocomplete = 'off';
    const baseInput = h('input', 'ptz-input', '');
    baseInput.type = 'text';
    baseInput.placeholder = '接口地址';
    const modelInput = h('input', 'ptz-input', '');
    modelInput.type = 'text';
    modelInput.placeholder = '模型';
    const saved = readAiConfig();
    keyInput.value = saved.key;
    baseInput.value = saved.base;
    modelInput.value = saved.model;
    const btnSave = h('button', 'ptz-btn ptz-save', '保存');
    btnSave.addEventListener('click', function () {
      const cfg = readAiConfig();
      cfg.key = keyInput.value.trim();
      cfg.base = baseInput.value.trim() || AI_DEFAULT_BASE;
      cfg.model = modelInput.value.trim() || AI_DEFAULT_MODEL;
      baseInput.value = cfg.base;
      modelInput.value = cfg.model;
      writeAiConfig(cfg);
      setHint(cfg.key ? '已保存智谱配置' : '已保存，但还没有 API Key');
      renderPanel();
    });
    function aiLine(label, input) {
      const line = h('label', 'ptz-ai-line', '');
      line.appendChild(h('span', '', label));
      line.appendChild(input);
      return line;
    }
    row.appendChild(aiLine('API Key', keyInput));
    row.appendChild(aiLine('接口地址', baseInput));
    row.appendChild(aiLine('模型', modelInput));
    const actions = h('div', 'ptz-ai-actions', '');
    actions.appendChild(btnSave);
    row.appendChild(actions);
    return row;
  }
  function aiSleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  function parseAiJson(text) {
    let s = String(text || '').trim();
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
    return JSON.parse(s);
  }
  function aiChat(cfg, messages, maxTokens) {
    return new Promise(function (resolve, reject) {
      if (typeof GM_xmlhttpRequest !== 'function') { reject(new Error('no GM_xmlhttpRequest')); return; }
      const base = String(cfg.base || AI_DEFAULT_BASE).replace(/\/+$/, '');
      GM_xmlhttpRequest({
        method: 'POST',
        url: base + '/chat/completions',
        headers: {
          'authorization': 'Bearer ' + cfg.key,
          'content-type': 'application/json'
        },
        data: JSON.stringify({
          model: cfg.model || AI_DEFAULT_MODEL,
          messages: messages,
          temperature: 0.3,
          max_tokens: maxTokens || 1800,
          response_format: { type: 'json_object' }
        }),
        timeout: 60000,
        onload: function (res) {
          if (!res || res.status !== 200) { reject(new Error('HTTP ' + (res && res.status))); return; }
          try {
            const j = JSON.parse(res.responseText || '');
            const s = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
            if (!s || !String(s).trim()) reject(new Error('empty'));
            else resolve(String(s));
          } catch (e) { reject(e); }
        },
        onerror: function () { reject(new Error('network')); },
        ontimeout: function () { reject(new Error('timeout')); }
      });
    });
  }
  function aiChatRetry(cfg, messages, maxTokens) {
    return aiChat(cfg, messages, maxTokens).catch(function () {
      return aiSleep(8000).then(function () { return aiChat(cfg, messages, maxTokens); });
    });
  }
  function pendingForAi() {
    const q = (searchInputEl && searchInputEl.value ? searchInputEl.value : '').trim().toLowerCase();
    const rows = [];
    PENDING.forEach(function (v, k) {
      if (!q || k.toLowerCase().indexOf(q) !== -1) rows.push([k, pendingTime(v)]);
    });
    rows.sort(function (a, b) { return b[1] - a[1]; });
    const keys = [];
    for (let i = 0; i < rows.length; i++) keys.push(rows[i][0]);
    return keys;
  }
  function ensureSiteBrief(cfg, keys) {
    const id = siteKey();
    if (cfg.sites && typeof cfg.sites[id] === 'string' && cfg.sites[id]) return Promise.resolve(cfg.sites[id]);
    const sample = [];
    for (let i = 0; i < keys.length && sample.length < 8; i++) sample.push(String(keys[i]).slice(0, 80));
    const user = '主机：' + location.host + '\n页面标题：' + (document.title || '') + '\n待译摘录：\n' + sample.join('\n');
    return aiChatRetry(cfg, [
      { role: 'system', content: '根据主机名、页面标题和界面原文，判断这是什么网站。只返回 JSON：{"site":"一两句中文，说明产品名称和界面领域"}。不要编造没出现的功能。' },
      { role: 'user', content: user }
    ], 200).then(function (text) {
      let brief = '';
      try {
        const obj = parseAiJson(text);
        if (obj && typeof obj.site === 'string') brief = obj.site.trim();
      } catch (e) { brief = ''; }
      if (!brief) return '';
      const next = readAiConfig();
      if (!next.sites || typeof next.sites !== 'object' || Array.isArray(next.sites)) next.sites = {};
      next.sites[id] = brief.slice(0, 200);
      writeAiConfig(next);
      cfg.sites = next.sites;
      return next.sites[id];
    }).catch(function () { return ''; });
  }
  function aiTranslationMap(text) {
    let obj = null;
    try { obj = parseAiJson(text); } catch (e) { return null; }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
    if (obj.translations && typeof obj.translations === 'object' && !Array.isArray(obj.translations)) obj = obj.translations;
    return obj;
  }
  function aiHasUsableTranslation(keys, text, brief) {
    const obj = aiTranslationMap(text);
    if (!obj) return false;
    const siteText = String(brief || '').trim();
    for (let i = 0; i < keys.length; i++) {
      const en = keys[i];
      let zh = obj[en];
      if (typeof zh !== 'string') zh = obj[String(en).trim()];
      if (typeof zh !== 'string') continue;
      zh = zh.trim();
      if (!zh || zh === en) continue;
      if (siteText && zh === siteText) continue;
      if (/^https?:\/\//i.test(zh) || zh.indexOf('当前站点') === 0) continue;
      return true;
    }
    return false;
  }
  function applyAiBatch(keys, text, brief) {
    const obj = aiTranslationMap(text);
    if (!obj) return 0;
    const siteText = String(brief || '').trim();
    let n = 0;
    for (let i = 0; i < keys.length; i++) {
      const en = keys[i];
      let zh = obj[en];
      if (typeof zh !== 'string') zh = obj[en.trim()];
      if (typeof zh !== 'string') continue;
      zh = zh.trim();
      if (!zh || zh === en) continue;
      if (siteText && zh === siteText) continue;
      if (/^https?:\/\//i.test(zh) || zh.indexOf('当前站点') === 0) continue;
      AI_DRAFT.set(en, zh.slice(0, 500));
      n++;
    }
    return n;
  }
  function saveFilledPending() {
    const filled = new Map();
    AI_DRAFT.forEach(function (zh, en) {
      const v = String(zh || '').trim();
      if (v && PENDING.has(en)) filled.set(en, v);
    });
    if (panelEl) {
      const rows = panelEl.querySelectorAll('.ptz-list .ptz-row');
      for (let i = 0; i < rows.length; i++) {
        const en = rows[i].dataset.en;
        if (!en || !PENDING.has(en)) continue;
        const input = rows[i].querySelector('.ptz-edit .ptz-input');
        if (!input) continue;
        const v = input.value.trim();
        if (v) filled.set(en, v);
        else filled.delete(en);
      }
    }
    let n = 0;
    filled.forEach(function (zh, en) {
      if (addUserTranslation(en, zh, true)) {
        AI_DRAFT.delete(en);
        n++;
      }
    });
    if (n) {
      saveUserDict();
      savePendingNow();
      translateAll();
      renderPanel();
      setHint('已保存 ' + n + ' 条有译文的条目');
    } else setHint('没有已填写的译文');
  }
  function stashPendingInputs() {
    if (!panelEl) return;
    const rows = panelEl.querySelectorAll('.ptz-list .ptz-row');
    for (let i = 0; i < rows.length; i++) {
      const en = rows[i].dataset.en;
      if (!en || !PENDING.has(en)) continue;
      const input = rows[i].querySelector('.ptz-edit .ptz-input');
      if (!input) continue;
      const v = input.value.trim();
      if (v) AI_DRAFT.set(en, v.slice(0, 500));
      else AI_DRAFT.delete(en);
    }
  }
  function pendingInputText(en) {
    if (panelEl) {
      const rows = panelEl.querySelectorAll('.ptz-list .ptz-row');
      for (let i = 0; i < rows.length; i++) {
        if (rows[i].dataset.en !== en) continue;
        const input = rows[i].querySelector('.ptz-edit .ptz-input');
        if (input) return input.value.trim();
      }
    }
    return AI_DRAFT.has(en) ? String(AI_DRAFT.get(en) || '').trim() : '';
  }
  function setAiBusy(on) {
    aiBusy = !!on;
    if (btnAiTranslateEl) btnAiTranslateEl.disabled = aiBusy;
  }
  function startAiTranslate(keys, one) {
    const cfg = readAiConfig();
    setAiBusy(true);
    stashPendingInputs();
    renderPanel();
    setHint('正在判断当前站点…', 0);
    ensureSiteBrief(cfg, keys).then(function (brief) {
      const hostLine = '主机：' + location.host + '\n页面标题：' + (document.title || '');
      const siteLine = brief ? ('当前站点：' + brief + '\n' + hostLine) : hostLine;
      const system = '你把软件界面英文译成简体中文，用词要符合给定站点的界面习惯。只返回一个 JSON 对象，键必须是待译 JSON 里的原文，值是译文。不要返回网址、主机名、页面标题或站点介绍。邮箱、网址占位保持原样。保留原文里的 {{n}}、*、%s 和数字。不要 markdown，不要解释。';
      setHint(one ? '正在翻译这一条…' : ('正在翻译 ' + keys.length + ' 条…'), 0);
      const user = siteLine + '\n只翻译下面这些原文，不要描述网站。\n待译 JSON：\n' + JSON.stringify(keys);
      const maxTokens = Math.min(8192, Math.max(512, keys.length * 40));
      const messages = [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ];
      aiChatRetry(cfg, messages, maxTokens).then(function (text) {
        if (aiHasUsableTranslation(keys, text, brief)) return text;
        return aiChat(cfg, messages, maxTokens);
      }).then(function (text) {
        const filled = applyAiBatch(keys, text, brief);
        setAiBusy(false);
        renderPanel();
        if (one) setHint(filled ? '已填入这一条，核对后点「保存」' : '这一条没有得到译文', 8000);
        else setHint('已填入 ' + filled + ' 条，跳过 ' + (keys.length - filled) + ' 条。核对后点「全保存」', 8000);
      }).catch(function () {
        setAiBusy(false);
        setHint('翻译失败');
      });
    }).catch(function () {
      setAiBusy(false);
      setHint('翻译失败');
    });
  }
  function runAiTranslateOne(en) {
    if (aiBusy) return;
    if (!readAiConfig().key) return;
    if (!PENDING.has(en)) return;
    const go = function () { startAiTranslate([en], true); };
    if (pendingInputText(en)) askConfirm('这条已有译文，是否重新翻译？', go);
    else go();
  }
  function runAiTranslate() {
    if (aiBusy) return;
    const cfg = readAiConfig();
    if (!cfg.key) return;
    const keys = pendingForAi();
    if (!keys.length) { setHint('没有可翻译的未翻译条目'); return; }
    let filledN = 0;
    for (let i = 0; i < keys.length; i++) if (pendingInputText(keys[i])) filledN++;
    if (!filledN) {
      askConfirm('用智谱翻译 ' + keys.length + ' 条？译文只填入输入框，不会自动保存。', function () {
        startAiTranslate(keys, false);
      });
      return;
    }
    askConfirm('用智谱翻译 ' + keys.length + ' 条，其中 ' + filledN + ' 条已有译文。译文只填入输入框，不会自动保存。', function () {
      startAiTranslate(keys, false);
    }, {
      yesLabel: '全部重新翻译',
      altLabel: '只翻译没译文的',
      noLabel: '取消翻译',
      onAlt: function () {
        const empty = [];
        for (let i = 0; i < keys.length; i++) if (!pendingInputText(keys[i])) empty.push(keys[i]);
        if (!empty.length) { setHint('没有还没译文的条目'); return; }
        startAiTranslate(empty, false);
      }
    });
  }

  const STORE_SITES = 'webZhSites';

  function siteKey() {
    return location.protocol + '//' + location.host;
  }
  function readSites() {
    try {
      if (typeof GM_getValue !== 'function') return {};
      const v = GM_getValue(STORE_SITES, {});
      if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
      return v;
    } catch (e) { return {}; }
  }
  function writeSites(sites) {
    try { if (typeof GM_setValue === 'function') GM_setValue(STORE_SITES, sites); } catch (e) { }
  }
  function isSiteJoined() {
    return !!readSites()[siteKey()];
  }
  function startFeatures() {
    if (!featuresStarted) {
      featuresStarted = true;
      loadPack();
      loadStores();
      pruneDisabledPending();
      loadFabPref();
      loadCollectPref();
      loadZhPref();
      ensureUI();
      registerMenu();
    }
    boot();
    syncFabFace();
    refreshMenu();
  }
  function joinCurrentSite() {
    setBuiltinOptOut(false);
    const sites = readSites();
    sites[siteKey()] = Date.now();
    writeSites(sites);
    siteOn = true;
    const already = featuresStarted;
    startFeatures();
    if (!already || readLocalPack()) return;
    const matched = matchCatalogEntry();
    if (matched) refreshPackFile(matched, true);
    else refreshCatalog(function () {
      if (readLocalPack()) return;
      const again = matchCatalogEntry();
      if (again) refreshPackFile(again, true);
    });
  }
  function leaveCurrentSite() {
    setBuiltinOptOut(true);
    const sites = readSites();
    delete sites[siteKey()];
    writeSites(sites);
    siteOn = false;
    if (observed) {
      try { observer.disconnect(); } catch (e) { }
      observed = false;
    }
    try { restoreEnglish(document.documentElement); } catch (e) { }
    closePanelFn();
    syncFabFace();
    refreshMenu();
  }
  function mountGate() {
    const stored = readStoredCatalog();
    if (stored) setCatalog(stored.list);
    else {
      const listed = readCatalogResource();
      if (listed && listed.length) setCatalog(listed);
    }
    if (isSiteJoined()) {
      siteOn = true;
      startFeatures();
      return;
    }
    if (!builtinOptOut() && !readLocalPack() && matchCatalogEntry()) {
      const sites = readSites();
      sites[siteKey()] = Date.now();
      writeSites(sites);
      siteOn = true;
      startFeatures();
      return;
    }
    siteOn = false;
    registerMenu();
    refreshCatalog(function () {
      if (siteOn || builtinOptOut() || readLocalPack()) return;
      if (!matchCatalogEntry()) return;
      const sites = readSites();
      sites[siteKey()] = Date.now();
      writeSites(sites);
      siteOn = true;
      startFeatures();
    });
  }

  function loadPack() {
    const local = readLocalPack();
    if (local) showPack(local.pack, local.ver, local.id);
    refreshCatalog(function () {
      const current = readLocalPack();
      const matched = matchCatalogEntry();
      if (current && current.id && catalogById(current.id)) {
        refreshPackFile(catalogById(current.id), false);
        return;
      }
      if (current) return;
      if (matched && !builtinOptOut()) refreshPackFile(matched, true);
    });
  }

  mountGate();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (siteOn) ensureUI();
    }, { once: true });
  }

  const HOOK_WIN = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
  try {
    HOOK_WIN.__webZh = {
      version: VERSION,
      get dictSize() { return Object.keys(DICT).length; },
      userDictSize: function () { return USER_DICT.size; },
      pendingSize: function () { return PENDING.size; },
      ignoredSize: function () { return IGNORED.size + XPATH_IGN.size; },
      lookup: function (k) { return lookup(k); },
      autoWild: function (k) { return autoWild(k); },
      addIgnorePattern: addIgnorePattern,
      removeIgnorePattern: removeIgnorePattern,
      addXPathIgnore: addXPathIgnore,
      removeXPathIgnore: removeXPathIgnore,
      clearXPathIgnores: clearXPathIgnores,
      countXpathHits: countXpathHits,
      getXPathIgnores: function () { const o = {}; XPATH_IGN.forEach(function (v, k) { o[k] = v; }); return o; },
      xpathForText: xpathForText,
      isFabVisible: function () { return fabVisible; },
      translateAll: translateAll,
      addUserTranslation: addUserTranslation,
      removeUserTranslation: removeUserTranslation,
      getUserDict: function () { const o = {}; USER_DICT.forEach(function (v, k) { o[k] = v; }); return o; },
      getUntranslated: function () { const o = {}; PENDING.forEach(function (v, k) { o[k] = v; }); return o; },
      getIgnored: function () { const o = {}; IGNORED.forEach(function (v, k) { o[k] = v; }); return o; },
      ignoreUntranslated: function (k) { ignoreKeys([k]); },
      clearUntranslated: function () { PENDING.clear(); savePendingNow(); },
      setFabVisible: setFabVisible,
      locateText: highlightTextOnPage,
      locateXpath: highlightXpathOnPage,
      setCollect: setCollect,
      isCollecting: function () { return collectOn; },
      setShowZh: setShowZh,
      isShowingZh: function () { return zhOn; },
      getXpathBuiltins: function () { return XPATH_BUILTIN.slice(); },
      importData: importData,
      openPanel: openPanelFn,
      closePanel: closePanelFn
    };
  } catch (e) {  }
})();
