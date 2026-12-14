"use client";
import { useMemo, useState } from "react";
import { MENU, WHATSAPP_NUMBER, CURRENCY } from "../menu";
import FoodImage from "../FoodImage";

const CATS = ["All", ...Array.from(new Set(MENU.map((m) => m.cat)))];

export default function Home() {
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState({}); // { id: qty }
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [error, setError] = useState("");

  const items = useMemo(() => MENU.filter((m) => cat === "All" || m.cat === cat), [cat]);
  const lines = MENU.filter((m) => cart[m.id]).map((m) => ({ ...m, qty: cart[m.id] }));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) =>
    setCart((c) => {
      const n = { ...c };
      if (n[id] > 1) n[id] -= 1; else delete n[id];
      return n;
    });
  const clearItem = (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const placeOrder = () => {
    if (!lines.length) return setError("Your cart is empty. Add some food first.");
    if (!form.name.trim()) return setError("Please enter your name.");
    if (!/^[0-9+\s-]{7,15}$/.test(form.phone.trim())) return setError("Please enter a valid mobile number.");
    if (!form.address.trim()) return setError("Please enter your delivery address.");
    setError("");
    const text =
      `*New Order - Chiya Chautary*\n\n` +
      lines.map((l) => `${l.qty} x ${l.name} = ${CURRENCY} ${l.qty * l.price}`).join("\n") +
      `\n\n*Total: ${CURRENCY} ${total}*\n\n` +
      `Name: ${form.name.trim()}\nMobile: ${form.phone.trim()}\nAddress: ${form.address.trim()}` +
      (form.note.trim() ? `\nNote: ${form.note.trim()}` : "");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <main className="pb-28">
      {/* HERO */}
      <header className="relative overflow-hidden bg-chai-dark text-chai-milk">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_20%,#E8A33D,transparent_55%)]" />
        <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-10 sm:pt-16">
          <p className="text-sm text-chai-saffron">Hot, fresh and at your door</p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-tight sm:text-7xl">Chiya Chautary</h1>
          <p className="mt-3 max-w-md text-base text-chai-milk/80">
            Sit back, we bring the chai. Milk tea, momo and snacks made fresh every day.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#menu" className="rounded-full bg-chai-saffron px-6 py-3 font-bold text-chai-dark active:scale-95">Order now</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="rounded-full border border-chai-milk/40 px-6 py-3 font-semibold active:scale-95">WhatsApp us</a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-lg">
            {[MENU[0], MENU[6], MENU[3]].map((m) => (
              <FoodImage key={m.id} src={m.image} emoji={m.emoji} alt={m.name} className="aspect-square w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </header>

      {/* MENU */}
      <section id="menu" className="mx-auto max-w-5xl px-5 pt-8">
        <h2 className="font-display text-3xl font-bold">Our menu</h2>
        <div className="sticky top-0 z-10 -mx-5 mt-4 flex gap-2 overflow-x-auto bg-chai-milk/95 px-5 py-3 backdrop-blur">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold ${cat === c ? "bg-chai-brown text-chai-milk" : "bg-white text-chai-brown ring-1 ring-chai-tea/30"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((m) => (
            <article key={m.id} className="flex overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-chai-tea/20 sm:block">
              <FoodImage src={m.image} emoji={m.emoji} alt={m.name} className="h-auto w-32 shrink-0 sm:h-44 sm:w-full" />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-lg font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-chai-brown/70">{m.desc}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="text-lg font-extrabold text-chai-tea">{CURRENCY} {m.price}</span>
                  {cart[m.id] ? (
                    <div className="flex items-center gap-3 rounded-full bg-chai-leaf px-2 py-1 text-white">
                      <button onClick={() => remove(m.id)} aria-label={`Remove one ${m.name}`} className="h-8 w-8 text-xl font-bold">−</button>
                      <span className="min-w-4 text-center font-bold">{cart[m.id]}</span>
                      <button onClick={() => add(m.id)} aria-label={`Add one ${m.name}`} className="h-8 w-8 text-xl font-bold">+</button>
                    </div>
                  ) : (
                    <button onClick={() => add(m.id)} className="rounded-full bg-chai-leaf px-5 py-2 text-sm font-bold text-white active:scale-95">Add to cart</button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-12 px-5 text-center text-sm text-chai-brown/70">
        © {new Date().getFullYear()} Chiya Chautary. Fresh chai, every day.
      </footer>

      {/* CART BAR */}
      {count > 0 && !open && (
        <button onClick={() => setOpen(true)}
          className="fixed inset-x-4 bottom-4 z-20 mx-auto flex max-w-md items-center justify-between rounded-full bg-chai-brown px-6 py-4 font-bold text-chai-milk shadow-xl">
          <span>View cart ({count})</span>
          <span className="text-chai-saffron">{CURRENCY} {total}</span>
        </button>
      )}

      {/* CART SHEET */}
      {open && (
        <div className="fixed inset-0 z-30 flex items-end bg-black/50 sm:items-center sm:justify-center" onClick={() => setOpen(false)}>
          <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-chai-milk p-5 sm:max-w-lg sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">Your cart</h2>
              <button onClick={() => setOpen(false)} className="rounded-full bg-white px-4 py-1 font-bold ring-1 ring-chai-tea/30">Close</button>
            </div>

            {lines.length === 0 ? (
              <p className="py-8 text-center text-chai-brown/70">Your cart is empty. Add something warm from the menu.</p>
            ) : (
              <ul className="mt-4 divide-y divide-chai-tea/20">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-bold">{l.name}</p>
                      <p className="text-sm text-chai-brown/70">{CURRENCY} {l.price} each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => remove(l.id)} className="h-8 w-8 rounded-full bg-white font-bold ring-1 ring-chai-tea/30" aria-label="Less">−</button>
                      <span className="w-5 text-center font-bold">{l.qty}</span>
                      <button onClick={() => add(l.id)} className="h-8 w-8 rounded-full bg-white font-bold ring-1 ring-chai-tea/30" aria-label="More">+</button>
                    </div>
                    <div className="w-20 text-right">
                      <p className="font-bold">{CURRENCY} {l.qty * l.price}</p>
                      <button onClick={() => clearItem(l.id)} className="text-xs text-red-700 underline">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-2 flex justify-between border-t border-chai-tea/30 pt-4 text-xl font-extrabold">
              <span>Total</span><span className="text-chai-tea">{CURRENCY} {total}</span>
            </div>

            <div className="mt-5 space-y-3">
              <input value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name"
                className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-chai-tea/30 focus:outline-none focus:ring-2 focus:ring-chai-tea" />
              <input value={form.phone} onChange={set("phone")} placeholder="Mobile number" inputMode="tel" autoComplete="tel"
                className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-chai-tea/30 focus:outline-none focus:ring-2 focus:ring-chai-tea" />
              <textarea value={form.address} onChange={set("address")} placeholder="Delivery address (area, street, landmark)" rows={3}
                className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-chai-tea/30 focus:outline-none focus:ring-2 focus:ring-chai-tea" />
              <input value={form.note} onChange={set("note")} placeholder="Note (optional), e.g. less sugar"
                className="w-full rounded-xl bg-white px-4 py-3 ring-1 ring-chai-tea/30 focus:outline-none focus:ring-2 focus:ring-chai-tea" />
            </div>

            {error && <p className="mt-3 text-sm font-semibold text-red-700">{error}</p>}

            <button onClick={placeOrder} className="mt-4 w-full rounded-full bg-[#25D366] py-4 text-lg font-extrabold text-chai-dark active:scale-95">
              Place order on WhatsApp
            </button>
            <p className="mt-2 text-center text-xs text-chai-brown/60">WhatsApp will open with your order ready to send.</p>
          </div>
        </div>
      )}
    </main>
  );
}
