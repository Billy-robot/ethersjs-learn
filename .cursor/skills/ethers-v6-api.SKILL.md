# ethers.js v6 前端 API 使用与查文档流程

本 Skill 用于在执行「用 ethers 查余额」「连接钱包」「读合约」等任务时，按步骤以 **ethers v6 官方文档** 为准编写或修改代码。

## 步骤

1. **确认需求**：明确是读链数据（余额、区块、交易）、发送交易、连接钱包，还是与合约交互（只读 / 写）。
2. **查文档**：打开 [docs.ethers.org/v6](https://docs.ethers.org/v6/) 对应章节：
   - 入门与概念：[Getting Started](https://docs.ethers.org/v6/getting-started/)
   - Provider / 网络：[API - Providers](https://docs.ethers.org/v6/api/providers/)
   - 钱包与签名：[API - Wallet](https://docs.ethers.org/v6/api/wallet/)
   - 合约：[API - Contract](https://docs.ethers.org/v6/api/contract/)
3. **使用 v6 API 编写**：仅使用 v6 的 `ethers` 命名空间与文档中的 API（如 `JsonRpcProvider`、`formatEther`、`resolveName`、`Contract` 等），不使用 v5 的 `ethers.providers`、`ethers.utils` 等。
4. **浏览器环境**：若在 React/Vite 等前端项目中，注意 RPC 的 CORS；优先通过 Vite 代理或支持 CORS 的 RPC 访问，Provider URL 使用完整地址（如 `window.location.origin + '/api/eth'`）。

## 示例片段（以官网最新为准）

```javascript
import { ethers } from "ethers";

// Provider（开发时可用代理 URL）
const provider = new ethers.JsonRpcProvider(rpcUrl);

// 查余额、解析 ENS
const balance = await provider.getBalance(address);
const formatted = ethers.formatEther(balance);
const resolved = await provider.resolveName("vitalik.eth");
```

以上仅为参考，具体 API 与参数以 [docs.ethers.org/v6](https://docs.ethers.org/v6/) 最新内容为准。
