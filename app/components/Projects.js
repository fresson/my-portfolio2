export default function Projects() {
  const newsList = [
    { id: '1', title: 'ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569', date: '5 ก.ค. 69', category: 'รับสมัคร', image: '/news1.jpg' },
    { id: '2', title: 'กิจกรรมปฐมนิเทศนักศึกษาใหม่ ประจำภาคเรียนที่ 1/2569', date: '3 ก.ค. 69', category: 'กิจกรรม', image: '/news2.jpg' },
    { id: '3', title: 'วพธ. ร่วมลงนามความร่วมมือ (MOU) กับสถานประกอบการชั้นนำ', date: '1 ก.ค. 69', category: 'ความร่วมมือ', image: '/news3.jpg' },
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
            
            {/* กล่องใส่รูปภาพข่าว */}
            <div className="h-44 bg-slate-100 relative overflow-hidden flex items-center justify-center">
              <img 
                src={news.image} 
                alt={news.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  // ถ้ายังไม่ได้เอารูปจริงไปวางใน public จะซ่อนรูปไม่ให้หน้าเว็บแตกครับ
                  e.target.style.display = 'none';
                }}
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