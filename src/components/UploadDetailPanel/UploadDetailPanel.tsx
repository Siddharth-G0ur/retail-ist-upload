import { Chip, Collapse, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined'
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined'
import styles from './UploadDetailPanel.module.css'

export interface UploadRecord {
  id: number
  fileName: string
  uploadedBy: string
  uploadedAt: string
  records: number
  status: 'Success' | 'Failed'
}

type TransferStatus = 'Pending' | 'InProgress' | 'Completed'

interface ISTRow {
  id: number
  date: string
  skuName: string
  uom: string
  outwardStore: string
  outwardQty: number
  outwardStatus: TransferStatus
  inwardStore: string
  inwardQty: number
  inwardStatus: TransferStatus
}

// --- deterministic dummy data per record id ---
const SKU_NAMES = [
  'Chicken Breast Boneless 500g',
  'Mutton Keema 250g',
  'Fish Basa Fillet 400g',
  'Chicken Wings 1kg',
  'Lamb Shoulder Chops 500g',
  'Pork Belly Slices 300g',
  'Chicken Drumsticks 500g',
  'Prawns L&D 500g',
  'Chicken Thigh Boneless 400g',
  'Mutton Curry Cut 500g',
]

const UOMS = ['KG', 'UNITS']

const OUTWARD_STORES = [
  'Koramangala Hub',
  'Indiranagar DC',
  'Whitefield Hub',
  'Electronic City DC',
  'Marathahalli Hub',
]

const INWARD_STORES = [
  'HSR Layout Store',
  'JP Nagar Store',
  'Bellandur Hub',
  'Sarjapur Road Store',
  'Jayanagar Store',
  'Hebbal Store',
]

const STATUSES: TransferStatus[] = ['Pending', 'InProgress', 'Completed']

function seededPick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length]
}

function generateRows(recordId: number, count: number, baseDate: string): ISTRow[] {
  // Parse base date to get a real Date for row-level dates
  const base = new Date()
  return Array.from({ length: count }, (_, i) => {
    const seed = recordId * 31 + i * 17
    const rowDate = new Date(base)
    rowDate.setDate(base.getDate() - i)
    const y = rowDate.getFullYear()
    const m = String(rowDate.getMonth() + 1).padStart(2, '0')
    const d = String(rowDate.getDate()).padStart(2, '0')
    const formattedDate = `${y}-${m}-${d}`
    return {
      id: i + 1,
      date: formattedDate,
      skuName:       seededPick(SKU_NAMES, seed),
      uom:           seededPick(UOMS,      seed + 5),
      outwardStore:  seededPick(OUTWARD_STORES, seed + 3),
      outwardQty:    ((seed * 13) % 180) + 20,
      outwardStatus: seededPick(STATUSES,       seed + 7),
      inwardStore:   seededPick(INWARD_STORES,  seed + 11),
      inwardQty:     ((seed * 11) % 180) + 20,
      inwardStatus:  seededPick(STATUSES,       seed + 13),
    }
  })
}

// colour map — shared for both outward and inward
const STATUS_CHIP: Record<TransferStatus, { bg: string; color: string }> = {
  Pending:    { bg: '#fdecea', color: '#c62828' },
  InProgress: { bg: '#fff3e0', color: '#e65100' },
  Completed:  { bg: '#e8f5e9', color: '#2e7d32' },
}

const HEAD_SX  = { fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, color: '#444', backgroundColor: '#f7f7f7', whiteSpace: 'nowrap' as const }
const CELL_SX  = { fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#333' }

interface Props {
  record: UploadRecord | null
  onClose: () => void
}

export default function UploadDetailPanel({ record, onClose }: Props) {
  const rows = record
    ? generateRows(record.id, Math.max(record.records > 0 ? Math.min(record.records, 8) : 5, 5), record.uploadedAt)
    : []

  return (
    <Collapse in={!!record} unmountOnExit timeout={220}>
      {record && (
        <div className={styles.panel}>
          {/* ── Header ── */}
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <PersonOutlinedIcon sx={{ fontSize: 16, color: '#666' }} />
              <span className={styles.uploader}>{record.uploadedBy}</span>
            </div>
            <div className={styles.headerRight}>
              <InsertDriveFileOutlinedIcon sx={{ fontSize: 15, color: '#888' }} />
              <span className={styles.fileName}>{record.fileName}</span>
              <IconButton size="small" onClick={onClose} sx={{ ml: 1 }}>
                <CloseIcon sx={{ fontSize: 16, color: '#666' }} />
              </IconButton>
            </div>
          </div>

          {/* ── Detail table or NA state ── */}
          {record.status === 'Failed' ? (
            <div className={styles.naState}>NA</div>
          ) : null}
          {record.status !== 'Failed' && <TableContainer className={styles.tableContainer}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  {['Date', 'SKU Name', 'UOM', 'Outward Store', 'Outward QTY', 'Outward Status', 'Inward Store', 'Inward QTY', 'Inward Status'].map(h => (
                    <TableCell key={h} sx={HEAD_SX}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map(row => (
                  <TableRow key={row.id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell sx={{ ...CELL_SX, whiteSpace: 'nowrap' }}>{row.date}</TableCell>
                    <TableCell sx={CELL_SX}>{row.skuName}</TableCell>
                    <TableCell sx={{ ...CELL_SX, whiteSpace: 'nowrap' }}>{row.uom}</TableCell>
                    <TableCell sx={{ ...CELL_SX, whiteSpace: 'nowrap' }}>{row.outwardStore}</TableCell>
                    <TableCell sx={{ ...CELL_SX, textAlign: 'right' }}>{row.outwardQty}</TableCell>
                    <TableCell sx={CELL_SX}>
                      <Chip
                        size="small"
                        label={row.outwardStatus}
                        sx={{
                          fontSize: '11px',
                          fontFamily: 'Inter, sans-serif',
                          height: 22,
                          backgroundColor: STATUS_CHIP[row.outwardStatus].bg,
                          color: STATUS_CHIP[row.outwardStatus].color,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ ...CELL_SX, whiteSpace: 'nowrap' }}>{row.inwardStore}</TableCell>
                    <TableCell sx={{ ...CELL_SX, textAlign: 'right', color: row.outwardStatus !== 'Completed' ? '#bbb' : undefined }}>
                      {row.outwardStatus !== 'Completed' ? 'NA' : row.inwardQty}
                    </TableCell>
                    <TableCell sx={CELL_SX}>
                      {row.outwardStatus !== 'Completed' ? (
                        <span style={{ color: '#bbb', fontSize: '12px', fontFamily: 'Inter, sans-serif' }}>NA</span>
                      ) : (
                        <Chip
                          size="small"
                          label={row.inwardStatus}
                          sx={{
                            fontSize: '11px',
                            fontFamily: 'Inter, sans-serif',
                            height: 22,
                            backgroundColor: STATUS_CHIP[row.inwardStatus].bg,
                            color: STATUS_CHIP[row.inwardStatus].color,
                          }}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>}
        </div>
      )}
    </Collapse>
  )
}
