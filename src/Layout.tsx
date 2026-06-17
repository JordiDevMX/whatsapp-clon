export const Layout = () => {
  return (
    // Contendor Global
    <div className="grid grid-rows-[auto_1fr_auto] h-dvh w-dvw bg-zinc-950 text-white overflow-hidden">
      {/* HEADER */}
      <header className="flex justify-between bg-zinc-900 p-4 border-b border-zinc-800">
        <h1 className="text-xl font-bold">WhatsApp Clon</h1>
        <div className="flex gap-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-camera-icon lucide-camera cursor-pointer"
          >
            <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-ellipsis-vertical-icon lucide-ellipsis-vertical cursor-pointer"
          >
            <circle cx="12" cy="12" r="1" />
            <circle cx="12" cy="5" r="1" />
            <circle cx="12" cy="19" r="1" />
          </svg>
        </div>
      </header>
      {/* MAIN */}
      <main className="overflow-y-auto p-2">
        {/* BUSCAR */}
        <div className="flex items-center rounded-xl h-15 bg-zinc-800 mt-1 mb-5 text-lg">
          <div className="px-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-search-icon lucide-search py-0.5 cursor-pointer"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="buscar en chats"
            className="w-full bg-zinc-800 text-white p-2 rounded-lg 
            focus:outline-none "
          />
        </div>
        {/* Contenedor de chats */}
        <div className="space-y-2">
          {/* CHATS */}
          <div className="h-20 bg-zinc-900 rounded-xl px-4 flex items-center justify-between">
            <div className="flex items-center">
              <img
                src="/blast.png"
                alt="blast"
                className="h-12 w-12 rounded-full"
              />
              <div className="ml-3">
                <p className="font-bold text-sm">Blast Puto</p>
                <p className="text-zinc-400 text-sm">sale un lol?</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-xs text-zinc-400">8:16 am</p>
              <div className="flex items-center space-x-2 mt-2 text-zinc-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-bell-icon lucide-bell h-5 w-5"
                >
                  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
                  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-pin-icon lucide-pin h-5 w-5"
                >
                  <path d="M12 17v5" />
                  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
                </svg>
                <span className="bg-emerald-500 text-black rounded-full px-2 text-xs font-semibold">
                  1
                </span>
              </div>
            </div>
          </div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">
            Grupo de Discord 🎮
          </div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Familia 👨‍👩‍👦</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">
            Amigos de la Oficina 💻
          </div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Meta AI 🤖</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 1</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 2</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Meta AI 🤖</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 1</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 2</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Meta AI 🤖</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 1</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 2</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Meta AI 🤖</div>
          <div className="h-20 bg-zinc-900 rounded-xl p-3">Chat Viejo 1</div>
          <div className="h-20 bg-zinc-900 rounded p-3">Chat Viejo 2</div>
        </div>
      </main>

      {/* FOOTER NAV */}
      <nav className="grid grid-cols-4 justify-items-center bg-zinc-900 py-3 border-t border-zinc-800">
        <div className="flex flex-col items-center">
          <button className="text-zinc-400 font-medium cursor-pointer">
            Chats
          </button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-messages-square-icon lucide-messages-square text-emerald-500 cursor-pointer"
          >
            <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
          </svg>
        </div>
        <div className="flex flex-col items-center">
          <button className="text-zinc-400 cursor-pointer">Novedades</button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-circle-fading-plus-icon lucide-circle-fading-plus text-emerald-500 cursor-pointer"
          >
            <path d="M12 2a10 10 0 0 1 7.38 16.75" />
            <path d="M12 8v8" />
            <path d="M16 12H8" />
            <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
            <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
            <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
            <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
          </svg>
        </div>
        <div className="flex flex-col items-center">
          <button className="text-zinc-400 cursor-pointer">Comunidades</button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-users-icon lucide-users text-emerald-500 cursor-pointer"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <path d="M16 3.128a4 4 0 0 1 0 7.744" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <circle cx="9" cy="7" r="4" />
          </svg>
        </div>
        <div className="flex flex-col items-center">
          <button className="text-zinc-400 cursor-pointer">Llamadas</button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-phone-call-icon lucide-phone-call text-emerald-500 cursor-pointer"
          >
            <path d="M13 2a9 9 0 0 1 9 9" />
            <path d="M13 6a5 5 0 0 1 5 5" />
            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
          </svg>
        </div>
      </nav>
    </div>
  );
};
