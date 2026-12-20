// Portfolio tasks. The captain assigns each one to a lead; the lead delegates it on the Leads tab.
// owner starts as the lead. "suggest" is a starting idea for who to delegate to, not an assignment.
const PORTFOLIO_TASKS = [
 {
  "id": "P01",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: count every adult new to FIRST we recruited this season (coaches, mentors, volunteers, judges)",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Rylee"
 },
 {
  "id": "P02",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: Meridian facts: their team number, number of students, number of coaching sessions we ran (from the hours log)",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Maya"
 },
 {
  "id": "P03",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: letters from Canyon Creek and Garro Thompson; confirm Canyon Creek coaching hours (5 hours a week, 2 years)",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Maya"
 },
 {
  "id": "P04",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: FLL judging and exchange: who judged, how many teams, how many visiting students",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Rylee"
 },
 {
  "id": "P05",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: outreach materials: every material we use, flyer version number, sign-ups per event before and after the newest flyer",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Maya"
 },
 {
  "id": "P06",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio photos (Reach): athlete driving the robot, a student with a first print, camp wide shot, Garro Thursday visit, Canyon Creek practice, Meridian team, Camp CAMP toys, FLL judging table",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Rylee"
 },
 {
  "id": "P07",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: ROTC rocketry Onshape lessons: dates, number of students, hours, anything they built",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Maya"
 },
 {
  "id": "P08",
  "owner": "Haven",
  "lead": "Haven",
  "task": "Portfolio: set Reach targets (athletes, weekly CAD students, new teams, new adults) for the targets table and the plan to March",
  "due": "2027-01-04",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P09",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio: mentor list: each mentor's name, title and university or company; how many professors, PhD researchers and undergrads; how many are new to FIRST",
  "due": "2027-01-04",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P10",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio: mentor meeting log: date, mentor, what we presented, the change it caused and a before/after number; total design reviews this season",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Sophia"
 },
 {
  "id": "P11",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio: fatigue rig facts: build cost, % of rig parts 3D printed, parts tested, journal name and status, which members built, tested and analyzed",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Sophia"
 },
 {
  "id": "P12",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio: recycled PLA result: % of fatigue life kept vs new PLA, number of samples, and what we decided",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Sophia"
 },
 {
  "id": "P13",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio: teams we mentor: each team's name and number (including Moldova, Germany, South Korea, Türkiye), what we help with, how often; request a letter from each",
  "due": "2027-01-08",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P14",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio photos (Connect): mentor portraits (with permission), a review session, the fatigue rig mid-test",
  "due": "2027-01-10",
  "checker": "",
  "suggest": "Sophia"
 },
 {
  "id": "P15",
  "owner": "Reaya",
  "lead": "Reaya",
  "task": "Portfolio: Exodus scrimmages and Tesla tour: dates and one thing we learned; confirm we may name them",
  "due": "2027-01-08",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P16",
  "owner": "Anvitha",
  "lead": "Anvitha",
  "task": "Portfolio: budget: total income, expenses and reserve, with every line (sponsors, grants, donations; robot, free programs, teams we fund)",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Rohan"
 },
 {
  "id": "P17",
  "owner": "Anvitha",
  "lead": "Anvitha",
  "task": "Portfolio: name a successor for every lead role; each successor takes one tracker task in that role",
  "due": "2027-01-10",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P18",
  "owner": "Anvitha",
  "lead": "Anvitha",
  "task": "Portfolio: tracker numbers: % of tasks done on time, number of reviews, changes made because of reviews; one screenshot with no link visible",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Max Lim"
 },
 {
  "id": "P19",
  "owner": "Anvitha",
  "lead": "Anvitha",
  "task": "Portfolio: internship and off-season robot: the 5 interns and what each owns now; weeks of V2 training; days to the first BIOBUZZ prototype",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Max Lim"
 },
 {
  "id": "P20",
  "owner": "Anvitha",
  "lead": "Anvitha",
  "task": "Portfolio: risk table: one real example of how we adapted for each risk",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Rohan"
 },
 {
  "id": "P21",
  "owner": "Lasaya",
  "lead": "Lasaya",
  "task": "Portfolio: pick one number for every count that differs between documents (camp size, athletes who joined, total reached, Camp CAMP volunteers); confirm 11 new members, $3,000+, 10 of 11, 11 pairs, 8 teams",
  "due": "2027-01-04",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P22",
  "owner": "Lasaya",
  "lead": "Lasaya",
  "task": "Judging: pick 2 or 3 members who came through camp, the internship or sports to tell their story in the pit; practice once",
  "due": "2027-01-12",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P23",
  "owner": "Kennedy",
  "lead": "Kennedy",
  "task": "Portfolio: photo tracker: every photo slot in both sections, who takes it, and when it's dropped in",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Sy"
 },
 {
  "id": "P24",
  "owner": "Kennedy",
  "lead": "Kennedy",
  "task": "Portfolio: team photo in the garage with the robot; campers, interns and athletes who joined in front",
  "due": "2027-01-09",
  "checker": "",
  "suggest": "Sy"
 },
 {
  "id": "P25",
  "owner": "Kennedy",
  "lead": "Kennedy",
  "task": "Portfolio: replace every gold blank with a real number; check 10 pt minimum, 15 pages, first names and last initials, AI credit",
  "due": "2027-01-12",
  "checker": "",
  "suggest": ""
 },
 {
  "id": "P26",
  "owner": "Kennedy",
  "lead": "Kennedy",
  "task": "Portfolio photos (technical): robot front and side, close-ups of intake, shooter, turret and wiring",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "David"
 },
 {
  "id": "P27",
  "owner": "Kaan",
  "lead": "Kaan",
  "task": "Portfolio tests: 50-intake stall test (V2.5), 5-in-a-row column test x20, reverse retention x50",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Andrew"
 },
 {
  "id": "P28",
  "owner": "Kaan",
  "lead": "Kaan",
  "task": "Portfolio tests: transfer time, filmed at 120 or 240 fps from intake to flywheel, average of 20 runs (goal under 0.2 s)",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Jeremy"
 },
 {
  "id": "P29",
  "owner": "Kaan",
  "lead": "Kaan",
  "task": "Portfolio facts: weigh a bare and a geared motor, time a full-field sprint, measure center-of-mass height; confirm turret gear ratio, roller spacing and pulley tooth counts",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Noyan"
 },
 {
  "id": "P30",
  "owner": "Kaan",
  "lead": "Kaan",
  "task": "Portfolio tests: cycle time, average of 10 cycles from video (first pollen touches the intake to the last of 4 launched)",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Nithin"
 },
 {
  "id": "P31",
  "owner": "Marc",
  "lead": "Marc",
  "task": "Portfolio tests: burst accuracy, 10 bursts each of 1 to 4 at every tuning spot; log made/shot and RPM before and after",
  "due": "2027-01-06",
  "checker": "",
  "suggest": "Vishwa"
 },
 {
  "id": "P32",
  "owner": "Marc",
  "lead": "Marc",
  "task": "Portfolio data: tuning grid (distance, hood value, RPM, turret offset) at each spot; fit curves and report R2",
  "due": "2027-01-08",
  "checker": "",
  "suggest": "Vishwa"
 },
 {
  "id": "P33",
  "owner": "Marc",
  "lead": "Marc",
  "task": "Portfolio tests: turret lag before and after feedforward; shooting on the move (20 vs 20 standing); Pinpoint with and without pads; shot and match counts behind Limelight 70% to 85% and auto end-pose error",
  "due": "2027-01-08",
  "checker": "",
  "suggest": ""
 }
];
Object.assign(GUIDES, {
 "P01": [
  "Reach",
  "A list with each person's name, role, date and how we know they're new to FIRST.",
  "The list, plus any letter or email that confirms it."
 ],
 "P02": [
  "Reach",
  "All three numbers recorded, and a confirmation letter requested.",
  "The numbers and the letter (or the request email)."
 ],
 "P03": [
  "Reach",
  "Both letters received, and the coaching hours confirmed.",
  "Photos or PDFs of both letters."
 ],
 "P04": [
  "Reach",
  "Counts taken from the volunteer system record, not memory.",
  "Screenshot of the volunteer record and the visitor count."
 ],
 "P05": [
  "Reach",
  "Numbers recorded; first and latest flyer saved side by side.",
  "Both flyers and the sign-up counts."
 ],
 "P06": [
  "Reach",
  "Every photo dated, sharp, and taken with permission.",
  "The photos, named by event."
 ],
 "P07": [
  "Reach",
  "All details recorded in the Outreach log.",
  "The log row and a photo if allowed."
 ],
 "P08": [
  "Reach",
  "Each target has a number and a reason.",
  "The targets written in the Outreach log."
 ],
 "P09": [
  "Connect",
  "Every mentor listed with permission to name them.",
  "The list."
 ],
 "P10": [
  "Connect",
  "At least one row per mentor.",
  "The log."
 ],
 "P11": [
  "Connect",
  "All numbers recorded and checked with the university mentor.",
  "The numbers and the paper's current status."
 ],
 "P12": [
  "Connect",
  "Result written in one sentence with the sample count.",
  "The data table."
 ],
 "P13": [
  "Connect",
  "All 8 rows filled; every team asked for a letter.",
  "The table and the letters received so far."
 ],
 "P14": [
  "Connect",
  "Every photo approved by the person in it.",
  "The photos."
 ],
 "P15": [
  "Connect",
  "Dates and lessons recorded.",
  "The notes."
 ],
 "P16": [
  "Sustain",
  "Totals match the line items.",
  "The budget table."
 ],
 "P17": [
  "Sustain",
  "Every lead role has a named successor.",
  "The roles table."
 ],
 "P18": [
  "Sustain",
  "Numbers taken from the task sheet.",
  "The numbers and the screenshot."
 ],
 "P19": [
  "Sustain",
  "All numbers recorded.",
  "The list."
 ],
 "P20": [
  "Sustain",
  "Five rows, each with a real example.",
  "The table."
 ],
 "P21": [
  "Leadership",
  "Every number has one agreed value and a source.",
  "The list of final numbers."
 ],
 "P22": [
  "Leadership",
  "Each has practiced a 1-minute story.",
  "Names and practice date."
 ],
 "P23": [
  "Documentation",
  "Every slot has an owner.",
  "The tracker list."
 ],
 "P24": [
  "Documentation",
  "One sharp photo with everyone.",
  "The photo."
 ],
 "P25": [
  "Documentation",
  "No gold blanks left.",
  "The final PDF."
 ],
 "P26": [
  "Documentation",
  "Clean background, robot powered off.",
  "The photos."
 ],
 "P27": [
  "Build",
  "All three counts recorded.",
  "The test log."
 ],
 "P28": [
  "Build",
  "Average and spread recorded.",
  "The video and the numbers."
 ],
 "P29": [
  "Build",
  "All values recorded.",
  "The numbers with photos of the scale and tape."
 ],
 "P30": [
  "Build",
  "10 cycles timed.",
  "The video and the times."
 ],
 "P31": [
  "Programming",
  "Every spot logged.",
  "The log."
 ],
 "P32": [
  "Programming",
  "Curves fitted with R2 written down.",
  "The table and the fit."
 ],
 "P33": [
  "Programming",
  "All four tests logged.",
  "The logs."
 ]
});
TASKS.push(...PORTFOLIO_TASKS);
