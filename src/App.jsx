import { useEffect, useState } from "react";
import { ethers } from "ethers";

function App() {
  const [balance, setBalance] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const main = async () => {
      try {
        // 使用支持 ENS 的公共 RPC 提供者（以太坊主网）
        // 你也可以使用其他支持 ENS 的提供者，如：
        // - Infura: `https://mainnet.infura.io/v3/YOUR_API_KEY`
        // - Alchemy: `https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY`
        // 使用 Vite 代理的 RPC（同源请求，无 CORS 问题）；ethers 需要完整 URL
        const rpcUrl = "rpc.buildbear.io/popular-aurora-c6ffaefd";
        const provider = new ethers.JsonRpcProvider(rpcUrl);

        // 检查网络是否支持 ENS
        const network = await provider.getNetwork();
        console.log("Network:", network);

        // 解析 ENS 域名或直接使用地址
        let address = "vitalik.eth";

        // 如果输入的是 ENS 域名，尝试解析
        if (address.endsWith(".eth")) {
          try {
            const resolvedAddress = await provider.resolveName(address);
            if (!resolvedAddress) {
              throw new Error(`ENS name ${address} could not be resolved`);
            }
            address = resolvedAddress;
            console.log(`Resolved ${"vitalik.eth"} to ${address}`);
          } catch (ensError) {
            // 如果 ENS 解析失败，使用 Vitalik 的已知地址作为备选
            console.warn(
              "ENS resolution failed, using known address:",
              ensError.message
            );
            address = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"; // Vitalik 的已知地址
          }
        }

        const balance = await provider.getBalance(address);
        const formattedBalance = ethers.formatEther(balance);
        setBalance(formattedBalance);
        console.log(`ETH Balance: ${formattedBalance} ETH`);
      } catch (err) {
        console.error("Error:", err);
        setError(err.message || "An error occurred");
      }
    };
    main();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Hello Ethers!</h1>
      {error && (
        <div style={{ color: "red", marginTop: "10px" }}>Error: {error}</div>
      )}
      {balance && (
        <div style={{ marginTop: "10px" }}>
          <strong>Vitalik's ETH Balance:</strong> {balance} ETH
        </div>
      )}
    </div>
  );
}

export default App;
