"use client"

import { useState } from "react"
import type { QuotationData } from "@/lib/quotation-types"
import { defaultData } from "@/lib/default-data"
import { QuotationForm } from "@/components/quotation-form"
import { DocumentPreview } from "@/components/document-preview"
import { Button } from "@/components/ui/button"
import { Download, FileText, RotateCcw } from "lucide-react"

export function QuotationEditor() {
  const [data, setData] = useState<QuotationData>(defaultData)

  const update = (patch: Partial<QuotationData>) => setData((prev) => ({ ...prev, ...patch }))

  const exportPdf = async () => {
    // Use the browser's native print engine. It renders Thai fonts and the
    // green fills correctly, and "Save as PDF" produces a real A4 document.
    if (document.fonts?.ready) {
      await document.fonts.ready
    }
    window.print()
  }

  return (
    <div className="font-thai min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold leading-none">สร้างใบเสนอราคา / ใบวางบิล</h1>
              <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">แก้ไขข้อมูลด้านซ้าย ดูตัวอย่างด้านขวา</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setData(defaultData)} className="bg-transparent">
              <RotateCcw className="h-4 w-4 sm:mr-1" /> <span className="hidden sm:inline">รีเซ็ต</span>
            </Button>
            <Button size="sm" onClick={exportPdf}>
              <Download className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">Export PDF</span>
              <span className="sm:hidden">PDF</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-6 px-3 py-4 sm:px-4 sm:py-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        {/* Left: form */}
        <div className="order-2 min-w-0 lg:order-1 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:pr-2">
          <QuotationForm data={data} onChange={update} />
        </div>

        {/* Right: preview */}
        <div className="preview-pane order-1 min-w-0 overflow-x-clip lg:order-2 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto">
          <DocumentPreview data={data} />
        </div>
      </div>
    </div>
  )
}
