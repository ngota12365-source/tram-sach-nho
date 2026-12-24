// IDs follow the Word document. Each tuple contains two primary items, then one secondary.
export const items = ["La bàn","Kính lúp","Kính thiên văn","Máy ảnh","Sổ tay","Bút máy","Bóng đèn","Bánh răng","Đồng xu","Máy tính","Quân mã cờ vua","Đồng hồ cát","Tách trà","Khung hoa ép","Vỏ sò","Chìa khóa cổ","Thuyền buồm","Quả địa cầu"]
export const matches = {
  VH001: [2, 18, 6],
  VH002: [13, 14, 5],
  VH003: [1, 17, 3],
  VH004: [15, 12, 1],
  VH005: [1, 14, 17],
  VH006: [16, 14, 13],
  KT001: [9, 10, 8],
  KT002: [9, 2, 13],
  KT003: [9, 18, 16],
  KT004: [10, 11, 2],
  KT005: [7, 8, 5],
  KT006: [18, 12, 3],
  TL001: [6, 13, 14],
  TL002: [8, 12, 5],
  TL003: [1, 8, 6],
  TL004: [2, 11, 3],
  TL005: [6, 2, 11],
  TL006: [13, 5, 14],
  TN001: [17, 2, 1],
  TN002: [3, 18, 16],
  TN003: [16, 2, 17],
  TN004: [5, 7, 8],
  TN005: [5, 14, 17],
  TN006: [13, 15, 18],
  TH001: [4, 5, 13],
  TH002: [4, 18, 1],
  TH003: [4, 12, 13],
  TH004: [4, 7, 8],
  TH005: [6, 7, 5],
  TH006: [3, 11, 2],
}

export const labels = ['Khớp trọn vẹn', 'Rất phù hợp', 'Có nét tương đồng', 'Gợi ý mở rộng']

export function recommend(books, choice) {
  if (choice.length !== 2 || choice[0] === choice[1]) return []
  const groups = labels.map(() => [])
  for (const book of books) {
    if (!matches[book.code]) continue
    const [first, second, extra] = matches[book.code]
    const a = choice.includes(first), b = choice.includes(second), c = choice.includes(extra)
    if (a && b) groups[0].push(book)
    else if ((a || b) && c) groups[1].push(book)
    else if (a || b) groups[2].push(book)
    else if (c) groups[3].push(book)
  }
  return groups.flatMap((group, level) => group
    .sort((a,b) => a.code.localeCompare(b.code))
    .map(book => ({ book, label: labels[level] }))
  ).slice(0,4)
}
