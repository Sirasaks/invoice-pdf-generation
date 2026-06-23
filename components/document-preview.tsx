"use client"

import { useEffect, useRef, useState } from "react"
import type { QuotationData } from "@/lib/quotation-types"
import { QuotationDocument } from "@/components/quotation-document"

const DOC_WIDTH = 794

export function DocumentPreview({ data }: { data: QuotationData }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const docRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [docHeight, setDocHeight] = useState<number | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const doc = docRef.current
    if (!container || !doc) return

    const recompute = () => {
      const available = container.clientWidth
      const next = Math.min(1, available / DOC_WIDTH)
      setScale(next)
      setDocHeight(doc.offsetHeight * next)
    }

    recompute()

    const ro = new ResizeObserver(recompute)
    ro.observe(container)
    ro.observe(doc)
    return () => ro.disconnect()
  }, [data])

  return (
    <div ref={containerRef} className="flex w-full justify-center">
      {/* Reserve the scaled width + height so layout matches the transform */}
      <div
        style={{
          width: DOC_WIDTH * scale,
          height: docHeight ?? undefined,
        }}
      >
        <div
          ref={docRef}
          className="rounded-md border bg-white shadow-sm"
          style={{
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <QuotationDocument data={data} />
        </div>
      </div>
    </div>
  )
}
