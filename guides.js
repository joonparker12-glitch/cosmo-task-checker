// Guidelines shown on the site. TEAMS: how each sub-team works. GUIDES: [sub-team, done when, send as proof] per task ID.
const SUBTEAMS = {
  "Leadership": ["Keep owners, dates and priorities clear.", ["Confirm each owner knows their next deadline.", "Answer check requests within 2 days.", "Write down every decision and who acts on it."]],
  "Build": ["Make the robot reliable, then prove it with test logs.", ["Power off and unplug the battery before wiring or reaching into mechanisms.", "Wear eye protection when cutting, drilling or testing the shooter.", "Log each test run as pass or fail with the cause.", "Every failure gets a CASR entry: constraint, analysis, solution, redundancy.", "Each change goes in the version table with a measured result.", "A mechanism is not done until it passes its clean-cycle target."]],
  "Programming": ["Working, tested code that the build team can rely on.", ["Commit and push after every session with a clear message.", "Test on blocks before testing on the field.", "Record the values you tune so they can be restored.", "Every feature needs a number: success rate, error, or before and after.", "Call out loud before enabling the robot."]],
  "Design": ["Parts and kits that people can actually use.", ["When robot CAD is done, work on the Open Parts Library, the kit, the CAD ladder or a Flex Crew role.", "Save CAD with a version number.", "Photograph every prototype before changing it.", "Write down what a tester struggled with and what you changed."]],
  "Reach": ["Bring new people into FIRST and count them.", ["Get Joon's approval on the idea before contacting anyone.", "Name an adult lead for every partner, and keep them copied on messages.", "File volunteer applications early; they take time.", "Ask permission before photographing anyone.", "Count people new to FIRST: Reach requires recruitment.", "Record date, hours, people reached and new recruits."]],
  "Connect": ["Learn from engineers and show how it changed the robot or the team.", ["Write your learning goals before each session.", "Keep a mentor or parent copied on emails to outside adults.", "After each session, write one change the team will make."]],
  "Sustain": ["Show the team will keep running after this season.", ["Give every target a number, a date and an owner.", "Review monthly and record what changed.", "Name a successor for each lead role."]],
  "Finance": ["Fund the season and account for every dollar.", ["Log each contact, the date, the ask and the answer.", "An adult handles money and signs anything.", "Follow up within a week."]],
  "Documentation": ["A portfolio and script backed by real numbers.", ["Back every claim with a number, photo or log.", "The portfolio limit is 15 pages.", "Date every photo and note."]],
  "Presentation": ["Know what every sub-team did well enough to explain it unaided.", ["Ask each sub-team lead to teach you, then explain it back.", "Keep one page of numbers per sub-team.", "The lead signs off before you count a topic as learned."]]
};
const GUIDES = {
"K01": [
"Leadership",
"Every owner has confirmed their tasks and each subsystem has a written pass mark.",
"Screenshot of confirmations and the pass-mark list."
],
"K02": [
"Connect",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K03": [
"Design",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K04": [
"Design",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K05": [
"Finance",
"List and sheet done.",
"List and sheet."
],
"K06": [
"Finance",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K07": [
"Programming",
"Robot drives, strafes and turns correctly from the gamepad.",
"Commit link and a test photo."
],
"K08": [
"Reach",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K09": [
"Reach",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K10": [
"Reach",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K11": [
"Reach",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K12": [
"Sustain",
"3 ideas entered with award, number and first step.",
"Screenshot of your 3 rows."
],
"K13": [
"Build",
"Undershooter mounted and moving freely; version entry written.",
"Photos and the version-table row."
],
"K14": [
"Build",
"Intake spins without rubbing; build values recorded.",
"Photo and the recorded values."
],
"K15": [
"Build",
"Turret turns its full range both ways with no rubbing; every wire labeled.",
"Photos at both ends of travel and a simple wiring diagram."
],
"K16": [
"Leadership",
"Every idea is marked Approved, Revise or Not now.",
"Screenshot of the Ideas tab."
],
"K17": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"K18": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"K19": [
"Programming",
"Tuned values saved; average error over 5 runs recorded.",
"Tuned values and the error table."
],
"K20": [
"Reach",
"Emails sent after approval; adult lead named for each partner.",
"Screenshots of sent emails."
],
"K21": [
"Sustain",
"Role list approved; each claim answered by Sunday night.",
"Screenshot of the Open roles tab."
],
"K22": [
"Build",
"All subsystems work together; weight and size recorded.",
"Photos of the full robot and the numbers."
],
"K23": [
"Documentation",
"Outline done; dated evidence folder set up.",
"Outline screenshot."
],
"K24": [
"Finance",
"10+ contacted, 3 booked; budget chart done.",
"Contact log and chart."
],
"K25": [
"Presentation",
"Explained in plain words.",
"Who listened and what you missed."
],
"K26": [
"Presentation",
"Explained in plain words.",
"Who listened and what you missed."
],
"K27": [
"Programming",
"Written budget and limits; sag test recorded under full load.",
"The plan and test readings."
],
"K28": [
"Programming",
"Jams clear automatically in testing; threshold recorded.",
"Threshold, test count and jams cleared."
],
"K29": [
"Reach",
"Flyer done, posts scheduled, 5 requests sent.",
"Flyer, schedule and requests."
],
"K30": [
"Build",
"20 clean shots; hit rate recorded at 3 distances.",
"Photo of the test log."
],
"K31": [
"Build",
"20 clean cycles in a row; jam rate and cycle time recorded.",
"Photo of the test log."
],
"K32": [
"Connect",
"Goals written; 15 tailored emails sent with an adult copied.",
"Goals list and send list."
],
"K33": [
"Design",
"Role board current; each designer modeled one part from measurements.",
"Board screenshot and CAD models."
],
"K34": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"K35": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"K36": [
"Programming",
"Turret aligns automatically; accuracy recorded at 5 positions.",
"Table of positions and results."
],
"K37": [
"Reach",
"Applications filed; weekly club proposed with dates.",
"Confirmations and the pitch."
],
"K38": [
"Sustain",
"Plan written with numbers, dates and owners.",
"The plan."
],
"K39": [
"Design",
"Every subsystem labeled with one measured number.",
"The overview page."
],
"K40": [
"Documentation",
"Script timed at 5 minutes.",
"Script and timed run."
],
"K41": [
"Programming",
"LUT covers all shooting distances; RPM drop and recovery measured.",
"LUT, PID values and the RPM numbers."
],
"K42": [
"Build",
"Every subsystem tested; each failure has a CASR entry and a retest.",
"The log and CASR entries."
],
"K43": [
"Build",
"Checklist and pack list used at practice; swap times measured.",
"Checklist, pack list and the table."
],
"K44": [
"Design",
"Kit built and assembled blindfolded by 2 members; problems listed.",
"Photos and the problem list."
],
"K45": [
"Leadership",
"One full mock interview held with written feedback.",
"Feedback notes."
],
"K46": [
"Leadership",
"Readiness reviewed; top 5 fixes written with owners.",
"Note listing fixes and owners."
],
"K47": [
"Presentation",
"Passed.",
"Score photo."
],
"K48": [
"Presentation",
"Explained; their feedback recorded.",
"Feedback note."
],
"K49": [
"Presentation",
"Passed.",
"Score photo."
],
"K50": [
"Programming",
"Each path run 10 times with success rate recorded.",
"Success-rate table."
],
"K51": [
"Reach",
"Both partners contacted; applications started.",
"Messages and application screenshots."
],
"K52": [
"Sustain",
"Tracker live with this week's numbers.",
"Tracker screenshot."
],
"K53": [
"Sustain",
"Baseline recorded; review held with changes listed.",
"Baseline and review notes."
],
"K54": [
"Documentation",
"Iteration entry written for the meet; every fix has an owner and date.",
"The iteration page and fix list."
],
"K55": [
"Design",
"All 3 versions done and tested by a member who has not seen the kit.",
"The 3 guide files."
],
"K56": [
"Build",
"One calculation worked out and checked against a measurement.",
"The worked calculation with the measured value."
],
"K57": [
"Connect",
"3 parts published publicly with guides.",
"Library page and download links."
],
"K58": [
"Programming",
"Diagram and failsafe logic written so a judge can follow them.",
"The control page draft."
],
"K59": [
"Programming",
"Changes made; before/after success rates recorded.",
"Before/after table."
],
"K60": [
"Programming",
"Retuned; before/after numbers recorded.",
"Before/after values."
],
"K61": [
"Finance",
"$1,000 raised; spending report written.",
"Report (no account numbers)."
],
"K62": [
"Documentation",
"Timeline and totals pulled from the logs.",
"The page."
],
"K63": [
"Programming",
"Every sensor on the robot listed with lesson and use.",
"The sensors table."
],
"K64": [
"Sustain",
"Every member listed with a deliverable and a new skill.",
"The table."
],
"K65": [
"Build",
"Spares labeled; swap done in under 5 minutes.",
"Photo of spares and the swap time."
],
"K66": [
"Build",
"Spares ready; swap time recorded.",
"Photo of spares and the swap time."
],
"K67": [
"Build",
"Fixes made; full robot passes the subsystem log again.",
"Before/after test log."
],
"K68": [
"Build",
"10 full runs without a wiring fault.",
"Run log and photos of fixes."
],
"K69": [
"Connect",
"2 sessions held; each change written with before/after.",
"Session notes and the changes."
],
"K70": [
"Reach",
"Session held with 10+ students; contacts collected with permission.",
"Headcount and permitted photos."
],
"K71": [
"Reach",
"2 demos held; every sign-up followed up; joins counted.",
"Headcounts, sign-ups and follow-up log."
],
"K72": [
"Sustain",
"Both reviews done; before/after rate recorded.",
"Review notes and the rates."
],
"K73": [
"Documentation",
"Both tables done; every row has a reason and a number.",
"The two tables (portfolio page)."
],
"K74": [
"Presentation",
"All leads signed off.",
"Sign-off names."
],
"K75": [
"Presentation",
"All leads signed off.",
"Sign-off names."
],
"K76": [
"Reach",
"Every event since Dec 1 logged with all fields.",
"Screenshot of the Outreach log tab."
],
"K77": [
"Connect",
"3+ recurring mentors, each tied to a specific change.",
"The mentor page."
],
"K78": [
"Documentation",
"Complete draft ready for review.",
"Page overview."
],
"K79": [
"Leadership",
"Strategy and final changes agreed.",
"Decision notes."
],
"K80": [
"Documentation",
"Passed.",
"Slides and score."
],
"K81": [
"Documentation",
"Passed.",
"Scores."
],
"K82": [
"Leadership",
"Review done; feedback sent to Kennedy and presenters.",
"Feedback notes."
],
"K83": [
"Leadership",
"Every must-fix closed or has a backup plan.",
"Go/no-go note."
],
"K84": [
"Reach",
"Night held with 10+ youth; guides used.",
"Headcount, feedback and permitted photos."
],
"K85": [
"Reach",
"Session held; feedback collected; 3 changes listed for v2.",
"Feedback summary and permitted photos."
],
"K86": [
"Connect",
"5 parts live; 5 teams confirm use or testing.",
"Team list with what each used."
],
"K87": [
"Design",
"Changes made from feedback; files published.",
"Before/after photos and the changes list."
],
"K88": [
"Finance",
"Targets met; every sponsor thanked with an update.",
"Contact log, total and thank-you list."
],
"K89": [
"Reach",
"5 people new to FIRST signed up to volunteer.",
"Names (first name only) and events."
],
"K90": [
"Design",
"Concept with sketches and the reasoning behind it.",
"Sketches and reasoning page."
],
"K91": [
"Reach",
"All 3 targets met.",
"Counts for each target and registration proof."
],
"K92": [
"Sustain",
"4 sessions held with 8+ attendees; who joined is counted.",
"Attendance and joins."
]
};
