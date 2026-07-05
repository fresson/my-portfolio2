// ==========================================
// 1. ข้อมูลและส่วนประกอบย่อยภายในหน้าเว็บ
// ==========================================

function Hero() {
  return (
    <header className="bg-white text-slate-800 py-24 px-4 text-center relative border-b border-slate-200">
      <div className="max-w-3xl mx-auto relative z-10 space-y-4">
        <span className="bg-sky-50 text-sky-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-block border border-sky-100">
          Smart Vocational College
        </span>
        <h1 className="text-4xl md:text-4xl font-extrabold text-sky-950 tracking-tighter leading-tight">
          วิทยาลัยพณิชยการธนบุรี <br />
          <span className="text-sky-600">มุ่งเน้นความรู้ คู่คุณธรรม ก้าวล้ำเทคโนโลยี</span>
        </h1>
        <div className="flex flex-wrap justify-center gap-3 pt-6">
          <button className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-6 py-2.5 rounded-lg text-sm shadow-md shadow-sky-200 transition active:scale-95 cursor-pointer">
            สมัครเรียนออนไลน์
          </button>
          <button className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 px-6 py-2.5 rounded-lg font-medium text-sm transition cursor-pointer">
            ทำความรู้จักวิทยาลัย
          </button>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-white border border-slate-100 rounded-2xl p-8 md:p-10 grid md:grid-cols-3 gap-8 shadow-sm">
        <div className="border-l-4 border-sky-600 pl-4 space-y-1">
          <h3 className="text-base font-bold text-sky-950">วิสัยทัศน์</h3>
          <p className="text-slate-600 text-xs leading-relaxed">
            มุ่งมั่นพัฒนาคุณภาพการศึกษาสายอาชีพด้านบริหารธุรกิจ โดยใช้เทคโนโลยีที่ทันสมัยเพื่อตอบสนองความต้องการของตลาดแรงงานและยกระดับมาตรฐานการอาชีวศึกษาสู่สากลโดยความร่วมมือกับทุกภาคส่วน
          </p>
        </div>
        <div className="border-l-4 border-sky-400 pl-4 space-y-1">
          <h3 className="text-base font-bold text-sky-950">อัตลักษณ์</h3>
          <p className="text-slate-600 text-xs leading-relaxed">อัตลักษณ์ : มีจรรยาบรรณ เชี่ยวชาญวิชาชีพ</p>
          <p className="text-slate-600 text-xs leading-relaxed">เอกลักษณ์ : สถาบันเด่น เน้นสร้างนักวิชาชีพ</p>
        </div>
        <div className="border-l-4 border-sky-200 pl-4 space-y-1">
          <h3 className="text-base font-bold text-sky-950">ปรัชญา</h3>
          <p className="text-slate-600 text-xs leading-relaxed">ความรู้คู่ความดี ตรงต่อเวลา รู้หน้าที่ มีความรับผิดชอบ</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const systems = [
    { id: 1, title: 'ระบบ ศธ.02', icon: '📝' },
    { id: 2, title: 'ระบบ RMS', icon: '📊' },
    { id: 3, title: 'ศูนย์ V-COP', icon: '🤝' },
    { id: 4, title: 'ห้องสมุดดิจิทัล', icon: '📚' },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-lg font-bold text-sky-950 text-center mb-10 tracking-tight">ระบบสารสนเทศภายในวิทยาลัย</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {systems.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-xl border border-slate-100 flex flex-col items-center group cursor-pointer hover:border-sky-100 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center text-xl mb-4 group-hover:scale-105 transition shadow-inner">
              {item.icon}
            </div>
            <h4 className="font-semibold text-slate-800 text-sm text-center">{item.title}</h4>
            <span className="text-[10px] text-sky-500 mt-1 font-medium">เข้าสู่ระบบ</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const newsList = [
    { 
      id: '1', 
      title: 'ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569', 
      date: '5 ก.ค. 69', 
      category: 'รับสมัคร', 
      image: '/news1.jpg' 
    },
    { 
      id: '2', 
      title: 'กิจกรรมปฐมนิเทศนักศึกษาใหม่ ประจำภาคเรียนที่ 1/2569', 
      date: '3 ก.ค. 69', 
      category: 'กิจกรรม', 
      image: '/news2.jpg' 
    },
    { 
      id: '3', 
      title: 'วพธ. ร่วมลงนามความร่วมมือ (MOU) กับสถานประกอบการชั้นนำ', 
      date: '1 ก.ค. 69', 
      category: 'ความร่วมมือ', 
      image: '/news3.jpg' 
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-2xl font-extrabold text-blue-900 tracking-tight">ข่าวประชาสัมพันธ์ล่าสุด</h2>
          <p className="text-slate-500 text-sm mt-1">เกาะติดประกาศและกิจกรรมจากวิทยาลัย</p>
        </div>
        <button className="text-blue-600 font-bold text-sm hover:text-blue-800 transition flex items-center gap-1 cursor-pointer">
          ดูทั้งหมด <span>→</span>
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {newsList.map((news) => (
          <div key={news.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer">
            
            {/* โซนรูปภาพ: แก้ไขเอา onError ออกเพื่อเคลียร์ Error ของ Server Component แล้วครับ */}
            <div className="h-44 bg-slate-100 flex items-center justify-center relative overflow-hidden">
              <img 
                src={news.image} 
                alt={news.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-blue-900/5 group-hover:bg-blue-900/0 transition-colors" />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {news.category}
                </span>
                <h3 className="text-base font-bold text-slate-800 mt-3 mb-2 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-slate-500 text-xs line-clamp-2">
                  ติดตามประกาศฉบับเต็มและเอกสารแนบเกี่ยวกับการดำเนินงานวิทยาลัย...
                </p>
              </div>
              <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-100 text-xs">
                <span className="text-slate-400">🗓 {news.date}</span>
                <span className="text-blue-600 font-bold group-hover:underline">อ่านเพิ่มเติม</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ==========================================
// 2. หน้าหลักโครงสร้างเว็บไซต์ (Home)
// ==========================================

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-sky-100">
      
      {/* 1. แถบเมนูบนสุด (Navbar) */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* โซนโลโก้หลัก */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-slate-100 p-0.5 shadow-inner">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="font-extrabold text-black text-lg block tracking-tight">วิทยาลัยพณิชยการธนบุรี</span>
              <span className="text-[10px] text-sky-600 font-bold tracking-widest block uppercase mt-0.5">Thonburi Commercial College</span>
            </div>
          </div>

          {/* เมนูหน้าเว็บ */}
          <div className="hidden md:flex gap-8 font-medium text-slate-600 text-sm">
            <a href="#" className="text-sky-600 font-semibold border-b-2 border-sky-600 pb-1">หน้าแรก</a>
            <a href="#" className="hover:text-black transition-colors duration-200">เกี่ยวกับเรา</a>
            <a href="#" className="hover:text-black transition-colors duration-200">ข่าวประชาสัมพันธ์</a>
            <a href="#" className="hover:text-black transition-colors duration-200">ติดต่อเรา</a>
          </div>

          {/* ปุ่มเข้าสู่ระบบ */}
          <div className="hidden md:block">
            <button className="bg-black hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition active:scale-95 cursor-pointer">
              ระบบนักศึกษา
            </button>
          </div>
        </div>
      </nav>

      {/* 2. ส่วนแสดงเนื้อหา */}
      <main className="space-y-6">
        <Hero />
        <Skills />
        <About />
        <Projects />
      </main>

      {/* 3. ส่วนท้ายเว็บ (Footer) */}
      <footer className="bg-slate-50 border-t border-slate-100 mt-20 text-slate-600 py-12 text-center text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-2">
          <p className="font-bold text-black mb-1">วิทยาลัยพณิชยการธนบุรี</p> 
          <p className="text-slate-400">วิชาพัฒนาเว็บไซต์ด้วยเทคโนโลยีสมัยใหม่ • Next.js + Tailwind CSS</p>
          <p className="mt-6 text-[11px] text-slate-400 font-light tracking-wide">
            © 2026 All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}