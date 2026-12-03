// Outreach by award, and the Flex Crew open roles. Fill the blanks only with real, recorded numbers.
const AWARDS = {
  Reach: "Judges need your outreach plan and proof you recruited people new to FIRST (teams, coaches, mentors or volunteers).",
  Connect: "Judges need a plan for developing member skills: learning goals and the steps toward them. Relationships with STEM professionals strengthen it.",
  Sustain: "Judges need long-term plans (money, season or team) and how you measure and review progress. Clear roles, future leaders and risk handling strengthen it."
};
// [award, project, owner, purpose, impact to measure, framing]
const OUTREACH = [
 [
  "Reach",
  "Weekly robotics club at Foundation Communities that becomes an FLL team",
  "Haven",
  "Turn visits into a team the community keeps running.",
  "Students, repeat attendance, adult recruited as FLL coach, team registered.",
  "Families at __ had no robotics program; we ran __ weekly sessions for __ students and recruited __ as coach, so a new FLL team now competes."
 ],
 [
  "Reach",
  "Touch-to-build kit co-designed with Texas School for the Blind students",
  "Rylee, Sophia",
  "Make robot building usable without sight.",
  "Students reached, changes made from their feedback, staff or families new to FIRST.",
  "Building kits assume sight, so we co-tested ours with __ students, changed __ things and published it for any team."
 ],
 [
  "Reach",
  "Picture-first build nights with iACT refugee youth",
  "Lasaya",
  "Remove the language barrier to a first robotics experience.",
  "Youth attending, repeat attendance, languages, families or volunteers new to FIRST.",
  "Written instructions shut out new English speakers, so we built picture-first guides and ran __ nights for __ youth."
 ],
 [
  "Reach",
  "Library demos with a FIRST sign-up table and one-week follow-up",
  "Maya",
  "Turn public interest into new members, coaches and volunteers.",
  "People at demos, sign-ups, follow-ups, people who joined.",
  "At __ demos we met __ people; we followed up with all __ sign-ups and __ joined FIRST."
 ],
 [
  "Reach",
  "Recruit Austin engineers new to FIRST as event judges and refs",
  "Lasaya",
  "Grow the volunteer base Austin events depend on.",
  "Volunteers new to FIRST and the events they served.",
  "Austin events run short of volunteers; we recruited __ engineers new to FIRST who served at __ events."
 ],
 [
  "Connect",
  "Engineer mentor sessions, each producing a documented change",
  "Reaya",
  "Build member skills through engineers.",
  "Learning goals met, sessions, recurring mentors, changes made.",
  "Our goal was to learn __; __ showed us __, and we changed __ (result: __)."
 ],
 [
  "Connect",
  "Cosmo Open Parts Library: free CAD and build guides from our V2",
  "Sy",
  "Share what we learned so rookie teams build faster.",
  "Parts published, teams using them, problems they solved.",
  "We published __ parts; __ teams used them, including __, who fixed __."
 ],
 [
  "Sustain",
  "Local business sponsorship",
  "Rohan",
  "Fund this season and the next.",
  "Dollars raised, returning sponsors, season costs covered.",
  "Our season costs $__; we contacted __, raised $__ and track spending monthly."
 ],
 [
  "Sustain",
  "Flex Crew open roles (inside the team)",
  "Anvitha",
  "Balance workload and train future leads.",
  "On-time task rate before and after, members cross-trained, successors named.",
  "Work piled on a few people, so we opened __ roles, cross-trained __ members and moved on-time tasks from __% to __%."
 ],
 [
  "Sustain",
  "Winter skills course in CAD and code",
  "Anvitha",
  "Keep a pipeline of trained members for next season.",
  "Attendees, who joined, skills taught.",
  "We taught __ prospective members over __ sessions; __ joined the team."
 ]
];
const FLEX_RULES = [
  "Your own overdue tasks come first. Claim a role only when you are caught up.",
  "Hold one flex role at a time, and only for hours you marked as available.",
  "Joon approves claims each Sunday. Shadow once before working alone.",
  "Any lead can ask Joon for a new role when work piles up.",
  "Log your hours and note what you learned.",
  "Goal: 8 members trained in a second sub-team by Jan 15."
];
// [id, role, what you do, home sub-team, hours per week, level]
const ROLES = [
  ["F01","Test logger","Record pass/fail runs and causes for intake and undershooter.","Build","2-3","New"],
  ["F02","Spare parts maker","Pour silicone wheels, cut tubing, label spares.","Build","2","Shadow once"],
  ["F03","Wiring helper","Label and check wiring with a trained builder.","Build","2","Shadow once"],
  ["F04","Field and auto helper","Reset the field and record auto run results.","Programming","2","New"],
  ["F05","Evidence collector","Take dated photos and gather numbers for the portfolio.","Documentation","1-2","New"],
  ["F06","Kit maker and tester","Build kit copies and note where testers struggle.","Outreach","2","New"],
  ["F07","Class and demo helper","Help run sessions with an adult lead.","Reach","2-4","Check partner rules"],
  ["F08","Sponsor researcher","Find businesses and draft contact notes for review.","Finance","1-2","New"],
  ["F09","CAD ladder: next bot","Climb 4 steps: measure and model a part, draw it, improve and print it, own a next-bot concept.","Design","2","Learning"],
  ["F11","Open Parts Library helper","Clean up CAD and photograph build steps for a published part.","Design","1-2","New"],
  ["F10","Role board lead","Post roles, track who is trained, report weekly.","Sustain","1","Organizer"]
];
