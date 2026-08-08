import {
  LayoutDashboard,
  FileText,
  Upload,
  Brain,
  GitCompare,
  Bell,
  Activity,
  User,
  Settings,
  FileSearch,
  HeartPulse,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menu = [
  {
    name: "Prescription Decoder",
    icon: FileSearch,
    path: "/prescription",
  },
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Reports",
    icon: FileText,
    path: "/reports",
  },
  {
    name: "Upload Report",
    icon: Upload,
    path: "/upload",
  },
  {
    name: "AI Analysis",
    icon: Brain,
    path: "/analysis",
  },
  {
    name: "Compare Reports",
    icon: GitCompare,
    path: "/compare",
  },
  {
    name: "Follow Up",
    icon: Bell,
    path: "/followup",
  },
  {
    name: "Health Insights",
    icon: Activity,
    path: "/insights",
  },
  {
    name: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function Sidebar() {
  return (
    <aside
      className="
        relative
        w-72
        min-h-screen
        flex
        flex-col
        overflow-hidden
        bg-gradient-to-b
        from-[#263d1d]
        via-[#3f612d]
        to-[#628746]
        text-white
        shadow-[10px_0_40px_rgba(53,81,38,0.18)]
      "
    >

      {/* Decorative background glow */}

      <div
        className="
          absolute
          -top-32
          -right-32
          w-80
          h-80
          rounded-full
          bg-emerald-300/10
          blur-3xl
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-20
          -left-32
          w-72
          h-72
          rounded-full
          bg-lime-300/10
          blur-3xl
          pointer-events-none
        "
      />


      {/* ================= LOGO ================= */}

      <div className="relative z-10 px-6 pt-7 pb-6">

        <div className="flex items-center gap-3">

          {/* Logo icon */}

          <div className="relative">

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-white/10
                backdrop-blur-xl
                border
                border-white/20
                flex
                items-center
                justify-center
                shadow-lg
                shadow-black/10
                transition-all
                duration-300
                hover:scale-105
                hover:bg-white/15
              "
            >
              <HeartPulse
                size={25}
                strokeWidth={2.4}
                className="text-white"
              />
            </div>

            {/* AI status dot */}

            <span
              className="
                absolute
                -top-1
                -right-1
                w-3.5
                h-3.5
                rounded-full
                bg-emerald-300
                border-2
                border-[#304d25]
                shadow-[0_0_10px_rgba(110,231,183,0.8)]
                animate-pulse
              "
            />

          </div>


          {/* Brand */}

          <div>

            <div className="flex items-center gap-1">

              <span
                className="
                  text-[27px]
                  font-black
                  tracking-tight
                  text-white
                "
              >
                Medi
              </span>

              <span
                className="
                  text-[27px]
                  font-black
                  tracking-tight
                  text-emerald-300
                "
              >
                AI
              </span>

            </div>

            <p
              className="
                text-[10px]
                font-semibold
                tracking-[0.12em]
                uppercase
                text-green-100/70
                -mt-0.5
              "
            >
              Your Health, Decoded.
            </p>

          </div>

        </div>


        {/* AI badge */}

        <div
          className="
            mt-6
            flex
            items-center
            gap-2
            px-3
            py-2
            rounded-xl
            bg-white/[0.08]
            border
            border-white/10
            backdrop-blur-md
          "
        >

          <Sparkles
            size={14}
            className="text-emerald-300"
          />

          <span
            className="
              text-[10px]
              font-bold
              uppercase
              tracking-wider
              text-green-100/80
            "
          >
            AI Health Companion
          </span>

          <span
            className="
              ml-auto
              w-2
              h-2
              rounded-full
              bg-emerald-300
              shadow-[0_0_8px_rgba(110,231,183,0.8)]
            "
          />

        </div>

      </div>


      {/* ================= DIVIDER ================= */}

      <div className="mx-6 h-px bg-white/10" />


      {/* ================= NAVIGATION ================= */}

      <nav className="relative z-10 flex-1 px-4 py-6 overflow-y-auto">

        {/* Section title */}

        <p
          className="
            px-3
            mb-3
            text-[10px]
            font-black
            uppercase
            tracking-[0.16em]
            text-green-100/40
          "
        >
          Health Workspace
        </p>


        <div className="space-y-1.5">

          {menu.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `
                    relative
                    flex
                    items-center
                    gap-3
                    px-3
                    py-3
                    rounded-2xl
                    group
                    transition-all
                    duration-300

                    ${
                      isActive
                        ? `
                          bg-white
                          text-[#355126]
                          shadow-[0_8px_25px_rgba(0,0,0,0.12)]
                        `
                        : `
                          text-green-50/80
                          hover:bg-white/[0.10]
                          hover:text-white
                          hover:translate-x-1
                        `
                    }
                  `
                }
              >

                {({ isActive }) => (
                  <>

                    {/* Active indicator */}

                    {isActive && (
                      <span
                        className="
                          absolute
                          left-0
                          top-1/2
                          -translate-y-1/2
                          w-1
                          h-7
                          rounded-r-full
                          bg-[#5b7f44]
                        "
                      />
                    )}


                    {/* Icon container */}

                    <div
                      className={`
                        w-9
                        h-9
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        shrink-0
                        transition-all
                        duration-300

                        ${
                          isActive
                            ? "bg-[#eef5e9] text-[#52763b]"
                            : "bg-white/[0.07] text-green-100/70 group-hover:bg-white/10 group-hover:text-white"
                        }
                      `}
                    >

                      <Icon
                        size={18}
                        strokeWidth={isActive ? 2.5 : 2}
                        className="
                          transition-transform
                          duration-300
                          group-hover:scale-110
                        "
                      />

                    </div>


                    {/* Text */}

                    <span
                      className={`
                        flex-1
                        text-[13px]
                        ${
                          isActive
                            ? "font-bold"
                            : "font-medium"
                        }
                      `}
                    >
                      {item.name}
                    </span>


                    {/* Arrow */}

                    <ChevronRight
                      size={15}
                      className={`
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-2 group-hover:opacity-70 group-hover:translate-x-0"
                        }
                      `}
                    />

                  </>
                )}

              </NavLink>
            );
          })}

        </div>

      </nav>


      {/* ================= AI STATUS CARD ================= */}

      <div className="relative z-10 px-5 pb-5">

        <div
          className="
            relative
            overflow-hidden
            rounded-2xl
            p-4
            bg-white/[0.09]
            border
            border-white/10
            backdrop-blur-xl
          "
        >

          {/* Glow */}

          <div
            className="
              absolute
              -right-8
              -top-8
              w-24
              h-24
              rounded-full
              bg-emerald-300/10
              blur-2xl
            "
          />

          <div className="relative">

            <div className="flex items-center gap-2 mb-2">

              <div
                className="
                  w-7
                  h-7
                  rounded-lg
                  bg-emerald-300/15
                  flex
                  items-center
                  justify-center
                "
              >
                <Brain
                  size={15}
                  className="text-emerald-300"
                />
              </div>

              <span className="text-xs font-bold text-white">
                MediAI Engine
              </span>

              <span
                className="
                  ml-auto
                  text-[8px]
                  font-black
                  uppercase
                  tracking-wider
                  text-emerald-300
                "
              >
                Online
              </span>

            </div>

            <p
              className="
                text-[10px]
                leading-relaxed
                text-green-100/55
              "
            >
              Your reports and health insights are ready for intelligent analysis.
            </p>

          </div>

        </div>


        {/* Copyright */}

        <p
          className="
            text-center
            text-[9px]
            text-green-100/35
            mt-4
            font-medium
          "
        >
          © 2026 MediAI • Intelligent Healthcare
        </p>

      </div>

    </aside>
  );
}

export default Sidebar;