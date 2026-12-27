// Who hands work to whom. The captain assigns work to leads; each lead delegates it to their crew on the Leads tab.
// "boss" checks a lead's own work. A member can be in more than one crew.
const TEAM = {
  captain: "Joon",
  leads: {
    "Kaan":    { area: "Build",                        boss: "Joon",   crew: ["Andrew", "Jeremy", "Noyan", "Nithin", "Max Lim", "Sean", "Sy", "Sophia"] },
    "Marc":    { area: "Programming",                  boss: "Joon",   crew: ["Vishwa"] },
    "Kennedy": { area: "Documentation and portfolio",  boss: "Joon",   crew: ["David", "Joshua", "Sy"] },
    "Lasaya":  { area: "Outreach coordinator",         boss: "Joon",   crew: ["Haven", "Reaya", "Anvitha", "Maya", "Rylee", "Sophia", "Rohan", "Max Lim"] },
    "Haven":   { area: "Reach",                        boss: "Lasaya", crew: ["Maya", "Rylee"] },
    "Reaya":   { area: "Connect",                      boss: "Lasaya", crew: ["Sophia"] },
    "Anvitha": { area: "Sustain",                      boss: "Lasaya", crew: ["Rohan", "Max Lim"] }
  }
};
const ROSTER = ["Andrew","Anvitha","David","Haven","Jeremy","Joon","Joshua","Kaan","Kennedy","Lasaya","Marc",
  "Max Lim","Maya","Nithin","Noyan","Reaya","Rohan","Rylee","Sean","Sophia","Sy","Vishwa"];
// Who a person can hand work to: the captain can pick anyone; a lead picks from their crew.
const crewOf = name => name === TEAM.captain ? ROSTER.filter(n => n !== name) : (TEAM.leads[name] || { crew: [] }).crew;
