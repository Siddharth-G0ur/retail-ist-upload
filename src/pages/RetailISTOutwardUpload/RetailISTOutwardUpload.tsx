import { useState } from 'react'
import {
  Button,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip,
} from '@mui/material'
import DownloadIcon from '@mui/icons-material/Download'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined'
import FileUpload from '../../components/FileUpload/FileUpload'
import UploadDetailPanel from '../../components/UploadDetailPanel/UploadDetailPanel'
import styles from './RetailISTOutwardUpload.module.css'

interface UploadRecord {
  id: number
  fileName: string
  uploadedBy: string
  uploadedAt: string
  records: number
  status: 'Success' | 'Failed'
}

const DUMMY_HISTORY: UploadRecord[] = [
  { id: 1, fileName: 'IST_Plan_20240601.csv', uploadedBy: 'om.fuke@licious.com',   uploadedAt: '01 Jun 2024, 10:32 AM', records: 245, status: 'Success' },
  { id: 2, fileName: 'IST_Plan_20240531.csv', uploadedBy: 'om.fuke@licious.com',   uploadedAt: '31 May 2024, 09:15 AM', records: 198, status: 'Success' },
  { id: 3, fileName: 'IST_Plan_20240530.csv', uploadedBy: 'priya.s@licious.com',   uploadedAt: '30 May 2024, 11:45 AM', records:   0, status: 'Failed'  },
  { id: 4, fileName: 'IST_Plan_20240529.csv', uploadedBy: 'priya.s@licious.com',   uploadedAt: '29 May 2024, 08:20 AM', records: 312, status: 'Success' },
  { id: 5, fileName: 'IST_Plan_20240528.csv', uploadedBy: 'rahul.m@licious.com',   uploadedAt: '28 May 2024, 03:10 PM', records: 187, status: 'Success' },
  { id: 6, fileName: 'IST_Plan_20240527.csv', uploadedBy: 'rahul.m@licious.com',   uploadedAt: '27 May 2024, 04:55 PM', records:   0, status: 'Failed'  },
]

const COL_SX = { fontFamily: 'Inter, sans-serif', fontSize: '13px' }
const HEAD_SX = { ...COL_SX, fontWeight: 600, color: '#444', backgroundColor: '#f7f7f7' }

export default function RetailISTOutwardUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [history, setHistory] = useState<UploadRecord[]>(DUMMY_HISTORY)
  const [nextId, setNextId] = useState(DUMMY_HISTORY.length + 1)
  const [selectedRow, setSelectedRow] = useState<UploadRecord | null>(null)

  function handleRowClick(row: UploadRecord) {
    setSelectedRow(prev => (prev?.id === row.id ? null : row))
  }

  function handleSubmit() {
    if (!selectedFile) return
    const now = new Date()
    const formatted = now.toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true,
    }).replace(',', '')
    const newRecord: UploadRecord = {
      id: nextId,
      fileName: selectedFile.name,
      uploadedBy: 'om.fuke@licious.com',
      uploadedAt: formatted,
      records: Math.floor(Math.random() * 300) + 50,
      status: 'Success',
    }
    setHistory(prev => [newRecord, ...prev])
    setNextId(n => n + 1)
    setSelectedFile(null)
  }

  return (
    <div className={styles.pageContent}>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageHeading}>Retail IST Outward Upload</h2>
        <div className={styles.sampleDownloadBtn}>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon sx={{ fontSize: 18 }} />}
            sx={{
              textTransform: 'none',
              fontFamily: 'Inter, sans-serif',
              borderColor: '#1976d2',
              color: '#1976d2',
              fontSize: '13px',
              '&:hover': { borderColor: '#1565c0', backgroundColor: '#f0f4ff' },
            }}
          >
            Download Sample CSV
          </Button>
        </div>
      </div>

      <div className={styles.pageScrollContent}>
        <div className={styles.uploadCard}>
          <div className={styles.uploadSection}>
            <FileUpload
              testId="retail_ist_outward_upload"
              title="IST Plan (CSV File)"
              selectedFile={selectedFile}
              onFileChange={setSelectedFile}
            />
            <div className={styles.submitDiv}>
              <Button
                variant="contained"
                disabled={!selectedFile}
                onClick={handleSubmit}
                sx={{
                  textTransform: 'none',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px',
                  backgroundColor: '#c8102e',
                  boxShadow: 'none',
                  '&:hover': { backgroundColor: '#a50e25', boxShadow: 'none' },
                  '&.Mui-disabled': { backgroundColor: '#e0e0e0', color: '#aaa' },
                }}
              >
                Submit
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.historySection}>
          <h3 className={styles.historyTitle}>Upload History</h3>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {['File Name', 'Uploaded By', 'Uploaded At', 'Records', 'Status'].map(h => (
                    <TableCell key={h} sx={HEAD_SX}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {history.map(row => {
                  const isActive = selectedRow?.id === row.id
                  return (
                    <TableRow
                      key={row.id}
                      hover
                      onClick={() => handleRowClick(row)}
                      sx={{
                        cursor: 'pointer',
                        '&:last-child td': { border: 0 },
                        backgroundColor: isActive ? '#f0f7ff' : undefined,
                        '& td': isActive ? { borderBottom: '1px solid #bbdefb' } : {},
                      }}
                    >
                      <TableCell sx={{ ...COL_SX, color: '#1976d2', fontWeight: 500 }}>{row.fileName}</TableCell>
                      <TableCell sx={COL_SX}>{row.uploadedBy}</TableCell>
                      <TableCell sx={COL_SX}>{row.uploadedAt}</TableCell>
                      <TableCell sx={{ ...COL_SX, color: row.status === 'Failed' ? '#999' : undefined }}>
                        {row.status === 'Failed' ? 'NA' : row.records.toLocaleString()}
                      </TableCell>
                      <TableCell sx={COL_SX}>
                        <Chip
                          size="small"
                          icon={row.status === 'Success'
                            ? <CheckCircleOutlinedIcon style={{ fontSize: 14 }} />
                            : <ErrorOutlinedIcon style={{ fontSize: 14 }} />}
                          label={row.status}
                          sx={{
                            fontSize: '12px',
                            fontFamily: 'Inter, sans-serif',
                            backgroundColor: row.status === 'Success' ? '#e8f5e9' : '#fdecea',
                            color: row.status === 'Success' ? '#2e7d32' : '#c62828',
                            '& .MuiChip-icon': {
                              color: row.status === 'Success' ? '#2e7d32' : '#c62828',
                            },
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        <UploadDetailPanel
          record={selectedRow}
          onClose={() => setSelectedRow(null)}
        />
      </div>
    </div>
  )
}
