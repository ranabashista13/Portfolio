import {
  BookOpen,
  Briefcase,
  Browser,
  Code,
  Database,
  Globe,
  GraduationCap,
  ShieldCheck,
  SquaresFour,
  TerminalWindow,
} from "@phosphor-icons/react";

const navItems = [
  { label: "Overview", icon: SquaresFour, active: true },
  { label: "Projects", icon: Code },
  { label: "Units", icon: BookOpen },
  { label: "Terminal", icon: TerminalWindow },
];

const units = [
  { code: "Core", name: "Web systems", icon: Browser },
  { code: "Core", name: "Databases", icon: Database },
  { code: "Core", name: "Networking", icon: Globe },
  { code: "Core", name: "Security basics", icon: ShieldCheck },
];

/**
 * Decorative hero visual. It shows a student workspace for the degree: current
 * units, credit points and a terminal build, built from flat surfaces.
 */
export default function HeroMock() {
  return (
    <div className="hero-mock-wrap">
      <div className="hero-mock" aria-hidden="true">
        <div className="mock-bar">
          <span className="mock-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-url caption-5">bashista.rana / bit portfolio</span>
          <span className="mock-live caption-5">Current term</span>
        </div>

        <div className="mock-app">
          <div className="mock-side">
            <div className="mock-brand">
              <span className="mock-logo button-xsm">BR</span>
              <span className="mock-brand-name title-4">Bashista Rana</span>
            </div>
            <ul className="mock-nav">
              {navItems.map(({ label, icon: Icon, active }) => (
                <li key={label} className={active ? "is-active" : undefined}>
                  <Icon size={16} weight={active ? "fill" : "regular"} aria-hidden="true" />
                  <span className="caption-1">{label}</span>
                </li>
              ))}
            </ul>
            <div className="mock-side-foot">
              <GraduationCap size={16} aria-hidden="true" />
              <span className="caption-1">Bachelor of IT</span>
            </div>
          </div>

          <div className="mock-main">
            <div className="mock-head">
              <div>
                <p className="mock-title title-1">Bachelor of Information Technology</p>
                <p className="mock-sub caption-2">Texas College of Management &amp; IT</p>
              </div>
              <span className="mock-chip caption-4 mono">4 units</span>
            </div>

            <div className="mock-panels">
              <div className="mock-panel">
                <p className="mock-panel-label caption-4">Current units</p>
                <ul className="mock-units">
                  {units.map(({ code, name, icon: Icon }) => (
                    <li key={code} className="mock-unit">
                      <span className="mock-unit-icon" aria-hidden="true">
                        <Icon size={14} />
                      </span>
                      <span className="mock-unit-name caption-4">{name}</span>
                      <span className="mock-unit-code caption-5 mono">{code}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mock-panel mock-term">
                <p className="mock-panel-label caption-4">Terminal</p>
                <p className="mock-term-line is-prompt caption-5 mono">$ npm run build</p>
                <p className="mock-term-line caption-5 mono">✓ 24 tests passed</p>
                <p className="mock-term-line is-ok caption-5 mono">✓ built in 1.4s</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-float hero-float-a" aria-hidden="true">
        <GraduationCap size={24} />
        <div>
          <p className="title-4">Bachelor of Information Technology</p>
          <p className="caption-2 subtle">Texas College of Management &amp; IT</p>
        </div>
      </div>

      <div className="hero-float hero-float-b" aria-hidden="true">
        <Briefcase size={24} />
        <div>
          <p className="title-4">Open to IT internships</p>
          <p className="caption-2 subtle">Internships and junior roles</p>
        </div>
      </div>
    </div>
  );
}
