/* CHỖ SỬA HẰNG NGÀY
   - video: dán link TikTok của truyện vào giữa hai dấu nháy. Để trống là chưa có link.
   - link:  dán link sách trên Shopee vào đây. Sách không có bán thì để trống, nút Link sách tự ẩn.
   - dang:  true là đã đăng video, false là sắp lên.
   - bia:   có ảnh bìa thật thì để hinh/bia-<khoa>.webp (rộng 430) rồi đổi thành true, ghi thêm cao: chiều cao ảnh.
   - nhan:  true khi bìa in tên cả tập, trang sẽ dán thêm nhãn tên truyện.
   - hop:  các nhãn để phần Hôm nay đọc gì tự chọn được cuốn này, xem danh sách nhãn ở KHO_CAU cuối tệp.
   Thứ tự trong danh sách này là thứ tự mới lên trước. */
const DIA_CHI = '';   // để trống: link chia sẻ tự lấy theo địa chỉ trang đang mở

const LINK_VIDEO = 'https://docs.google.com/spreadsheets/d/1iGryLh8NKQptZkFpKbL8T2kVhSY_xqYjle57jIHBB8U/gviz/tq?tqx=out:csv&headers=1&gid=408779795&range=A:B';   // Google Sheet Quýt tự dán link video: có link thì truyện sang Đã lên video, ô trống là Sắp lên video. video và dang ở dưới chỉ dùng khi không đọc được Sheet
const LINK_THU = 'https://docs.google.com/forms/d/e/1FAIpQLSc8WtiUqg_uzd54izwqaVAxXqq6ie33OZXW9_BrkYzzl6qdMQ/viewform';   // link Google Form nhận thư. Người xem điền ngay trên trang, trang gửi vào form này. Để trống là hòm thư chưa mở
const O_THU = { ten: 'entry.1458586797', truyen: 'entry.281009302', loi: 'entry.943704455' };   // mã ba câu trong form (entry.số), đổi form thì đổi theo
const ZALO = '0919876173';   // số Zalo ở màn Hợp tác với Quýt, chỉ đặt ở màn này
const LIEN_HE = 'buinguyenmphuc296@gmail.com';   // mail ở màn Hợp tác với Quýt
const MOI_QUYT = true;   // true là hiện thẻ "Mời Quýt vài quả quýt" khi có ảnh mã QR trong hinh/; false là tắt hẳn
const ANH_QR = ['hinh/ma-qr.jpg', 'hinh/ma-qr.png', 'hinh/ma-qr.jpeg'];   // thả ảnh mã QR vào hinh/ với một trong ba tên này; chưa có ảnh thì trang tự ẩn mục mời quýt

const SACH = [
  { khoa: 'haisophan', slug: 'hai-so-phan', ten: 'Hai số phận', tg: 'Jeffrey Archer', dang: false, video: '', link: 'https://s.shopee.vn/6L7GlNnHQF', bia: true, cao: 646,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['thep', 'khonkho', 'ngk'],
    hop: ['doi', 'hyvong', 'nghi', 'candam', 'tinhnguoi', 'motminh', 'cha', 'ngheo', 'hieulam', 'xa', 'nuoc'],
    chot: 'Ghét nhau gần cả đời, mà chưa từng hiểu hết về nhau.',
    gioi: 'William Kane và Abel chào đời cùng một ngày. Một đứa ở Mỹ, có sẵn cả ngân hàng đang chờ. Một đứa được nhặt về giữa khu rừng Ba Lan, mất hết người thân, phải trốn từ Siberia sang tận nước Mỹ. Hơn hai mươi năm sau, một khoản nợ khiến hai người gặp nhau, rồi ghét nhau gần cả đời. Đúng lúc Abel sắp mất trắng, lại có người bỏ tiền ra giúp mà nhất định giấu tên. Người đó là ai?' },
  { khoa: 'dambighet', slug: 'dam-bi-ghet', ten: 'Dám bị ghét', tg: 'Kishimi Ichiro và Koga Fumitake', dang: false, video: '', link: 'https://s.shopee.vn/7VJDGVkUAK', bia: true, cao: 630,
    tl: ['Kỹ năng', 'Tâm lý'], goi: ['htb', 'ngk', 'kieuhanh'],
    hop: ['doi', 'nghi', 'candam', 'tudo', 'so', 'xa'],
    chot: 'Muốn không ai ghét mình, có khi người bị bỏ quên lại là mình.',
    gioi: 'Một cậu thanh niên đã quen sống theo ý bố mẹ, chỉ mong được công nhận. Nghe nói có ông triết gia bảo ai cũng thay đổi được, cậu tìm tới tận nhà để cãi cho ra lẽ. Hai người cãi nhau suốt năm buổi tối, từ chuyện cũ hồi nhỏ tới chuyện sợ người ta giận mình. Rồi ông đưa cho cậu đúng một câu để tự hỏi. Câu đó là gì mà cậu nghĩ mãi không thôi?' },
  { khoa: 'thep', slug: 'thep-da-toi-the-day', ten: 'Thép đã tôi thế đấy', tg: 'Nikolai Ostrovsky', dang: true, video: 'https://vt.tiktok.com/YSJvSe7apE/', link: 'https://s.shopee.vn/5qAzyxnqdQ', bia: true, cao: 609,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['onggia', 'khonkho', 'doigiohu'],
    hop: ['doi', 'hyvong', 'nghi', 'candam', 'tinhnguoi', 'motminh', 'ngheo', 'xa'],
    chot: 'Nghèo một lúc, đâu có gì phải cúi mặt.',
    gioi: 'Giữa mùa đông thiếu củi, Pavel cùng mấy trăm người vào rừng làm gấp một đoạn đường sắt. Áo anh rách, một chân đi giày, một chân xỏ chiếc ủng đi mượn. Đúng hôm đó có đoàn tàu mắc kẹt trong tuyết, và người bước xuống lại là Tonya, cô gái anh từng thương. Cô nhìn mãi mới nhận ra anh, rồi hỏi một câu làm ai nghe cũng nóng mặt. Anh sẽ trả lời cô thế nào?' },
  { khoa: 'onggia', slug: 'ong-gia-va-bien-ca', ten: 'Ông già và biển cả', tg: 'Ernest Hemingway', dang: false, video: '', link: 'https://s.shopee.vn/4B2lBolapI', bia: true, cao: 668,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['ngk', 'htb', 'laohac'],
    hop: ['hyvong', 'nghen', 'nghi', 'candam', 'motminh', 'nuong', 'ngheo', 'xa', 'loaivat', 'nuoc'],
    chot: 'Cố hết sức mà vẫn trắng tay, chưa chắc đã là thua.',
    gioi: 'Tám mươi bốn ngày liền, ông già Santiago không câu được con cá nào. Cả làng bảo ông xui, cậu bé hay đi biển cùng ông cũng bị bố mẹ bắt sang thuyền khác. Sáng thứ tám mươi lăm, trời còn tối, ông một mình chèo ra thật xa. Trưa hôm đó, có thứ gì cắn câu, to tới mức lôi luôn cả chiếc thuyền ra khơi. Một ông già với đôi tay trần thì giữ được nó bao lâu?' },
  { khoa: 'doigiohu', slug: 'doi-gio-hu', ten: 'Đồi gió hú', tg: 'Emily Brontë', dang: true, video: 'https://vt.tiktok.com/YSJP8y4Knv/', link: 'https://s.shopee.vn/9ARHFuae0c', bia: true, cao: 654,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['khonkho', 'htb', 'chipheo'],
    hop: ['khoc', 'nghen', 'nghi', 'dungvoi', 'motminh', 'hieulam', 'xa', 'gio'],
    chot: 'Một câu nói nghe dở, một đời không quên.',
    gioi: 'Giữa đồng hoang nước Anh có một ngôi nhà quanh năm gió quật. Heathcliff được nhặt về đó từ bé, lớn lên bên Catherine, ngày nào hai đứa cũng chạy khắp đồi. Rồi một đêm, anh ngồi khuất trong góc bếp, nghe cô nói lấy anh thì sẽ bị người ta coi thường. Anh bỏ đi ngay trong đêm giông. Còn nửa câu sau, cô đã nói gì?' },
  { khoa: 'chututu', slug: 'chu-nguoi-tu-tu', ten: 'Chữ người tử tù', tg: 'Nguyễn Tuân', dang: true, video: 'https://vt.tiktok.com/YSJfNVqM6J/', link: '', bia: true, cao: 665, nhan: true,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['doithua', 'chipheo', 'kieu'],
    hop: ['nghen', 'nghi', 'candam', 'tinhnguoi', 'hieulam'],
    chot: 'Giữa ngục tối, có một đêm nét chữ sáng hơn cả.',
    gioi: 'Huấn Cao viết chữ đẹp nổi tiếng, cả đời mới cho chữ ba người bạn thân. Nay ông vào ngục chờ ngày ra pháp trường, còn viên quản ngục lại mê chữ ông từ lâu. Ông quản lén đãi rượu thịt, đổi lại chỉ nhận một câu đuổi đầy khinh bạc. Đêm cuối cùng trong buồng giam, chuyện gì đã xảy ra?' },
  { khoa: 'doithua', slug: 'doi-thua', ten: 'Đời thừa', tg: 'Nam Cao', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7724954612054134037', link: 'https://s.shopee.vn/8KsA20uYX1', bia: true, cao: 623,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'chipheo', 'tatden'],
    hop: ['khoc', 'nghen', 'nghi', 'dungvoi', 'chacon', 'nuong', 'cha', 'ngheo'],
    chot: 'Giấc mơ lớn nhất đời anh, thua một bữa cơm của vợ con.',
    gioi: 'Hộ mơ viết được một cuốn sách để đời. Thấy cô Từ bị bỏ rơi cùng đứa con mới đẻ, anh đón về nuôi, rồi cưới cô làm vợ. Con đông, nhà túng, anh phải viết vội lấy tiền, càng viết càng khinh chính mình. Mỗi lần say về, anh lại trút hết lên vợ con. Người từng cứu Từ, sao giờ lại làm cô khổ?' },
  { khoa: 'kieu', slug: 'truyen-kieu', ten: 'Truyện Kiều', tg: 'Nguyễn Du', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7724577349815127302', link: 'https://s.shopee.vn/A00NZTthG2', bia: true, cao: 670,
    tl: ['Văn học Việt Nam', 'Văn học kinh điển'], goi: ['namxuong', 'aphu', 'khonkho'],
    hop: ['khoc', 'nghen', 'nghi', 'tinhnguoi', 'chacon', 'cha', 'xa', 'nuoc'],
    chot: 'Mười lăm năm lưu lạc, một lời thề vẫn chưa cũ.',
    gioi: 'Dưới một đêm trăng, Thúy Kiều và Kim Trọng thề sẽ ở bên nhau trọn đời. Chàng vừa về quê chịu tang, nhà Kiều gặp nạn, cha và em trai bị bắt. Cô chị cả đành bán mình lấy tiền cứu cha, rồi nhờ em gái giữ giúp lời thề. Đi qua ngần ấy sóng gió, nàng còn đường nào để về?' },
  { khoa: 'khonkho', slug: 'nhung-nguoi-khon-kho', ten: 'Những người khốn khổ', tg: 'Victor Hugo', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7724319731037015317', link: 'https://s.shopee.vn/1gLBXBnVHY', bia: true, cao: 652,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['ngk', 'luoc', 'meo'],
    hop: ['doi', 'am', 'khoc', 'hyvong', 'candam', 'tinhnguoi', 'chacon', 'me', 'cha', 'ngheo', 'xa', 'xom'],
    chot: 'Có những lời hứa, người ta dành cả đời để giữ.',
    gioi: 'Fantine gửi con gái nhỏ ở một quán trọ rồi đi làm xa. Cô bán mái tóc vàng, bán cả răng để gửi tiền cho con, mà không biết mình đang bị lừa. Có một người đàn ông hứa sẽ đón bé Cosette về cho cô. Nhưng ông đang giấu một bí mật.' },
  { khoa: 'chipheo', slug: 'chi-pheo', ten: 'Chí Phèo', tg: 'Nam Cao', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7724206592605834502', link: 'https://s.shopee.vn/AUweAOrnF7', bia: true, cao: 649,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'vonhat', 'aphu'],
    hop: ['khoc', 'nghen', 'nghi', 'tinhnguoi', 'motminh', 'ngheo', 'lang', 'xom'],
    chot: 'Một bát cháo hành, đủ làm một người muốn sống lại từ đầu.',
    gioi: 'Bị bỏ rơi trong cái lò gạch cũ, Chí lớn lên hiền lành nhờ tay người làng. Một cơn ghen của nhà giàu đẩy anh vào tù, ngày trở về, cả làng Vũ Đại thấy anh là tránh. Rồi một sáng ốm dậy, có người bưng cho anh bát cháo hành còn nóng. Liệu có ai chịu cho Chí làm người lương thiện?' },
  { khoa: 'meo', slug: 'con-meo-day-hai-au-bay', ten: 'Chuyện con mèo dạy hải âu bay', tg: 'Luis Sepúlveda', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7723947853168528660', link: 'https://s.shopee.vn/8Ks5TSazJq', bia: true, cao: 579,
    tl: ['Văn học nước ngoài', 'Văn học thiếu nhi'], goi: ['htb', 'demen', 'ngk'],
    hop: ['am', 'hyvong', 'candam', 'tinhnguoi', 'nuong', 'so', 'xa', 'loaivat', 'nuoc'],
    chot: 'Mèo không có cánh, vẫn hứa dạy một chú chim biết bay.',
    gioi: 'Cô hải âu Kengah dính váng dầu, rơi xuống ban công nhà Zorba, một con mèo mun to béo. Cô xin Zorba hứa ba điều: đừng ăn quả trứng, chăm nó tới ngày nở, và dạy chim non biết bay. Zorba gật đầu. Nhưng một con mèo thì dạy bay bằng cách nào?' },
  { khoa: 'tatden', slug: 'tat-den', ten: 'Tắt đèn', tg: 'Ngô Tất Tố', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7723836624982904085', link: 'https://s.shopee.vn/8VBaEJtvC2', bia: true, cao: 588,
    tl: ['Văn học Việt Nam', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['laohac', 'vonhat', 'chipheo'],
    hop: ['khoc', 'nghen', 'candam', 'tinhnguoi', 'chacon', 'me', 'ngheo', 'lang', 'xom'],
    chot: 'Người chết vẫn phải nộp sưu, người sống còn gì để bán?',
    gioi: 'Mùa sưu thuế, anh Dậu đang ốm vẫn bị bắt trói vì nhà không đủ tiền nộp. Chị Dậu bán khoai, bán chó, rồi phải đem cả cái Tý sang nhà Nghị Quế. Vừa lo xong phần chồng, chị lại bị đòi thêm một suất nữa, cho người em chồng đã mất. Bị dồn tới đường cùng, người đàn bà hiền lành ấy sẽ làm gì?' },
  { khoa: 'demen', slug: 'de-men-phieu-luu-ky', ten: 'Dế Mèn phiêu lưu ký', tg: 'Tô Hoài', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7723556771997977862', link: 'https://s.shopee.vn/8VBVflaLyt', bia: true, cao: 632,
    tl: ['Văn học Việt Nam', 'Văn học thiếu nhi'], goi: ['meo', 'ngk', 'laohac'],
    hop: ['doi', 'nghen', 'nghi', 'dungvoi', 'motminh', 'tudo', 'loaivat'],
    chot: 'Một câu hát trêu cho vui, một bài học nhớ cả đời.',
    gioi: 'Dế Mèn trẻ khỏe, đôi càng mẫm bóng, cứ tưởng mình sắp đứng đầu thiên hạ. Sát vách là Dế Choắt gầy gò, hay bị Mèn chê bai. Một hôm, Mèn hát trêu chị Cốc rồi chui tọt vào hang. Ngoài kia, chỉ còn Choắt đang loay hoay trước cửa.' },
  { khoa: 'namxuong', slug: 'nguoi-con-gai-nam-xuong', ten: 'Chuyện người con gái Nam Xương', tg: 'Nguyễn Dữ', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7722756433275669761', link: 'https://s.shopee.vn/80FF4qcFzk', bia: true, cao: 594, nhan: true,
    tl: ['Văn học Việt Nam', 'Văn học kinh điển'], goi: ['kieu', 'aphu', 'thuyen'],
    hop: ['khoc', 'nghen', 'nghi', 'dungvoi', 'chacon', 'me', 'hieulam', 'lang', 'nuoc'],
    chot: 'Một câu nói thật của con, một nỗi oan của mẹ.',
    gioi: 'Ba năm chồng đi lính, Vũ Nương một mình nuôi con thơ, chăm mẹ chồng tới ngày cuối. Trương Sinh trở về, bé Đản lại kể có một người đàn ông đêm nào cũng đến. Chàng nổi ghen, đuổi vợ khỏi nhà mà giấu không nói lý do. Người đàn ông ấy là ai?' },
  { khoa: 'vonhat', slug: 'vo-nhat', ten: 'Vợ nhặt', tg: 'Kim Lân', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7722345992435059969', link: 'https://s.shopee.vn/2LasKPkxvc', bia: true, cao: 596,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'aphu', 'thuyen'],
    hop: ['am', 'hyvong', 'tinhnguoi', 'chacon', 'nuong', 'me', 'ngheo', 'lang', 'xom'],
    chot: 'Giữa lúc đói nhất, người ta vẫn muốn có nhau.',
    gioi: 'Năm 1945, cái đói tràn về xóm ngụ cư. Anh Tràng kéo xe thóc thuê, nuôi thân còn chưa xong. Vậy mà sau một câu nói đùa và bốn bát bánh đúc, có người đàn bà theo anh về làm vợ. Trong túp lều rúm ró ấy, bà cụ Tứ sẽ đón con dâu thế nào?' },
  { khoa: 'thuyen', slug: 'chiec-thuyen-ngoai-xa', ten: 'Chiếc thuyền ngoài xa', tg: 'Nguyễn Minh Châu', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7721979831910468884', link: '', bia: true, cao: 603, nhan: true,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['aphu', 'vonhat', 'luoc'],
    hop: ['khoc', 'nghen', 'nghi', 'dungvoi', 'chacon', 'me', 'ngheo', 'nuoc'],
    chot: 'Nhìn từ xa thì đẹp, lại gần mới thấy một đời người.',
    gioi: 'Nghệ sĩ nhiếp ảnh Phùng chụp được một chiếc thuyền trong sương sớm, đẹp như tranh mực tàu. Nhưng thuyền vừa cập bờ, anh thấy một người đàn bà bị chồng đánh mà không kêu một tiếng. Khi tòa án muốn giúp, chị lại chắp tay xin đừng bắt chị bỏ chồng. Lý do nào khiến cả vị chánh án phải lặng người?' },
  { khoa: 'luoc', slug: 'chiec-luoc-nga', ten: 'Chiếc lược ngà', tg: 'Nguyễn Quang Sáng', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7721271778454031636', link: '', bia: true, cao: 735,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'khonkho', 'vonhat'],
    hop: ['khoc', 'nghen', 'dungvoi', 'chacon', 'cha', 'hieulam', 'lang', 'nuoc'],
    chot: 'Có một tiếng gọi, người cha chờ suốt tám năm.',
    gioi: 'Ông Sáu đi kháng chiến khi con gái chưa đầy một tuổi. Tám năm sau, ông được về phép ba ngày, chỉ mong nghe con gọi một tiếng ba. Vậy mà bé Thu vừa thấy mặt ông đã vụt chạy. Vì sao con bé nhất quyết không nhận ba mình?' },
  { khoa: 'aphu', slug: 'vo-chong-a-phu', ten: 'Vợ chồng A Phủ', tg: 'Tô Hoài', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7721627570764057877', link: 'https://s.shopee.vn/20y1vnmEba', bia: true, cao: 629, nhan: true,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['thuyen', 'vonhat', 'namxuong'],
    hop: ['doi', 'hyvong', 'candam', 'tinhnguoi', 'nuong', 'tudo', 'so', 'lang', 'gio'],
    chot: 'Trói được tay chân, không trói được tiếng sáo trong lòng.',
    gioi: 'Mị từng thổi sáo giỏi, trai làng mê, rồi bị bắt về làm dâu gạt nợ nhà thống lý. Nhiều năm sau, cô sống lùi lũi như con rùa nuôi trong xó cửa. Cho tới một đêm mùa đông, cô thấy dòng nước mắt trên má A Phủ, người đang bị trói đứng vào cọc. Mị sẽ làm gì?' },
  { khoa: 'laohac', slug: 'lao-hac', ten: 'Lão Hạc', tg: 'Nam Cao', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7723479423155965204', link: 'https://s.shopee.vn/2BHS86lbGd', bia: true, cao: 607,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['chipheo', 'vonhat', 'luoc'],
    hop: ['khoc', 'nghen', 'tinhnguoi', 'chacon', 'motminh', 'cha', 'ngheo', 'lang', 'loaivat', 'xom'],
    chot: 'Lão khóc, vì đã trót lừa một con chó.',
    gioi: 'Con trai đi làm phu đồn điền, lão Hạc chỉ còn cậu Vàng, con chó anh để lại. Ốm một trận, mất mùa một vụ, lão đành bán nó rồi khóc như một đứa trẻ. Có tiền trong tay, lão vẫn chỉ ăn khoai, ăn củ chuối qua ngày. Lão nhịn như thế vì ai?' },
  { khoa: 'camngot', slug: 'cay-cam-ngot-cua-toi', ten: 'Cây cam ngọt của tôi', tg: 'José Mauro de Vasconcelos', dang: true, video: 'https://vt.tiktok.com/YSJXmYoC36/', link: 'https://s.shopee.vn/907zlieFO6', bia: true, cao: 641,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết'], goi: ['luoc', 'htb', 'meo'],
    hop: ['am', 'khoc', 'nghen', 'tinhnguoi', 'chacon', 'cha', 'nuong', 'ngheo', 'hieulam', 'xa', 'xom'],
    chot: 'Có những đứa trẻ nghịch ngợm, chỉ đang chờ một người chịu nghe.',
    gioi: 'Zezé năm tuổi, nghịch tới mức người ta bảo cậu là con của quỷ. Ở nhà ai cũng bận, nên có gì cậu cũng kể cho cây cam bé xíu ngoài vườn. Rồi cậu gặp ông Bồ, người có chiếc xe đẹp nhất vùng, và lần đầu tiên có người ngồi nghe cậu nói thật lâu. Một hôm, cậu hỏi ông có mua mình về làm con không. Ông đã trả lời thế nào?' },
  { khoa: 'kieuhanh', slug: 'kieu-hanh-va-dinh-kien', ten: 'Kiêu hãnh và định kiến', tg: 'Jane Austen', dang: false, video: '', link: 'https://s.shopee.vn/907r4jVTxi', bia: true, cao: 689,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['khonkho', 'htb', 'ngk'],
    hop: ['doi', 'am', 'hyvong', 'nghi', 'candam', 'dungvoi', 'chacon', 'tudo', 'hieulam', 'xa'],
    chot: 'Có người phải ghét nhầm một lần, mới học được cách nhìn lại.',
    gioi: 'Giữa buổi khiêu vũ, anh Darcy giàu có chê Elizabeth chưa đủ đẹp để mời nhảy, và cô nghe trọn từng chữ. Từ hôm đó, ai nói xấu anh cô cũng tin. Nửa năm sau, chính anh lại đứng trước mặt cô, xin cô làm vợ. Cô từ chối thẳng. Sáng hôm sau, anh đưa cô một lá thư. Trong thư viết gì mà cô đọc đi đọc lại?' },
  { khoa: 'namiya', slug: 'dieu-ky-dieu-cua-tiem-tap-hoa-namiya', ten: 'Điều kỳ diệu của tiệm tạp hóa Namiya', tg: 'Higashino Keigo', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7726061602876755221', link: 'https://s.shopee.vn/2gDoD1Yvqd', bia: true, cao: 631,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết'], goi: ['htb', 'ngk', 'khonkho'],
    hop: ['doi', 'am', 'hyvong', 'nghi', 'tinhnguoi', 'candam', 'motminh', 'nuong', 'tudo', 'xa', 'xom'],
    chot: 'Có những lá thư, chỉ cần được đọc hết là đủ.',
    gioi: 'Ba chàng trai trốn vào một tiệm tạp hóa bỏ hoang giữa đêm. Bỗng một lá thư rơi qua khe cửa cuốn, xin một lời khuyên, mà bên ngoài không có ai. Lá thư được viết từ hơn ba mươi năm trước. Họ thử trả lời, rồi thư mới lại tới. Trước khi trời sáng, có một lá thư khiến cả ba lặng người. Ai đã viết nó?' },
  { khoa: 'tamcam', slug: 'tam-cam', ten: 'Tấm Cám', tg: 'Truyện cổ tích Việt Nam', dang: true, video: 'https://vt.tiktok.com/YSJxn4Ntyn/', link: '', bia: true, cao: 437,
    tl: ['Văn học Việt Nam', 'Văn học thiếu nhi', 'Văn học kinh điển'], goi: ['namxuong', 'kieu', 'tatden'],
    hop: ['khoc', 'nghen', 'nghi', 'candam', 'motminh', 'lang', 'loaivat', 'xom'],
    chot: 'Cô gái hay ngồi khóc ngày nào, rồi cũng tự mình đứng dậy.',
    gioi: 'Mẹ mất, rồi cha cũng qua đời, Tấm ở với dì ghẻ và cô em Cám. Chăn trâu, gánh nước, giã gạo đều đến tay nàng, chỉ có con cá bống dưới giếng làm bạn. Mỗi lần nàng khóc, Bụt lại hiện ra giúp. Nhưng tới lúc bị hại nặng nhất, nàng gọi ai cũng không còn thấy nữa. Một mình, nàng sẽ quay về bằng cách nào?' },
  { khoa: 'haiduatre', slug: 'hai-dua-tre', ten: 'Hai đứa trẻ', tg: 'Thạch Lam', dang: false, video: '', link: 'https://s.shopee.vn/3qPlbAUUTs', bia: true, cao: 612, nhan: true,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'vonhat', 'chipheo'],
    hop: ['am', 'hyvong', 'nghen', 'nghi', 'dungvoi', 'nuong', 'ngheo', 'lang', 'xom'],
    chot: 'Đêm nào cũng cố thức, chỉ để chờ một chuyến tàu chạy qua.',
    gioi: 'Cha mất việc, cả nhà Liên bỏ Hà Nội về một phố huyện nghèo. Hai chị em trông cửa hàng tạp hóa bé xíu, nhìn chợ tàn, nhìn những ngọn đèn con leo lét trong đêm. Mắt đã ríu lại vì buồn ngủ, hai đứa vẫn cố thức chờ chuyến tàu khuya, dù chẳng đón ai, cũng chẳng bán được gì. Chuyến tàu ấy có gì mà hai đứa trẻ chờ đến thế?' },
  { khoa: 'htb', slug: 'hoang-tu-be', ten: 'Hoàng tử bé', tg: 'Antoine de Saint-Exupéry', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7724685506604305684', link: 'https://s.shopee.vn/AAJnlmt3v5', bia: true, cao: 700,
    tl: ['Văn học nước ngoài', 'Văn học thiếu nhi', 'Văn học kinh điển'], goi: ['meo', 'ngk', 'demen'],
    hop: ['am', 'nghen', 'nghi', 'dungvoi', 'nuong', 'motminh', 'xa', 'loaivat', 'gio'],
    chot: 'Có một bông hồng, phải đi thật xa mới biết là mình thương.',
    gioi: 'Máy bay hỏng giữa sa mạc, viên phi công bị đánh thức bởi một cậu bé đòi vẽ cho mình con cừu. Cậu đến từ một hành tinh nhỏ xíu, nơi có một bông hồng hay làm nũng mà cậu đã giận dỗi bỏ lại. Qua nhiều hành tinh, cậu gặp một con cáo. Con cáo đã nói gì để cậu nhớ bông hồng đến thế?' },
  { khoa: 'ngk', slug: 'nha-gia-kim', ten: 'Nhà giả kim', tg: 'Paulo Coelho', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7723104715554229505', link: 'https://s.shopee.vn/8AYfH9bcen', bia: true, cao: 632,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết'], goi: ['khonkho', 'meo', 'demen'],
    hop: ['doi', 'hyvong', 'nghi', 'candam', 'motminh', 'tudo', 'so', 'xa', 'gio'],
    chot: 'Có những giấc mơ cứ gọi mãi, cho tới khi mình chịu lên đường.',
    gioi: 'Hai lần liền, cậu chăn cừu Santiago mơ thấy một kho báu chờ mình ở kim tự tháp Ai Cập. Cậu bán đàn cừu, vượt biển sang châu Phi, rồi bị lừa sạch tiền ngay ngày đầu tiên. Trước mặt là sa mạc, sau lưng là quê nhà. Cậu sẽ đi tiếp hay quay về?' },
];

/* thứ tự nút thể loại; thể loại chưa có sách thì trang tự ẩn */
const THE_LOAI = ['Văn học Việt Nam', 'Văn học nước ngoài', 'Truyện ngắn Việt Nam', 'Tiểu thuyết', 'Văn học thiếu nhi', 'Văn học kinh điển', 'Trinh thám', 'Hồi ký', 'Kỹ năng', 'Tâm lý', 'Kinh doanh'];

/* các hàng kệ ở trang đầu: tự chia theo dang */
const HANG = () => [
  { ten: 'Đã lên video', sach: SACH.filter(s => s.dang).map(s => s.khoa) },
  { ten: 'Sắp lên video', sach: SACH.filter(s => !s.dang).map(s => s.khoa) },
].filter(h => h.sach.length);

/* HÔM NAY ĐỌC GÌ: mỗi lần rút 3 câu, mỗi nhóm dưới đây một câu.
   Mỗi lựa chọn là [chữ trên nút, nhãn, dòng lý do ở màn kết quả]. Cuốn nào có nhãn đó trong mục hop thì được một điểm, nhiều điểm nhất là cuốn được gợi ý.
   Thêm sách: chỉ cần ghi nhãn hợp với nó vào mục hop. Nhãn chưa có cuốn nào thì nút tự ẩn. */
const KHO_CAU = [
  [ // tâm trạng
    { hoi: 'Hôm nay lòng bạn đang thế nào?', chon: [
      ['Muốn thay đổi mà còn chần chừ', 'doi', 'Khi bạn muốn thay đổi mà còn chần chừ'],
      ['Hơi mệt, cần được vỗ về', 'am', 'Khi bạn hơi mệt, cần được vỗ về'],
      ['Muốn khóc một trận cho nhẹ', 'khoc', 'Khi bạn muốn khóc một trận cho nhẹ']] },
    { hoi: 'Nghe xong, bạn muốn còn lại điều gì?', chon: [
      ['Một chút hy vọng', 'hyvong', 'Nghe xong vẫn còn một chút hy vọng'],
      ['Nghẹn lại một lúc', 'nghen', 'Nghe xong sẽ nghẹn lại một lúc'],
      ['Một câu hỏi để nghĩ mãi', 'nghi', 'Nghe xong còn một câu hỏi để nghĩ mãi']] },
    { hoi: 'Lúc này bạn cần điều gì nhất?', chon: [
      ['Thêm một chút can đảm', 'candam', 'Khi bạn cần thêm một chút can đảm'],
      ['Thấy người với người còn thương nhau', 'tinhnguoi', 'Khi bạn muốn thấy người với người còn thương nhau'],
      ['Một lời nhắc đừng vội vàng', 'dungvoi', 'Khi bạn cần một lời nhắc đừng vội vàng']] },
  ],
  [ // nhân vật
    { hoi: 'Bạn muốn nghe chuyện về ai?', chon: [
      ['Cha mẹ và con cái', 'chacon', 'Chuyện về cha mẹ và con cái'],
      ['Hai phận đời nương tựa nhau', 'nuong', 'Chuyện về hai phận đời nương tựa nhau'],
      ['Một người tự xoay xở một mình', 'motminh', 'Chuyện về một người tự xoay xở một mình']] },
    { hoi: 'Bạn muốn gặp ai trong chuyện?', chon: [
      ['Một người mẹ', 'me', 'Trong chuyện có một người mẹ đáng nhớ'],
      ['Một người cha', 'cha', 'Trong chuyện có một người cha đáng nhớ'],
      ['Một người trẻ khao khát tự do', 'tudo', 'Trong chuyện có một người trẻ khao khát tự do']] },
    { hoi: 'Điều gì dễ chạm tới bạn nhất?', chon: [
      ['Cái nghèo đeo bám một đời', 'ngheo', 'Chuyện về cái nghèo đeo bám một đời'],
      ['Một hiểu lầm không kịp nói', 'hieulam', 'Chuyện bắt đầu từ một hiểu lầm'],
      ['Nỗi sợ của chính mình', 'so', 'Chuyện về nỗi sợ của chính mình']] },
  ],
  [ // nơi chốn
    { hoi: 'Bạn muốn ghé nơi nào?', chon: [
      ['Làng quê, miền núi Việt Nam', 'lang', 'Chuyện ở làng quê, miền núi Việt Nam'],
      ['Một nơi thật xa', 'xa', 'Chuyện ở một nơi thật xa'],
      ['Nơi có loài vật làm bạn', 'loaivat', 'Chuyện có loài vật làm bạn']] },
    { hoi: 'Nhắm mắt lại, bạn muốn nghe tiếng gì?', chon: [
      ['Tiếng sóng nước', 'nuoc', 'Chuyện có tiếng sóng nước'],
      ['Tiếng gió núi, gió sa mạc', 'gio', 'Chuyện có tiếng gió núi, gió sa mạc'],
      ['Tiếng bước chân ngoài ngõ', 'xom', 'Chuyện có tiếng bước chân ngoài ngõ']] },
  ],
];
