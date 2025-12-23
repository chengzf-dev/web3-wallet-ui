import React, { useState, useEffect } from 'react'
import { metaMask, hooks } from './web3-react-connector'
import { formatEther, BrowserProvider } from 'ethers'

const { useChainId, useAccounts, useIsActivating, useIsActive } = hooks

export default function Web3ReactDemo() {
  const chainId = useChainId()
  const accounts = useAccounts()
  const isActivating = useIsActivating()
  
  const isActive = useIsActive()
  
  const [balance, setBalance] = useState('')
  const [error, setError] = useState(null)

  // Attempt to connect eagerly on mount
  useEffect(() => {
    void metaMask.connectEagerly().catch(() => {
      console.debug('Failed to connect eagerly to MetaMask')
    })
  }, [])

  // Fetch balance when active
  useEffect(() => {
    if (isActive && accounts && accounts.length > 0) {
      const fetchBalance = async () => {
        try {
            // metaMask.provider is the EIP-1193 provider
            if (metaMask.provider) {
                const provider = new BrowserProvider(metaMask.provider)
                const balance = await provider.getBalance(accounts[0])
                setBalance(formatEther(balance))
            }
        } catch (err) {
            console.error('Error fetching balance:', err)
            setError(err.message)
        }
      }
      fetchBalance()
    } else {
        setBalance('')
    }
  }, [isActive, accounts, chainId])

  const connect = async () => {
    try {
        await metaMask.activate()
        setError(null)
    } catch (err) {
        console.debug('Failed to connect:', err)
        setError(err.message)
    }
  }

  const disconnect = () => {
    if (metaMask.deactivate) {
      metaMask.deactivate()
    } else {
      metaMask.resetState()
    }
    setBalance('')
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
      <h2>Web3-React Demo (v8)</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <b>Status:</b> {isActivating ? 'Activating...' : isActive ? 'Connected' : 'Disconnected'}
      </div>
      
      {isActive && (
        <>
            <div style={{ marginBottom: '10px' }}>
                <b>Chain ID:</b> {chainId}
            </div>
            <div style={{ marginBottom: '10px' }}>
                <b>Address:</b> {accounts ? accounts[0] : ''}
            </div>
            <div style={{ marginBottom: '10px' }}>
                <b>Balance:</b> {balance} ETH
            </div>
        </>
      )}

      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
            Error: {error}
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        {!isActive ? (
             <button onClick={connect} disabled={isActivating} style={{ padding: '10px 20px' }}>
                Connect MetaMask
             </button>
        ) : (
             <button onClick={disconnect} style={{ padding: '10px 20px' }}>
                Disconnect
             </button>
        )}
      </div>
    </div>
  )
}
