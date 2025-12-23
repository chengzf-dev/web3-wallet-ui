import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useConnection, useBalance, useSendTransaction } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import CountDown from './CountDown';
import Web3ReactDemo from './Web3ReactDemo';
import SmartInputDemo from './SmartInputDemo';

export default function App() {
  const { address, isConnected } = useConnection();

    // 查询余额
  const { data: balance } = useBalance({
    address,
  });

  // 发送交易
  const { mutate: sendTransaction } = useSendTransaction();
  const send = () => {
    sendTransaction({
      to: address, // 给自己转账演示
      value: parseEther("0.0001"),
    });
  };

  return (
    <div style={{ padding: 40, fontSize: 18 }}>
      <CountDown/>
      <SmartInputDemo />
      <h1>Wagmi + RainbowKit Demo</h1>
      <ConnectButton />
      {isConnected && (
        <>
          <h3>连接的钱包地址：</h3>
          <p>{address}</p>

          <h3>余额（ETH）：</h3>
          <p>{balance ? formatEther(balance.value) : ''}</p>

          <button
            onClick={send}
            style={{
              marginTop: 20,
              padding: "10px 20px",
              fontSize: 16,
            }}
          >
            给自己转 0.0001 ETH（测试）
          </button>
        </>
      )}

      <hr style={{ margin: '40px 0' }} />
      <Web3ReactDemo />
    </div>
  );
}
