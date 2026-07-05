export default function Hero() {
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