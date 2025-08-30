import React from 'react'
import { Button, Tooltip } from 'antd'
import { SunOutlined, MoonOutlined } from '@ant-design/icons'
import useTheme from '../hooks/useTheme'
import styles from './ThemeToggle.module.css'

const ThemeToggle: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <Tooltip title={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}>
      <Button
        type="text"
        size="small"
        icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
        onClick={toggleTheme}
        className={styles.themeToggleBtn}
      />
    </Tooltip>
  )
}

export default ThemeToggle 