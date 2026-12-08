// Guidelines shown on the site. TEAMS: how each sub-team works. GUIDES: [sub-team, done when, send as proof] per task ID.
const SUBTEAMS = {
  "Leadership": ["Keep owners, dates and priorities clear.", ["Confirm each owner knows their next deadline.", "Answer check requests within 2 days.", "Write down every decision and who acts on it."]],
  "Build": ["Make the robot reliable, then prove it with test logs.", ["Kaan splits each build-crew task and posts who does what. Work it around the days you marked available.", "Productivity is what you finish, not the hours you log. Say what you finished in each update.", "Power off and unplug the battery before wiring or reaching into mechanisms.", "Wear eye protection when cutting, drilling or testing the shooter.", "Every failure gets a CASR entry: constraint, analysis, solution, redundancy.", "Each change goes in the version table with a measured result."]],
  "Programming": ["Working, tested code that the build team can rely on.", ["Commit and push after every session with a clear message.", "Test on blocks before testing on the field.", "Record the values you tune so they can be restored.", "Every feature needs a number: success rate, error, or before and after.", "Call out loud before enabling the robot."]],
  "Design": ["Everyone contributes. With robot CAD done, pick a track: learn CAD, join an outreach award team, or join the build crew.", ["Claim your track on the Open roles board by Dec 9.", "CAD track: learn from an experienced member and model real parts from measurements.", "Save CAD with a version number.", "Your robot overview page supports the Design award."]],
  "Reach": ["Grow the FIRST community and recruit people new to FIRST. Lead: Haven, with Maya and Rylee.", ["Brainstorm first. Ideas go to Lasaya, then to Joon for the final yes.", "No contact or spending before final approval. Keep an adult copied on every message.", "Count people reached on the low side and record how you counted.", "Required: recruit new teams, coaches, mentors or volunteers. Track each one.", "Ask permission before photographing anyone."]],
  "Connect": ["Grow member skills through professionals. Lead: Reaya.", ["Required: a skills plan with learning goals and steps.", "Brainstorm first. Ideas go to Lasaya, then to Joon.", "Keep a mentor or parent copied on emails to outside adults.", "After each session, write one change the team made."]],
  "Sustain": ["Show the team will keep running. Lead: Anvitha, with Rohan and Max Lim.", ["Required: long-term plans and how progress is measured and tracked.", "Brainstorm first. Ideas go to Lasaya, then to Joon.", "Give every goal a number, a date and an owner.", "Name a successor for each lead role."]],
  "Finance": ["Fund the season and account for every dollar.", ["Log each contact, the date, the ask and the answer.", "An adult handles money and signs anything.", "Follow up within a week."]],
  "Documentation": ["A portfolio and script backed by real numbers.", ["Back every claim with a number, photo or log.", "The portfolio limit is 15 pages.", "Date every photo and note."]],
  "Presentation": ["Know what every sub-team did well enough to explain it unaided.", ["Ask each sub-team lead to teach you, then explain it back.", "Keep one page of numbers per sub-team.", "The lead signs off before you count a topic as learned."]]
};
const GUIDES = {
"M01": [
"Finance",
"List and sheet done.",
"List and sheet."
],
"M02": [
"Programming",
"Robot drives, strafes and turns correctly from the gamepad.",
"Commit link and a test photo."
],
"M03": [
"Build",
"Undershooter mounted and moving freely; version entry written.",
"Photos and the version-table row."
],
"M04": [
"Build",
"Intake spins without rubbing; build values recorded.",
"Photo and the recorded values."
],
"M05": [
"Build",
"Turret turns its full range both ways with no rubbing; every wire labeled.",
"Photos at both ends of travel and a simple wiring diagram."
],
"M06": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"M07": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"M08": [
"Programming",
"Tuned values saved; average error over 5 runs recorded.",
"Tuned values and the error table."
],
"M09": [
"Build",
"All subsystems work together; weight and size recorded.",
"Photos of the full robot and the numbers."
],
"M10": [
"Build",
"Your assigned part is finished and tested.",
"Photo and what you personally finished."
],
"M11": [
"Build",
"Your assigned part is finished and tested.",
"Photo and what you personally finished."
],
"M12": [
"Build",
"Every build member knows their part by Tuesday afternoon.",
"Message showing the split."
],
"M13": [
"Build",
"New pulleys installed, belts tensioned and the undershooter tested.",
"Photos and what you personally finished."
],
"M14": [
"Build",
"Each build member has a part and the days they will work on it.",
"The split and schedule."
],
"M15": [
"Build",
"Your assigned part is finished and tested.",
"Photo and what you personally finished."
],
"M16": [
"Finance",
"10+ contacted, 3 booked; budget chart done.",
"Contact log and chart."
],
"M17": [
"Leadership",
"Every member has the site link and knows their lead.",
"Screenshot of the team message."
],
"M18": [
"Presentation",
"Explained in plain words.",
"Who listened and what you missed."
],
"M19": [
"Presentation",
"Explained in plain words.",
"Who listened and what you missed."
],
"M20": [
"Programming",
"Written budget and limits; sag test recorded under full load.",
"The plan and test readings."
],
"M21": [
"Programming",
"Jams clear automatically in testing; threshold recorded.",
"Threshold, test count and jams cleared."
],
"M22": [
"Build",
"20 clean shots; hit rate recorded at 3 distances.",
"Photo of the test log."
],
"M23": [
"Build",
"20 clean cycles in a row; jam rate and cycle time recorded.",
"Photo of the test log."
],
"M24": [
"Design",
"Your choice is claimed and Joon has said yes.",
"Your claim."
],
"M25": [
"Design",
"Your choice is claimed and Joon has said yes.",
"Your claim."
],
"M26": [
"Programming",
"Turret aligns automatically; accuracy recorded at 5 positions.",
"Table of positions and results."
],
"M27": [
"Build",
"Your assigned part is finished.",
"Photo and what you personally finished."
],
"M28": [
"Build",
"Your assigned part is finished.",
"Photo and what you personally finished."
],
"M29": [
"Build",
"Drivetrain assembled, wired and driving straight on the field.",
"Photos, a drive test and what you personally finished."
],
"M30": [
"Build",
"Your assigned part is finished.",
"Photo and what you personally finished."
],
"M31": [
"Connect",
"3 complete rows, every column filled.",
"Your 3 rows."
],
"M32": [
"Connect",
"12 goals, each with steps and an owner.",
"The plan."
],
"M33": [
"Documentation",
"Script timed at 5 minutes.",
"Script and timed run."
],
"M34": [
"Programming",
"LUT covers all shooting distances; RPM drop and recovery measured.",
"LUT, PID values and the RPM numbers."
],
"M35": [
"Reach",
"3 complete rows, every column filled.",
"Your 3 rows."
],
"M36": [
"Reach",
"3 complete rows, every column filled.",
"Your 3 rows."
],
"M37": [
"Reach",
"3 complete rows, every column filled.",
"Your 3 rows."
],
"M38": [
"Sustain",
"3 complete rows, every column filled.",
"Your 3 rows."
],
"M39": [
"Sustain",
"2 complete rows.",
"Your rows."
],
"M40": [
"Build",
"Every subsystem tested; each failure has a CASR entry and a retest.",
"The log and CASR entries."
],
"M41": [
"Build",
"Checklist and pack list used at practice; swap times measured.",
"Checklist, pack list and the table."
],
"M42": [
"Documentation",
"Outline done; dated evidence folder set up.",
"Outline screenshot."
],
"M43": [
"Leadership",
"One full mock interview held with written feedback.",
"Feedback notes."
],
"M44": [
"Leadership",
"Readiness reviewed; top 5 fixes written with owners.",
"Note listing fixes and owners."
],
"M45": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"M46": [
"Presentation",
"Passed.",
"Score photo."
],
"M47": [
"Presentation",
"Explained without notes.",
"Who listened and what you missed."
],
"M48": [
"Presentation",
"Passed.",
"Score photo."
],
"M49": [
"Programming",
"Each auto run 10 times before and after the fix; success rates recorded.",
"Before/after success-rate table."
],
"M50": [
"Reach",
"Every idea has a coordinator decision and note.",
"Screenshot of the Ideas tab."
],
"M51": [
"Leadership",
"Every approved idea has a final decision.",
"Screenshot of the Ideas tab."
],
"M52": [
"Documentation",
"Iteration entry written for the meet; every fix has an owner and date.",
"The iteration page and fix list."
],
"M53": [
"Design",
"Part modeled to measured size and checked by the experienced member.",
"CAD screenshots and the measurements."
],
"M54": [
"Design",
"Part modeled to measured size and checked by the experienced member.",
"CAD screenshots and the measurements."
],
"M55": [
"Design",
"Every subsystem labeled with one measured number.",
"The page."
],
"M56": [
"Connect",
"Every idea tied to a learning goal.",
"The plan and budget rows."
],
"M57": [
"Presentation",
"Explained; their feedback recorded.",
"Feedback note."
],
"M58": [
"Reach",
"Plan covers the 2 required Reach criteria.",
"The plan and budget rows."
],
"M59": [
"Reach",
"Every approved idea has a budget row.",
"Screenshot of the budget tab."
],
"M60": [
"Reach",
"Materials ready; a change list kept after each use.",
"The materials and change list."
],
"M61": [
"Sustain",
"Each goal has a number, a date, an owner and a tracking method.",
"The plan."
],
"M62": [
"Build",
"One calculation worked out and checked against a measurement.",
"The worked calculation with the measured value."
],
"M63": [
"Programming",
"Diagram and failsafe logic written so a judge can follow them.",
"The control page draft."
],
"M64": [
"Programming",
"Changes made; before/after success rates recorded.",
"Before/after table."
],
"M65": [
"Programming",
"Retuned; before/after numbers recorded.",
"Before/after values."
],
"M66": [
"Reach",
"Each approved partner contacted; first date set.",
"Sent messages and confirmed dates."
],
"M67": [
"Sustain",
"Tracker live with this week's numbers.",
"Tracker screenshot."
],
"M68": [
"Finance",
"$1,000 raised; spending report written.",
"Report (no account numbers)."
],
"M69": [
"Documentation",
"Timeline and totals pulled from the logs.",
"The page."
],
"M70": [
"Programming",
"Every sensor on the robot listed with lesson and use.",
"The sensors table."
],
"M71": [
"Build",
"Spares labeled; swap done in under 5 minutes.",
"Photo of spares and the swap time."
],
"M72": [
"Build",
"Spares ready; swap time recorded.",
"Photo of spares and the swap time."
],
"M73": [
"Build",
"Fixes made; full robot passes the subsystem log again.",
"Before/after test log."
],
"M74": [
"Build",
"10 full runs without a wiring fault.",
"Run log and photos of fixes."
],
"M75": [
"Connect",
"Session held; change written with before and after.",
"Notes and the change."
],
"M76": [
"Reach",
"Event held and logged with people reached and follow-ups.",
"Outreach log row and permitted photos."
],
"M77": [
"Sustain",
"Review held; changes listed.",
"Review notes."
],
"M78": [
"Documentation",
"Both tables done; every row has a reason and a number.",
"The two tables (portfolio page)."
],
"M79": [
"Presentation",
"All leads signed off.",
"Sign-off names."
],
"M80": [
"Presentation",
"All leads signed off.",
"Sign-off names."
],
"M81": [
"Reach",
"Every event logged with all fields.",
"Screenshot of the Outreach log tab."
],
"M82": [
"Connect",
"Every mentor tied to a specific change.",
"The page."
],
"M83": [
"Documentation",
"Complete draft ready for review.",
"Page overview."
],
"M84": [
"Leadership",
"Strategy and final changes agreed.",
"Decision notes."
],
"M85": [
"Documentation",
"Passed.",
"Slides and score."
],
"M86": [
"Documentation",
"Passed.",
"Scores."
],
"M87": [
"Leadership",
"Review done; feedback sent to Kennedy and presenters.",
"Feedback notes."
],
"M88": [
"Leadership",
"Every must-fix closed or has a backup plan.",
"Go/no-go note."
],
"M89": [
"Finance",
"Targets met; every sponsor thanked with an update.",
"Contact log, total and thank-you list."
],
"M90": [
"Reach",
"Each recruit listed with what they now do in FIRST.",
"The record and any confirmation letters."
]
};
