const TASKS = [
 {
  "id": "M01",
  "owner": "Rohan",
  "task": "List 30 Austin businesses with contact and ask amount; 1-page sponsor sheet",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "M02",
  "owner": "Vishwa",
  "task": "Code the drivetrain; field-centric driving checked on the field",
  "due": "2026-12-05",
  "checker": "Marc"
 },
 {
  "id": "M03",
  "owner": "Andrew",
  "task": "Build the V2 undershooter; write its version-table entry (what changed from V1 and why)",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "M04",
  "owner": "Jeremy",
  "task": "Mount silicone wheels and surgical tubing on the intake; record mix, cure time and roller spacing",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "M05",
  "owner": "Noyan",
  "task": "Wire the turret: full rotation with no snags; label every wire",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "M06",
  "owner": "Max Lim",
  "task": "Learn Build: explain V2, intake, undershooter and turret in 2 minutes each",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "M07",
  "owner": "Nithin",
  "task": "Learn Build: explain V2, intake, undershooter and turret in 2 minutes each",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "M08",
  "owner": "Marc",
  "task": "Tune Pedro pathing; record end-position error over 5 runs",
  "due": "2026-12-06",
  "checker": "Joon"
 },
 {
  "id": "M09",
  "owner": "Kaan",
  "task": "Finalize V2: integrate undershooter, intake and turret; record robot weight and size",
  "due": "2026-12-07",
  "checker": "Joon"
 },
 {
  "id": "M10",
  "owner": "Andrew",
  "task": "Build crew: replace the pulleys on the undershooter (Kaan assigns your part)",
  "due": "2026-12-08",
  "checker": "Kaan"
 },
 {
  "id": "M11",
  "owner": "Jeremy",
  "task": "Build crew: replace the pulleys on the undershooter (Kaan assigns your part)",
  "due": "2026-12-08",
  "checker": "Kaan"
 },
 {
  "id": "M12",
  "owner": "Kaan",
  "task": "Lead: split the undershooter pulley replacement between the build crew and post who does what",
  "due": "2026-12-08",
  "checker": "Joon"
 },
 {
  "id": "M13",
  "owner": "Kaan",
  "task": "Build crew: replace the pulleys on the undershooter (Kaan assigns your part)",
  "due": "2026-12-08",
  "checker": "Joon"
 },
 {
  "id": "M14",
  "owner": "Kaan",
  "task": "Lead: split the V1 drivetrain rebuild; set who builds what around everyone's availability",
  "due": "2026-12-08",
  "checker": "Joon"
 },
 {
  "id": "M15",
  "owner": "Noyan",
  "task": "Build crew: replace the pulleys on the undershooter (Kaan assigns your part)",
  "due": "2026-12-08",
  "checker": "Kaan"
 },
 {
  "id": "M16",
  "owner": "Rohan",
  "task": "Contact 10+ businesses, book 3 conversations; season budget with an allocation chart",
  "due": "2026-12-08",
  "checker": "Joon"
 },
 {
  "id": "M17",
  "owner": "Joon",
  "task": "Share the site and sheet with the team; tell each outreach lead their award and each design member their options",
  "due": "2026-12-08",
  "checker": "Joshua"
 },
 {
  "id": "M18",
  "owner": "Max Lim",
  "task": "Learn Programming: drivetrain, Pedro paths, LUT, PID, anti-stall and voltage plan",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "M19",
  "owner": "Nithin",
  "task": "Learn Programming: drivetrain, Pedro paths, LUT, PID, anti-stall and voltage plan",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "M20",
  "owner": "Vishwa",
  "task": "Voltage plan: power budget per motor, current limits, battery rotation and a sag test",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "M21",
  "owner": "Vishwa",
  "task": "Anti-stall: detect intake current spikes and auto-reverse; record threshold and jams cleared",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "M22",
  "owner": "Andrew",
  "task": "Undershooter test: 20 clean shots in a row; log hit rate at 3 distances",
  "due": "2026-12-09",
  "checker": "Kaan"
 },
 {
  "id": "M23",
  "owner": "Jeremy",
  "task": "Intake test: 20 clean cycles in a row; log jam rate and average cycle time",
  "due": "2026-12-09",
  "checker": "Kaan"
 },
 {
  "id": "M24",
  "owner": "Sophia",
  "task": "Choose how you contribute: CAD learning track, an outreach award team, or the build crew; claim it on the Open roles board",
  "due": "2026-12-09",
  "checker": "Joon"
 },
 {
  "id": "M25",
  "owner": "Sy",
  "task": "Choose how you contribute: CAD learning track, an outreach award team, or the build crew; claim it on the Open roles board",
  "due": "2026-12-09",
  "checker": "Joon"
 },
 {
  "id": "M26",
  "owner": "Marc",
  "task": "Turret alignment program; accuracy measured at 5 field positions",
  "due": "2026-12-09",
  "checker": "Joon"
 },
 {
  "id": "M27",
  "owner": "Andrew",
  "task": "Build crew: rebuild the V1 drivetrain (Kaan assigns your part)",
  "due": "2026-12-10",
  "checker": "Kaan"
 },
 {
  "id": "M28",
  "owner": "Jeremy",
  "task": "Build crew: rebuild the V1 drivetrain (Kaan assigns your part)",
  "due": "2026-12-10",
  "checker": "Kaan"
 },
 {
  "id": "M29",
  "owner": "Kaan",
  "task": "Build crew: rebuild the V1 drivetrain (all parts are available)",
  "due": "2026-12-10",
  "checker": "Joon"
 },
 {
  "id": "M30",
  "owner": "Noyan",
  "task": "Build crew: rebuild the V1 drivetrain (Kaan assigns your part)",
  "due": "2026-12-10",
  "checker": "Kaan"
 },
 {
  "id": "M31",
  "owner": "Reaya",
  "task": "Brainstorm 3 Connect ideas in the Ideas tab (award fit, who and how many, how often, depth, budget)",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M32",
  "owner": "Reaya",
  "task": "Connect skills plan (required): 12 learning goals, 2 per sub-team, each with the steps to reach it",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M33",
  "owner": "Nithin",
  "task": "Script v1: 5 minutes covering every sub-team, 2 real numbers each",
  "due": "2026-12-10",
  "checker": "David"
 },
 {
  "id": "M34",
  "owner": "Vishwa",
  "task": "Tune the shooter LUT and PID; measure RPM drop per shot and recovery time",
  "due": "2026-12-10",
  "checker": "Marc"
 },
 {
  "id": "M35",
  "owner": "Haven",
  "task": "Brainstorm 3 Reach ideas in the Ideas tab (award fit, who and how many, how often, depth, budget)",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M36",
  "owner": "Maya",
  "task": "Brainstorm 3 Reach ideas in the Ideas tab (award fit, who and how many, how often, depth, budget)",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M37",
  "owner": "Rylee",
  "task": "Brainstorm 3 Reach ideas in the Ideas tab (award fit, who and how many, how often, depth, budget)",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M38",
  "owner": "Anvitha",
  "task": "Brainstorm 3 Sustain ideas in the Ideas tab (award fit, who and how many, how often, depth, budget)",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M39",
  "owner": "Rohan",
  "task": "Brainstorm 2 funding ideas in the Ideas tab with a dollar goal and cost",
  "due": "2026-12-10",
  "checker": "Lasaya"
 },
 {
  "id": "M40",
  "owner": "Kaan",
  "task": "Subsystem pass/fail log with a CASR entry for each failure (constraint, analysis, solution, redundancy)",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M41",
  "owner": "Noyan",
  "task": "Pre-match checklist, pack list and maintainability table (screws and minutes to swap each subsystem)",
  "due": "2026-12-11",
  "checker": "Kaan"
 },
 {
  "id": "M42",
  "owner": "Kennedy",
  "task": "Portfolio outline mapped to every award's official criteria (Inspire, Think, Innovate, Control, Design, Connect, Reach, Sustain); evidence folder",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M43",
  "owner": "David",
  "task": "Mock judging session with the presentation team",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M44",
  "owner": "Joshua",
  "task": "Robot readiness review and driver practice feedback",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M45",
  "owner": "Max Lim",
  "task": "Learn Design: the CAD and design choices behind V2 and the V1 drivetrain rebuild",
  "due": "2026-12-11",
  "checker": "Kaan"
 },
 {
  "id": "M46",
  "owner": "Max Lim",
  "task": "Mastery quiz on every sub-team: 18 of 20, retake until passed",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M47",
  "owner": "Nithin",
  "task": "Learn Design: the CAD and design choices behind V2 and the V1 drivetrain rebuild",
  "due": "2026-12-11",
  "checker": "Kaan"
 },
 {
  "id": "M48",
  "owner": "Nithin",
  "task": "Mastery quiz on every sub-team: 18 of 20, retake until passed",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M49",
  "owner": "Marc",
  "task": "Auto testing: run each auto 10 times, record success rate, fix the most common failure and retest",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "M50",
  "owner": "Lasaya",
  "task": "Coordinator review: mark every idea Approved, Revise or Not now with a reason; send approved ones to Joon",
  "due": "2026-12-12",
  "checker": "Joon"
 },
 {
  "id": "M51",
  "owner": "Joon",
  "task": "Final decision on every coordinator-approved idea",
  "due": "2026-12-13",
  "checker": "Joshua"
 },
 {
  "id": "M52",
  "owner": "Joon",
  "task": "Post-meet debrief: iteration page (design used, match result, lesson, takeaway) and reassigned fixes",
  "due": "2026-12-15",
  "checker": "Joshua"
 },
 {
  "id": "M53",
  "owner": "Sophia",
  "task": "If on the CAD track: model one real robot part from measurements with an experienced CAD member",
  "due": "2026-12-16",
  "checker": "Kaan"
 },
 {
  "id": "M54",
  "owner": "Sy",
  "task": "If on the CAD track: model one real robot part from measurements with an experienced CAD member",
  "due": "2026-12-16",
  "checker": "Kaan"
 },
 {
  "id": "M55",
  "owner": "Sy",
  "task": "Robot overview page for the Design award: whole robot, labeled subsystems, a key number for each",
  "due": "2026-12-16",
  "checker": "Kennedy"
 },
 {
  "id": "M56",
  "owner": "Reaya",
  "task": "Connect plan for approved ideas: which professionals, which learning goal each serves, schedule, budget rows",
  "due": "2026-12-18",
  "checker": "Lasaya"
 },
 {
  "id": "M57",
  "owner": "Nithin",
  "task": "Learn the approved Reach, Connect and Sustain plans and the budget; explain each in 2 minutes to Lasaya",
  "due": "2026-12-18",
  "checker": "Lasaya"
 },
 {
  "id": "M58",
  "owner": "Haven",
  "task": "Reach plan for approved ideas: objective, strategy, schedule, adult lead, headcount target, recruits target, budget rows",
  "due": "2026-12-18",
  "checker": "Lasaya"
 },
 {
  "id": "M59",
  "owner": "Lasaya",
  "task": "Keep the Outreach budget tab current: every approved idea has a cost estimate and running total",
  "due": "2026-12-18",
  "checker": "Joon"
 },
 {
  "id": "M60",
  "owner": "Maya",
  "task": "Outreach materials for approved Reach ideas: flyer and a one-page FIRST intro, improved after each event",
  "due": "2026-12-18",
  "checker": "Haven"
 },
 {
  "id": "M61",
  "owner": "Anvitha",
  "task": "Sustain plan (required): long-term goals for money, season and team, and how each is measured and tracked",
  "due": "2026-12-18",
  "checker": "Lasaya"
 },
 {
  "id": "M62",
  "owner": "Kaan",
  "task": "Portfolio calculation: drivetrain time to cross the field, or turret/shooter torque with a safety factor",
  "due": "2026-12-20",
  "checker": "Marc"
 },
 {
  "id": "M63",
  "owner": "Marc",
  "task": "Control page: state-machine diagram and expected-vs-actual failsafes",
  "due": "2026-12-20",
  "checker": "Joon"
 },
 {
  "id": "M64",
  "owner": "Marc",
  "task": "Improve auto and turret alignment from meet data; success rate before and after",
  "due": "2026-12-20",
  "checker": "Joon"
 },
 {
  "id": "M65",
  "owner": "Vishwa",
  "task": "Retune LUT, PID, anti-stall and drivetrain from match logs; before and after numbers",
  "due": "2026-12-20",
  "checker": "Marc"
 },
 {
  "id": "M66",
  "owner": "Rylee",
  "task": "Contact approved partners with an adult copied; confirm the first date",
  "due": "2026-12-20",
  "checker": "Haven"
 },
 {
  "id": "M67",
  "owner": "Max Lim",
  "task": "Tracker for the Sustain goals, updated weekly",
  "due": "2026-12-21",
  "checker": "Anvitha"
 },
 {
  "id": "M68",
  "owner": "Rohan",
  "task": "Raise at least $1,000 and report spending",
  "due": "2026-12-31",
  "checker": "Joon"
 },
 {
  "id": "M69",
  "owner": "Kennedy",
  "task": "Team plan page: season timeline and totals (outreach hours, robot hours, events, meetings)",
  "due": "2027-01-06",
  "checker": "David"
 },
 {
  "id": "M70",
  "owner": "Vishwa",
  "task": "Sensors table: what we learned about each sensor and how the robot uses it",
  "due": "2027-01-06",
  "checker": "Marc"
 },
 {
  "id": "M71",
  "owner": "Andrew",
  "task": "Labeled spare undershooter parts; timed swap drill under 5 minutes",
  "due": "2027-01-08",
  "checker": "Kaan"
 },
 {
  "id": "M72",
  "owner": "Jeremy",
  "task": "Spare silicone wheels and tubing; timed swap drill",
  "due": "2027-01-08",
  "checker": "Kaan"
 },
 {
  "id": "M73",
  "owner": "Kaan",
  "task": "Fix the weakest subsystems from meet data and retest the full robot",
  "due": "2027-01-08",
  "checker": "Joon"
 },
 {
  "id": "M74",
  "owner": "Noyan",
  "task": "Fix turret wiring problems found at the meet; 10 full runs with no faults",
  "due": "2027-01-09",
  "checker": "Kaan"
 },
 {
  "id": "M75",
  "owner": "Reaya",
  "task": "First professional session held; one documented change to the robot or the team",
  "due": "2027-01-09",
  "checker": "Lasaya"
 },
 {
  "id": "M76",
  "owner": "Haven",
  "task": "First approved Reach event held; headcount and follow-ups logged in the Outreach log",
  "due": "2027-01-09",
  "checker": "Lasaya"
 },
 {
  "id": "M77",
  "owner": "Anvitha",
  "task": "Monthly Sustain review: progress against each goal, risks, and successors for every lead role",
  "due": "2027-01-09",
  "checker": "Lasaya"
 },
 {
  "id": "M78",
  "owner": "Jeremy",
  "task": "Build version tables V1 to V3 for intake and undershooter, each change with a measured result",
  "due": "2027-01-10",
  "checker": "Kennedy"
 },
 {
  "id": "M79",
  "owner": "Max Lim",
  "task": "Re-learn all changes since the meet; each sub-team lead signs off",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "M80",
  "owner": "Nithin",
  "task": "Re-learn all changes since the meet; each sub-team lead signs off",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "M81",
  "owner": "Lasaya",
  "task": "Outreach log: every event with award, hours, people reached, new-to-FIRST recruits and adult lead",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "M82",
  "owner": "Reaya",
  "task": "Mentor page: each professional, what they taught, what we changed",
  "due": "2027-01-13",
  "checker": "Kennedy"
 },
 {
  "id": "M83",
  "owner": "Kennedy",
  "task": "Full portfolio draft, 15 pages or fewer, every claim backed by a number or photo",
  "due": "2027-01-13",
  "checker": "David"
 },
 {
  "id": "M84",
  "owner": "Joshua",
  "task": "Final robot and match strategy review",
  "due": "2027-01-13",
  "checker": "Joon"
 },
 {
  "id": "M85",
  "owner": "Max Lim",
  "task": "Final slides; 18 of 20 random questions across all sub-teams",
  "due": "2027-01-15",
  "checker": "David"
 },
 {
  "id": "M86",
  "owner": "Nithin",
  "task": "3 full mock interviews with David; 18 of 20 random questions",
  "due": "2027-01-15",
  "checker": "David"
 },
 {
  "id": "M87",
  "owner": "David",
  "task": "Final portfolio and judging review",
  "due": "2027-01-15",
  "checker": "Joon"
 },
 {
  "id": "M88",
  "owner": "Joon",
  "task": "Final go/no-go before Jan 16",
  "due": "2027-01-15",
  "checker": "Joshua"
 },
 {
  "id": "M89",
  "owner": "Rohan",
  "task": "25 businesses contacted and $3,000 total raised; thank-you updates sent to sponsors",
  "due": "2027-02-15",
  "checker": "Joon"
 },
 {
  "id": "M90",
  "owner": "Haven",
  "task": "Recruitment record: people new to FIRST recruited (teams, coaches, mentors, volunteers) with proof",
  "due": "2027-02-27",
  "checker": "Lasaya"
 },
 {
  "id": "M91",
  "with": ["David", "Sy", "Sophia"],
  "owner": "Kennedy",
  "task": "Copy the framework onto the official portfolio Canva document and finish the graphics and design (with David, Sy, Sophia)",
  "due": "2027-01-06",
  "checker": "Joon"
 },
 {
  "id": "M92",
  "owner": "Rylee",
  "task": "Clean the garage: clear benches, sort parts bins, sweep",
  "due": "2027-01-03",
  "checker": "Kaan"
 },
 {
  "id": "M93",
  "owner": "Maya",
  "task": "Clean the garage: clear benches, sort parts bins, sweep",
  "due": "2027-01-03",
  "checker": "Kaan"
 },
 {
  "id": "M94",
  "owner": "Andrew",
  "task": "Clean the garage: clear benches, sort parts bins, sweep",
  "due": "2027-01-03",
  "checker": "Kaan"
 },
 {
  "id": "M95",
  "with": ["Anvitha", "Max Lim", "Sophia"],
  "owner": "Rohan",
  "task": "New sponsors: sponsor resume from the portfolio, target list, email draft; bring to Rohan/Joon before sending (with Anvitha, Max Lim, Sophia)",
  "due": "2027-01-08",
  "checker": "Joon"
 },
 {
  "id": "M96",
  "owner": "Sean",
  "task": "Tune the prototype shooter (Sean's shooter) and log results",
  "due": "2027-01-06",
  "checker": "Marc"
 },
 {
  "id": "M97",
  "with": ["Nithin"],
  "owner": "Kaan",
  "task": "Attach the intake to the robot (with Nithin)",
  "due": "2027-01-04",
  "checker": "Joon"
 },
 {
  "id": "M98",
  "with": ["Maya", "Haven"],
  "owner": "Lasaya",
  "task": "Press: start the script and keep the portfolio Canva updated (with Maya, Haven)",
  "due": "2027-01-08",
  "checker": "Joon"
 },
 {
  "id": "M99",
  "owner": "Rohan",
  "task": "Schedule finance and sponsor meetings",
  "due": "2027-01-05",
  "checker": "Joon"
 },
 {
  "id": "M100",
  "with": ["Vishwa"],
  "owner": "Marc",
  "task": "Wrap up software and autonomous (with Vishwa)",
  "due": "2027-01-12",
  "checker": "Joon"
 },
 {
  "id": "M101",
  "with": ["Joon"],
  "owner": "Max Lim",
  "task": "Merge the task workflow and the hours log into one tracker; keep weekly hours current",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "M102",
  "with": ["Noyan"],
  "owner": "Jeremy",
  "task": "Wiring: protective covers and cable cleanup (with Noyan)",
  "due": "2027-01-06",
  "checker": "Kaan"
 },
 {
  "id": "M103",
  "owner": "Vishwa",
  "with": [
   "Sean"
  ],
  "task": "Finish LUT and PID tuning on Sean's shooter; log the tuned table",
  "due": "2027-01-03",
  "checker": "Marc"
 },
 {
  "id": "M104",
  "owner": "Joshua",
  "with": [
   "Kaan"
  ],
  "task": "Assemble Josh's shooter",
  "due": "2026-12-28",
  "checker": "Kaan"
 },
 {
  "id": "M105",
  "owner": "Kaan",
  "with": [
   "Andrew"
  ],
  "task": "Finish testing the drivetrain; log results",
  "due": "2026-12-31",
  "checker": "Joon"
 },
 {
  "id": "M106",
  "owner": "Lasaya",
  "with": [
   "Maya",
   "Haven",
   "Reaya"
  ],
  "task": "Press: run mock judge sessions and practice presenting",
  "due": "2027-01-10",
  "checker": "Joon"
 }
];
