import { useState } from "react";
import { NavLink } from "react-router-dom";

function Layout({ children }) {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/students", label: "Students" },
    { to: "/students/add", label: "Add Student" },
    { to: "/performance", label: "Performance" },
  ];

  return (
    <div className="min-h-screen bg-[#e0e7ff]">
      <div className="bg-[#104e64] text-white flex items-center justify-between px-4 py-3">
        <h1 className="font-bold text-lg">Student Management Dashboard</h1>
        <button
          className="md:hidden border border-white px-3 py-1 rounded"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>

      <div className="md:flex">
        <nav
          className={
            (open ? "block" : "hidden") +
            " md:block bg-white border-r border-gray-300 md:w-52 md:shrink-0 md:min-h-screen"
          }
        >
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    "block px-4 py-3 border-b border-gray-200 " +
                    (isActive ? "bg-[#104e64] text-white" : "text-gray-800")
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex-1 p-4 md:p-6 min-w-0">{children}</main>
      </div>
    </div>
  );
}

export default Layout;