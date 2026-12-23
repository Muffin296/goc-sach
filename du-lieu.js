/* CHỖ SỬA HẰNG NGÀY
   - video: dán link TikTok của truyện vào giữa hai dấu nháy. Để trống là chưa có link.
   - link:  dán link sách vào đây.
   - dang:  true là đã đăng video, false là sắp lên.
   - bia:   có ảnh bìa thật thì để hinh/bia-<khoa>.webp (rộng 430) rồi đổi thành true, ghi thêm cao: chiều cao ảnh.
   - nhan:  true khi bìa in tên cả tập, trang sẽ dán thêm nhãn tên truyện.
   Thứ tự trong danh sách này là thứ tự mới lên trước. */
const DIA_CHI = '';   // để trống: link chia sẻ tự lấy theo địa chỉ trang đang mở

const LINK_THU = '';   // dán link Google Form vào đây, trang Thư gửi Quýt sẽ tự đổi thành nút mở form
const LIEN_HE = 'buinguyenmphuc296@gmail.com';   // mail ở nút Liên hệ cuối trang đầu, để trống thì ẩn nút
const MOI_QUYT = false;   // true là hiện dòng "Mời Quýt vài quả quýt"; chỉ bật khi ảnh trong hinh/ là mã QR thật của Quýt
const ANH_QR = ['hinh/ma-qr.png', 'hinh/ma-qr.jpg', 'hinh/ma-qr.jpeg'];   // chép ảnh mã QR vào hinh/ với một trong ba tên này; chưa có ảnh thì trang tự ẩn mục mời quýt

const SACH = [
  { khoa: 'vonhat', slug: 'vo-nhat', ten: 'Vợ nhặt', tg: 'Kim Lân', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7722345992435059969', link: 'https://s.shopee.vn/2LasKPkxvc', bia: true, cao: 597,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'aphu', 'thuyen'],
    chot: 'Giữa lúc đói nhất, người ta vẫn muốn có nhau.',
    gioi: 'Năm 1945, cái đói tràn về xóm ngụ cư. Anh Tràng kéo xe thóc thuê, nuôi thân còn chưa xong. Vậy mà sau một câu nói đùa và bốn bát bánh đúc, có người đàn bà theo anh về làm vợ. Trong túp lều rúm ró ấy, bà cụ Tứ sẽ đón con dâu thế nào?' },
  { khoa: 'thuyen', slug: 'chiec-thuyen-ngoai-xa', ten: 'Chiếc thuyền ngoài xa', tg: 'Nguyễn Minh Châu', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7721979831910468884', link: 'https://s.shopee.vn/2VuIWikKaf', bia: true, cao: 603, nhan: true,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['aphu', 'vonhat', 'luoc'],
    chot: 'Nhìn từ xa thì đẹp, lại gần mới thấy một đời người.',
    gioi: 'Nghệ sĩ nhiếp ảnh Phùng chụp được một chiếc thuyền trong sương sớm, đẹp như tranh mực tàu. Nhưng thuyền vừa cập bờ, anh thấy một người đàn bà bị chồng đánh mà không kêu một tiếng. Khi tòa án muốn giúp, chị lại chắp tay xin đừng bắt chị bỏ chồng. Lý do nào khiến cả vị chánh án phải lặng người?' },
  { khoa: 'luoc', slug: 'chiec-luoc-nga', ten: 'Chiếc lược ngà', tg: 'Nguyễn Quang Sáng', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7721271778454031636', link: '', bia: true, cao: 735,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['laohac', 'khonkho', 'vonhat'],
    chot: 'Có một tiếng gọi, người cha chờ suốt tám năm.',
    gioi: 'Ông Sáu đi kháng chiến khi con gái chưa đầy một tuổi. Tám năm sau, ông được về phép ba ngày, chỉ mong nghe con gọi một tiếng ba. Vậy mà bé Thu vừa thấy mặt ông đã vụt chạy. Vì sao con bé nhất quyết không nhận ba mình?' },
  { khoa: 'aphu', slug: 'vo-chong-a-phu', ten: 'Vợ chồng A Phủ', tg: 'Tô Hoài', dang: true, video: 'https://www.tiktok.com/@nguoiyeunguyentraa/video/7721627570764057877', link: 'https://s.shopee.vn/20y1vnmEba', bia: true, cao: 629, nhan: true,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['thuyen', 'vonhat', 'namxuong'],
    chot: 'Trói được tay chân, không trói được tiếng sáo trong lòng.',
    gioi: 'Mị từng thổi sáo giỏi, trai làng mê, rồi bị bắt về làm dâu gạt nợ nhà thống lý. Nhiều năm sau, cô sống lùi lũi như con rùa nuôi trong xó cửa. Cho tới một đêm mùa đông, cô thấy dòng nước mắt trên má A Phủ, người đang bị trói đứng vào cọc. Mị sẽ làm gì?' },
  { khoa: 'laohac', slug: 'lao-hac', ten: 'Lão Hạc', tg: 'Nam Cao', dang: false, video: '', link: 'https://s.shopee.vn/2BHS86lbGd', bia: true, cao: 597,
    tl: ['Văn học Việt Nam', 'Truyện ngắn Việt Nam'], goi: ['vonhat', 'luoc', 'khonkho'],
    chot: 'Lão khóc, vì đã trót lừa một con chó.',
    gioi: 'Con trai đi làm phu đồn điền, lão Hạc chỉ còn cậu Vàng, con chó anh để lại. Ốm một trận, mất mùa một vụ, lão đành bán nó rồi khóc như một đứa trẻ. Có tiền trong tay, lão vẫn chỉ ăn khoai, ăn củ chuối qua ngày. Lão nhịn như thế vì ai?' },
  { khoa: 'khonkho', slug: 'nhung-nguoi-khon-kho', ten: 'Những người khốn khổ', tg: 'Victor Hugo', dang: false, video: '', link: 'https://s.shopee.vn/1gLBXBnVHY', bia: true, cao: 652,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết', 'Văn học kinh điển'], goi: ['ngk', 'luoc', 'meo'],
    chot: 'Có những lời hứa, người ta dành cả đời để giữ.',
    gioi: 'Fantine gửi con gái nhỏ ở một quán trọ rồi đi làm xa. Cô bán mái tóc vàng, bán cả răng để gửi tiền cho con, mà không biết mình đang bị lừa. Có một người đàn ông hứa sẽ đón bé Cosette về cho cô. Nhưng ông đang giấu một bí mật.' },
  { khoa: 'namxuong', slug: 'nguoi-con-gai-nam-xuong', ten: 'Chuyện người con gái Nam Xương', tg: 'Nguyễn Dữ', dang: false, video: '', link: 'https://s.shopee.vn/80FF4qcFzk', bia: true, cao: 594, nhan: true,
    tl: ['Văn học Việt Nam', 'Văn học kinh điển'], goi: ['aphu', 'thuyen', 'laohac'],
    chot: 'Một câu nói thật của con, một nỗi oan của mẹ.',
    gioi: 'Ba năm chồng đi lính, Vũ Nương một mình nuôi con thơ, chăm mẹ chồng tới ngày cuối. Trương Sinh trở về, bé Đản lại kể có một người đàn ông đêm nào cũng đến. Chàng nổi ghen, đuổi vợ khỏi nhà mà giấu không nói lý do. Người đàn ông ấy là ai?' },
  { khoa: 'ngk', slug: 'nha-gia-kim', ten: 'Nhà giả kim', tg: 'Paulo Coelho', dang: false, video: '', link: 'https://s.shopee.vn/8AYfH9bcen', bia: true, cao: 632,
    tl: ['Văn học nước ngoài', 'Tiểu thuyết'], goi: ['khonkho', 'meo', 'demen'],
    chot: 'Có những giấc mơ cứ gọi mãi, cho tới khi mình chịu lên đường.',
    gioi: 'Hai lần liền, cậu chăn cừu Santiago mơ thấy một kho báu chờ mình ở kim tự tháp Ai Cập. Cậu bán đàn cừu, vượt biển sang châu Phi, rồi bị lừa sạch tiền ngay ngày đầu tiên. Trước mặt là sa mạc, sau lưng là quê nhà. Cậu sẽ đi tiếp hay quay về?' },
  { khoa: 'meo', slug: 'con-meo-day-hai-au-bay', ten: 'Chuyện con mèo dạy hải âu bay', tg: 'Luis Sepúlveda', dang: false, video: '', link: 'https://s.shopee.vn/8Ks5TSazJq', bia: true, cao: 579,
    tl: ['Văn học nước ngoài', 'Văn học thiếu nhi'], goi: ['demen', 'ngk', 'khonkho'],
    chot: 'Mèo không có cánh, vẫn hứa dạy một chú chim biết bay.',
    gioi: 'Cô hải âu Kengah dính váng dầu, rơi xuống ban công nhà Zorba, một con mèo mun to béo. Cô xin Zorba hứa ba điều: đừng ăn quả trứng, chăm nó tới ngày nở, và dạy chim non biết bay. Zorba gật đầu. Nhưng một con mèo thì dạy bay bằng cách nào?' },
  { khoa: 'demen', slug: 'de-men-phieu-luu-ky', ten: 'Dế Mèn phiêu lưu ký', tg: 'Tô Hoài', dang: false, video: '', link: 'https://s.shopee.vn/8VBVflaLyt', bia: true, cao: 632,
    tl: ['Văn học Việt Nam', 'Văn học thiếu nhi'], goi: ['meo', 'ngk', 'laohac'],
    chot: 'Một câu hát trêu cho vui, một bài học nhớ cả đời.',
    gioi: 'Dế Mèn trẻ khỏe, đôi càng mẫm bóng, cứ tưởng mình sắp đứng đầu thiên hạ. Sát vách là Dế Choắt gầy gò, hay bị Mèn chê bai. Một hôm, Mèn hát trêu chị Cốc rồi chui tọt vào hang. Ngoài kia, chỉ còn Choắt đang loay hoay trước cửa.' },
];

/* thứ tự nút thể loại; thể loại chưa có sách thì trang tự ẩn */
const THE_LOAI = ['Văn học Việt Nam', 'Văn học nước ngoài', 'Truyện ngắn Việt Nam', 'Tiểu thuyết', 'Văn học thiếu nhi', 'Văn học kinh điển', 'Trinh thám', 'Hồi ký', 'Kỹ năng', 'Tâm lý', 'Kinh doanh'];

/* các hàng kệ ở trang đầu: tự chia theo dang, đổi false thành true là sách tự sang hàng trên */
const HANG = [
  { ten: 'Đã lên video', sach: SACH.filter(s => s.dang).map(s => s.khoa) },
  { ten: 'Sắp lên video', sach: SACH.filter(s => !s.dang).map(s => s.khoa) },
].filter(h => h.sach.length);

const CAU_HOI = [
  { hoi: 'Hôm nay lòng bạn đang thế nào?', chon: ['Muốn thay đổi mà còn chần chừ', 'Hơi mệt, cần được vỗ về', 'Muốn khóc một trận cho nhẹ'] },
  { hoi: 'Bạn muốn nghe chuyện về ai?', chon: ['Cha mẹ và con cái', 'Hai người nương tựa nhau', 'Một người tự xoay xở một mình'] },
  { hoi: 'Bạn muốn ghé nơi nào?', chon: ['Làng quê, miền núi Việt Nam', 'Một nơi thật xa', 'Nơi có loài vật làm bạn'] },
];
const LY_DO = ['Khi bạn muốn thay đổi mà còn chần chừ', 'Khi bạn hơi mệt, cần được vỗ về', 'Khi bạn muốn khóc một trận cho nhẹ'];
/* KET[câu 1][câu 2][câu 3] */
const KET = [
  [['thuyen', 'khonkho', 'meo'], ['aphu', 'ngk', 'meo'], ['aphu', 'ngk', 'demen']],
  [['vonhat', 'khonkho', 'meo'], ['vonhat', 'khonkho', 'meo'], ['aphu', 'ngk', 'demen']],
  [['luoc', 'khonkho', 'laohac'], ['namxuong', 'khonkho', 'laohac'], ['thuyen', 'khonkho', 'laohac']],
];
