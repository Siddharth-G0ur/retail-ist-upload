import { Tabs, Tab } from '@mui/material'
import type { PageId } from '../../App'
import styles from './Sidebar.module.css'

interface SidebarProps {
  activePage: PageId
  setActivePage: (page: PageId) => void
}

const retailChildren: { id: PageId; label: string }[] = [
  { id: 'retailDataInput', label: 'Retail Data Input' },
  { id: 'retailProductionPlan', label: 'Retail Production Plan' },
  { id: 'retailISTOutward', label: 'Retail IST Outward Upload' },
]

function GreenCircle({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ flexShrink: 0 }}>
      <circle cx="6" cy="6" r="5" fill="#4caf50" />
    </svg>
  )
}

function BlackCircle({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" style={{ flexShrink: 0 }}>
      <circle cx="5" cy="5" r="4" fill="#444" />
    </svg>
  )
}

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <div data-testid="production_planning_sidebar" className={styles.sidebarContainer}>
      <div className={styles.sidebarContent}>
        <div className={styles.sidebarHeading}>Production Planning</div>
        <div className={styles.tabItemsContainer}>

          {/* Retail parent with children */}
          <div className={styles.parentTabContainer}>
            <div role="button" tabIndex={0} className={`${styles.parentTab} ${styles.activeParent}`}>
              <GreenCircle size={12} />
              <span className={styles.parentLabel}>Retail</span>
            </div>
            <div className={styles.childrenContainer}>
              {retailChildren.map(item => {
                const isActive = activePage === item.id
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    className={`${styles.childTabItem} ${isActive ? styles.activeChild : ''}`}
                    onClick={() => setActivePage(item.id)}
                    onKeyDown={e => e.key === 'Enter' && setActivePage(item.id)}
                  >
                    {isActive ? <GreenCircle size={10} /> : <BlackCircle size={10} />}
                    <span className={styles.childLabel}>{item.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Secondary MUI tabs (e.g. B2B channel) */}
          <Tabs
            orientation="vertical"
            value={false}
            aria-label="Production Planning Tabs"
            sx={{
              '& .MuiTab-root': {
                fontSize: '13px',
                textTransform: 'none',
                alignItems: 'flex-start',
                minHeight: 36,
                padding: '7px 16px 7px 24px',
                color: '#555',
                fontFamily: 'Inter, sans-serif',
                gap: '8px',
              },
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-iconWrapper': { marginRight: 0 },
            }}
          >
            {['Data Input', 'Production Plan', 'Archives', 'Config Management'].map(label => (
              <Tab
                key={label}
                icon={<BlackCircle size={10} />}
                iconPosition="start"
                label={label}
                tabIndex={-1}
              />
            ))}
          </Tabs>

        </div>
      </div>
    </div>
  )
}
