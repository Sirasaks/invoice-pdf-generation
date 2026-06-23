// Converts a number into Thai baht text (e.g. 11000 -> "หนึ่งหมื่นหนึ่งพันบาทถ้วน")
const THAI_NUMBERS = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า']
const THAI_PLACES = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน', 'ล้าน']

function readSection(numStr: string): string {
  let result = ''
  const len = numStr.length

  for (let i = 0; i < len; i++) {
    const digit = Number.parseInt(numStr[i], 10)
    const place = len - i - 1

    if (digit === 0) continue

    if (place === 0 && digit === 1 && len > 1) {
      result += 'เอ็ด'
    } else if (place === 1 && digit === 2) {
      result += 'ยี่' + THAI_PLACES[place]
    } else if (place === 1 && digit === 1) {
      result += THAI_PLACES[place]
    } else {
      result += THAI_NUMBERS[digit] + THAI_PLACES[place]
    }
  }

  return result
}

export function bahtText(amount: number): string {
  if (Number.isNaN(amount)) return ''

  const isNegative = amount < 0
  const abs = Math.abs(amount)
  const baht = Math.floor(abs)
  const satang = Math.round((abs - baht) * 100)

  let text = ''

  if (baht === 0) {
    text = 'ศูนย์บาท'
  } else {
    // Handle millions recursively (split by 6 digits)
    const bahtStr = baht.toString()
    let remaining = bahtStr
    const chunks: string[] = []

    while (remaining.length > 6) {
      chunks.unshift(remaining.slice(-6))
      remaining = remaining.slice(0, -6)
    }
    chunks.unshift(remaining)

    let bahtWords = ''
    for (let i = 0; i < chunks.length; i++) {
      const section = readSection(chunks[i])
      if (section) {
        bahtWords += section
        if (i < chunks.length - 1) bahtWords += 'ล้าน'
      } else if (i < chunks.length - 1 && bahtWords) {
        bahtWords += 'ล้าน'
      }
    }
    text = bahtWords + 'บาท'
  }

  if (satang === 0) {
    text += 'ถ้วน'
  } else {
    text += readSection(satang.toString()) + 'สตางค์'
  }

  return (isNegative ? 'ลบ' : '') + text
}
