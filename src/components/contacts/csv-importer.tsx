'use client'

import { useState, ChangeEvent } from 'react'
import { useRouter } from 'next/navigation'
import Papa from 'papaparse'
import { ContactImportResult } from '@/types/contacts'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Upload, Download, FileText, CheckCircle2, XCircle, Loader2, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

type ImportStep = 'upload' | 'mapping' | 'preview' | 'importing' | 'complete'

export function CSVImporter() {
  const router = useRouter()
  const [step, setStep] = useState<ImportStep>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [csvHeaders, setCsvHeaders] = useState<string[]>([])
  const [rawData, setRawData] = useState<Record<string, unknown>[]>([])
  const [fieldMapping, setFieldMapping] = useState<Record<string, string>>({})
  const [mappedData, setMappedData] = useState<Record<string, unknown>[]>([])
  const [importResult, setImportResult] = useState<ContactImportResult | null>(null)

  const contactFields = [
    { value: '', label: 'Skip this column' },
    { value: 'firstName', label: 'First Name *', required: true },
    { value: 'lastName', label: 'Last Name *', required: true },
    { value: 'email', label: 'Email *', required: true },
    { value: 'phone', label: 'Phone' },
    { value: 'program', label: 'Program' },
    { value: 'lineage', label: 'Lineage (closest Italian relative)' },
    { value: 'dateOfBirth', label: 'Date of Birth' },
    { value: 'position', label: 'Position' },
    { value: 'highSchool', label: 'High School' },
    { value: 'education', label: 'College' },
    { value: 'professionalExperience', label: 'Professional Experience' },
    { value: 'city', label: 'Town/City' },
    { value: 'state', label: 'State' },
    { value: 'country', label: 'Country' },
    { value: 'highlightTape', label: 'Highlight Tape Link' },
    { value: 'contactType', label: 'Contact Type (player/donor/coach)' },
    { value: 'playerStatus', label: 'Player Status (candidate/pending/citizen)' },
    { value: 'graduationYear', label: 'Graduation Year' },
    { value: 'currentLocation', label: 'Current Location' },
    { value: 'street', label: 'Street Address' },
    { value: 'zip', label: 'Zip Code' },
    { value: 'notes', label: 'Notes' },
    { value: 'tags', label: 'Tags (comma-separated)' },
  ]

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
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as Record<string, unknown>[]
        const headers = results.meta.fields || []

        setCsvHeaders(headers)
        setRawData(data)

        // Auto-suggest mappings based on header names
        const autoMapping: Record<string, string> = {}
        headers.forEach(header => {
          const normalized = header.toLowerCase().trim().replace(/[_\s]+/g, '').replace(/[?:]/g, '')

          // Common mapping patterns
          const patterns: Record<string, string> = {
            'firstname': 'firstName',
            'first': 'firstName',
            'lastname': 'lastName',
            'last': 'lastName',
            'email': 'email',
            'emailaddress': 'email',
            'phone': 'phone',
            'phonenumber': 'phone',
            'pleaseselectyourinterestinitalialacrosse': 'program',
            'interest': 'program',
            'program': 'program',
            'whoisyourclosestitalianborn relative': 'lineage',
            'whoisyourclosestitalianrelative': 'lineage',
            'closestitalianrelative': 'lineage',
            'italianrelative': 'lineage',
            'lineage': 'lineage',
            'heritage': 'lineage',
            'dateofbirth': 'dateOfBirth',
            'dob': 'dateOfBirth',
            'birthdate': 'dateOfBirth',
            'position': 'position',
            'highschoolattended': 'highSchool',
            'highschool': 'highSchool',
            'collegeattended': 'education',
            'college': 'education',
            'professionalexperience': 'professionalExperience',
            'proexperience': 'professionalExperience',
            'townofresidence': 'city',
            'town': 'city',
            'city': 'city',
            'stateofresidence': 'state',
            'state': 'state',
            'countryofresidence': 'country',
            'country': 'country',
            'linktohighlighttapeifavailable': 'highlightTape',
            'highlighttape': 'highlightTape',
            'highlight': 'highlightTape',
            'tape': 'highlightTape',
            'video': 'highlightTape',
            'type': 'contactType',
            'contacttype': 'contactType',
            'status': 'playerStatus',
            'playerstatus': 'playerStatus',
            'school': 'education',
            'education': 'education',
            'graduationyear': 'graduationYear',
            'gradyear': 'graduationYear',
            'location': 'currentLocation',
            'currentlocation': 'currentLocation',
            'street': 'street',
            'streetaddress': 'street',
            'address': 'street',
            'zip': 'zip',
            'zipcode': 'zip',
            'postalcode': 'zip',
            'notes': 'notes',
            'tags': 'tags',
          }

          if (patterns[normalized]) {
            autoMapping[header] = patterns[normalized]
          }
        })

        setFieldMapping(autoMapping)
        setStep('mapping')
        toast.success(`Loaded ${data.length} rows with ${headers.length} columns`)
      },
      error: (error) => {
        console.error('CSV parse error:', error)
        toast.error('Failed to parse CSV file')
      },
    })
  }

  const handleMappingComplete = () => {
    // Check if required fields are mapped
    const requiredFields = ['firstName', 'lastName', 'email']
    const mappedFields = Object.values(fieldMapping).filter(Boolean)
    const missingRequired = requiredFields.filter(field => !mappedFields.includes(field))

    if (missingRequired.length > 0) {
      toast.error(`Missing required field mappings: ${missingRequired.join(', ')}`)
      return
    }

    // Transform raw data using the mapping
    const transformed = rawData.map(row => {
      const mappedRow: Record<string, unknown> = {}

      Object.entries(fieldMapping).forEach(([csvColumn, contactField]) => {
        if (contactField && row[csvColumn] !== undefined) {
          mappedRow[contactField] = row[csvColumn]
        }
      })

      return mappedRow
    })

    setMappedData(transformed)
    setStep('preview')
    toast.success('Field mapping applied successfully')
  }

  const handleImport = async () => {
    setStep('importing')

    try {
      const response = await fetch('/api/contacts/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacts: mappedData }),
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
      'Phone Number',
      'Please select your interest in Italia Lacrosse',
      'Who is your closest Italian born relative?',
      'Date of Birth',
      'Position',
      'High School Attended',
      'College Attended',
      'Professional Experience',
      'Town of Residence',
      'State of Residence',
      'Country of Residence',
      'Link to highlight tape if available',
      'Notes',
      'Tags',
    ]

    const sampleData = [
      [
        'John',
        'Doe',
        'john.doe@example.com',
        '555-1234',
        'Men\'s',
        'Grandfather',
        '1998-05-15',
        'Attack',
        'Boston Latin School',
        'University of Notre Dame',
        'Premier Lacrosse League - 2 years',
        'Boston',
        'MA',
        'USA',
        'https://youtube.com/example',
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
    setCsvHeaders([])
    setRawData([])
    setFieldMapping({})
    setMappedData([])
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
                Next: Map Fields
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mapping Step */}
      {step === 'mapping' && (
        <Card>
          <CardHeader>
            <CardTitle>Map CSV Columns to Contact Fields</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Match your CSV columns to the contact database fields. Required fields are marked with *.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {csvHeaders.map((header) => (
                <div key={header} className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{header}</p>
                    <p className="text-xs text-muted-foreground">
                      Sample: {String(rawData[0]?.[header] || '-').substring(0, 50)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <div className="w-64">
                    <Select
                      value={fieldMapping[header] || ''}
                      onValueChange={(value) => {
                        setFieldMapping(prev => ({
                          ...prev,
                          [header]: value || '',
                        }))
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select field..." />
                      </SelectTrigger>
                      <SelectContent>
                        {contactFields.map((field) => (
                          <SelectItem key={field.value} value={field.value}>
                            {field.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-4 pt-4 border-t">
              <Button variant="outline" onClick={handleReset}>
                Cancel
              </Button>
              <Button onClick={handleMappingComplete}>
                Next: Preview Data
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
              <CardTitle>Preview ({mappedData.length} contacts)</CardTitle>
              <p className="text-sm text-muted-foreground">
                Review the mapped data before importing
              </p>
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
                    {mappedData.slice(0, 10).map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{String(row.firstName || '-')}</TableCell>
                        <TableCell>{String(row.lastName || '-')}</TableCell>
                        <TableCell>{String(row.email || '-')}</TableCell>
                        <TableCell>{String(row.contactType || 'player')}</TableCell>
                        <TableCell>{String(row.program || '-')}</TableCell>
                        <TableCell>{String(row.playerStatus || '-')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {mappedData.length > 10 && (
                <p className="text-sm text-muted-foreground mt-4">
                  Showing first 10 of {mappedData.length} rows
                </p>
              )}
            </CardContent>
          </Card>

          <div className="flex items-center justify-end gap-4">
            <Button variant="outline" onClick={() => setStep('mapping')}>
              Back to Mapping
            </Button>
            <Button onClick={handleImport}>
              Import {mappedData.length} Contact{mappedData.length !== 1 ? 's' : ''}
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
