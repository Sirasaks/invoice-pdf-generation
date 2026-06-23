"use client"

import {
  type QuotationData,
  formatMoney,
  grandTotal,
  lineTotal,
  subtotal,
  vatAmount,
} from "@/lib/quotation-types"
import { bahtText } from "@/lib/baht-text"

const MIN_ROWS = 7

export function QuotationDocument({ data }: { data: QuotationData }) {
  const sub = subtotal(data.items)
  const vat = vatAmount(data.items, data.vatRate)
  const total = grandTotal(data.items, data.vatRate)
  const emptyRows = Math.max(0, MIN_ROWS - data.items.length)

  return (
    <div
      id="quotation-document"
      className="font-thai mx-auto bg-white text-[#222] leading-snug"
      style={{ width: "794px", padding: "40px 44px" }}
    >
      {/* Header */}
      <header className="flex items-start justify-between">
        <div className="max-w-[58%]">
          <h1 className="text-[19px] font-bold text-[#111]">{data.sellerName}</h1>
          <div className="mt-1 whitespace-pre-line text-[12.5px] text-[#333]">{data.sellerAddress}</div>
          <div className="mt-1 text-[12.5px] font-semibold text-[#111]">
            E-mail : <span className="font-normal">{data.sellerEmail}</span>
          </div>
          <div className="mt-1 text-[12.5px] font-semibold text-[#111]">
            เบอร์ติดต่อ <span className="font-normal">{data.sellerPhone}</span>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-[19px] font-bold text-doc-green">({data.docTitle})</h2>
          <div className="mt-1 text-[13px] font-semibold text-doc-green">{data.copyLabel}</div>
          <table className="mt-3 ml-auto text-[12.5px]">
            <tbody>
              <tr>
                <td className="pr-3 text-right font-semibold text-[#111]">วันที่</td>
                <td className="text-left text-[#333]">{data.docDate}</td>
              </tr>
              <tr>
                <td className="pr-3 text-right font-semibold text-[#111]">เลขที่</td>
                <td className="text-left text-[#333]">{data.docNumber}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </header>

      {/* Customer */}
      <div className="mt-4">
        <div className="bg-doc-green px-2 py-1 text-[13px] font-semibold text-doc-green-foreground">ลูกค้า</div>
        <div className="mt-2 text-[12.5px] text-[#222]">
          <div className="font-semibold">{data.customerName}</div>
          <div className="mt-0.5 whitespace-pre-line text-[#333]">{data.customerAddress}</div>
          {data.customerTaxId ? (
            <div className="mt-0.5 text-[#333]">เลขประจำตัวผู้เสียภาษีอากร {data.customerTaxId}</div>
          ) : null}
          <div className="mt-1 font-semibold">
            ชื่อผู้ติดต่อ : <span className="font-normal">{data.customerContact}</span>
          </div>
          <div className="font-semibold">
            เบอร์ติดต่อ : <span className="font-normal">{data.customerPhone}</span>
          </div>
          <div className="font-semibold">
            E-Mail : <span className="font-normal">{data.customerEmail}</span>
          </div>
        </div>
      </div>

      {/* Items table */}
      <table className="mt-4 w-full border-collapse text-[12.5px]">
        <thead>
          <tr className="bg-doc-green text-doc-green-foreground">
            <th className="border border-[#1f7a3d] px-2 py-1 text-center font-semibold">รายการ</th>
            <th className="w-[110px] border border-[#1f7a3d] px-2 py-1 text-center font-semibold">ราคา/หน่วย</th>
            <th className="w-[80px] border border-[#1f7a3d] px-2 py-1 text-center font-semibold">จำนวน</th>
            <th className="w-[110px] border border-[#1f7a3d] px-2 py-1 text-center font-semibold">จำนวนเงิน</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item) => (
            <tr key={item.id} className="align-top">
              <td className="whitespace-pre-line border border-[#bbb] px-2 py-1 text-left">{item.description}</td>
              <td className="border border-[#bbb] px-2 py-1 text-right tabular-nums">{formatMoney(item.unitPrice)}</td>
              <td className="border border-[#bbb] px-2 py-1 text-right tabular-nums">{formatMoney(item.quantity)}</td>
              <td className="border border-[#bbb] px-2 py-1 text-right tabular-nums">{formatMoney(lineTotal(item))}</td>
            </tr>
          ))}
          {Array.from({ length: emptyRows }).map((_, i) => (
            <tr key={`empty-${i}`}>
              <td className="border border-[#bbb] px-2 py-3">&nbsp;</td>
              <td className="border border-[#bbb] px-2 py-3" />
              <td className="border border-[#bbb] px-2 py-3" />
              <td className="border border-[#bbb] px-2 py-3" />
            </tr>
          ))}
        </tbody>
      </table>

      {/* Remark + amount in words + totals */}
      <div className="mt-2 flex items-start justify-between text-[12.5px]">
        {/* Remark (left) */}
        <div className="mt-6 max-w-[42%]">
          <div className="font-semibold">
            Remark : <span className="font-semibold">{data.remark}</span>
          </div>
          <div className="text-[#333]">{data.remarkNote}</div>
        </div>

        {/* Totals (right) with amount-in-words aligned to ยอดรวม row */}
        <table className="w-[54%]">
          <tbody>
            <tr>
              <td />
              <td className="whitespace-nowrap py-0.5 text-right text-[#333]">ยอดรวมก่อนภาษี</td>
              <td className="w-[120px] py-0.5 pl-4 text-right tabular-nums">{formatMoney(sub)}</td>
            </tr>
            <tr>
              <td />
              <td className="py-0.5 text-right text-[#333]">
                อัตราภาษี{data.vatRate ? ` (${data.vatRate}%)` : ""}
              </td>
              <td className="border-b border-[#222] py-0.5 pl-4 text-right tabular-nums">
                {data.vatRate ? formatMoney(vat) : "\u00A0"}
              </td>
            </tr>
            <tr>
              <td className="pr-2 text-center align-middle font-semibold text-[#111]">({bahtText(total)})</td>
              <td className="py-0.5 text-right font-semibold">ยอดรวม</td>
              <td
                className="py-0.5 pl-4 text-right font-semibold tabular-nums"
                style={{ borderBottom: "3px double #222" }}
              >
                {formatMoney(total)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Payment conditions */}
      <div className="mt-5">
        <div className="bg-doc-green px-2 py-1 text-[13px] font-semibold text-doc-green-foreground">
          {data.paymentTitle}
        </div>
        <div className="mt-2 text-[12.5px] text-[#222]">
          <div className="font-semibold underline">{data.paymentMethod}</div>
          <div className="mt-1 pl-4 text-[#333]">{data.bankName}</div>
          <div className="pl-4 text-[#333]">ชื่อบัญชี {data.bankAccountName}</div>
          <div className="pl-4 text-[#333]">เลขที่บัญชี {data.bankAccountNumber}</div>
        </div>
      </div>

      {/* Signatures */}
      <div className="mt-5 grid grid-cols-2 border border-[#999] text-[12.5px]">
        <div className="border-r border-[#999] p-3">
          <div className="font-semibold">{data.billerLabel}</div>
          <div className="flex h-[70px] items-center justify-center">
            {data.billerSignature ? (
              <img
                src={data.billerSignature || "/placeholder.svg"}
                alt="ลายเซ็นผู้วางบิล"
                className="max-h-[70px] max-w-[90%] object-contain"
                crossOrigin="anonymous"
              />
            ) : null}
          </div>
          <div className="text-center text-[#333]">( {data.billerName} )</div>
        </div>
        <div className="p-3">
          <div className="font-semibold">{data.customerApproveLabel}</div>
          <div className="flex h-[70px] items-end justify-center">
            <span className="text-[#333]">(.............................................)</span>
          </div>
        </div>
        <div className="border-t border-r border-[#999] px-3 py-1.5">
          วันที่ : <span className="text-[#333]">{data.billerDate}</span>
        </div>
        <div className="border-t border-[#999] px-3 py-1.5">
          วันที่ : <span className="text-[#333]">{data.customerDate}</span>
        </div>
      </div>
    </div>
  )
}
