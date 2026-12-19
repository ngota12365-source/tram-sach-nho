function story(id, title, pages) {
  return {
    id,
    title,
    pages,
    cover: './story-' + id + '.webp',
    type: 'Truyện ngắn',
    author: 'Trạm Sách Nhỏ',
  }
}

export const stories = [
  story(901, 'Ga cuối mùa gió', [
    [
      'Người xuống tàu',
      `Chuyến tàu chiều chỉ thả xuống ga một mình Thư và một cái thùng xốp có hai lỗ tròn. Từ trong thùng, con vịt của ai thò mỏ ra, trông xung quanh một lát rồi rụt lại.\nÔng trưởng ga đã nghỉ hưu vẫn mặc chiếc áo xanh bạc phếch, ngồi đánh cờ một mình dưới giàn hoa giấy. Ông ngước lên.\n— Con về đón ba hay về đón vịt?\nThư cười. Ba còn nhớ chuyện hồi nhỏ cô cứ nằng nặc đòi đem theo một con vịt lên thành phố. Lần ấy ông bảo đợi tới khi nào tàu có toa cho vịt.\n— Con về dọn nhà cho ba. Xe tải mai tới.`,
    ],
    [
      'Tủ đồ thất lạc',
      `Căn nhà sau ga đã trống trơn. Chỉ còn cái tủ gỗ nặng đến nỗi hai cha con đẩy đỏ mặt mà nó chẳng nhúc nhích. Mỗi ngăn kéo có một mẩu giấy ghi ngày, tháng và số hiệu tàu.\nThư kéo ngăn đầu tiên. Một chiếc lược sừng gãy răng. Ngăn thứ hai, một đôi giày len đỏ nhỏ xíu. Cô nhận ra ngay nét thêu vụng về của má trên mũi giày.\n— Cái này của con mà!\n— Ừ. Hồi con lên hai, má bế con xuống tàu, để quên trên ghế. Ba chờ hai mươi sáu năm mới có người tới nhận đó.`,
    ],
    [
      'Một người đến nhận',
      `Gần tối có tiếng gõ cửa. Một bà cụ đội nón bảo đến nhận cái lược. Ba mở sổ, hỏi cụ đi chuyến mấy giờ.\n— Chín giờ mười. Bữa đó bão, tàu trễ một đêm.\n— Lược mất mấy cái răng?\n— Hồi tui làm mất thì nó còn nguyên!\nBa cười khà, lấy lược ra. Hai người ngồi ngoài hiên nói chuyện tới lúc thuyền câu ngoài vịnh sáng đèn.\nHóa ra cả tuần nay ba đạp xe đi khắp xóm để báo cho từng nhà biết cái tủ sắp đi xa. Còn sáu ngăn chưa có người nhận. Thư đếm lại, rồi bấm điện thoại gọi cho bác tài.`,
    ],
    [
      'Chuyến sau',
      `Sáng ra họ khiêng cái tủ sang phòng chờ của ga. Ông lái xe tải phụ một tay, đổi lại được hai tô bún cá và lời hứa lần sau Thư về sẽ mang cho ông ít hồng giòn.\nBa chọn ngăn cuối cùng, đặt vào đó chùm chìa khóa căn nhà sau ga. Ông viết lên mảnh giấy nhỏ, nắn nót như ghi tên một hành khách đi xa.\nThư ghé mắt nhìn. Trên ấy ghi tên cô.\n— Ba giữ chìa của ba rồi. Phần con, bao giờ về thì lấy.\nTàu tới. Từ cửa sổ toa ba, Thư thấy một cậu bé ôm cái thùng xốp chạy dọc sân ga. Cái mỏ vàng cũng ló ra, ngược gió.`,
    ],
  ]),
  story(902, 'Tiệm sửa giờ', [
    [
      'Bảy phút',
      `Đồng hồ trong tiệm ông Dần cái nào cũng đúng, trừ cái treo ngoài cửa. Nó chạy nhanh bảy phút. Mỗi sáng, đám học trò vừa trông thấy nó là cuống quýt đạp xe, mấy tà áo trắng bay ngang cửa tiệm như một đàn cò bị động.\nNgày đầu tiên học việc, tôi kê ghế định vặn lại kim. Ông Dần đưa cho tôi cái chổi.\n— Quét nhà trước đi. Cái đó khó, để sau.\nBa tháng trôi qua, tôi đã biết thay dây cót và nhặt một con ốc bé bằng hạt bụi bằng nhíp. Cái đồng hồ ngoài cửa vẫn thuộc loại khó.`,
    ],
    [
      'Bà khách áo tím',
      `Thứ năm nào cũng có một bà mặc áo tím mang đồng hồ tới nhờ chỉnh. Lần thì nhanh hai phút, lần thì chậm một phút. Đồng hồ của bà chạy pin, đưa vào máy đo chẳng sai lấy một giây.\nÔng Dần cứ đeo kính, mở nắp, ngắm nghía một hồi. Bà khách ngồi bóc quýt, chia đều lên ba cái đĩa con. Khi hết quýt cũng là lúc đồng hồ sửa xong.\nMột hôm ông đi vắng, bà chìa cổ tay cho tôi. Tôi ngập ngừng bảo đồng hồ vẫn đúng. Bà thở dài.\n— Thì cô biết. Thôi, con có ăn quýt không?`,
    ],
    [
      'Giờ tan ca',
      `Hồi xưởng dệt còn mở, bà làm ở tổ đóng gói. Sáu giờ sáng xe đón công nhân chạy ngang tiệm. Từ nhà bà ra đây mất đúng bảy phút đi bộ. Hồi ấy bà cứ nhìn qua cửa sổ gác, thấy đồng hồ tiệm chỉ sáu giờ mới sực nhớ cầm theo cà mèn.\n— Ổng chỉnh nó một lần, cô hết trễ luôn.\nXưởng dệt đóng cửa đã mười năm. Tôi hỏi sao bà không nói với thầy một tiếng. Bà bỏ miếng vỏ quýt cuối cùng vào túi.\n— Cô cũng muốn coi thử chừng nào ổng hỏi cô có cần nữa không.`,
    ],
    [
      'Sáu giờ đúng',
      `Thứ năm sau, tôi đến sớm. Ông Dần đang đứng trên ghế ngoài cửa, chậm rãi lùi kim phút lại bảy vạch. Dưới chân ghế, bà khách áo tím cầm hai cái cà mèn.\n— Nay thầy đi đâu vậy?\n— Đi ăn sáng. Con coi tiệm giùm thầy chút.\nTôi nhìn cái đồng hồ vừa được chữa khỏi rồi nhìn hai người đi bộ về phía chợ. Bà đưa cho ông một cái cà mèn. Tay còn lại ông nắm lấy tay bà.\nHôm ấy đám học trò đi ngang cửa tiệm thong thả lạ thường. Có đứa còn kịp dừng lại mua xôi.`,
    ],
  ]),
  story(903, 'Vườn đêm', [
    [
      'Ngọn đèn ở cửa sổ',
      `Tối đầu tiên về ở với dì, Mi vặn sáng hết đèn ngoài sân. Nó sợ những khoảng tối dưới tán cây, nhất là khi có tiếng động nghe như ai lật từng trang báo.\nDì đưa nó một chiếc đèn pin nhỏ bịt giấy bóng kính đỏ.\n— Đi coi ai đọc báo ngoài vườn không?\nMi nắm chặt gấu áo dì. Dưới bụi lài, một con cóc béo tròn đang cố chui qua chiếc lá bàng khô. Mỗi lần nó nhích một bước, tờ báo lại sang trang.\nMi bật cười. Con cóc đứng im, có vẻ phật ý.`,
    ],
    [
      'Bản đồ bằng mùi',
      `Dì bảo Mi nhắm mắt. Phía hàng rào có mùi ngọt đậm như chén chè vừa bắc khỏi bếp. Dưới chân thì hăng hăng, mát lạnh. Mi đoán trúng cây bạc hà ngay lần đầu. Còn thứ thơm như chè là giàn sử quân tử.\n— Vậy còn chỗ này?\nDì dắt nó đi thêm mấy bước. Một làn hương mỏng, hơi giống mùi tóc của mẹ mỗi lần mẹ cúi xuống buộc dây giày cho nó. Mi mở mắt. Mấy bông lài trắng muốt vừa bung cánh.\nNó quyết định ngày mai sẽ vẽ một tấm bản đồ để gửi cho mẹ trên tàu.`,
    ],
    [
      'Vị khách có cánh',
      `Mi loay hoay cả buổi chiều. Màu xanh vẽ được lá, màu trắng để dành cho hoa. Nhưng mùi thơm thì vẽ bằng màu gì?\nĐêm xuống, một con bướm to bằng hai ngón tay cứ đập cánh vào chụp đèn. Mi đứng trên ghế tắt công tắc. Trong bóng tối, nó nghe tiếng cánh vỗ thưa dần rồi im hẳn.\nKhi mắt đã quen, Mi tìm thấy con bướm lơ lửng trước bông lài. Cái vòi dài mở ra như một sợi chỉ. Nó bay sang bông thứ hai, rồi bông thứ ba. Mi chạy vào nhà lấy cây bút chì.`,
    ],
    [
      'Đường về',
      `Trên tấm bản đồ có những nét đứt quãng nối từ bông hoa này tới bông hoa khác. Mi vẽ thêm một con bướm ở đầu đường và một đôi giày nhỏ xíu ở cuối đường. Dì chụp hình gửi đi.\nBa tuần sau, một tối có tiếng mở cổng. Mi nghe tiếng bước chân qua hàng sử quân tử, dừng lại bên luống bạc hà rồi đi thẳng tới bụi lài.\n— Mẹ đi đúng đường chưa?\nMi lao ra khỏi chỗ nấp. Nó ôm lấy mẹ, hít thật sâu. Tóc mẹ hôm nay có mùi muối biển.\nNgày mai nó sẽ vẽ thêm biển vào bản đồ.`,
    ],
  ]),
]
