export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-white border border-slate-100 rounded-2xl p-8 md:p-10 grid md:grid-cols-3 gap-8 shadow-sm">
        <div className="border-l-4 border-sky-600 pl-4 space-y-1">
          <h3 className="text-base font-bold text-sky-950">วิสัยทัศน์</h3>
          <p className="text-slate-600 text-xs leading-relaxed">มุ่งมั่นพัฒนาคุณภาพการศึกษาสายอาชีพด้านบริหารธุรกิจ โดยใช้เทคโนโลยีที่ทันสมัยเพื่อตอบสนองความต้องการของตลาดแรงงานและยกระดับมาตรฐานการอาชีวศึกษาสู่สากลโดยความร่วมมือกับทุกภาคส่วน</p>
        </div>
        <div className="border-l-4 border-sky-400 pl-4 space-y-1">
          <h3 className="text-base font-bold text-sky-950">อัตลักษณ์ / เอกลักษณ์</h3>
          <p className="text-slate-600 text-xs leading-relaxed"><strong>อัตลักษณ์ :</strong> มีจรรยาบรรณ เชี่ยวชาญวิชาชีพ</p>
          <p className="text-slate-600 text-xs leading-relaxed"><strong>เอกลักษณ์ :</strong> สถาบันเด่น เน้นสร้างนักวิชาชีพ</p>
        </div>
        <div className="border-l-4 border-sky-200 pl-4 space-y-1">
          <h3 className="text-base font-bold text-sky-950">ปรัชญา</h3>
          <p className="text-slate-600 text-xs leading-relaxed">ความรู้คู่ความดี ตรงต่อเวลา รู้หน้าที่ มีความรับผิดชอบ</p>
        </div>
      </div>
    </section>
  );
}