import React from 'react'
import { Alert, Badge } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import useOfflineStore from '../../store/offline'
import useOffline from '../../hooks/useOffline'

const OfflineIndicator: React.FC = () => {
  const { isOnline } = useOffline()
  const { pendingActions } = useOfflineStore()

  if (isOnline) {
    return null
  }

  return (
    <Alert
      message={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CloseCircleOutlined />
          <span>当前处于离线状态</span>
          {pendingActions.length > 0 && (
            <Badge count={pendingActions.length} size="small" />
          )}
        </div>
      }
      description={`有 ${pendingActions.length} 个操作等待同步`}
      type="warning"
      showIcon={false}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1001,
        borderRadius: 0
      }}
    />
  )
}

export default OfflineIndicator 