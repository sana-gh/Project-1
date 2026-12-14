import AnalysisResults from "./pages/AnalysisResults"
import SubmitReport from "./pages/SubmitReport"
import Dashboard from "./pages/Dashboard"
import {
  ArrowLeft,
  Camera,
  MapPin,
  Radar,
  ShieldCheck,
  ChartNoAxesCombined,
  Leaf,
  ScanLine,
  Trash2,
  Menu,
  X,
  ChevronLeft
} from "lucide-react"
import { useState } from "react"

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
    if (window.location.pathname === "/dashboard") {
    return <Dashboard />
  }
if (window.location.pathname === "/report") {
  return <SubmitReport />
}
if (window.location.pathname === "/analysis") {
  return <AnalysisResults />
}
  const pillars = [
    {
      icon: Radar,
      number: "01",
      title: "رصد",
      description:
        "رصد المشكلات البيئية وتحليل الصور باستخدام تقنيات الذكاء الاصطناعي."
    },
    {
      icon: ChartNoAxesCombined,
      number: "02",
      title: "أولوية",
      description:
        "تقييم الحالات البيئية وترتيب أولوياتها لدعم اتخاذ القرارات."
    },
    {
      icon: ShieldCheck,
      number: "03",
      title: "متابعة",
      description:
        "متابعة الحالات والإجراءات الميدانية حتى اكتمال معالجتها."
    }
  ]

  const steps = [
    { icon: Camera, title: "تقديم البلاغ", text: "رفع الصورة ووصف الحالة البيئية" },
    { icon: ScanLine, title: "التحليل الذكي", text: "تحليل الصورة وتحديد العناصر المرصودة" },
    { icon: MapPin, title: "تحديد الأولوية", text: "تقييم الحالة وموقعها الجغرافي" },
    { icon: ShieldCheck, title: "المراجعة والمتابعة", text: "مراجعة المختص ومتابعة المعالجة" }
  ]

  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-hima-background text-hima-text">

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-emerald-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          <a href="#" className="flex items-center gap-3">
            <img
              src="/brand/logo.png"
              alt="حِمى"
              className="w-14 h-14 object-contain"
            />
            <div>
              <span className="text-2xl font-bold">حِمى</span>
              <span className="block text-xs tracking-widest text-emerald-300">
                HIMA
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#" className="text-emerald-300">الرئيسية</a>
            <a href="#about" className="hover:text-emerald-300">عن حِمى</a>
            <a href="#technology" className="hover:text-emerald-300">تقنياتنا</a>
            <a href="#how" className="hover:text-emerald-300">آلية العمل</a>
          </nav>

          <a
            href="/dashboard"
            className="hidden md:block bg-emerald-400 text-emerald-950 font-bold px-6 py-3 rounded-xl"
          >
            الدخول إلى المنصة
          </a>

          <button
            className="md:hidden"
            aria-label="قائمة التنقل"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden px-6 pb-6 flex flex-col gap-4">
            <a href="#" onClick={() => setMenuOpen(false)}>الرئيسية</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>عن حِمى</a>
            <a href="#technology" onClick={() => setMenuOpen(false)}>تقنياتنا</a>
            <a href="#how" onClick={() => setMenuOpen(false)}>آلية العمل</a>
            <a href="/report" onClick={() => setMenuOpen(false)}>الدخول إلى المنصة</a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-950 text-white">

        <div className="absolute inset-0 bg-gradient-to-bl from-emerald-800/50 via-transparent to-emerald-950" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 items-center gap-16">

          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-emerald-300/20 px-4 py-2 rounded-full text-emerald-200 text-sm mb-7">
              <Leaf size={16} />
              الذكاء الاصطناعي من أجل بيئة مستدامة
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              نحمي بيئتنا
              <span className="block text-emerald-300 mt-3">
                برؤية ذكية.
              </span>
            </h1>

            <p className="text-lg leading-loose text-emerald-100/80 mt-7 max-w-xl">
              حِمى، منصة ذكية للرصد البيئي في منطقة الباحة،
              توظف الذكاء الاصطناعي والتحليل المكاني لدعم
              اكتشاف المشكلات البيئية وتحديد أولوياتها
              ومتابعة معالجتها.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#start"
                className="flex items-center gap-3 bg-emerald-400 text-emerald-950 px-7 py-4 rounded-xl font-bold hover:bg-emerald-300"
              >
                تقديم بلاغ بيئي
                <ArrowLeft size={20} />
              </a>

              <a
                href="#about"
                className="border border-white/30 px-7 py-4 rounded-xl hover:bg-white/10"
              >
                اكتشف حِمى
              </a>
            </div>

            <div className="flex items-center gap-2 mt-10 text-sm text-emerald-300">
              <MapPin size={18} />
              منطقة الباحة — المملكة العربية السعودية
            </div>
          </div>

          {/* Environmental radar illustration */}
          <div className="relative flex justify-center items-center min-h-80">

            <div className="absolute w-72 h-72 md:w-96 md:h-96 border border-emerald-400/20 rounded-full" />
            <div className="absolute w-56 h-56 md:w-80 md:h-80 border border-emerald-400/30 rounded-full" />
            <div className="absolute w-40 h-40 md:w-64 md:h-64 border border-emerald-400/20 rounded-full" />

            <img
              src="/brand/logo.png"
              alt="شعار حِمى للرصد البيئي"
              className="relative w-52 md:w-72 object-contain"
            />

            <div className="absolute top-4 right-0 bg-emerald-900/90 border border-emerald-400/30 rounded-xl p-4 shadow-xl">
              <Radar className="text-emerald-300 mb-2" size={24} />
              <p className="text-sm font-semibold">الرصد الذكي</p>
            </div>

            <div className="absolute bottom-2 left-0 bg-emerald-900/90 border border-emerald-400/30 rounded-xl p-4 shadow-xl">
              <MapPin className="text-emerald-300 mb-2" size={24} />
              <p className="text-sm font-semibold">التحليل المكاني</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center mb-14">
          <p className="text-emerald-700 font-semibold mb-3">منظومة بيئية متكاملة</p>
          <h2 className="text-4xl font-bold text-hima-primary">
            ثلاث ركائز لحماية البيئة
          </h2>
          <p className="text-slate-500 mt-4">
            من اكتشاف المشكلة إلى اتخاذ القرار ومتابعة الحل.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-2xl p-8 border border-emerald-100 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-7">
                <div className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl">
                  <item.icon size={30} />
                </div>
                <span className="text-4xl font-bold text-emerald-100">
                  {item.number}
                </span>
              </div>

              <h3 className="text-3xl font-bold text-hima-primary mb-4">
                {item.title}
              </h3>

              <p className="text-slate-500 leading-loose">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* AI capabilities */}
      <section id="technology" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="mb-12">
            <p className="text-emerald-700 font-semibold mb-3">
              تقنيات الذكاء الاصطناعي
            </p>
            <h2 className="text-4xl font-bold text-hima-primary">
              رؤية حاسوبية لفهم البيئة
            </h2>
            <p className="text-slate-500 mt-4">
              قدرات الرصد المستهدفة في النسخة الأولية من حِمى.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">

            <article className="rounded-2xl border border-slate-200 p-8 bg-slate-50">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-amber-100 text-amber-700 mb-6">
                <Trash2 size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">رصد المخلفات</h3>

              <p className="text-slate-500 leading-loose">
                تحليل الصور للكشف عن المخلفات البيئية
                وتحديد مواقع العناصر المرصودة داخل الصورة.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="bg-white border rounded-lg px-3 py-2 text-sm">
                  Object Detection
                </span>
                <span className="bg-white border rounded-lg px-3 py-2 text-sm">
                  Computer Vision
                </span>
              </div>
            </article>

            <article className="rounded-2xl border border-emerald-100 p-8 bg-emerald-50">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 mb-6">
                <Leaf size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">رصد النباتات المستهدفة</h3>

              <p className="text-slate-600 leading-loose">
                رصد نبات التين الشوكي باستخدام نماذج
                الرؤية الحاسوبية، لدعم المراقبة البيئية
                والتقييم المتخصص لانتشاره.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="bg-white border border-emerald-200 rounded-lg px-3 py-2 text-sm">
                  YOLO
                </span>
                <span className="bg-white border border-emerald-200 rounded-lg px-3 py-2 text-sm">
                  Plant Detection
                </span>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="how" className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center mb-14">
          <p className="text-emerald-700 font-semibold mb-3">
            رحلة البلاغ البيئي
          </p>
          <h2 className="text-4xl font-bold text-hima-primary">
            كيف تعمل منصة حِمى؟
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center bg-white border border-emerald-100 rounded-2xl p-7">

              <span className="absolute top-4 right-4 text-sm text-emerald-600 font-bold">
                0{index + 1}
              </span>

              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                <step.icon size={28} />
              </div>

              <h3 className="font-bold text-lg mb-3">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.text}</p>

            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section id="start" className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-hima-primary rounded-3xl text-white p-10 md:p-16 text-center">

          <Leaf className="mx-auto text-emerald-300 mb-6" size={40} />

          <h2 className="text-3xl md:text-4xl font-bold">
            معًا نحو بيئة أكثر استدامة
          </h2>

          <p className="text-emerald-100 mt-5 leading-loose">
            ساهم في رصد المشكلات البيئية وحماية الموارد الطبيعية لمنطقة الباحة.
          </p>

          <a
            href="#how"
            className="inline-flex items-center gap-2 bg-emerald-400 text-emerald-950 font-bold px-8 py-4 rounded-xl mt-8"
          >
            تعرف على رحلة البلاغ
            <ChevronLeft size={20} />
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-100 px-6 py-10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6">

          <div>
            <p className="text-2xl font-bold text-white">حِمى | HIMA</p>
            <p className="text-sm mt-2">منصة الرصد البيئي الذكي لمنطقة الباحة</p>
          </div>

          <p className="text-sm text-emerald-300">
            هاكاثون الباحة للذكاء الاصطناعي — 2026
          </p>

        </div>
      </footer>

    </div>
  )
}

export default App