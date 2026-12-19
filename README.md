# <img src="https://quantil.jsdelivr.net/gh/gavinliuisme/Web-I18N-zh@main/icon.png" width="32" height="32" align="absmiddle" alt=""> 网页汉化
## 已支持的内置库

| 网站 | 内置库 | 文件 |
| --- | --- | --- |
| [https://console.tailscale.com](https://console.tailscale.com) | Tailscale | `tailscale-zh-dict.json`（打开该站自动选用） |
| 无固定网址，加入后在「内置」页签选择 | Portainer | `portainer-zh-dict.json` |

清单文件是 `builtin-packs.json`。有固定网址的库写在 `match` 里。

已加入网站的界面汉化：`document-start` 注入 + MutationObserver 绘制前同步替换，页面新增/修改的文本在浏览器绘制之前就完成翻译，首帧即中文、无英文闪烁。内置词库按网站选择；未翻译文本可收集、补译并持久化，下次访问自动应用。

> **词库来源致谢**：内置汉化词条提取自 [eysp/portainer-ce](https://github.com/eysp/portainer-ce)（提交 d106013464，553 个文件）及 Portainer 2.9.1 时代源码，全量对齐清洗；并融合社区补充词库（汉化管理面板导出的 user-dict JSON：精确词条、通配规则与 XPath 表列忽略规则）。

> **许可证**：脚本代码以 MIT 许可发布（见 `LICENSE`）；提取自 eysp/portainer-ce 的词条部分遵循 **Apache License 2.0**（全文副本见 `LICENSE.eysp-apache.txt`），脚本文件头部亦附来源与许可声明。详见下方[「许可证」](#许可证licensing)章节。

## 元信息

| 项 | 值 |
| --- | --- |
| 脚本名 | <img src="https://quantil.jsdelivr.net/gh/gavinliuisme/Web-I18N-zh@main/icon.png" width="20" height="20" align="absmiddle" alt=""> 网页汉化 |
| 作者 | bygavin |
| 主页 | <https://greasyfork.org/zh-CN/scripts/610268> |
| 命名空间 | <https://github.com/gavinliuisme/Web-I18N-zh> |
| 许可 | MIT（脚本代码）；词库部分 Apache License 2.0 |
| 当前版本 | 1.0.5 |

## 安装

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [ScriptCat](https://scriptcat.org/zh-CN) 扩展；
2. 新建脚本，用 `web-zh.user.js` 全部内容整体覆盖默认模板并保存（或在 Greasyfork 主页一键安装）；
3. 内置库清单在 `builtin-packs.json`，目前包含 `portainer-zh-dict.json` 和 `tailscale-zh-dict.json`。词库顶层 `"builtin": true` 才是内置库。`userDict.exact` 是精确匹配，`userDict.fuzzy` 是 `{{1}}`、`{{2}}` 模糊匹配，`xpaths` 是内置 XPath 数组。已加入的网站在「内置」页签下拉选择一份，记在该网站的 localStorage。`https://console.tailscale.com` 会自动加入并选用 Tailscale。内网打不开时，先把 JSON 下载到本机，打开汉化管理，点「导入」选这个文件；
4. 打开要汉化的网站，在 Tampermonkey 或 ScriptCat 的脚本菜单里点「加入本站」。这个网站（含协议、主机和端口）才会加载词库并汉化，选择记在脚本存储里。未加入时没有右下角按钮，也不翻译、不收集。`9000`、`9443` 同样要先加入。面板头部「移出本站」会取消该站汉化，之后再从菜单「加入本站」启用；
5. 已加入的网站，右下角是「译」。悬浮按钮设为隐藏时不再显示，可用脚本菜单「打开汉化管理」打开面板；
6. 若在 Tampermonkey 或 ScriptCat 的脚本设置里改过"注入时机/运行时机"，请改回"默认（遵循 @run-at）"，否则可能退回 document-end 行为（出现英文闪烁）。

## 功能特性

- **无闪烁翻译**：document-start 注入，MutationObserver 微任务内同步替换，绘制前完成；
- **内置词库**：按网站选择。清单是 `builtin-packs.json`。Portainer 词库在 `portainer-zh-dict.json`，Tailscale 词库在 `tailscale-zh-dict.json`。写了 `match` 的库会在对应网站自动选用；
- **正则动态规则**：容器状态（Up/Exited）、相对时间、时长、分页、选择计数、react-select 焦点提示、角色名后缀等；
- **大小写回退**：LOWER 索引由 `buildLower(DICT)` 运行时派生（歧义键自动剔除），无需手工维护；
- **未翻译收集与管理面板**：五页签（未翻译 / 自定义 / 内置 / 已忽略 / 设置），补译即存即用；
- **自定义词库**：优先级最高，可覆盖内置词条；支持 `*` / `?` 通配符，译文按顺序回填捕获内容；
- **N→\* 按钮**：数字/日期一键转通配符（英文与译文同步转换）；
- **XPath 定位忽略**：粘贴元素路径忽略整块区域（容器名、镜像名等动态文本），支持 `tr[*]` 位置通配；内置 21 条规则按组件名锚定列（`//组件//table/tbody/tr/td[列]`），不依赖页面外层 div 序号，写在 `portainer-zh-dict.json` 的 `xpaths` 里，不依赖本地存储；
- **定位高亮**：未翻译条目与 XPath 规则均可"定位"——滚动到目标元素并高亮 2 秒；
- **不可见元素自动忽略**：hidden / display:none / visibility:hidden 内文本不收集；
- **收集开关**：面板头部按钮 + 油猴脚本菜单双入口，随时暂停/恢复收集；
- **译文开关**：面板头部「译文 开/关」和脚本菜单可随时在英文与译文之间切换，选择会记住；
- **悬浮按钮显隐**：默认隐藏右下角悬浮按钮，面板头部"悬浮 开/关"或脚本菜单控制并记住选择；
- **导出/导入 JSON**：备份或跨站点迁移。

## 使用说明

### 汉化管理（右下角"译"悬浮按钮）

- 页面上词库/正则都未命中的英文文本会自动进入"未翻译列表"，悬浮按钮角标实时显示数量（哈希/UUID/IP/路径/版本号/文件大小等机器数据不会进入）；
- hidden 属性 / display:none / visibility:hidden 等不可见元素内的文本自动忽略，不进入未翻译列表（词库翻译不受影响）；
- 打开面板 → "未翻译"页签 → 输入中文 → 保存：立即应用到当前页面，同时写入"自定义词库"并持久化（localStorage，按站点隔离）；
- 下次访问同一站点自动应用自定义词库，无需重复输入；
- "忽略"会把条目移入"已忽略"页签，之后不再重新收集；搜索过滤后可一键忽略全部搜索结果；底部"忽略全部"处理整份文本列表，"清空 XPath"一键移除用户添加的全部 XPath 规则（文本忽略与内置规则不受影响）；
- "未翻译"每条有保存、忽略、定位（在页面中滚动定位该文本或属性所在元素并高亮显示 2 秒），以及"⋯"更多菜单中的 转自定义 / 转忽略 / 转 XPath——把英文（或自动定位生成的 XPath）填入对应页签的输入框并自动切换过去，文本规则用 `N→{{n}}` 把数字变成 `{{1}}`；"⋯"菜单鼠标悬浮展开、移出所在行自动收起（点击开/关保留）。来自元素属性的条目会在英文旁标出属性名。保存了智谱 API Key 后，每条还有「翻译」，只译这一条并填入输入框，不自动保存；输入框已有译文时会先问是否重新翻译；
- 底部「全翻译」把当前未翻译条目交给智谱，译文只填入输入框。有已填译文时，提示里可选「全部重新翻译」「只翻译没译文的」或「取消翻译」。没有 API Key 时不显示「翻译」和「全翻译」。智谱的 API Key、接口地址和模型在「设置」页填写，保存在全局 `webZhAi`；
- XPath 定位忽略：在"已忽略"页签粘贴以 `/` 开头的元素路径（如 `/html/body/div[1]/div[2]/table/tbody/tr[1]/td[2]/a`），命中的元素子树不翻译也不收集——适合容器名、镜像名等按文本无法过滤的动态内容；XPath 条目上的"定位"按钮会滚到第一个命中元素，并把当前可见的全部命中元素高亮 2 秒；
- 内置表列规则（社区导出，条目带"XPath 内置"标记，只读）随脚本分发、不依赖本地存储、对所有页面生效，"清空 XPath"不会清除它们——鼠标悬浮"XPath 内置"标记可查看说明；
- "自定义"页签可直接输入英文原文和中文译文添加新词条，也可修改/删除已保存的译文（用户词条优先级最高，可覆盖内置词库）；列表按加入时间倒序，最新添加或修改的词条排在最前；
- "内置"页签可查询全部内置词条（只读），点"复制"即复制到自定义词库修改；
- 通配符：自定义词条和文本忽略只用 `{{1}}`、`{{2}}`。`*` 和 `?` 在普通文本里是普通字符。XPath 里的 `tr[*]` 仍表示该层任意位置；输入框旁的 `N→{{n}}` 把数字/日期从左到右变成 `{{1}}`、`{{2}}`，自定义页签会同步转换译文里的数字。
- 悬浮按钮可见时，点击面板以外区域或按 Esc 自动关闭面板；悬浮按钮隐藏时点击外部不会关闭（只能 × 或 Esc 关闭，避免误关唯一入口）；
- 悬浮按钮默认隐藏：汉化管理面板头部"悬浮 开/关"按钮或油猴"脚本菜单"（Tampermonkey 图标菜单）可显示/隐藏（记住选择），菜单里还有"打开汉化管理"入口（隐藏按钮后仍可打开面板）；
- "收集 开/关"开关（面板头部按钮 + 脚本菜单"收集未翻译项"）：暂停后只翻译不收集，未翻译列表不再增长（翻译效果与历史条目管理不受影响），偏好持久化；
- 「设置」页可启用或禁用元素属性。默认收集并翻译 `placeholder`、`title`、`aria-label`、`data-original-title`，这四个都可以关掉，但不能删除。手动添加的属性名记在全局 `webZhAttrNames`，各站只在 `__webZhAttrOn__` 里记开关。新加入的网站默认不启用手动添加的属性。`class`、`id`、`style`、`href`、`src`、`srcset`、`value`、`action`、`formaction` 以及 `on` 开头的属性不能加入。删除手动添加的属性、以及「恢复默认」前会先确认。恢复默认只清本站开关，不删全局属性名。禁用或删除属性后，本站未翻译列表会去掉只来自该属性的条目；打开网站时也会按当前启用状态再清一次；
- 支持导出/导入 JSON（备份或跨站点迁移）。导出文件会带上当前站点（站点键、主机、页面标题，以及已记下的站点说明）和本站选中的内置库（id、名称、版本、提交号）。

### 词库扩充（维护者）

- 精确词：往对应词库 JSON 的 `userDict.exact` 里加 `"英文": "中文"`（整句匹配、区分大小写）；模糊规则放 `userDict.fuzzy`，用 `{{1}}`、`{{2}}` 标记各段（同一编号可重复，译文里可以换序）；内置 XPath 放在 `xpaths` 数组。文件顶层保留 `"builtin": true`，否则导入时不会当成内置词库。新词库文件要在 `builtin-packs.json` 加一条，有固定网址就写 `match`。改完推到 `main` 即可，已安装的脚本会按该文件的最新提交更新，不必为了词库再改脚本版本；
- 大小写不敏感回退无需手工维护：`LOWER` 由 `buildLower(DICT)` 运行时自动派生（仅收录小写形态与原文不同的键，大小写碰撞且译文不同的歧义键自动剔除）；
- 动态文本（带数字/变量）：往 `REGEX_RULES` 里加 `[正则, 函数]`，或在面板"自定义"页签添加模糊词条（只认 `{{1}}`、`{{2}}`）。`*` 和 `?` 是普通字符，整句精确匹配。匹配顺序：用户精确词条、用户模糊规则，然后才是内置精确词条、大小写回退和内置正则。面板导出的 `userDict` 也分成 `exact` 和 `fuzzy`。文本忽略同样只认 `{{n}}`，`*` 只在 XPath 里通配数字。

### 控制台调试 API（`window.__webZh`）

| API | 说明 |
| --- | --- |
| `.version` / `.dictSize` | 版本 / 内置词库条数 |
| `.lookup('Up 2 hours')` | 单测匹配结果 |
| `.translateAll()` | 手动全量重扫 |
| `.getUntranslated()` | 查看未翻译列表。新条目是 `{ t, a, x }`：`t` 为时间戳，`a` 为属性名，`x` 为 1 表示也来自正文；旧条目仍是时间戳 |
| `.clearUntranslated()` | 清空未翻译列表 |
| `.ignoreUntranslated('文本')` | 忽略指定未翻译条目 |
| `.getIgnored()` / `.ignoredSize()` | 查看已忽略列表 / 数量 |
| `.addIgnorePattern('Exited *')` | 添加忽略规则（支持通配符，命中条目一并移除） |
| `.removeIgnorePattern('Exited *')` | 删除忽略规则 |
| `.addXPathIgnore('/html/...')` | 添加 XPath 定位忽略（以 / 或 ( 开头；tr[*] 等序号可通配所有行/列） |
| `.removeXPathIgnore('/html/...')` | 删除 XPath 忽略规则 |
| `.clearXPathIgnores()` | 清空用户 XPath 规则（内置规则不受影响） |
| `.getXPathIgnores()` / `.getXpathBuiltins()` | 用户 XPath 规则 / 内置 XPath 规则 |
| `.countXpathHits('/html/...')` | 统计路径当前命中的元素数（-1 = 语法无效） |
| `.xpathForText('文本')` | 返回包含该文本的元素的绝对 XPath（用于生成规则） |
| `.locateText('文本')` | 定位该文本所在元素并高亮 2 秒 |
| `.locateXpath('/html/...')` | 定位 XPath 规则命中的全部可见元素并高亮 2 秒 |
| `.addUserTranslation(en, zh)` | 添加/修改自定义翻译（模糊只认 `{{1}}`） |
| `.removeUserTranslation(en)` | 删除自定义翻译 |
| `.getUserDict()` / `.userDictSize()` | 自定义词库内容 / 数量 |
| `.autoWild('Up 2 hours')` | 数字/日期转通配符 → "Up * hours" |
| `.setFabVisible(true/false)` / `.isFabVisible()` | 显示/隐藏悬浮按钮 / 查询状态 |
| `.setCollect(true/false)` / `.isCollecting()` | 恢复/暂停收集 / 查询状态 |
| `.openPanel()` / `.closePanel()` | 打开/关闭管理面板 |
| `.pendingSize()` | 未翻译条数 |
| `.importData({userDict:{...}})` | 合并导入 |

## 本地存储键（localStorage，按站点隔离）

| 键 | 内容 |
| --- | --- |
| `__webZhUserDict__` | 自定义词库（英文 → 中文，含通配符词条） |
| `__webZhPending__` | 未翻译列表。旧条目是时间戳；新条目是 `{ t, a, x }`，`a` 为属性名，`x` 表示也来自正文 |
| `__webZhAttrOn__` | 本站元素属性的启用开关 |
| `__webZhIgnore__` | 已忽略条目与通配符规则 |
| `__webZhXPath__` | 用户 XPath 忽略规则 |
| `__webZhShowFab__` | 悬浮按钮显隐偏好（'1' 显示 / '0' 隐藏，默认隐藏） |
| `__webZhCollect__` | 收集开关偏好（'1' 收集 / '0' 暂停） |
| `__webZhShowZh__` | 译文开关（'0' 显示英文） |
| `__webZhBuiltinPack__` | 本站选中的内置库（库 id、词条、版本、提交号） |
| `__webZhBuiltinOff__` | `'1'` 表示本站已移出，不再按适用范围自动加入 |

加入过的网站记在脚本存储 `webZhSites`（`GM_setValue`，键为 `协议://主机:端口`）。手动添加的属性名记在 `webZhAttrNames`。智谱配置记在 `webZhAi`。内置库清单记在 `webZhCatalog`，含清单正文和 `builtin-packs.json` 的提交号；每次仍查询最新提交号，相同则不再下载清单。内置库选择和本站属性开关写在本站 `localStorage`。

## 许可证（Licensing）

- **脚本代码**（web-zh.user.js 中的脚本逻辑、UI、管理面板等本项目自行编写的部分）：MIT 许可，全文见 [LICENSE](LICENSE)；
- **内置词库**中提取自 [eysp/portainer-ce](https://github.com/eysp/portainer-ce)（commit d106013464）的翻译词条部分：遵循 **Apache License 2.0**，已作提取与清洗修改（对应第 4(b) 条修改声明），许可证全文副本见 [LICENSE.eysp-apache.txt](LICENSE.eysp-apache.txt)；userscript 文件头部（`==/UserScript==` 之后）附有来源与许可声明注释，单独分发脚本文件时声明随文件走；
- eysp/portainer-ce 原仓库无 NOTICE 文件，故无 NOTICE 内容需转附；
- 最上游 portainer/portainer（Portainer 官方仓库，英文原文出处）为 Zlib 许可，英文文本取自其公开界面。

## 更新日志

- **v1.0.5** 元素属性可在设置页启用、禁用和添加。智谱配置改到设置页。未翻译条目会标出属性名，保存 API Key 后可以单条翻译或全翻译。全翻译遇到已有译文时，可选全部重译、只译没译文的，或取消。面板标题改为汉化管理。
- **v1.0.4** 查询提交号时在控制台记状态和缓存响应头。`api.github.com` 返回 403 时改走 `gh-proxy.com`，文件镜像由 `ghfast.top` 改为 `gh-proxy.com`。面板按钮不再被网站样式拉成整行。提示和确认都改到面板下方。清单提交号与本地 `webZhCatalog` 相同时不再下载 `builtin-packs.json`。
- **v1.0.3** 绝对日期按原文有的部分显示为 `yyyy-MM-dd HH:mm:ss`。整句只有日期的不进未翻译，长句仍收集原始英文。
- **v1.0.2** 许可证里的脚本名改为网页汉化，Apache 副本文件改为 `LICENSE.eysp-apache.txt`。词条来源仍写明 eysp/portainer-ce。
- **v1.0.1** 网页汉化。已加入的网站可下拉选择内置库，Tailscale 控制台会自动选用。正文长度上限 500 字。
