# ethersjs-learn

ethers.js v6 学习项目：使用 React + Vite 前端，练习与以太坊链上数据交互（查余额、ENS 等）。

## 技术栈

- **ethers** v6
- **React** 19
- **Vite** 7

## 快速开始

```bash
pnpm install
pnpm dev
```

浏览器访问开发服务器地址（如 `http://localhost:5173`）。构建与预览：

```bash
pnpm build
pnpm preview
```

## RPC 与 CORS

在浏览器中直接请求部分公共 RPC 可能遇到 CORS 限制。开发时可在 `vite.config.js` 中配置代理（例如将 `/api/eth` 代理到目标以太坊 RPC），前端使用同源 URL（如 `window.location.origin + '/api/eth'`）创建 `ethers.JsonRpcProvider`，避免跨域问题。当前示例若使用主网与 ENS，需使用支持 ENS 的 RPC 或代理到主网 RPC。

## AI 与学习

本项目包含 **Cursor Rules** 与 **Skills** 配置，用于引导 AI 按 ethers v6 最新官方文档生成代码：

- **Rules**（`.cursor/rules/`）：项目技术栈约定与 ethers v6 API 使用规范。
- **Skills**（`.cursor/skills/`）：ethers v6 查文档与编码的步骤化流程。

可选：在 Cursor 中配置 **Fetch MCP**，让 AI 在需要时拉取 [docs.ethers.org/v6](https://docs.ethers.org/v6/) 的页面内容，以获取最新 API 说明。

详细说明与每一步的作用见：**[docs/AI_SETUP_AND_LEARNING.md](docs/AI_SETUP_AND_LEARNING.md)**。

## 参考

- [ethers.js v6 文档](https://docs.ethers.org/v6/)
- [React](https://react.dev/) · [Vite](https://vite.dev/)
