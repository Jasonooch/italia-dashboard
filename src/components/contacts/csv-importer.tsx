'use client'

import { useState, ChangeEvent } from 'react'
import { useRouter } from 'next/navigation'
import Papa from 'papaparse'
import { ContactImportRow, ContactImportResult } from '@/types/contacts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Upload, Download, FileText, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

type ImportStep = 'upload' | 'preview' | 'importing' | 'complete'

export function CSVImporter() {
  const router = useRouter()
  const [step, setStep] = useState<ImportStep>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [parsedData, setParsedData] = useState<ContactImportRow[]>([])
  const [importResult, setImportResult] = useState<ContactImportResult | null>(null)

  const transformHeader = (header: string): string => {
    // Normalize column names to match ContactImportRow fields
    const normalized = header.toLowerCase().trim().replace(/[_\s]+/g, '')

    const mapping: Record<string, string> = {
      'firstname': 'firstName',
      'first': 'firstName',
      'lastname': 'lastName',
      'last': 'lastName',
      'email': 'email',
      'phone': 'phone',
      'phonenumber': 'phone',
      'type': 'contactType',
      'contacttype': 'contactType',
      'program': 'program',
      'position': 'position',
      'status': 'playerStatus',
      'playerstatus': 'playerStatus',
      'school': 'education',
      'education': 'education',
      'graduationyear': 'graduationYear',
      'gradyear': 'graduationYear',
      'location': 'currentLocation',
      'city': 'city',
      'currentlocation': 'currentLocation',
      'lineage': 'lineage',
      'heritage': 'lineage',
      'street': 'street',
      'streetaddress': 'street',
      'address': 'street',
      'state': 'state',
      'zip': 'zip',
      'zipcode': 'zip',
      'postalcode': 'zip',
      'country': 'country',
      'notes': 'notes',
      'tags': 'tags',
    }

    return mapping[normalized] || header
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleParseFile = () => {
    if (!file) {
      toast.error('Please select a file first')
      return
    }

    Papa.parse(file, {
      header: true,
      transformHeader,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as ContactImportRow[]
        setParsedData(data)
        setStep('preview')
        toast.success(`Parsed ${data.length} rows from CSV`)
      },
      error: (error) => {
        console.error('CSV parse error:', error)
        toast.error('Failed to parse CSV file')
      },
    })
  }

  const handleImport = async () => {
    setStep('importing')

    try {
      const response = await fetch('/api/contacts/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacts: parsedData }),
      })

      if (!response.ok) {
        throw new Error('Failed to import contacts')
      }

      const result: ContactImportResult = await response.json()
      setImportResult(result)
      setStep('complete')

      if (result.success > 0) {
        toast.success(`Successfully imported ${result.success} contact(s)`)
      }
      if (result.failed > 0) {
        toast.error(`Failed to import ${result.failed} contact(s)`)
      }
    } catch (error) {
      console.error('Import error:', error)
      toast.error('Failed to import contacts')
      setStep('preview')
    }
  }

  const handleDownloadTemplate = () => {
    const headers = [
      'First Name',
      'Last Name',
      'Email',
      'Phone',
      'Contact Type',
      'Program',
      'Position',
      'Player Status',
      'Education',
      'Graduation Year',
      'Current Location',
      'Lineage',
      'Street',
      'City',
      'State',
      'Zip',
      'Country',
      'Notes',
      'Tags',
    ]

    const sampleData = [
      [
        'John',
        'Doe',
        'john.doe@example.com',
        '555-1234',
        'player',
        'mens',
        'Attack',
        'candidate',
        'University of Example',
        '2025',
        'Los Angeles, CA',
        'Grandfather from Rome',
        '123 Main St',
        'Los Angeles',
        'CA',
        '90001',
        'USA',
        'Contacted at tryout',
        '2024-tryout, priority',
      ],
    ]

    const csv = [
      headers.join(','),
      ...sampleData.map(row => row.map(cell => {
        if (cell.includes(',')) return `"${cell}"`
        return cell
      }).join(',')),
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'contacts-template.csv'
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)

    toast.success('Template downloaded')
  }

  const handleReset = () => {
    setStep('upload')
    setFile(null)
    setParsedData([])
    setImportResult(null)
  }

  const handleViewContacts = () => {
    router.push('/dashboard/contacts')
    router.refresh()
  }

  return (
    <div className="space-y-6">
      {/* Upload Step */}
      {step === 'upload' && (
        <Card>
          <CardHeader>
            <CardTitle>Upload CSV File</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-12">
              <Upload className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-4">
                Select a CSV file to import contacts
              </p>
              <Input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="max-w-xs"
              />
              {file && (
                <p className="text-sm text-muted-foreground mt-2">
                  Selected: {file.name}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={handleDownloadTemplate}>
                <Download className="mr-2 h-4 w-4" />
                Download Template
              </Button>
              <Button onClick={handleParseFile} disabled={!file}>
                <FileText className="mr-2 h-4 w-4" />
                Parse File
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Preview Step */}
      {step === 'preview' && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Preview ({parsedData.length} contacts)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>First Name</TableHead>
                      <TableHead>Last Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Program</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {parsedData.slice(0, 10).map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.firstName}</TableCell>
                        <TableCell>{row.lastName}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell>{row.contactType || 'player'}</TableCell>
                        <TableCell>{row.program || '-'}</TableCell>
                        <TableCell>{row.playerStatus || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {parsedData.length > 10 && (
                <p className="text-sm text-muted-foreground mt-4">
                  Showing first 10 of {parsedData.length} rows
                </p>
              )}
            </CardContent>
          </Card>

          <div className="flex items-center justify-end gap-4">
            <Button variant="outline" onClick={handleReset}>
              Cancel
            </Button>
            <Button onClick={handleImport}>
              Import {parsedData.length} Contact{parsedData.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </div>
      )}

      {/* Importing Step */}
      {step === 'importing' && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <p className="text-lg font-medium">Importing contacts...</p>
            <p className="text-sm text-muted-foreground">This may take a moment</p>
          </CardContent>
        </Card>
      )}

      {/* Complete Step */}
      {step === 'complete' && importResult && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardContent className="flex items-center gap-4 py-6">
                <CheckCircle2 className="h-12 w-12 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{importResult.success}</p>
                  <p className="text-sm text-muted-foreground">Successfully Imported</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center gap-4 py-6">
                <XCircle className="h-12 w-12 text-red-600" />
                <div>
                  <p className="text-2xl font-bold">{importResult.failed}</p>
                  <p className="text-sm text-muted-foreground">Failed to Import</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {importResult.errors.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Import Errors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {importResult.errors.map((error, index) => (
                    <div
                      key={index}
                      className="p-3 bg-destructive/10 rounded-md border border-destructive/20"
                    >
                      <p className="text-sm font-medium text-destructive">
                        Row {error.row}: {error.error}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {JSON.stringify(error.data)}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex items-center justify-end gap-4">
            <Button variant="outline" onClick={handleReset}>
              Import Another File
            </Button>
            <Button onClick={handleViewContacts}>View Contacts</Button>
          </div>
        </div>
      )}
    </div>
  )
}
