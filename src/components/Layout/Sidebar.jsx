function Sidebar() {
  return (
    <aside className="w-64 space-y-4 text-left">

      {/* ABOUT */}
      <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-green-500">
        <h3 className="font-semibold text-green-600 text-sm mb-1">
          🇰🇪 HustleHub KE
        </h3>
        <p className="text-xs text-gray-600 leading-snug">
          Kenyan hub for hustles, jobs, side gigs, and business ideas.
        </p>
      </div>

      {/* POPULAR HUSTLES */}
      <div className="bg-white p-3 rounded-lg shadow-sm">
        <h3 className="font-semibold text-xs mb-2 text-gray-800">
          🔥 Popular Hustles
        </h3>

        <ul className="text-xs text-gray-600 space-y-1">
          <li>📦 Mitumba Business</li>
          <li>🍔 Food Delivery</li>
          <li>💻 Freelancing</li>
          <li>🚗 Uber/Bolt Driving</li>
          <li>🛒 Online Selling</li>
        </ul>
      </div>

      {/* CATEGORIES */}
      <div className="bg-white p-3 rounded-lg shadow-sm">
        <h3 className="font-semibold text-xs mb-2 text-gray-800">
          📂 Categories
        </h3>

        <div className="flex flex-wrap gap-1.5 text-[10px]">
          <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded">
            #JobsKE
          </span>
          <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
            #SideHustle
          </span>
          <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
            #Business
          </span>
          <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
            #Remote
          </span>
        </div>
      </div>

      {/* QUICK RESOURCES */}
      <div className="bg-white p-3 rounded-lg shadow-sm">
        <h3 className="font-semibold text-xs mb-2 text-blue-600">
          🔗 Resources
        </h3>

        <ul className="text-xs space-y-1">
          <li>
            <a className="text-blue-600 hover:underline" href="#">
              Ajira Digital
            </a>
          </li>
          <li>
            <a className="text-blue-600 hover:underline" href="#">
              KRA iTax
            </a>
          </li>
          <li>
            <a className="text-blue-600 hover:underline" href="#">
              HELB
            </a>
          </li>
          <li>
            <a className="text-blue-600 hover:underline" href="#">
              BrighterMonday
            </a>
          </li>
          <li>
            <a className="text-blue-600 hover:underline" href="#">
              eCitizen
            </a>
          </li>
        </ul>
      </div>

      {/* CTA */}
      <div className="bg-green-600 text-white p-3 rounded-lg text-left">
        <p className="text-xs font-semibold">
          💡 Share a hustle idea
        </p>
        <p className="text-[10px] opacity-90">
          Help others grow in Kenya
        </p>

        <button className="mt-2 bg-white text-green-600 text-xs px-3 py-1 rounded font-semibold">
          Post
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;