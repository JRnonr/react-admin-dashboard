import React from 'react'
import { Space } from 'antd'

export interface PageHeaderProps {
  title: React.ReactNode
  icon?: React.ReactNode
  extra?: React.ReactNode
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, icon, extra }) => {
  return (
    <div className="page-header">
      <div className="page-header-title">
        {icon ? <span className="page-header-icon">{icon}</span> : null}
        <span className="page-header-text">{title}</span>
      </div>
      {extra ? <div className="page-header-extra"><Space size={8} align="center">{extra}</Space></div> : null}
    </div>
  )
}

export default PageHeader 