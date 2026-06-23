"use client"

import type { QuotationData, LineItem } from "@/lib/quotation-types"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { SignaturePad } from "@/components/signature-pad"

type Props = {
  data: QuotationData
  onChange: (patch: Partial<QuotationData>) => void
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-primary">{title}</h3>
      <div className="grid gap-3">{children}</div>
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  textarea,
  type = "text",
  placeholder,
}: {
  label: string
  value: string | number
  onChange: (v: string) => void
  textarea?: boolean
  type?: string
  placeholder?: string
}) {
  return (
    <div className="grid gap-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {textarea ? (
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="resize-none"
        />
      ) : (
        <Input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      )}
    </div>
  )
}

export function QuotationForm({ data, onChange }: Props) {
  const updateItem = (id: string, patch: Partial<LineItem>) => {
    onChange({
      items: data.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    })
  }

  const addItem = () => {
    onChange({
      items: [...data.items, { id: crypto.randomUUID(), description: "", unitPrice: 0, quantity: 1 }],
    })
  }

  const removeItem = (id: string) => {
    onChange({ items: data.items.filter((it) => it.id !== id) })
  }

  return (
    <div className="grid gap-4">
      <Section title="ข้อมูลเอกสาร">
        <div className="grid grid-cols-2 gap-3">
          <Field label="ชื่อเอกสาร" value={data.docTitle} onChange={(v) => onChange({ docTitle: v })} />
          <Field label="ประเภท (ต้นฉบับ/สำเนา)" value={data.copyLabel} onChange={(v) => onChange({ copyLabel: v })} />
          <Field label="วันที่" value={data.docDate} onChange={(v) => onChange({ docDate: v })} />
          <Field label="เลขที่" value={data.docNumber} onChange={(v) => onChange({ docNumber: v })} />
        </div>
      </Section>

      <Section title="ข้อมูลผู้ออกบิล">
        <Field label="ชื่อ" value={data.sellerName} onChange={(v) => onChange({ sellerName: v })} />
        <Field label="ที่อยู่" value={data.sellerAddress} onChange={(v) => onChange({ sellerAddress: v })} textarea />
        <div className="grid grid-cols-2 gap-3">
          <Field label="อีเมล" value={data.sellerEmail} onChange={(v) => onChange({ sellerEmail: v })} />
          <Field label="เบอร์ติดต่อ" value={data.sellerPhone} onChange={(v) => onChange({ sellerPhone: v })} />
        </div>
      </Section>

      <Section title="ข้อมูลลูกค้า">
        <Field label="ชื่อบริษัท / ลูกค้า" value={data.customerName} onChange={(v) => onChange({ customerName: v })} />
        <Field
          label="ที่อยู่"
          value={data.customerAddress}
          onChange={(v) => onChange({ customerAddress: v })}
          textarea
        />
        <Field
          label="เลขประจำตัวผู้เสียภาษี"
          value={data.customerTaxId}
          onChange={(v) => onChange({ customerTaxId: v })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Field
            label="ชื่อผู้ติดต่อ"
            value={data.customerContact}
            onChange={(v) => onChange({ customerContact: v })}
          />
          <Field label="เบอร์ติดต่อ" value={data.customerPhone} onChange={(v) => onChange({ customerPhone: v })} />
        </div>
        <Field label="อีเมล" value={data.customerEmail} onChange={(v) => onChange({ customerEmail: v })} />
      </Section>

      <Section title="รายการสินค้า / บริการ">
        {data.items.map((item, idx) => (
          <div key={item.id} className="grid gap-2 rounded-md border bg-background p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">รายการที่ {idx + 1}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-destructive"
                onClick={() => removeItem(item.id)}
                aria-label="ลบรายการ"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Textarea
              value={item.description}
              onChange={(e) => updateItem(item.id, { description: e.target.value })}
              placeholder="รายละเอียด"
              rows={3}
              className="resize-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs text-muted-foreground">ราคา/หน่วย</Label>
                <Input
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })}
                />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs text-muted-foreground">จำนวน</Label>
                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) || 0 })}
                />
              </div>
            </div>
          </div>
        ))}
        <Button type="button" variant="outline" onClick={addItem} className="w-full bg-transparent">
          <Plus className="mr-1 h-4 w-4" /> เพิ่มรายการ
        </Button>
        <div className="grid gap-1.5">
          <Label className="text-xs text-muted-foreground">อัตราภาษีมูลค่าเพิ่ม (%)</Label>
          <Input
            type="number"
            value={data.vatRate}
            onChange={(e) => onChange({ vatRate: Number(e.target.value) || 0 })}
          />
        </div>
      </Section>

      <Section title="หมายเหตุ">
        <Field label="Remark" value={data.remark} onChange={(v) => onChange({ remark: v })} />
        <Field label="หมายเหตุเพิ่มเติม" value={data.remarkNote} onChange={(v) => onChange({ remarkNote: v })} />
      </Section>

      <Section title="เงื่อนไขการชำระเงิน">
        <Field label="หัวข้อ" value={data.paymentTitle} onChange={(v) => onChange({ paymentTitle: v })} />
        <Field label="วิธีการชำระ" value={data.paymentMethod} onChange={(v) => onChange({ paymentMethod: v })} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="ธนาคาร" value={data.bankName} onChange={(v) => onChange({ bankName: v })} />
          <Field label="ชื่อบัญชี" value={data.bankAccountName} onChange={(v) => onChange({ bankAccountName: v })} />
        </div>
        <Field
          label="เลขที่บัญชี"
          value={data.bankAccountNumber}
          onChange={(v) => onChange({ bankAccountNumber: v })}
        />
      </Section>

      <Section title="ลายเซ็น">
        <div className="grid grid-cols-2 gap-3">
          <Field label="หัวข้อผู้วางบิล" value={data.billerLabel} onChange={(v) => onChange({ billerLabel: v })} />
          <Field label="ชื่อผู้วางบิล" value={data.billerName} onChange={(v) => onChange({ billerName: v })} />
          <Field label="วันที่ (ผู้วางบิล)" value={data.billerDate} onChange={(v) => onChange({ billerDate: v })} />
          <Field
            label="หัวข้อลูกค้า"
            value={data.customerApproveLabel}
            onChange={(v) => onChange({ customerApproveLabel: v })}
          />
        </div>
        <div className="grid gap-1.5">
          <Label className="text-xs text-muted-foreground">ลายเซ็นผู้วางบิล (ลากเมาส์ / ใช้นิ้วเซ็น)</Label>
          <SignaturePad
            value={data.billerSignature}
            onChange={(dataUrl) => onChange({ billerSignature: dataUrl })}
          />
        </div>
      </Section>
    </div>
  )
}
