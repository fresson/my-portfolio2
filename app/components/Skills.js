export default function Skills() {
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