# AI 提示工程配置与学习说明

本文档说明本仓库为「ethers.js 学习项目」所做的项目信息完善与 AI 提示工程配置（Cursor Rules、MCP、Skills），以及每一步的作用，便于你理解和复用到其他项目。

---

## 1. 目的

- **更好的代码生成**：让 Cursor/LLM 明确本项目是 ethers.js 学习项目，并固定技术栈（ethers v6、React、Vite）。
- **统一技术栈**：通过规则与 Skill 约束 AI 使用 ethers v6 API，避免误用 v5 或更早写法。
- **紧跟 ethers v6 文档**：通过 Rules 引用官方文档、可选 MCP 拉取最新页面、Skills 流程化「先查文档再写代码」，使生成代码尽可能贴合 [docs.ethers.org/v6](https://docs.ethers.org/v6/)。

---

## 2. package.json 完善

### 做了什么

在 `package.json` 中补充了：

- **description**：简短说明「ethers.js v6 学习项目，React + Vite 前端」。
- **keywords**：`ethers`、`ethersjs`、`ethereum`、`react`、`vite`、`web3`。
- **license**：如 `MIT`。

可按需自行补充 `author`、`repository`、`homepage`、`bugs`。

### 作用

- 人类和 AI 打开仓库时能快速从根目录识别「这是什么项目、用什么技术」。
- Cursor Rules 中可以写「技术栈以 package.json 为准」，避免与代码或文档不一致。
- 发布到 npm 或 GitHub 时，描述和关键词有助于搜索与展示。

---

## 3. Cursor Rules 说明

### 什么是 Rules

Cursor Rules 是**持久化、可复用的说明**，会在对话或 Agent 运行时被注入上下文，从而稳定地影响 AI 的行为（代码风格、技术选型、禁止/推荐写法等）。

### 本项目的两条规则

| 文件 | 作用 | 何时应用 |
|------|------|----------|
| `.cursor/rules/project.mdc` | 项目通用约定：技术栈、代码风格、必须参考 ethers v6 文档、禁止 v5 API | `alwaysApply: true`，每次对话都会带上 |
| `.cursor/rules/ethers-web3.mdc` | ethers/Web3 专项：v6 API 示例、浏览器 CORS/代理注意事项 | 通过 `globs` 匹配 `**/*.{js,jsx,ts,tsx}` 或描述中「涉及 provider/wallet/contract 时」智能/手动应用 |

### frontmatter 含义

在 `.mdc` 文件顶部的 YAML 中：

- **alwaysApply**：为 `true` 时，该规则在每次对话中都会生效。
- **globs**：文件路径匹配模式，匹配到的文件在上下文中会触发对应规则（若 Cursor 支持按文件应用）。
- **description**：规则简介，便于 Cursor 在「按描述智能应用」时决定是否加载该规则。

### 如何修改或新增规则

- 编辑 `.cursor/rules/*.mdc` 即可；新增规则就新建一个 `.mdc` 文件。
- 保持每条规则聚焦、可执行；避免过长（建议单文件不超过约 500 行），并尽量引用文档链接而非大段粘贴内容。

---

## 4. MCP（Fetch）说明

### MCP 是什么

MCP（Model Context Protocol）是 Cursor 支持的扩展协议，允许接入外部服务（如「拉取网页内容」）。**Fetch MCP** 可以把指定 URL 的网页抓取并转为 Markdown，供 AI 阅读。

### Fetch 的用途

当规则里只写「参考 docs.ethers.org/v6」时，模型可能依赖训练数据中的旧内容。通过 Fetch MCP，可以让 AI **在需要时实际拉取** 如 `https://docs.ethers.org/v6/api/providers/`、`https://docs.ethers.org/v6/getting-started/` 等页面，从而基于**当前线上文档**生成或修改代码。

### 如何在 Cursor 中添加

1. 打开 **Cursor 设置** → **Features** → **MCP**。
2. 添加新 MCP 服务，选择或配置 **Fetch**（参见 [Cursor Directory - Fetch](https://cursor.directory/mcp/fetch) 的安装方式，如 npx 或 SSE URL）。
3. 保存后，在对话中可要求 AI「先拉取 docs.ethers.org/v6 的某页再写代码」，AI 会使用 Fetch 工具获取内容。

### 使用示例

- 你：「请先抓取 https://docs.ethers.org/v6/api/providers/ 的内容，然后根据文档写一段用 JsonRpcProvider 查余额的代码。」
- AI 会先调用 Fetch 获取该页 Markdown，再基于最新文档生成代码。

**说明**：MCP 配置通常保存在用户或工作区设置中，**不提交到本仓库**；本仓库只在本文档中说明配置步骤与用法。

---

## 5. Cursor Skills 说明

### Skills 与 Rules 的区别

- **Rules**：被动、持久，用来「约束与引导」每次对话（例如：用什么技术、禁止什么写法）。
- **Skills**：按需加载的「能力包」，包含步骤化流程、领域知识或模板，在**执行特定类型任务**时被加载（例如：用 ethers 查余额、连钱包、读合约）。

可以简单记：**Rules 定规则，Skills 教流程。**

### 本项目 ethers-v6 Skill 的用途

- 文件：`.cursor/skills/ethers-v6-api.SKILL.md`。
- 内容：标题与描述标明「ethers.js v6 前端 API 使用与查文档流程」；步骤为：① 确认需求 → ② 查 docs.ethers.org/v6 对应章节 → ③ 用 v6 API 编写 → ④ 浏览器注意 RPC 代理/CORS；并附简短 v6 示例（注明以官网为准）。
- 当你或 Agent 执行「用 ethers 查余额」「连接钱包」「读合约」等任务时，可**手动 @ 该 Skill** 或由 Cursor 在相关上下文中加载，保证流程统一且紧扣 v6 文档。

### 何时会触发

- 取决于 Cursor 的 Skill 加载策略：可能是用户手动 @ 提及、或 Agent 在识别到「ethers/区块链」相关任务时自动选用。
- 你可以在对话中主动输入「使用 ethers-v6-api 这个 Skill」或 @ 该文件来确保被加载。

### 如何编辑或扩展

- 直接编辑 `.cursor/skills/ethers-v6-api.SKILL.md`：增删步骤、更新文档链接、增加更多代码示例或子流程。
- 可新建其他 `.cursor/skills/*.SKILL.md`，例如「钱包连接流程」「合约 ABI 与 Contract 调用」等，保持每个 Skill 聚焦一个流程即可。

---

## 6. 如何保证「最新文档」

本仓库通过多层配合，尽量让 LLM 参考的是**当前** ethers v6 文档：

| 机制 | 作用 |
|------|------|
| **Rules** | 明确写「ethers 相关代码以 https://docs.ethers.org/v6/ 为准，禁止使用 v5 及以下 API」 |
| **Skills** | 流程中强制「先查 docs.ethers.org/v6 再写代码」 |
| **MCP Fetch** | 在需要时拉取指定 doc 页面，使模型基于实时网页内容作答 |
| **package.json** | 固定 ethers 主版本（如 `^6.16.0`），与文档 v6 一致 |

### 建议的日常维护

- 偶尔执行 `pnpm update ethers`，并查看 [ethers 发布说明](https://github.com/ethers-io/ethers.js/releases)，与文档和本仓库示例对齐。
- 若官方文档 URL 或结构有变，及时更新 Rules 和 Skills 中的链接。
- 在不确定 API 是否最新时，可在对话中要求 AI 使用 Fetch 拉取对应 doc 页面再生成代码。

---

## 7. 参考资源

- **ethers.js v6 文档**：[https://docs.ethers.org/v6/](https://docs.ethers.org/v6/)
- **Cursor Rules 官方说明**：[https://cursor.com/docs/context/rules](https://cursor.com/docs/context/rules)
- **Cursor Skills 官方说明**：[https://cursor.com/docs/context/skills](https://cursor.com/docs/context/skills)
- **Cursor Directory - Fetch MCP**：[https://cursor.directory/mcp/fetch](https://cursor.directory/mcp/fetch)
- **ethers.js 发布与变更**：[https://github.com/ethers-io/ethers.js/releases](https://github.com/ethers-io/ethers.js/releases)
- **同类项目参考**（规则与结构可借鉴，不直接复制实现）：
  - [masafumimori/vite-ethersjs-template](https://github.com/masafumimori/vite-ethersjs-template)（React + Vite + Web3React/ethers）
  - [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules)（TypeScript/React/Vite 的 Cursor 规则示例）
  - [Niftyzio/Cursor-rules](https://github.com/Niftyzio/Cursor-rules)（多规则文件与架构说明）

---

完成以上配置后，你可以在本项目中依赖 **Rules + Skills（+ 可选 MCP）** 让 AI 更稳定地按 ethers v6 最新文档生成代码，并据此学习或调整规则与 Skill 的写法，复用到其他前端或 Web3 项目。
