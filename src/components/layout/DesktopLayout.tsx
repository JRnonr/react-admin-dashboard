import React from 'react'
import { Layout } from 'antd'
import Sidebar from './sidebar'
import Headerbar from './headerbar'

const DesktopLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Layout style={{ 
      minHeight: '100vh',
      background: 'var(--color-bg-primary)'
    }}>
      <Sidebar />
      <Layout style={{ background: 'var(--color-bg-primary)' }}>
        <Headerbar />
        <Layout.Content style={{ 
          margin: '24px', 
          padding: '24px', 
          background: 'var(--color-bg-primary)',
          color: 'var(--color-text-primary)'
        }}>
          {children}
        </Layout.Content>
      </Layout>
    </Layout>
  )
}

export default DesktopLayout 