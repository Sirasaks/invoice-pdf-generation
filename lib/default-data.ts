import type { QuotationData } from './quotation-types'

export const defaultData: QuotationData = {
  docTitle: 'ใบแจ้งหนี้ / ใบวางบิล',
  copyLabel: 'ต้นฉบับ',
  docDate: '25/01/2568',
  docNumber: 'QT062568-012',

  sellerName: 'ศศิวรรณ ทันใจ',
  sellerAddress:
    '1/118 หมู่ที่ 7 ตำบล อ้อมใหญ่ อำเภอสามพราน\nจังหวัด นครปฐม 73160',
  sellerEmail: '',
  sellerPhone: '089-496-2007',

  customerName: 'บริษัท ยูบิลลี่ เอ็นเตอร์ไพรส์ จำกัด (มหาชน) (สำนักงานใหญ่)',
  customerAddress:
    '179 อาคารบางกอกซิตี้ทาวเวอร์ ชั้น 10 ถนนสาทรใต้\nแขวงทุ่งมหาเมฆ เขตสาทร กรุงเทพมหานคร 10120',
  customerTaxId: '0107551000177',
  customerContact: 'คุณพต',
  customerPhone: '(02) 625-1188',
  customerEmail: '',

  items: [
    {
      id: '1',
      description:
        'งานรายการแฉ  (เหมาติดตั้ง-จัดเก็บ)\nติดตั้ง จัดวาง รื้อถอน เก็บกลับ\nอุปกรณ์ระบบสายไฟ',
      unitPrice: 11000,
      quantity: 1,
    },
  ],

  vatRate: 0,

  remark: 'รายการแฉ',
  remarkNote: 'ติดตั้ง - รื้อถอน วันที่ 26.06.2568',
  paymentTitle: 'เงื่อนไขการชำระเงิน',
  paymentMethod: 'เงินสด / โอนเข้าบัญชี',
  bankName: 'ธนาคารไทยพาณิชย์',
  bankAccountName: 'ศศิวรรณ ทันใจ',
  bankAccountNumber: '366-430302-6',

  billerLabel: 'ผู้วางบิล',
  billerName: 'น.ส.ศศิวรรณ ทันใจ',
  billerSignature: '',
  billerDate: '25/06/2568',
  customerApproveLabel: 'ลูกค้าอนุมัติ',
  customerDate: '',
}
