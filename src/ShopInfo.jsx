import React from 'react'
import {
  Award, HeartHandshake, BookOpen, Eye, Check, MapPin, Phone, Clock,
  Mail, MessageCircle, Facebook, ChevronRight, ArrowUpRight, Bookmark, Target, Heart,
} from 'lucide-react'
import { Brand, Crumbs } from './Store'

const values = [
  [Award, 'Chất lượng', 'Chú trọng nguồn gốc và chất lượng từng ấn phẩm.'],
  [HeartHandshake, 'Tận tâm', 'Chăm chút trong quá trình tiếp nhận, đóng gói và phục vụ khách hàng.'],
  [Eye, 'Minh bạch', 'Cung cấp thông tin sản phẩm, giá bán và chính sách rõ ràng.'],
  [BookOpen, 'Tri thức', 'Đề cao giá trị của sách và tinh thần học hỏi suốt đời.'],
]

export function About() {
  return (
    <>
      <Crumbs>Về chúng tôi</Crumbs>
      <article className="aboutShop">
        <div className="shopHero">
          <div>
            <h1>Về Trạm Sách Nhỏ</h1>
            <h2>Trao tri thức – Gửi yêu thương</h2>
          </div>
          <div className="shopIllustration" aria-hidden="true">
            <img src="./catalog/tiem-sach-nho.webp" alt="" />
          </div>
        </div>
        <div className="shopStory">
          <section>
            <h2><BookOpen aria-hidden="true" />Giới thiệu thương hiệu</h2>
            <p>Trạm Sách Nhỏ là nơi tuyển chọn những đầu sách giá trị thuộc đa dạng thể loại như Văn học, Kinh tế, Tâm lý - Kỹ năng sống, Sách thiếu nhi… Chúng tôi chăm chút từ chất lượng ấn phẩm chính hãng đến sự chỉn chu trong từng khâu đóng gói và phục vụ.</p>
            <p>Với mong muốn đưa tri thức đến gần hơn với mọi người, Trạm Sách Nhỏ xây dựng không gian mua sắm trực tuyến tiện lợi, giúp khách hàng dễ dàng tìm kiếm, lựa chọn và đặt mua những cuốn sách phù hợp với nhu cầu.</p>
            <p>Chúng tôi không chỉ mang đến những sản phẩm sách đa dạng mà còn mong muốn lan tỏa văn hóa đọc, khuyến khích tinh thần học hỏi và khám phá những giá trị mới thông qua từng trang sách.</p>
          </section>
          <section>
            <h2><Bookmark aria-hidden="true" />Câu chuyện thương hiệu</h2>
            <p>Trạm Sách Nhỏ được xây dựng từ niềm tin rằng sách là một trong những con đường quan trọng giúp con người tiếp cận tri thức và hoàn thiện bản thân.</p>
            <p>Tên gọi Trạm Sách Nhỏ mang ý nghĩa mỗi trang sách được mở ra cũng là lúc một thế giới mới được khám phá. Dù là một tác phẩm văn học, một cuốn sách kinh doanh hay một câu chuyện thiếu nhi, mỗi cuốn sách đều có thể đem đến những bài học và trải nghiệm đáng nhớ.</p>
            <p>Chính vì vậy, chúng tôi mong muốn xây dựng một nhà sách trực tuyến nơi mọi người có thể dễ dàng tìm thấy cuốn sách phù hợp với sở thích và nhu cầu của mình.</p>
          </section>
        </div>
        <div className="shopMission">
          <section>
            <h2><Eye aria-hidden="true" />Tầm nhìn</h2>
            <p>Trở thành địa chỉ mua sách trực tuyến thân thiện và đáng tin cậy, nơi kết nối độc giả với những cuốn sách giá trị, góp phần xây dựng cộng đồng yêu sách và phát triển văn hóa đọc.</p>
          </section>
          <section>
            <h2><Target aria-hidden="true" />Sứ mệnh</h2>
            <ul>
              <li>Tuyển chọn và cung cấp những đầu sách có giá trị thuộc nhiều lĩnh vực.</li>
              <li>Mang đến trải nghiệm mua sắm trực tuyến thuận tiện và dễ dàng.</li>
              <li>Chú trọng chất lượng ấn phẩm, đóng gói và phục vụ khách hàng.</li>
              <li>Lan tỏa tri thức, nuôi dưỡng niềm đam mê đọc sách.</li>
            </ul>
          </section>
        </div>
        <section className="shopValues">
          <h2>Giá trị cốt lõi</h2>
          <div>
            {values.map(([Icon, label, description]) => (
              <div key={label}>
                <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                <h3>{label}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="shopClosing">
          <section>
            <h2>Cam kết với khách hàng</h2>
            <ul>
              <li><Check size={18} />Cung cấp thông tin sản phẩm rõ ràng.</li>
              <li><Check size={18} />Chú trọng chất lượng sách và tình trạng sản phẩm.</li>
              <li><Check size={18} />Đóng gói cẩn thận trước khi giao hàng.</li>
              <li><Check size={18} />Hỗ trợ khách hàng trong quá trình đặt hàng và mua sắm.</li>
              <li><Check size={18} />Tiếp nhận và giải quyết những phản hồi hợp lý.</li>
            </ul>
          </section>
          <section>
            <h2><Heart aria-hidden="true" />Lời cảm ơn</h2>
            <p>Trạm Sách Nhỏ chân thành cảm ơn bạn đã lựa chọn và đồng hành cùng chúng tôi.</p>
            <p>Hy vọng mỗi cuốn sách bạn tìm thấy tại đây sẽ mở ra một hành trình mới, một góc nhìn mới và những giá trị tích cực trong cuộc sống.</p>
          </section>
        </div>
      </article>
    </>
  )
}

const address = '1000 Trần Hưng Đạo, Quy Nhơn, Gia Lai'
const mapQuery = encodeURIComponent(address + ', Việt Nam')
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + mapQuery

const members = [
  'Trương Huỳnh Hữu Đức',
  'Nguyễn Trần Anh Huy',
  'Trần Lê Trà My',
  'Nguyễn Ngọc Linh Phương',
  'Vũ Thị Linh Phương',
  'Nguyễn Ngọc Thiên Thanh (NT)',
  'Hồ Thị Hồng Thắm',
  'Đặng Thùy Trâm',
  'Võ Thành Trí',
  'Nguyễn Hoàng Gia Vũ',
  'Phạm Nguyễn Phương Thùy',
]

function ProjectTeam() {
  return (
    <section className="projectTeam">
      <h2>Thông tin nhóm thực hiện</h2>
      <div className="teamDetails">
        <span><b>Nhóm thực hiện:</b> NHÓM 06</span>
        <span><b>Môn học:</b> Thương mại điện tử</span>
        <span><b>Giảng viên hướng dẫn:</b> TS. Vũ Thị Nữ</span>
      </div>
      <ol>
        {members.map((name) => <li key={name}>{name}</li>)}
      </ol>
    </section>
  )
}

export function Footer({ open }) {
  return (
    <footer className="shopFooter">
      <div className="wrap">
        <div className="footerColumns">
          <section className="shopIntro">
            <Brand />
            <h2>
              <button className="teamLink" aria-haspopup="dialog" title="Xem ảnh nhóm"
                onClick={() => open('teamPhoto')}>
                Trao tri thức – Gửi yêu thương
              </button>
            </h2>
            <p>Một cuốn sách hay có thể mở ra một thế giới mới. Hãy bắt đầu hành trình khám phá tri thức cùng Trạm Sách Nhỏ ngay hôm nay!</p>
            <a href="#about">Về chúng tôi <ChevronRight size={16} /></a>
          </section>
          <section className="shopContact">
            <h2>Liên hệ</h2>
            <a target="_blank" rel="noreferrer" href={mapUrl}><MapPin />{address}</a>
            <a href="tel:18009050"><Phone />1800 9050</a>
            <a href="https://zalo.me/0333182202" target="_blank" rel="noreferrer"><MessageCircle />Zalo 0333 182 202</a>
            <span><Facebook />Fanpage: Trạm Sách Nhỏ</span>
            <a href="mailto:votri2503@gmail.com"><Mail />votri2503@gmail.com</a>
            <span><Clock />07:30 – 21:00 mỗi ngày</span>
          </section>
          <section className="shopPolicies">
            <h2>Chính sách cửa hàng</h2>
            <button onClick={() => open('Giao hàng')}>
              Giao hàng
            </button>
            <button onClick={() => open('Đổi trả')}>Đổi trả</button>
            <button onClick={() => open('Bảo mật và điều khoản')}>Bảo mật – Điều khoản</button>
            <button onClick={() => open('Hướng dẫn mua hàng')}>Hướng dẫn mua hàng</button>
          </section>
          <div className="shopMap">
            <iframe
              title={'Bản đồ ' + address}
              loading="lazy"
              src={'https://www.google.com/maps?q=' + mapQuery + '&z=17&output=embed'}
            />
            <a target="_blank" rel="noreferrer" href={mapUrl}>
              Mở trong Google Maps <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <ProjectTeam />
        <div className="copyright">
          © 2026 Trạm Sách Nhỏ • Website demo phục vụ học tập
        </div>
      </div>
    </footer>
  )
}
