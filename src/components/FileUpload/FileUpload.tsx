import { useRef, useState, useEffect } from 'react'
import type { DragEvent } from 'react'
import { Button } from '@mui/material'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import styles from './FileUpload.module.css'

interface FileUploadProps {
  testId?: string
  title: string
  updatedAt?: string
  selectedFile?: File | null
  onFileChange?: (file: File | null) => void
}

export default function FileUpload({ testId, title, updatedAt, selectedFile: externalFile, onFileChange }: FileUploadProps) {
  const [dragging, setDragging] = useState(false)
  const [internalFile, setInternalFile] = useState<File | null>(null)
  const selectedFile = externalFile !== undefined ? externalFile : internalFile
  const inputRef = useRef<HTMLInputElement>(null)

  // Reset native input when file is cleared externally (e.g. after submit)
  useEffect(() => {
    if (externalFile === null && inputRef.current) {
      inputRef.current.value = ''
      setInternalFile(null)
    }
  }, [externalFile])

  function handleFile(file: File | null) {
    if (file && !file.name.endsWith('.csv')) return
    setInternalFile(file)
    onFileChange?.(file)
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0] ?? null
    handleFile(file)
  }

  return (
    <div data-testid={testId} className={styles.container}>
      <div className={styles.uploadHeaderContainer}>
        <div className={styles.uploadHeaderMain}>
          <div data-testid={`${testId}-title`} className={styles.uploadTitle}>{title}</div>
          {updatedAt && (
            <div data-testid={`${testId}_updatedAt`} className={styles.updatedAt}>{updatedAt}</div>
          )}
        </div>
      </div>
      <div data-testid="file_upload_cmp">
        <div
          className={`${styles.uploadAction} ${dragging ? styles.dragging : ''}`}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div data-testid={`${testId}_file_name_label`} className={styles.uploadLabel}>
            {selectedFile ? selectedFile.name : 'Upload or Drop CSV file here'}
          </div>
          <div className={styles.buttonContainer}>
            <input
              data-testid={`${testId}_file_upload_input`}
              ref={inputRef}
              className={styles.inputFileStyle}
              type="file"
              accept=".csv"
              onChange={e => handleFile(e.target.files?.[0] ?? null)}
            />
            <Button
              variant="contained"
              endIcon={<UploadFileIcon />}
              onClick={() => inputRef.current?.click()}
              sx={{
                backgroundColor: '#c8102e',
                '&:hover': { backgroundColor: '#a50e25' },
                textTransform: 'none',
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                boxShadow: 'none',
              }}
            >
              Browse File
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
