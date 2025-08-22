import React, { useEffect, useMemo, useState } from "react";

// Meditation Paywall MVP – Single-file prototype
// Tech: React + TailwindCSS (no external UI deps). 
// Notes:
// 1) This is a front-end prototype to validate UX. It mocks payment + auth.
// 2) When ready, replace the mocked payment with a real QR flow and backend webhook.
// 3) After you produce the final video, paste your Vimeo/Bunny embed code into the VideoSection below.

export default function App() {
  const [page, setPage] = useState<"home" | "pay" | "video" | "account">("home");
  const [email, setEmail] = useState<string>("");
  const [paid, setPaid] = useState<boolean>(false);
  const [agree, setAgree] = useState<boolean>(false);

  // Persist minimal state across reloads (MVP sim)
  useEffect(() => {
    const savedEmail = localStorage.getItem("mvp_email") || "";
    const savedPaid = localStorage.getItem("mvp_paid") === "true";
    setEmail(savedEmail);
    setPaid(savedPaid);
  }, []);

  useEffect(() => {
    localStorage.setItem("mvp_email", email);
  }, [email]);

  useEffect(() => {
    localStorage.setItem("mvp_paid", paid ? "true" : "false");
  }, [paid]);

  function route(to: typeof page) {
    setPage(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Header onNav={route} isPaid={paid} />
      <main className="mx-auto max-w-3xl px-4 pb-24 pt-8">
        {page === "home" && (
          <HomeSection onBuy={() => route("pay")} />
        )}
        {page === "pay" && (
          <PaymentSection
            email={email}
            setEmail={setEmail}
            agree={agree}
            setAgree={setAgree}
            onBack={() => route("home")}
            onPaid={() => {
              setPaid(true);
              route("video");
            }}
          />
        )}
        {page === "video" && (
          <VideoSection
            isPaid={paid}
            onBuy={() => route("pay")}
            onBack={() => route("home")}
          />
        )}
        {page === "account" && (
          <AccountSection
            email={email}
            onLogout={() => {
              setEmail("");
              setPaid(false);
              localStorage.removeItem("mvp_email");
              localStorage.removeItem("mvp_paid");
              route("home");
            }}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

function Header({ onNav, isPaid }: { onNav: (p: any) => void; isPaid: boolean }) {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-slate-900/90" />
          <div>
            <p className="text-sm font-semibold tracking-wide text-slate-900">Little Wild Peace</p>
            <p className="text-xs text-slate-500">Медитация • Тыныштық • Тепе-теңдік</p>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <button onClick={() => onNav("home")} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Басты бет</button>
          <button onClick={() => onNav("pay")} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Төлеу</button>
          <button onClick={() => onNav("video")} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Видео</button>
          <button onClick={() => onNav("account")} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100">Аккаунт</button>
          <span className={`ml-2 rounded-full px-3 py-1 text-xs ${isPaid ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
            {isPaid ? "Қолжетімділік ашық" : "Қолжетімділік жабық"}
          </span>
        </nav>
      </div>
    </header>
  );
}

function HomeSection({ onBuy }: { onBuy: () => void }) {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1935&auto=format&fit=crop')] bg-cover bg-center p-8 text-white shadow-sm">
        <div className="max-w-xl">
          <h1 className="text-3xl font-bold md:text-4xl">Эксклюзивті медитация: «Таңғы тыныш өріс»</h1>
          <p className="mt-3 text-white/90">
            Терең тыныс, сананың айқындығы және күнді тыныштықпен бастауға арналған 15 минуттық авторлық медитация.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="rounded-2xl bg-white/15 px-3 py-1 text-sm backdrop-blur">Ұзақтығы: ~15 мин</span>
            <span className="rounded-2xl bg-white/15 px-3 py-1 text-sm backdrop-blur">Қолжетімділік: шектеусіз</span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={onBuy} className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow hover:shadow-md">
              Kaspi QR арқылы төлеу
            </button>
            <span className="text-sm text-white/90">Бағасы: 990 ₸</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Тыныштандыру", text: "Психикалық жүктемені түсіреді, уайымды бәсеңдетеді." },
          { title: "Фокус", text: "Күндік фокуста сақтауға және өнімділікке көмектеседі." },
          { title: "Теңгерім", text: "Эмоциялық тепе-теңдік пен ішкі үйлесімге бағыттайды." },
        ].map((b, i) => (
          <div key={i} className="rounded-2xl border bg-white p-4 shadow-sm">
            <h3 className="text-base font-semibold">{b.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{b.text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border bg-white p-6">
        <h3 className="text-lg font-semibold">Қалай жұмыс істейді?</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>Kaspi QR арқылы төлем жасайсыз.</li>
          <li>Төлем расталған соң жүйе қолжетімділікті ашады.</li>
          <li>Аккаунтыңыз арқылы видеоны қалаған уақытта көре бересіз.</li>
        </ol>
      </div>
    </section>
  );
}

function PaymentSection({
  email,
  setEmail,
  agree,
  setAgree,
  onBack,
  onPaid,
}: {
  email: string;
  setEmail: (v: string) => void;
  agree: boolean;
  setAgree: (v: boolean) => void;
  onBack: () => void;
  onPaid: () => void;
}) {
  const canPay = useMemo(() => email.trim().length > 3 && agree, [email, agree]);

  return (
    <section className="space-y-6">
      <div className="flex items-start justify-between gap-6">
        <div className="grow rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Төлем (Kaspi QR – демо)</h2>
          <p className="mt-2 text-sm text-slate-600">
            Бұл – <b>тест режимі</b>. Нақты интеграцияда мұнда аралық провайдер берген QR көрсетіледі,
            ал төлем сәтті болғанда сервер webhook арқылы қолжетімділікті автоматты ашады.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_280px]">
            <div className="space-y-4">
              <label className="block text-sm font-medium">E-mail (қолжетімділікті осы e-mail-ға байлаймыз)</label>
              <input
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" className="mt-1" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>
                  Сатылым шарттарымен келісемін (қолжетімділік жеке аккаунтқа беріледі, қайта сату/таратуға болмайды).
                </span>
              </label>

              <div className="flex items-center gap-3 pt-2">
                <button
                  disabled={!canPay}
                  onClick={onPaid}
                  className={`rounded-2xl px-5 py-3 text-sm font-semibold shadow transition ${
                    canPay ? "bg-slate-900 text-white hover:shadow-md" : "bg-slate-200 text-slate-500"
                  }`}
                >
                  Төлемді аяқтау (тест)
                </button>
                <button onClick={onBack} className="rounded-2xl px-4 py-3 text-sm hover:bg-slate-100">
                  Артқа
                </button>
              </div>

              <p className="text-xs text-slate-500">
                * Нақты іске қосқанда: QR генерация → Kaspi-де төлеу → webhook → "paid=true" → видеоға рұқсат ашылады.
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-4 text-center">
              <p className="text-sm font-semibold">Kaspi QR (демо)</p>
              <div className="mx-auto mt-3 h-48 w-48 rounded-xl border bg-[repeating-linear-gradient(45deg,theme(colors.slate.200),theme(colors.slate.200)_8px,white_8px,white_16px)]"></div>
              <p className="mt-2 text-xs text-slate-500">Мұнда провайдер ұсынған нақты QR шығады.</p>
            </div>
          </div>
        </div>
      </div>

      <DevTodos />
    </section>
  );
}

function VideoSection({ isPaid, onBuy, onBack }: { isPaid: boolean; onBuy: () => void; onBack: () => void }) {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Медитациялық видео</h2>
        {!isPaid ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Бұл бет жабық. Қолжетімділікті ашу үшін төлем жасаңыз.
            <div className="mt-3 flex gap-3">
              <button onClick={onBuy} className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Kaspi QR арқылы төлеу</button>
              <button onClick={onBack} className="rounded-2xl px-4 py-3 text-sm hover:bg-slate-100">Артқа</button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <p className="text-sm text-slate-600">Құттықтаймыз! Қолжетімділік ашылды. Төменге финалдық видеоны орналастырасыз.</p>

            {/* TODO: Paste your secure player embed below (Vimeo/Bunny). Example (commented): */}
            {/*
            <div className="aspect-video w-full overflow-hidden rounded-xl">
              <iframe
                src="https://player.vimeo.com/video/000000000?badge=0&autopause=0&player_id=0&app_id=58479"
                allow="autoplay; fullscreen; picture-in-picture"
                className="h-full w-full"
                title="Meditation"
              />
            </div>
            */}

            <PlaceholderPlayer />

            <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
              Ескерту: Нақты іске қосқанда ойнатқышты <b>домендік шектеумен</b> конфигурациялаңыз және <b>қолтаңбаланған уақытша URL</b> пайдаланыңыз.
            </div>
          </div>
        )}
      </div>

      <DevTodos />
    </section>
  );
}

function PlaceholderPlayer() {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border bg-gradient-to-br from-slate-100 to-slate-50">
      <div className="flex h-full w-full items-center justify-center">
        <div className="text-center">
          <div className="text-sm font-semibold text-slate-700">Видео орны (embed)</div>
          <div className="mt-1 text-xs text-slate-500">Мұнда Vimeo/Bunny ойнатқышы болады</div>
        </div>
      </div>
    </div>
  );
}

function AccountSection({ email, onLogout }: { email: string; onLogout: () => void }) {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Аккаунт</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-600">Тіркелген e-mail:</p>
            <p className="text-sm font-semibold">{email || "(профиль толықтырылмаған)"}</p>
            <p className="mt-2 text-xs text-slate-500">MVP-де e-mail тек жергілікті құрылғыда сақтау үшін қолданылады.</p>
          </div>
          <div className="flex items-end justify-start gap-3">
            <button onClick={onLogout} className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Шығу</button>
          </div>
        </div>
      </div>

      <DevTodos />
    </section>
  );
}

function DevTodos() {
  return (
    <details className="rounded-2xl border bg-white p-5 text-sm text-slate-700 shadow-sm">
      <summary className="cursor-pointer select-none text-base font-semibold">Dev TODO (интеграция жоспары)</summary>
      <div className="mt-3 space-y-2 text-sm leading-relaxed">
        <p>1) <b>Төлем провайдер</b>: Kaspi QR-ды қолдайтын аралық провайдерді таңдаңыз (мыс.: PayBox, CloudPayments KZ және т.б.).
          Дайын болған соң Checkout API арқылы QR алу және <b>webhook</b> URL-ін тіркеу.</p>
        <p>2) <b>Backend</b>: Node.js (Express/Nest). Endpoint-тер: <code>POST /api/create-order</code> (баға, email) → провайдердің инвойсын/QR-ды алу;
          <code>POST /api/webhook</code> (төлем статусы) → DB-де <code>paid=true</code> белгілеу → e-mail-ға растау жіберу.</p>
        <p>3) <b>Database</b>: users(email), orders(status, provider_id, email), access(user_id, product_id, expires_at|null).</p>
        <p>4) <b>Видео</b>: Vimeo Pro/Bunny Stream-та доменге байлау, қолтаңбаланған уақытша URL (signed URLs) және download-ты өшіру.</p>
        <p>5) <b>Auth</b>: Email+magic link немесе классикалық пароль. JWT + HttpOnly cookie.</p>
        <p>6) <b>Security</b>: rate limit, idempotency key (webhook), логирование, anti-sharing (watermark/overlay).</p>
        <p>7) <b>Prod</b>: .env, құпия кілттерді қауіпсіз сақтау, мониторинг, резервтік көшіру.</p>
      </div>
    </details>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white/70 py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <p className="text-sm text-slate-600">© {new Date().getFullYear()} Little Wild Peace. Барлық құқықтар қорғалған.</p>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <a className="rounded-lg px-2 py-1 hover:bg-slate-100" href="#">Қолдану шарттары</a>
          <a className="rounded-lg px-2 py-1 hover:bg-slate-100" href="#">Құпиялық саясаты</a>
        </div>
      </div>
    </footer>
  );
}
