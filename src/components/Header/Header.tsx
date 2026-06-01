import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header} data-testid="header">
      <div className={styles.logo}>
        <svg viewBox="0 0 130 42" className={styles.logoSvg} aria-label="Licious Logo">
          <text x="2" y="34" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="36" fill="#c8102e">licious</text>
        </svg>
      </div>
      <div className={styles.userSection}>
        <div className={styles.userMenu}>
          <AccountCircleOutlinedIcon sx={{ fontSize: 25, color: '#555' }} />
          <span className={styles.email}>om.fuke@licious.com</span>
          <KeyboardArrowDownIcon sx={{ fontSize: 18, color: '#555' }} />
        </div>
      </div>
    </header>
  )
}
