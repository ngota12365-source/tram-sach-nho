// EMV QR CRC-16/CCITT-FALSE covers the payload through the "6304" header.
function checksum(text) {
  let crc = 0xffff
  for (const byte of new TextEncoder().encode(text)) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i++) {
      crc = ((crc << 1) ^ (crc & 0x8000 ? 0x1021 : 0)) & 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

function field(tag, value) {
  return tag + String(value.length).padStart(2, '0') + value
}

export function paymentCode(original, total, orderId) {
  if (!Number.isSafeInteger(total) || total <= 0 || !/^\d{1,20}$/.test(orderId))
    throw new Error('Đơn hàng không hợp lệ')
  // Accept only the two static VND transfer layouts used by the store.
  const match = /^000201010211(38\d{2}0010A00000072701\d{2}0006\d{6}01\d{2}[A-Z0-9]+0208QRIBFTTA)53037045802VN(?:6219(0515[A-Z0-9]{15}))?6304[\da-fA-F]{4}$/.exec(original)
  if (!match || checksum(original.slice(0, -4)) !== original.slice(-4).toUpperCase())
    throw new Error('Mã nhận tiền không hợp lệ')
  const [, recipient, reference = ''] = match
  const extra = reference + field('08', 'TS' + orderId)
  const payload = '000201010212' + recipient + '5303704' +
    field('54', String(total)) + '5802VN' + field('62', extra) + '6304'
  return payload + checksum(payload)
}
