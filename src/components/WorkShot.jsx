import { CheckCircle } from "@phosphor-icons/react";

/**
 * Flat, code drawn "screenshots" for each case study. These stand in for real
 * project images and keep the page free of binary assets.
 */
export default function WorkShot({ variant }) {
  if (variant === "campusloop") return <CampusLoopShot />;
  if (variant === "studygrid") return <StudyGridShot />;
  if (variant === "labtrack") return <LabTrackShot />;
  return <NetWatchShot />;
}

function CampusLoopShot() {
  const rows = [
    { name: "Ari Patel", id: "#0142" },
    { name: "Noor Haddad", id: "#0158" },
    { name: "Sam Rivera", id: "#0163" },
  ];
  return (
    <div className="shot shot-campus" aria-hidden="true">
      <div className="cl-card">
        <div className="cl-head">
          <div>
            <p className="cl-kicker caption-5">Texas College Tech Club</p>
            <p className="cl-title caption-3">Intro to Linux workshop</p>
          </div>
          <span className="cl-chip caption-5">Live</span>
        </div>
        <div className="cl-stats">
          <div>
            <p className="cl-num title-1 mono">74</p>
            <p className="cl-label caption-5">Checked in</p>
          </div>
          <div>
            <p className="cl-num title-1 mono">86</p>
            <p className="cl-label caption-5">Registered</p>
          </div>
          <div>
            <p className="cl-num title-1 mono">86%</p>
            <p className="cl-label caption-5">Attendance</p>
          </div>
        </div>
        <div className="cl-bar">
          <i />
        </div>
        <ul className="cl-list">
          {rows.map((row) => (
            <li key={row.id}>
              <CheckCircle size={16} weight="fill" className="cl-check" />
              <span className="cl-name caption-4">{row.name}</span>
              <span className="cl-id caption-5 mono">{row.id}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StudyGridShot() {
  const days = [
    {
      day: "Mon",
      blocks: [
        { height: 34, type: "class" },
        { height: 54, type: "study" },
      ],
    },
    {
      day: "Tue",
      blocks: [
        { height: 46, type: "class" },
        { height: 38, type: "study" },
        { height: 26, type: "due" },
      ],
    },
    {
      day: "Wed",
      blocks: [{ height: 58, type: "study" }],
    },
    {
      day: "Thu",
      blocks: [
        { height: 32, type: "class" },
        { height: 66, type: "study" },
      ],
    },
    {
      day: "Fri",
      blocks: [
        { height: 44, type: "class" },
        { height: 30, type: "due" },
      ],
    },
  ];
  return (
    <div className="shot shot-study" aria-hidden="true">
      <div className="sg-card">
        <div className="sg-head">
          <div>
            <p className="sg-title caption-3">Week 8 plan</p>
            <p className="sg-sub caption-5">4 classes, 3 deadlines</p>
          </div>
          <span className="sg-chip caption-5">On track</span>
        </div>
        <div className="sg-grid">
          {days.map((day) => (
            <div key={day.day} className="sg-day">
              <span className="sg-day-label caption-5 mono">{day.day}</span>
              <div className="sg-col">
                {day.blocks.map((block, index) => (
                  <i
                    key={index}
                    className={`sg-block is-${block.type}`}
                    style={{ "--h": `${block.height}px` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="sg-legend caption-5">
          <span>
            <i className="is-class" />
            Class
          </span>
          <span>
            <i className="is-study" />
            Study
          </span>
          <span>
            <i className="is-due" />
            Deadline
          </span>
        </div>
      </div>
    </div>
  );
}

function LabTrackShot() {
  const rows = [
    { item: "Sensor kit 04", who: "A Nguyen", due: "Today", state: "due" },
    { item: "Router R12", who: "J Park", due: "Overdue", state: "late" },
    { item: "Mini PC 09", who: "S Okafor", due: "Friday", state: "ok" },
  ];
  return (
    <div className="shot shot-lab" aria-hidden="true">
      <div className="lt-card">
        <div className="lt-head">
          <div>
            <p className="lt-title caption-3">Hardware loans</p>
            <p className="lt-sub caption-5">Texas College IT Labs</p>
          </div>
          <span className="lt-chip caption-5">48 this month</span>
        </div>
        <div className="lt-table">
          <div className="lt-row lt-row-head caption-5">
            <span>Item</span>
            <span>Borrower</span>
            <span>Due</span>
          </div>
          {rows.map((row) => (
            <div key={row.item} className="lt-row">
              <span className="lt-item caption-4">{row.item}</span>
              <span className="lt-who caption-4">{row.who}</span>
              <span className={`lt-due caption-5 is-${row.state}`}>{row.due}</span>
            </div>
          ))}
        </div>
        <p className="lt-foot caption-5">Overdue returns down from 14 to 3</p>
      </div>
    </div>
  );
}

function NetWatchShot() {
  const bars = [62, 58, 66, 60, 64, 70, 58, 54, 66, 62, 24, 20, 30, 58, 64, 68, 60, 62, 66, 64, 58, 60, 64, 62];
  return (
    <div className="shot shot-net" aria-hidden="true">
      <div className="nw-card">
        <div className="nw-head">
          <div>
            <p className="nw-kicker caption-5">Latency, last 24 hours</p>
            <p className="nw-value title-1 mono">42 ms</p>
          </div>
          <span className="nw-chip caption-5">Line stable</span>
        </div>
        <div className="nw-bars">
          {bars.map((height, index) => (
            <i
              key={index}
              className={height < 40 ? "is-drop" : undefined}
              style={{ "--h": `${height}%` }}
            />
          ))}
        </div>
        <div className="nw-foot">
          <span className="caption-5">14 outages logged</span>
          <span className="nw-uptime caption-5 mono">99.7% uptime</span>
        </div>
      </div>
    </div>
  );
}
