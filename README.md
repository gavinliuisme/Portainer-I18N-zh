# Portainer 汉化（Tampermonkey 用户脚本）

Portainer CE/BE 界面中文汉化：`document-start` 注入 + MutationObserver 绘制前同步替换，页面新增/修改的文本在浏览器绘制之前就完成翻译，首帧即中文、无英文闪烁。内置词库与正则动态规则覆盖绝大多数界面文本；未翻译文本可收集、补译并持久化，下次访问自动应用。

> **词库来源致谢**：内置汉化词条提取自 [eysp/portainer-ce](https://github.com/eysp/portainer-ce)（提交 d106013464，553 个文件）及 Portainer 2.9.1 时代源码，全量对齐清洗；并融合社区补充词库（未翻译管理面板导出的 user-dict JSON：精确词条、通配规则与 XPath 表列忽略规则）。

> **许可证**：脚本代码以 MIT 许可发布（见 `LICENSE`）；提取自 eysp/portainer-ce 的词条部分遵循 **Apache License 2.0**（全文副本见 `LICENSE.eysp-portainer-ce.txt`），脚本文件头部亦附来源与许可声明。详见下方[「许可证」](#许可证licensing)章节。

## 元信息

| 项 | 值 |
| --- | --- |
| 脚本名 | Portainer 汉化 |
| 作者 | bygavin |
| 主页 | <https://greasyfork.org/zh-CN/scripts/610268> |
| 命名空间 | <https://github.com/gavinliuisme/Portainer-I18N-zh> |
| 许可 | MIT（脚本代码）；词库部分 Apache License 2.0 |
| 当前版本 | 3.7.5 |

## 安装

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 扩展；
2. 新建脚本，用 `portainer-zh.user.js` 全部内容整体覆盖默认模板并保存（或在 Greasyfork 主页一键安装）；
3. 内置词库在 `portainer-zh-dict.json`（`dict` 精确词条、`wildcards` 通配规则、`xpathBuiltin` 内置 XPath）。脚本优先从 `quantil.jsdelivr.net` 加载（国内可访问；`cdn.jsdelivr.net` 和 `raw.githubusercontent.com` 在国内会被重置）。装不上时再试 fastly、gcore 和 ghfast.top，成功后记在脚本存储里。也可以在未翻译管理里点「导入」选本地 JSON；
4. 打开 Portainer（如 `https://IP:9443`），`Ctrl+F5` 强刷一次；
5. 反向代理 / 自定义域名：在元数据块内加一行，例如 `// @match https://portainer.example.com/*`；
6. 若在 Tampermonkey 脚本设置里改过"注入时机/运行时机"，请改回"默认（遵循 @run-at）"，否则可能退回 document-end 行为（出现英文闪烁）。

## 功能特性

- **无闪烁翻译**：document-start 注入，MutationObserver 微任务内同步替换，绘制前完成；
- **内置词库**：3100+ 条整句精确匹配词条（区分大小写、空白折叠），源自 eysp/portainer-ce，放在 `portainer-zh-dict.json`；
- **正则动态规则**：容器状态（Up/Exited）、相对时间、时长、分页、选择计数、react-select 焦点提示、角色名后缀等；
- **大小写回退**：LOWER 索引由 `buildLower(DICT)` 运行时派生（歧义键自动剔除），无需手工维护；
- **未翻译收集与管理面板**：四页签（未翻译 / 自定义 / 内置 / 已忽略），补译即存即用；
- **自定义词库**：优先级最高，可覆盖内置词条；支持 `*` / `?` 通配符，译文按顺序回填捕获内容；
- **N→\* 按钮**：数字/日期一键转通配符（英文与译文同步转换）；
- **XPath 定位忽略**：粘贴元素路径忽略整块区域（容器名、镜像名等动态文本），支持 `tr[*]` 位置通配；内置 21 条规则按组件名锚定列（`//组件//table/tbody/tr/td[列]`），不依赖页面外层 div 序号，写在 `portainer-zh-dict.json` 的 `xpathBuiltin` 里，不依赖本地存储；
- **定位高亮**：未翻译条目与 XPath 规则均可"定位"——滚动到目标元素并高亮 2 秒；
- **不可见元素自动忽略**：hidden / display:none / visibility:hidden 内文本不收集；
- **收集开关**：面板头部按钮 + 油猴脚本菜单双入口，随时暂停/恢复收集；
- **悬浮按钮显隐**：默认隐藏右下角悬浮按钮，面板头部"悬浮 开/关"或脚本菜单控制并记住选择；
- **导出/导入 JSON**：备份或跨站点迁移。

## 使用说明

### 未翻译管理（右下角"译"悬浮按钮）

- 页面上词库/正则都未命中的英文文本会自动进入"未翻译列表"，悬浮按钮角标实时显示数量（哈希/UUID/IP/路径/版本号/文件大小等机器数据不会进入）；
- hidden 属性 / display:none / visibility:hidden 等不可见元素内的文本自动忽略，不进入未翻译列表（词库翻译不受影响）；
- 打开面板 → "未翻译"页签 → 输入中文 → 保存：立即应用到当前页面，同时写入"自定义词库"并持久化（localStorage，按站点隔离）；
- 下次访问同一站点自动应用自定义词库，无需重复输入；
- "忽略"会把条目移入"已忽略"页签，之后不再重新收集；搜索过滤后可一键忽略全部搜索结果；底部"忽略全部"处理整份文本列表，"清空 XPath"一键移除用户添加的全部 XPath 规则（文本忽略与内置规则不受影响）；
- "未翻译"每条有 6 个操作：保存、忽略、定位（在页面中滚动定位该文本所在元素并高亮显示 2 秒），以及"▾"更多菜单中的 转自定义 / 转忽略 / 转 XPath——把英文（或自动定位生成的 XPath）填入对应页签的输入框并自动切换过去，适合先把数字改成 `*` 再添加通配符词条/规则；"▾"菜单鼠标悬浮展开、移出所在行自动收起（点击开/关保留）；
- XPath 定位忽略：在"已忽略"页签粘贴以 `/` 开头的元素路径（如 `/html/body/div[1]/div[2]/table/tbody/tr[1]/td[2]/a`），命中的元素子树不翻译也不收集——适合容器名、镜像名等按文本无法过滤的动态内容；XPath 条目上的"定位"按钮会滚动到规则命中的首个元素并高亮 2 秒；
- 内置表列规则（社区导出，条目带"XPath 内置"标记，只读）随脚本分发、不依赖本地存储、对所有页面生效，"清空 XPath"不会清除它们——鼠标悬浮"XPath 内置"标记可查看说明；
- "自定义"页签可直接输入英文原文和中文译文添加新词条，也可修改/删除已保存的译文（用户词条优先级最高，可覆盖内置词库）；列表按加入时间倒序，最新添加或修改的词条排在最前；
- "内置"页签可查询全部内置词条（只读），点"复制"即复制到自定义词库修改；
- 通配符：自定义词条与忽略规则支持 `*`（任意字符）与 `?`（单个字符），如 `Up * hours` 匹配 "Up 2 hours / Up 5 hours"，译文里的 `*` 会回填命中的内容；输入框旁的 "N→*" 按钮可把数字/日期（2024-01-05、12:30、Jan 5、3rd 等）一键转为 `*`，"自定义"页签点击后译文中的数字/日期同步转为 `*`（与英文通配符按顺序一一对应回填）；
- 悬浮按钮可见时，点击面板以外区域或按 Esc 自动关闭面板；悬浮按钮隐藏时点击外部不会关闭（只能 × 或 Esc 关闭，避免误关唯一入口）；
- 悬浮按钮默认隐藏：未翻译管理面板头部"悬浮 开/关"按钮或油猴"脚本菜单"（Tampermonkey 图标菜单）可显示/隐藏（记住选择），菜单里还有"打开未翻译管理"入口（隐藏按钮后仍可打开面板）；
- "收集 开/关"开关（面板头部按钮 + 脚本菜单"收集未翻译项"）：暂停后只翻译不收集，未翻译列表不再增长（翻译效果与历史条目管理不受影响），偏好持久化；
- 支持导出/导入 JSON（备份或跨站点迁移）。

### 词库扩充（维护者）

- 精确词：往 `portainer-zh-dict.json` 的 `dict` 里加 `"英文": "中文"`（整句匹配、区分大小写）；通配规则放 `wildcards`（`["英文模式", "中文"]`），内置 XPath 放 `xpathBuiltin`。改完推到 `main` 并更新脚本版本，油猴才会重新下载这份 JSON；
- 大小写不敏感回退无需手工维护：`LOWER` 由 `buildLower(DICT)` 运行时自动派生（仅收录小写形态与原文不同的键，大小写碰撞且译文不同的歧义键自动剔除）；
- 动态文本（带数字/变量）：往 `REGEX_RULES` 里加 `[正则, 函数]`，或在面板"自定义"页签添加通配符词条（`*` / `?`）。匹配顺序：用户精确词条、用户通配符，然后才是内置精确词条、大小写回退和内置正则。

### 控制台调试 API（`window.__portainerZh`）

| API | 说明 |
| --- | --- |
| `.version` / `.dictSize` | 版本 / 内置词库条数 |
| `.lookup('Up 2 hours')` | 单测匹配结果 |
| `.translateAll()` | 手动全量重扫 |
| `.getUntranslated()` | 查看未翻译列表 |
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
| `.locateXpath('/html/...')` | 定位 XPath 规则命中的首个元素并高亮 2 秒 |
| `.addUserTranslation(en, zh)` | 添加/修改自定义翻译（支持 * / ? 通配符） |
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
| `__portainerZhUserDict__` | 自定义词库（英文 → 中文，含通配符词条） |
| `__portainerZhPending__` | 未翻译列表（英文 → 首次发现时间戳） |
| `__portainerZhIgnore__` | 已忽略条目与通配符规则 |
| `__portainerZhXPath__` | 用户 XPath 忽略规则 |
| `__portainerZhShowFab__` | 悬浮按钮显隐偏好（'1' 显示 / '0' 隐藏，默认隐藏） |
| `__portainerZhCollect__` | 收集开关偏好（'1' 收集 / '0' 暂停） |

## 许可证（Licensing）

- **脚本代码**（portainer-zh.user.js 中的脚本逻辑、UI、管理面板等本项目自行编写的部分）：MIT 许可，全文见 [LICENSE](LICENSE)；
- **内置词库**中提取自 [eysp/portainer-ce](https://github.com/eysp/portainer-ce)（commit d106013464）的翻译词条部分：遵循 **Apache License 2.0**，已作提取与清洗修改（对应第 4(b) 条修改声明），许可证全文副本见 [LICENSE.eysp-portainer-ce.txt](LICENSE.eysp-portainer-ce.txt)；userscript 文件头部（`==/UserScript==` 之后）附有来源与许可声明注释，单独分发脚本文件时声明随文件走；
- eysp/portainer-ce 原仓库无 NOTICE 文件，故无 NOTICE 内容需转附；
- 最上游 portainer/portainer（Portainer 官方仓库，英文原文出处）为 Zlib 许可，英文文本取自其公开界面。

## 更新日志

- **v3.7.5** 词库地址从 `cdn.jsdelivr.net` 改为 `quantil.jsdelivr.net`（国内直连可用）。资源下载失败时依次尝试 fastly、gcore、ghfast.top，成功后写入脚本存储。
- **v3.7.4** 拆分：内置词库、通配规则和内置 XPath 抽到 `portainer-zh-dict.json`，脚本通过 `@resource` 从 GitHub 仓库 `main` 加载，减小脚本体积。资源不可用时，可在未翻译管理里导入该 JSON，导入结果记在脚本存储中。
- **v3.7.3** 修复：调试 API 与导出 JSON 的版本号改为读取脚本 `@version`。调整：自定义通配符优先于内置精确词条和大小写回退，可覆盖错误的内置译文。调整：内置 XPath 改为从组件名锚定列，外层 div 序号变化不再让整组失效；没有独立组件名的 rd-widget 表格仍忽略第 1 列链接和第 3 列，且不再套用到已有专用规则的页面。添加 XPath 后若当前命中 0 个元素，输入框下方保留提示。
- **v3.7.2** 合规：脚本文件头新增"词库来源与许可声明"（提取自 eysp/portainer-ce 的词条部分遵循 Apache License 2.0，脚本代码 MIT）；仓库新增 LICENSE（MIT 全文）与 LICENSE.eysp-portainer-ce.txt（Apache 2.0 全文副本）。功能与界面无变化。
- **v3.7.1** 重构：LOWER 大小写回退索引改为运行时由 `buildLower(DICT)` 派生，移除约 144KB 嵌入索引（构建期以同一算法校验等价性）；简化：脚本正文剥离全部注释，使用说明/更新日志迁至本 README，精简 @name/@description，更新 @author/@namespace/@homepageURL。功能与未翻译管理界面无变化。
- **v3.7.0** 新增：融合社区补充词库（面板导出的 user-dict JSON 直接并入内置词库：+259 条精确词条、25 条通配规则；option 通配 / Select 焦点提示 / 角色名 "(Business Feature)" 等长尾变体合并为通配规则替代逐条字面量）；修正内置词库 3 处频次碰撞错译（Read-only user / Helpdesk / Environment administrator 原被对齐成权限描述文案）。修复：模态窗口打开时（body 被 加 overflow:hidden / pointer-events:none 或捕获阶段劫持 wheel）面板滚动条失灵——脚本 UI 强制 pointer-events:auto、列表接管滚轮并加 overscroll 隔离。新增：已忽略页签"清空 XPath"按钮（文本忽略不受影响，无规则时隐藏）；优化：未翻译"▾"更多操作改为鼠标悬浮展开、移出所在行自动收起（点击开/关保留）；悬浮按钮默认隐藏，经脚本菜单开启后记住选择。新增：收集开关——未翻译管理面板头部"收集 开/关"按钮 + 脚本菜单"收集未翻译项"，随时暂停/恢复收集（翻译与历史条目不受影响，偏好持久化）。新增：社区导出的 36 条 XPath 表列忽略规则内置进脚本（顶层 div 序号折叠 + 行序号通配，去重合并为 21 条内置规则），不再依赖本地存储——换浏览器/换机器/清空存储后依旧生效；与用户规则并存，"清空 XPath"只清用户规则，已忽略页签底部只读展示内置规则（"XPath 内置"标记）：说明文字不再逐条占行，鼠标悬浮标记时显示；XPath 规则条目（用户与内置）新增"定位"按钮——滚动到规则命中的首个元素并高亮 2 秒；面板头部新增"悬浮 开/关"按钮控制右下角悬浮按钮显隐（与脚本菜单同步、持久化）。
- **v3.6.1** 优化：未翻译条目"▾"更多菜单按钮自适应宽度并靠右对齐（菜单改为 align-items:flex-end，文本右对齐）；新增"定位"按钮（忽略右侧）：在页面中滚动定位该文本所在元素并高亮闪烁 2 秒（每次点击重新查找，React 重绘后仍可用；脚本面板自身文本不参与定位）。
- **v3.6.0** 新增：不可见元素自动忽略——hidden 属性 / display:none / visibility:hidden（含祖先隐藏）内的文本不再收集进未翻译列表（如登录页 class="hidden" 的校验错误 JSON、后台隐藏模板）；词库翻译不受影响，先隐藏后显示的区域显示出来即是中文。新增：未翻译条目五按钮布局——保存 / 忽略，"▾"更多菜单收纳 转自定义 / 转忽略 / 转 XPath：英文或自动定位生成的 XPath 一键填入对应页签输入框并自动切换页签（行序号如 tr[2] 改成 tr[*] 可忽略所有行同位置元素）；"自定义"页签 N→\* 转换英文时同步转换译文中的数字/日期（译文为空或英文未变化则跳过）。修复：导入含 XPath 规则的 JSON 备份时 purgePendingByXpath 未定义导致导入中断报错。
- **v3.5.2** 新增：XPath 位置序号支持 [\*] 通配——如 /…/tbody/tr[\*]/td[2] 忽略所有行的第二列（引擎把 tag[\*] 等价编译为 tag，语义为"该层任意位置"，比 XPath 原生谓词 tr[\*] 仅匹配"有子元素的行"更明确）；命中数按通配后统计。
- **v3.5.1** 修复：XPath 忽略规则刷新后失效——SPA 初始渲染恰好落在命中快照重估的 250ms 防抖窗口内，新文本用旧快照（空）判定后被收集进未翻译列表且无人纠正；现在每个含元素增删的突变批次处理前都会同步重估命中快照，重估发现新命中时自动移除已收集进命中区域的未翻译条目并持久化（此前已卡在未翻译列表里的条目下次刷新后也会自动清除）；添加 XPath 规则时提示当前命中元素数，便于发现路径粘贴错误。
- **v3.5.0** 新增：XPath 定位忽略（已忽略页签粘贴以 / 开头的元素路径，命中的元素子树不翻译不收集，适合容器名等动态文本；.xpathForText 辅助生成路径）。
- **v3.4.1** 优化：自定义词库列表按加入时间倒序显示（最新添加/修改的词条排在最前，修改已有词条也会移到最前）；此前按英文原文排序。
- **v3.4.0** 新增：内置词库页签（只读查询，一键复制到自定义）、自定义词库与忽略规则支持 \* / ? 通配符（N→\* 按钮把数字/日期自动转为通配符，译文中的 \* 回填捕获）、"清空未翻译"按钮；优化：悬浮按钮隐藏时点击面板外不再关闭面板；去除底部持久化提示文案。
- **v3.3.0** 新增：已忽略列表（忽略后不再重新收集，可恢复）、搜索结果一键忽略、点击面板外自动关闭、自定义词库直接输入英文/译文添加词条、脚本菜单控制悬浮按钮显隐；修复：文件选择控件在部分站点未隐藏；文件大小（583.2 MB 等）不再收集。
- **v3.2.0** 新增：未翻译收集与管理面板（悬浮按钮"译"）、自定义词库 localStorage 持久化（保存/修改/删除/导出/导入，下次访问自动应用）。
- **v3.1.0** 修复：CodeMirror 增量更新绕过编辑器跳过导致堆栈 YAML 被误翻译（三层防线）。
- **v3.0.x** 无闪烁重构（document-start + 绘制前同步替换）、正则动态规则、构建期小写回退索引。
