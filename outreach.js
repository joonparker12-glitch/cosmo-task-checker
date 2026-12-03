// Outreach by award, and the Flex Crew open roles. Fill the blanks only with real, recorded numbers.
const AWARDS = {
  Reach: "Judges need your outreach plan and proof you recruited people new to FIRST (teams, coaches, mentors or volunteers).",
  Connect: "Judges need a plan for developing member skills: learning goals and the steps toward them. Relationships with STEM professionals strengthen it.",
  Sustain: "Judges need long-term plans (money, season or team) and how you measure and review progress. Clear roles, future leaders and risk handling strengthen it."
};
// [award, project, owner, purpose, impact to measure, framing]
const OUTREACH = [
  ["Reach","Weekly STEM class at Foundation Communities","Haven","Give learners steady access to robotics and bring new people into FIRST.","Attendance, repeat attendance, new volunteers or mentors, a new FLL team or coach.","We saw __ learners without a regular robotics class, ran __ weekly sessions, and recruited __ new to FIRST."],
  ["Reach","Touch-to-build kit with Texas School for the Blind","Rylee","Make robot building usable without sight and invite new families and staff into FIRST.","Students reached, kit changes made from their feedback, adults newly involved.","Building kits assume sight, so we co-tested ours with __ users, changed __ things and recruited __."],
  ["Reach","Build-and-code nights with iACT refugee youth","Rylee","Lower the language barrier to a first robotics experience.","Youth attending, repeat attendance, guide languages, new volunteers or families.","Written instructions shut people out, so we built picture-first guides and ran __ nights; __ joined FIRST."],
  ["Reach","Austin Public Library demos with a FIRST sign-up table","Maya","Make FIRST visible and turn interest into members, coaches or volunteers.","People at demos, interested families, follow-ups, new recruits.","At __ library demos we met __ people, followed up with __ and __ joined."],
  ["Reach","Hands-on activity with Girlstart","Lasaya","Introduce hands-on engineering and point interested people to FIRST.","Participants, new volunteers or mentors, follow-up requests.","We led an activity for __ participants and connected __ to a FIRST program."],
  ["Connect","Austin engineer sessions and design reviews","Reaya","Develop member skills through relationships with engineers.","Learning goals met, sessions held, recurring mentors, changes made from advice.","Our goal was to learn __; engineer __ taught us __, and we changed __."],
  ["Sustain","Local business sponsorship","Rohan","Fund this season and the next one.","Dollars raised, returning sponsors, season costs covered.","We need $__ per season; we contacted __, raised $__ and track it monthly."],
  ["Sustain","Flex Crew open roles (inside the team)","Anvitha","Balance workload around availability and train future leads.","On-time task rate before and after, members cross-trained, roles filled, successors named.","Work piled on a few people, so we opened __ roles, cross-trained __ members and moved on-time tasks from __% to __%."]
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
  ["F10","Role board lead","Post roles, track who is trained, report weekly.","Sustain","1","Organizer"]
];
