// Official award criteria (paraphrased from the 2026-27 competition manual, section 6) and how our team aims at each.
// Edit freely; fill framing blanks only with real, recorded numbers.
const AWARDS = {
  Reach: { cat: "Team Attributes", lead: "Haven (with Maya and Rylee)",
    req: ["Explain your outreach objectives, the strategy behind them, and how they grow the FIRST community.", "Show recruitment of new teams, coaches, mentors or volunteers who were new to FIRST."],
    enc: ["Act as a FIRST ambassador and raise public awareness.", "Create outreach materials that keep improving."],
    ours: "Ongoing programs that end with people joining FIRST: a started team, a recruited coach, new volunteers." },
  Connect: { cat: "Team Attributes", lead: "Reaya",
    req: ["Explain a plan for developing member skills: learning goals and the steps to reach them."],
    enc: ["Build lasting relationships with STEM professionals.", "Work with the engineering community through mentoring or knowledge sharing."],
    ours: "12 learning goals, and professionals matched to them, each leading to a documented change." },
  Sustain: { cat: "Team Attributes", lead: "Anvitha (with Rohan and Max Lim)",
    req: ["Explain long-term plans: money, season planning and/or team sustainability.", "Explain how progress toward them is measured and tracked."],
    enc: ["Clear team roles and a deliberate way to prepare future leaders.", "Spot risks, reduce them and adapt."],
    ours: "Funding goals, a weekly tracker, Flex Crew roles and a successor for every lead." },
  Innovate: { cat: "Machine, Creativity and Innovation", lead: "Build and Design",
    req: ["Show the engineering work behind how the design was developed.", "The design is creative or unique.", "It is stable and reliable enough to help reach game goals most of the time."],
    enc: ["Explain how design risks were reduced."],
    ours: "Silicone wheels with surgical tubing and the undershooter: version tables, test logs and what reduced risk." },
  Control: { cat: "Machine, Creativity and Innovation", lead: "Programming",
    req: ["Portfolio lists control hardware and software, the problem each solves and what it does.", "Use feedback such as sensors to control and improve performance."],
    enc: ["Perform consistently in most matches.", "Explain reliability and what you learned."],
    ours: "LUT and PID shooter control, anti-stall, turret alignment and auto success rates, with a sensor table." },
  Design: { cat: "Machine, Creativity and Innovation", lead: "Build and Design",
    req: ["The robot is elegant, efficient and/or practical to maintain.", "The whole robot or full design process is considered, not one part."],
    enc: ["It stands out in look and function.", "Reasons behind design choices are explained.", "It works consistently and fits the game strategy."],
    ours: "Robot overview page, maintainability table (swap times) and the reasons behind each choice." },
  Think: { cat: "Documentation", lead: "Kennedy",
    req: ["Portfolio shows at least one engineering topic: process, lessons learned, comparing options or math-based decisions."],
    enc: ["Information is easy to read and find."],
    ours: "Iteration page per meet, CASR entries and one calculation per subsystem." },
  Inspire: { cat: "Overall", lead: "Everyone",
    req: ["Submit a portfolio.", "Be a strong contender for at least one Machine award, one Team Attributes award and Think.", "Be positive and inclusive, with every member contributing.", "Share your experiences and knowledge with judges."],
    enc: [],
    ours: "Every member has work on this site, and every award above has an owner." }
};
const JUDGES = [
  "Ongoing, sustained outreach counts for more than one-time events.",
  "Judges look at the impact on the people reached, not only that an event happened.",
  "Quantity: count people reached, estimating on the low side and noting how you counted. Being in the background or a name on a screen does not count.",
  "Depth: did it change something real? A started or sustained team, a recruited coach or volunteer, a skill someone kept using.",
  "Official terms have proof rules: a started, sustained or mentored team must confirm it with a letter, and a published resource is judged by how many people used it.",
  "Only this season's work counts, and judges will not click links in a portfolio."
];
const PIPELINE = [
  ["Brainstorm", "Award leads put ideas in the Ideas tab of the task sheet: award, who and how many, how often, depth and budget."],
  ["Coordinator", "Lasaya marks each idea Approved, Revise or Not now, with a reason."],
  ["Captain", "Joon gives the final yes or no on ideas Lasaya approved."],
  ["Plan and contact", "Only approved ideas get a plan and a budget row, and only then does anyone contact a partner, with an adult copied."],
  ["Log", "After each event, add it to the Outreach log with headcount, hours and people new to FIRST."]
];
// Example ideas for brainstorming, NOT assignments: [award, idea, criterion it meets, who and how many, how often, depth, budget estimate]
const OUTREACH = [
  ["Reach","3D-printed STEM kits for an after-school or library program, left with them to keep using","Recruitment and growing FIRST","10-15 kids per session","Monthly","Program keeps the kits; aim to recruit a volunteer or start a team","$30-50 (filament and hardware for ~10 kits)"],
  ["Reach","Weekly robotics club at a Foundation Communities learning center that becomes an FLL team","Started a team, recruited a coach","10-25 students","Weekly","A new team competes and an adult becomes its coach","$40-100 materials; FLL registration fee extra (check current fee)"],
  ["Reach","Touch-to-build kit tested with Texas School for the Blind students","FIRST ambassador, growing FIRST","8-10 students","2-3 sessions","Kit improved from their feedback and shared","$40-80 (Braille labels, silicone, prints)"],
  ["Reach","Picture-first build nights with iACT refugee youth","Growing FIRST","10-15 youth","Monthly","Families and volunteers join FIRST programs","$15-30 (printing guides in 3 languages)"],
  ["Reach","Recruit Austin engineers as judges and refs at Central Texas events","Recruitment of volunteers","5 volunteers","Each event","New volunteers keep serving","$0"],
  ["Reach","Library demos with a FIRST sign-up table and a one-week follow-up","Ambassador, recruitment","40+ people","Monthly","Count sign-ups who join a team or volunteer","$15-40 (flyers)"],
  ["Connect","Monthly design reviews with local engineers, each tied to a learning goal","Skills plan, professional relationships","3-5 engineers","Monthly","Each review leads to a documented robot or process change","$0-20"],
  ["Connect","Company or university lab visit matched to a learning goal","Skills plan, networking","Whole team","Once or twice","What we learned changes our robot","$0 (rides by families)"],
  ["Sustain","Sponsorship program with yearly renewal and sponsor updates","Financial plan, tracking","10-25 businesses","Monthly follow-up","Sponsors return next season","$10-20 (printing)"],
  ["Sustain","Winter skills course for prospective members","Future leaders, team sustainability","8+ students","4 sessions","Trained members join next season","$0-30"],
  ["Sustain","Flex Crew roles with a successor for every lead","Roles, leadership, risk","Whole team","Weekly","Work keeps moving when someone is away","$0"]
];
const FLEX_RULES = [
  "Everyone contributes, with or without an assigned task. If your list is empty, claim a role here.",
  "Your own overdue tasks come first.",
  "Hold one flex role at a time, during hours you marked as available.",
  "Joon approves claims each Sunday. Shadow once before working alone.",
  "Productivity is the work you finish, not the hours you log. Say what you finished in each update."
];
// [id, role, what you do, home sub-team, hours per week, level]
const ROLES = [
  ["F01","Test logger","Record pass/fail runs and causes for intake and undershooter.","Build","2-3","New"],
  ["F02","Spare parts maker","Pour silicone wheels, cut tubing, label spares.","Build","2","Shadow once"],
  ["F03","Wiring helper","Label and check wiring with a trained builder.","Build","2","Shadow once"],
  ["F04","Field and auto helper","Reset the field and record auto run results.","Programming","2","New"],
  ["F05","Evidence collector","Take dated photos and gather numbers for the portfolio.","Documentation","1-2","New"],
  ["F06","Outreach crew","Help an award lead plan and run an approved event.","Reach","2-4","Check partner rules"],
  ["F07","Build crew helper","Work on the V1 drivetrain rebuild or pulley swap with Kaan.","Build","2-4","Shadow once"],
  ["F08","Sponsor researcher","Find businesses and draft contact notes for Rohan.","Finance","1-2","New"],
  ["F09","CAD learning track","Learn CAD from an experienced member: model a real part from measurements, then a next-bot concept.","Design","2","Learning"],
  ["F10","Role board lead","Post roles, track who is trained, report weekly.","Sustain","1","Organizer"]
];
