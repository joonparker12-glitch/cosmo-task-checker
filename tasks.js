const TASKS = [
 {
  "id": "K01",
  "owner": "Joon",
  "task": "Share the new plan; confirm every owner and each subsystem's pass mark",
  "due": "2026-12-04",
  "checker": "Joshua"
 },
 {
  "id": "K02",
  "owner": "Reaya",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K03",
  "owner": "Sophia",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K04",
  "owner": "Sy",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K05",
  "owner": "Rohan",
  "task": "List 30 Austin businesses with contact and ask amount; 1-page sponsor sheet",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K06",
  "owner": "Rohan",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K07",
  "owner": "Vishwa",
  "task": "Code the drivetrain; field-centric driving checked on the field",
  "due": "2026-12-05",
  "checker": "Marc"
 },
 {
  "id": "K08",
  "owner": "Haven",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K09",
  "owner": "Lasaya",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K10",
  "owner": "Maya",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K11",
  "owner": "Rylee",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K12",
  "owner": "Anvitha",
  "task": "Brainstorm 3 ideas on the Ideas tab, each with an award, a number and a first step",
  "due": "2026-12-05",
  "checker": "Joon"
 },
 {
  "id": "K13",
  "owner": "Andrew",
  "task": "Build the V2 undershooter; write its version-table entry (what changed from V1 and why)",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "K14",
  "owner": "Jeremy",
  "task": "Mount silicone wheels and surgical tubing on the intake; record mix, cure time and roller spacing",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "K15",
  "owner": "Noyan",
  "task": "Wire the turret: full rotation with no snags; label every wire",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "K16",
  "owner": "Joon",
  "task": "Approve or return every brainstorm idea and partner before anyone makes contact",
  "due": "2026-12-06",
  "checker": "Joshua"
 },
 {
  "id": "K17",
  "owner": "Max Lim",
  "task": "Learn Build: explain V2, intake, undershooter and turret in 2 minutes each",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "K18",
  "owner": "Nithin",
  "task": "Learn Build: explain V2, intake, undershooter and turret in 2 minutes each",
  "due": "2026-12-06",
  "checker": "Kaan"
 },
 {
  "id": "K19",
  "owner": "Marc",
  "task": "Tune Pedro pathing; record end-position error over 5 runs",
  "due": "2026-12-06",
  "checker": "Joon"
 },
 {
  "id": "K20",
  "owner": "Lasaya",
  "task": "Send approved first emails to Foundation Communities, iACT and TSBVI; name an adult lead for each",
  "due": "2026-12-06",
  "checker": "Joon"
 },
 {
  "id": "K21",
  "owner": "Joon",
  "task": "Flex Crew: approve the role list; answer claims every Sunday",
  "due": "2026-12-06",
  "checker": "Joshua"
 },
 {
  "id": "K22",
  "owner": "Kaan",
  "task": "Finalize V2: integrate undershooter, intake and turret; record robot weight and size",
  "due": "2026-12-07",
  "checker": "Joon"
 },
 {
  "id": "K23",
  "owner": "Kennedy",
  "task": "Portfolio outline mapped to the judging criteria: a page per award plus robot pages; evidence folder",
  "due": "2026-12-08",
  "checker": "Joon"
 },
 {
  "id": "K24",
  "owner": "Rohan",
  "task": "Contact 10+ businesses, book 3 conversations; season budget with an allocation chart",
  "due": "2026-12-08",
  "checker": "Joon"
 },
 {
  "id": "K25",
  "owner": "Max Lim",
  "task": "Learn Programming: drivetrain, Pedro paths, LUT, PID, anti-stall and voltage plan",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "K26",
  "owner": "Nithin",
  "task": "Learn Programming: drivetrain, Pedro paths, LUT, PID, anti-stall and voltage plan",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "K27",
  "owner": "Vishwa",
  "task": "Voltage plan: power budget per motor, current limits, battery rotation and a sag test",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "K28",
  "owner": "Vishwa",
  "task": "Anti-stall: detect intake current spikes and auto-reverse; record threshold and jams cleared",
  "due": "2026-12-08",
  "checker": "Marc"
 },
 {
  "id": "K29",
  "owner": "Maya",
  "task": "Recruitment flyer, 6 scheduled posts and demo requests to 5 library branches",
  "due": "2026-12-08",
  "checker": "Haven"
 },
 {
  "id": "K30",
  "owner": "Andrew",
  "task": "Undershooter test: 20 clean shots in a row; log hit rate at 3 distances",
  "due": "2026-12-09",
  "checker": "Kaan"
 },
 {
  "id": "K31",
  "owner": "Jeremy",
  "task": "Intake test: 20 clean cycles in a row; log jam rate and average cycle time",
  "due": "2026-12-09",
  "checker": "Kaan"
 },
 {
  "id": "K32",
  "owner": "Reaya",
  "task": "Write 12 learning goals (2 per sub-team) and email 15 Austin engineers, each matched to a goal",
  "due": "2026-12-09",
  "checker": "Lasaya"
 },
 {
  "id": "K33",
  "owner": "Sy",
  "task": "Flex Crew: run the role board; finish CAD ladder step 1 with the designers",
  "due": "2026-12-09",
  "checker": "Anvitha"
 },
 {
  "id": "K34",
  "owner": "Max Lim",
  "task": "Learn Design: kit, Open Parts Library and robot overview",
  "due": "2026-12-09",
  "checker": "Sy"
 },
 {
  "id": "K35",
  "owner": "Nithin",
  "task": "Learn Design: kit, Open Parts Library and robot overview",
  "due": "2026-12-09",
  "checker": "Sy"
 },
 {
  "id": "K36",
  "owner": "Marc",
  "task": "Turret alignment program; accuracy measured at 5 field positions",
  "due": "2026-12-09",
  "checker": "Joon"
 },
 {
  "id": "K37",
  "owner": "Haven",
  "task": "Foundation Communities: volunteer applications (16+) and pitch a weekly robotics club",
  "due": "2026-12-09",
  "checker": "Lasaya"
 },
 {
  "id": "K38",
  "owner": "Anvitha",
  "task": "Sustain plan: 6 measured targets, 5 risks with fixes, a successor for every lead role",
  "due": "2026-12-09",
  "checker": "Lasaya"
 },
 {
  "id": "K39",
  "owner": "Sy",
  "task": "Robot overview page: labeled render with each subsystem and its key number",
  "due": "2026-12-10",
  "checker": "Kennedy"
 },
 {
  "id": "K40",
  "owner": "Nithin",
  "task": "Script v1: 5 minutes covering every sub-team, 2 real numbers each",
  "due": "2026-12-10",
  "checker": "David"
 },
 {
  "id": "K41",
  "owner": "Vishwa",
  "task": "Shooter lookup table and PID; measure RPM drop per shot and recovery time",
  "due": "2026-12-10",
  "checker": "Marc"
 },
 {
  "id": "K42",
  "owner": "Kaan",
  "task": "Subsystem pass/fail log with a CASR entry for each failure (constraint, analysis, solution, redundancy)",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "K43",
  "owner": "Noyan",
  "task": "Pre-match checklist, pack list and maintainability table (screws and minutes to swap each subsystem)",
  "due": "2026-12-11",
  "checker": "Kaan"
 },
 {
  "id": "K44",
  "owner": "Sophia",
  "task": "Touch-to-build kit v1: 12 parts or fewer, Braille labels, textured parts; test blindfolded with 2 members",
  "due": "2026-12-11",
  "checker": "Lasaya"
 },
 {
  "id": "K45",
  "owner": "David",
  "task": "Mock judging session with the presentation team",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "K46",
  "owner": "Joshua",
  "task": "Robot readiness review and driver practice feedback",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "K47",
  "owner": "Max Lim",
  "task": "Mastery quiz on every sub-team: 18 of 20, retake until passed",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "K48",
  "owner": "Nithin",
  "task": "Learn Reach, Connect, Sustain and Finance; explain each in 2 minutes to Lasaya and Rohan",
  "due": "2026-12-11",
  "checker": "Lasaya"
 },
 {
  "id": "K49",
  "owner": "Nithin",
  "task": "Mastery quiz on every sub-team: 18 of 20, retake until passed",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "K50",
  "owner": "Marc",
  "task": "Autonomous paths; success rate out of 10 runs per path",
  "due": "2026-12-11",
  "checker": "Joon"
 },
 {
  "id": "K51",
  "owner": "Rylee",
  "task": "Contact TSBVI and iACT (after approval); start required volunteer applications",
  "due": "2026-12-11",
  "checker": "Lasaya"
 },
 {
  "id": "K52",
  "owner": "Max Lim",
  "task": "Tracker for the 6 Sustain targets, updated weekly",
  "due": "2026-12-11",
  "checker": "Anvitha"
 },
 {
  "id": "K53",
  "owner": "Anvitha",
  "task": "Flex Crew: record the baseline on-time task rate; hold the first weekly review",
  "due": "2026-12-13",
  "checker": "Joon"
 },
 {
  "id": "K54",
  "owner": "Joon",
  "task": "Post-meet debrief: iteration page (design used, match result, lesson, takeaway) and reassigned fixes",
  "due": "2026-12-15",
  "checker": "Joshua"
 },
 {
  "id": "K55",
  "owner": "Sophia",
  "task": "Kit guide: large-print page, screen-reader text and a picture-only version for iACT",
  "due": "2026-12-18",
  "checker": "Lasaya"
 },
 {
  "id": "K56",
  "owner": "Kaan",
  "task": "Portfolio calculation: drivetrain time to cross the field, or turret/shooter torque with a safety factor",
  "due": "2026-12-20",
  "checker": "Marc"
 },
 {
  "id": "K57",
  "owner": "Sy",
  "task": "Cosmo Open Parts Library: publish 3 rookie-friendly parts from V2 with CAD, build guide and photos",
  "due": "2026-12-20",
  "checker": "Joon"
 },
 {
  "id": "K58",
  "owner": "Marc",
  "task": "Control page: state-machine diagram and expected-vs-actual failsafes",
  "due": "2026-12-20",
  "checker": "Joon"
 },
 {
  "id": "K59",
  "owner": "Marc",
  "task": "Improve auto and turret alignment from meet data; success rate before and after",
  "due": "2026-12-20",
  "checker": "Joon"
 },
 {
  "id": "K60",
  "owner": "Vishwa",
  "task": "Retune LUT, PID, anti-stall and drivetrain from match logs; before and after numbers",
  "due": "2026-12-20",
  "checker": "Marc"
 },
 {
  "id": "K61",
  "owner": "Rohan",
  "task": "Raise at least $1,000 and report spending",
  "due": "2026-12-31",
  "checker": "Joon"
 },
 {
  "id": "K62",
  "owner": "Kennedy",
  "task": "Team plan page: season timeline and totals (outreach hours, robot hours, events, meetings)",
  "due": "2027-01-06",
  "checker": "David"
 },
 {
  "id": "K63",
  "owner": "Vishwa",
  "task": "Sensors table: what we learned about each sensor and how the robot uses it",
  "due": "2027-01-06",
  "checker": "Marc"
 },
 {
  "id": "K64",
  "owner": "Anvitha",
  "task": "Member skills table: role, deliverables and new skills for every member",
  "due": "2027-01-06",
  "checker": "Kennedy"
 },
 {
  "id": "K65",
  "owner": "Andrew",
  "task": "Labeled spare undershooter parts; timed swap drill under 5 minutes",
  "due": "2027-01-08",
  "checker": "Kaan"
 },
 {
  "id": "K66",
  "owner": "Jeremy",
  "task": "Spare silicone wheels and tubing; timed swap drill",
  "due": "2027-01-08",
  "checker": "Kaan"
 },
 {
  "id": "K67",
  "owner": "Kaan",
  "task": "Fix the weakest subsystems from meet data and retest the full robot",
  "due": "2027-01-08",
  "checker": "Joon"
 },
 {
  "id": "K68",
  "owner": "Noyan",
  "task": "Fix turret wiring problems found at the meet; 10 full runs with no faults",
  "due": "2027-01-09",
  "checker": "Kaan"
 },
 {
  "id": "K69",
  "owner": "Reaya",
  "task": "2 engineer sessions, each producing one documented change to the robot or our process",
  "due": "2027-01-09",
  "checker": "Kennedy"
 },
 {
  "id": "K70",
  "owner": "Haven",
  "task": "First club session with 10+ students; sign-up sheet with family contacts",
  "due": "2027-01-09",
  "checker": "Lasaya"
 },
 {
  "id": "K71",
  "owner": "Maya",
  "task": "2 library demos with a FIRST sign-up table; follow up every sign-up within a week",
  "due": "2027-01-09",
  "checker": "Haven"
 },
 {
  "id": "K72",
  "owner": "Anvitha",
  "task": "2 monthly reviews with changes made; on-time rate before and after Flex Crew",
  "due": "2027-01-09",
  "checker": "Kennedy"
 },
 {
  "id": "K73",
  "owner": "Jeremy",
  "task": "Build version tables V1 to V3 for intake and undershooter, each change with a measured result",
  "due": "2027-01-10",
  "checker": "Kennedy"
 },
 {
  "id": "K74",
  "owner": "Max Lim",
  "task": "Re-learn all changes since the meet; each sub-team lead signs off",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "K75",
  "owner": "Nithin",
  "task": "Re-learn all changes since the meet; each sub-team lead signs off",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "K76",
  "owner": "Lasaya",
  "task": "Outreach log: every event with award, hours, people reached, new-to-FIRST recruits and adult lead",
  "due": "2027-01-10",
  "checker": "Joon"
 },
 {
  "id": "K77",
  "owner": "Reaya",
  "task": "Mentor page: each mentor, what they taught, and what we changed (3+ recurring mentors)",
  "due": "2027-01-13",
  "checker": "Kennedy"
 },
 {
  "id": "K78",
  "owner": "Kennedy",
  "task": "Full portfolio draft, 15 pages or fewer, every claim backed by a number or photo",
  "due": "2027-01-13",
  "checker": "David"
 },
 {
  "id": "K79",
  "owner": "Joshua",
  "task": "Final robot and match strategy review",
  "due": "2027-01-13",
  "checker": "Joon"
 },
 {
  "id": "K80",
  "owner": "Max Lim",
  "task": "Final slides; 18 of 20 random questions across all sub-teams",
  "due": "2027-01-15",
  "checker": "David"
 },
 {
  "id": "K81",
  "owner": "Nithin",
  "task": "3 full mock interviews with David; 18 of 20 random questions",
  "due": "2027-01-15",
  "checker": "David"
 },
 {
  "id": "K82",
  "owner": "David",
  "task": "Final portfolio and judging review",
  "due": "2027-01-15",
  "checker": "Joon"
 },
 {
  "id": "K83",
  "owner": "Joon",
  "task": "Final go/no-go before Jan 16",
  "due": "2027-01-15",
  "checker": "Joshua"
 },
 {
  "id": "K84",
  "owner": "Lasaya",
  "task": "iACT build night with picture-first guides in 3 languages; 10+ youth",
  "due": "2027-01-23",
  "checker": "Joon"
 },
 {
  "id": "K85",
  "owner": "Rylee",
  "task": "TSBVI co-design session: 8+ students test the kit; 5 feedback responses; 3 changes",
  "due": "2027-01-30",
  "checker": "Lasaya"
 },
 {
  "id": "K86",
  "owner": "Sy",
  "task": "Open Parts Library: 5 parts published; contact 15 rookie teams; 5 teams using or testing a part",
  "due": "2027-01-31",
  "checker": "Joon"
 },
 {
  "id": "K87",
  "owner": "Sophia",
  "task": "Kit v2 from TSBVI feedback; publish the kit files to the Open Parts Library",
  "due": "2027-01-31",
  "checker": "Lasaya"
 },
 {
  "id": "K88",
  "owner": "Rohan",
  "task": "25 businesses contacted and $3,000 total raised; thank-you updates sent to sponsors",
  "due": "2027-02-15",
  "checker": "Joon"
 },
 {
  "id": "K89",
  "owner": "Lasaya",
  "task": "Recruit 5 Austin engineers new to FIRST as volunteers (judges, refs) for league events",
  "due": "2027-02-15",
  "checker": "Joon"
 },
 {
  "id": "K90",
  "owner": "Sy",
  "task": "CAD ladder step 4: next-bot subsystem concept with primary sketches from game analysis",
  "due": "2027-02-27",
  "checker": "Kaan"
 },
 {
  "id": "K91",
  "owner": "Haven",
  "task": "6 weekly sessions, 25 students, and 1 adult recruited as FLL coach with a team registered",
  "due": "2027-02-27",
  "checker": "Lasaya"
 },
 {
  "id": "K92",
  "owner": "Anvitha",
  "task": "Winter skills course: 4 sessions teaching CAD and code to 8+ prospective members",
  "due": "2027-02-27",
  "checker": "Joon"
 }
];
