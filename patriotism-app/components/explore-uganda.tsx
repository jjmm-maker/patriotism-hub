"use client";

import { useState } from "react";

type Tab = "Home" | "Books" | "Explore" | "Favorites" | "Timeline" | "Quiz" | "News" | "Profile";

const books = [
  { title: "Kintu", author: "Jennifer Nansubuga Makumbi", colour: "from-stone-900 to-amber-950", mark: "K" },
  { title: "The First Dance", author: "Bernard M. Okello", colour: "from-red-950 to-orange-900", mark: "FD" },
  { title: "Footsteps in the Dew", author: "Peter Nazareth", colour: "from-emerald-950 to-teal-800", mark: "F" },
  { title: "Sons of the Soil", author: "Okello Oculi", colour: "from-yellow-950 to-amber-800", mark: "S" },
];

const attractions = [
  { name: "Lake Mburo", region: "Western Uganda", detail: "Wildlife & boat safaris", symbol: "🦓", colour: "from-green-800 to-lime-600" },
  { name: "Murchison Falls", region: "Northwestern Uganda", detail: "Waterfalls & wildlife", symbol: "🌊", colour: "from-blue-900 to-cyan-600" },
  { name: "Fort Patiko", region: "Northern Uganda", detail: "Historic site", symbol: "🏛️", colour: "from-amber-900 to-yellow-700" },
  { name: "Igongo Cultural Centre", region: "Mbarara", detail: "Culture & heritage", symbol: "🛖", colour: "from-orange-900 to-amber-600" },
  { name: "Rwenzori Mountains", region: "Western Uganda", detail: "Mountains & hiking", symbol: "🏔️", colour: "from-slate-700 to-sky-500" },
  { name: "Source of the Nile", region: "Jinja", detail: "River & adventure", symbol: "🚣", colour: "from-teal-900 to-blue-600" },
];

const milestones = [
  { date: "1894", title: "Protectorate Established", body: "Uganda becomes a British protectorate, laying the foundation for modern governance.", tag: "Colonial Era", colour: "bg-yellow-500" },
  { date: "1962", title: "Independence · 9 October", body: "Uganda gains independence from Britain and celebrates its first Independence Day.", tag: "Freedom", colour: "bg-red-600" },
  { date: "1971–1979", title: "Amin Era", body: "A period of political turmoil and hardship for Ugandan communities.", tag: "Remembrance", colour: "bg-neutral-900" },
  { date: "1986", title: "NRA Liberation", body: "A new government takes power, beginning another chapter in Uganda's political history.", tag: "Liberation", colour: "bg-yellow-500" },
  { date: "1995", title: "Constitution Adopted", body: "Uganda adopts a new constitution establishing its framework for governance.", tag: "Democracy", colour: "bg-red-600" },
  { date: "Today", title: "Growing Together", body: "A new generation contributes to Uganda through innovation, culture and community.", tag: "Our Future", colour: "bg-yellow-500" },
];

export default function ExploreUganda() {
  const [tab, setTab] = useState<Tab>("Home");
  const [favorites, setFavorites] = useState<string[]>([]);

  function toggleFavorite(name: string) {
    setFavorites((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  }

  const bottomTabs: { name: Tab; icon: string }[] = [
    { name: "Home", icon: "⌂" },
    { name: "Books", icon: "▤" },
    { name: "Explore", icon: "◎" },
    { name: "Favorites", icon: "♡" },
    { name: "Profile", icon: "♙" },
  ];

  return (
    <section className="overflow-hidden rounded-[28px] bg-[#faf9f5] text-[#171717] shadow-sm">
      <header className="flex items-center justify-between border-b border-stone-200/80 bg-white px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🇺🇬</span>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Patriotism</h2>
            <p className="text-xs text-stone-500">Discover Uganda</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Search" onClick={() => setTab("Explore")} className="grid h-10 w-10 place-items-center rounded-full bg-[#ffcf32] text-xl">⌕</button>
          <button aria-label="Profile" onClick={() => setTab("Profile")} className="grid h-10 w-10 place-items-center rounded-full bg-neutral-950 text-xl text-white">♙</button>
        </div>
      </header>

      <div className="min-h-[580px] px-4 pb-8 pt-5 sm:px-8">
        {tab === "Home" && (
          <>
            <div className="relative overflow-hidden rounded-2xl bg-[#ffdf78] p-5 sm:p-7">
              <div className="absolute -right-5 -top-8 text-8xl opacity-20">🇺🇬</div>
              <p className="text-sm font-bold uppercase tracking-widest text-[#735400]">Welcome to your heritage</p>
              <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">Hello, Patriot!</h3>
              <p className="mt-1 max-w-md text-sm text-stone-800">Explore Uganda&apos;s culture, history, people and beautiful places.</p>
              <button onClick={() => setTab("Explore")} className="mt-4 rounded-full bg-neutral-950 px-5 py-2 text-sm font-bold text-white">Start exploring →</button>
              <div className="absolute bottom-0 right-0 h-2 w-28 -skew-x-12 bg-red-600" />
              <div className="absolute bottom-0 right-20 h-2 w-16 -skew-x-12 bg-neutral-950" />
            </div>

            <section className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Books by Ugandan authors</h3>
                <button onClick={() => setTab("Books")} className="text-sm font-bold text-[#b58b00]">See all →</button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {books.map((book) => (
                  <button key={book.title} onClick={() => setTab("Books")} className="overflow-hidden rounded-xl bg-white text-left shadow-md transition hover:-translate-y-1">
                    <div className={`flex aspect-[3/4] flex-col justify-between bg-gradient-to-br ${book.colour} p-3 text-white`}>
                      <span className="text-3xl font-black">{book.mark}</span>
                      <span className="text-sm font-extrabold leading-tight">{book.title}</span>
                      <span className="text-[10px] text-white/80">{book.author}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Tourist attractions</h3>
                <button onClick={() => setTab("Explore")} className="text-sm font-bold text-[#b58b00]">See all →</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {attractions.map((place) => (
                  <article key={place.name} className="overflow-hidden rounded-xl bg-white shadow-md">
                    <div className={`relative grid aspect-[1.65/1] place-items-center bg-gradient-to-br ${place.colour}`}>
                      <span className="text-6xl drop-shadow-lg">{place.symbol}</span>
                      <button onClick={() => toggleFavorite(place.name)} aria-label="Toggle favourite" className="absolute left-2 top-2 rounded-full bg-neutral-950/75 px-2 py-1 text-xs text-white">
                        {favorites.includes(place.name) ? "♥ Saved" : "♡ Save"}
                      </button>
                    </div>
                    <div className="p-3 text-center">
                      <h4 className="text-sm font-extrabold">{place.name}</h4>
                      <p className="mt-1 text-[11px] text-stone-500">{place.region} · {place.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <button onClick={() => setTab("Timeline")} className="mt-7 flex w-full items-center justify-between rounded-2xl bg-[#fff0bd] p-4 text-left">
              <span><strong className="block">Our Journey: Uganda&apos;s History</strong><span className="text-xs text-stone-600">Explore important moments in our story</span></span>
              <span className="text-2xl">→</span>
            </button>
          </>
        )}

        {tab === "Timeline" && (
          <>
            <p className="text-xs font-bold uppercase tracking-widest text-[#b58b00]">Our shared heritage</p>
            <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">Our Journey: Uganda&apos;s History</h3>
            <p className="mt-2 text-sm text-stone-600">Explore key moments that shaped our nation · 1894 → Today</p>
            <div className="relative mt-7 space-y-4 before:absolute before:bottom-6 before:left-[13px] before:top-5 before:w-[3px] before:bg-[#e9c84b]">
              {milestones.map((item) => (
                <article key={item.date} className="relative pl-9">
                  <span className={`absolute left-[5px] top-6 z-10 h-5 w-5 rounded-full border-[3px] border-white ${item.colour}`} />
                  <div className="rounded-2xl bg-white p-4 shadow-md sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-extrabold text-[#9c7a08]">{item.date} · {item.title}</h4>
                      <span className="rounded-md bg-[#fff0bd] px-2 py-1 text-[10px] font-bold">{item.tag}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === "Books" && (
          <>
            <h3 className="text-2xl font-extrabold">Books by Ugandan authors</h3>
            <p className="mt-1 text-sm text-stone-600">Discover stories and ideas from Ugandan writers.</p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {books.map((book) => (
                <article key={book.title} className="overflow-hidden rounded-xl bg-white shadow-md">
                  <div className={`flex aspect-[3/4] flex-col justify-between bg-gradient-to-br ${book.colour} p-4 text-white`}>
                    <span className="text-4xl font-black">{book.mark}</span>
                    <strong>{book.title}</strong>
                    <span className="text-xs text-white/80">{book.author}</span>
                  </div>
                  <p className="p-3 text-xs font-semibold">Ugandan literature</p>
                </article>
              ))}
            </div>
          </>
        )}

        {tab === "Explore" && (
          <>
            <h3 className="text-2xl font-extrabold">Explore Uganda</h3>
            <p className="mt-1 text-sm text-stone-600">Places, culture and heritage across our country.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {attractions.map((place) => (
                <article key={place.name} className="overflow-hidden rounded-xl bg-white shadow-md">
                  <div className={`relative grid aspect-[1.5/1] place-items-center bg-gradient-to-br ${place.colour}`}>
                    <span className="text-6xl">{place.symbol}</span>
                    <button onClick={() => toggleFavorite(place.name)} className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs text-white">{favorites.includes(place.name) ? "♥ Saved" : "♡ Save"}</button>
                  </div>
                  <div className="p-3"><strong className="text-sm">{place.name}</strong><p className="mt-1 text-xs text-stone-500">{place.region} · {place.detail}</p></div>
                </article>
              ))}
            </div>
            <button onClick={() => setTab("Timeline")} className="mt-5 w-full rounded-xl bg-[#ffdf78] p-4 text-left font-bold">Explore Uganda&apos;s history →</button>
          </>
        )}

        {tab === "Favorites" && (
          <>
            <h3 className="text-2xl font-extrabold">Your favourites</h3>
            <p className="mt-1 text-sm text-stone-600">Places you have saved for later.</p>
            <div className="mt-5 space-y-3">
              {attractions.filter((place) => favorites.includes(place.name)).map((place) => (
                <div key={place.name} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
                  <div><strong>{place.name}</strong><p className="text-xs text-stone-500">{place.region}</p></div>
                  <button onClick={() => toggleFavorite(place.name)} className="text-red-600">♥ Remove</button>
                </div>
              ))}
              {favorites.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-sm text-stone-500">You haven&apos;t saved any places yet. Explore Uganda and tap Save on a place you like.</p>}
            </div>
          </>
        )}

        {tab === "Quiz" && <div className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-extrabold">Uganda knowledge quiz</h3><p className="mt-2 text-sm text-stone-600">Test what you know about Uganda&apos;s history, culture and national heritage.</p><p className="mt-5 rounded-xl bg-[#fff0bd] p-4 text-sm">Quiz questions are coming in the next development stage.</p></div>}
        {tab === "News" && <div className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-extrabold">Uganda news</h3><p className="mt-2 text-sm text-stone-600">National developments and stories from across Uganda.</p><p className="mt-5 rounded-xl bg-[#fff0bd] p-4 text-sm">News feeds will be connected in the next development stage.</p></div>}
        {tab === "Profile" && <div className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-extrabold">Patriot profile</h3><p className="mt-2 text-sm text-stone-600">Your saved places and learning activity will appear here.</p></div>}
      </div>

      <nav className="sticky bottom-0 grid grid-cols-5 border-t border-stone-200 bg-white/95 px-2 py-3 backdrop-blur">
        {bottomTabs.map((item) => (
          <button key={item.name} onClick={() => setTab(item.name)} className={`flex flex-col items-center gap-1 rounded-xl py-2 text-xs font-semibold ${tab === item.name ? "bg-[#ffdf78] text-neutral-950" : "text-stone-500"}`}>
            <span className="text-xl">{item.icon}</span>
            {item.name}
          </button>
        ))}
      </nav>
      {(tab === "Timeline" || tab === "Quiz" || tab === "News") && (
        <div className="grid grid-cols-3 gap-2 border-t border-stone-200 bg-white p-3">
          {(["Timeline", "Quiz", "News"] as Tab[]).map((name) => (
            <button key={name} onClick={() => setTab(name)} className={`rounded-xl py-2 text-xs font-bold ${tab === name ? "bg-[#ffdf78]" : "bg-stone-100"}`}>{name}</button>
          ))}
        </div>
      )}
    </section>
  );
}
