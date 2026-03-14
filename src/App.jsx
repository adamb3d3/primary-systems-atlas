import { useState, useEffect, useRef } from "react";

// ─── Primary Type Definitions ────────────────────────────────────────────────
const PRIMARY_TYPES = {
  open: { label: "Open Primary", color: "#34D399", desc: "Any registered voter may vote in any party's primary, regardless of their own party affiliation. No party registration is required." },
  "semi-open": { label: "Semi-Open", color: "#60A5FA", desc: "Voters may choose which party's primary to vote in on Election Day, but this choice may be recorded as part of their voting record." },
  "semi-closed": { label: "Semi-Closed", color: "#FBBF24", desc: "Unaffiliated voters can choose a party primary on Election Day, but registered party members must vote in their own party's primary." },
  closed: { label: "Closed Primary", color: "#F87171", desc: "Only voters registered with a party may vote in that party's primary election. Unaffiliated and independent voters are locked out." },
  "top-two": { label: "Top-Two", color: "#C084FC", desc: "All candidates appear on a single nonpartisan ballot. The top two vote-getters advance to the general election regardless of party." },
  "top-four": { label: "Top-Four + RCV", color: "#A78BFA", desc: "All candidates appear on one nonpartisan ballot. The top four advance to a ranked-choice general election." },
};

// ─── SHOWCASE STATES (deeply researched) ────────────────────────────────────
const SHOWCASE = {
  AK: {
    name: "Alaska", abbr: "AK", federal: "top-four", state: "top-four",
    population: "733,583", congressional: 1, govParty: "R", governor: "Mike Dunleavy (R)",
    regDeadline: "30 days before election", sameDay: false, onlineReg: true,
    photoId: false, idNotes: "ID required but includes non-photo options (voter registration card, utility bill, etc.)",
    senators: [
      { name: "Lisa Murkowski", party: "R", since: "2002", nextElection: "2028", phone: "(202) 224-6665", website: "https://www.murkowski.senate.gov", contactUrl: "https://www.murkowski.senate.gov/contact/email" },
      { name: "Dan Sullivan", party: "R", since: "2015", nextElection: "2026", phone: "(202) 224-3004", website: "https://www.sullivan.senate.gov", contactUrl: "https://www.sullivan.senate.gov/contact/email" },
    ],
    representatives: [
      { name: "Nick Begich III", party: "R", district: "At-Large", since: "2025", phone: "(202) 225-5765", website: "https://begich.house.gov", contactUrl: "https://begich.house.gov/contact" },
    ],
    notes: "Alaska adopted Top-Four primaries + Ranked Choice Voting general elections in 2020 via Ballot Measure 2, passing by just 1.1%. All candidates run on one nonpartisan primary ballot; the top four advance to a ranked-choice general election. The system has been used in 2022 and 2024 elections.",
    keyFact: "A second repeal initiative has qualified for the November 2026 ballot — making this the third time in six years Alaskans will vote on their primary system.",
    recentNews: [
      { date: "Dec 31, 2025", headline: "RCV Repeal Qualifies for 2026 Ballot", text: "Lt. Gov. Nancy Dahlstrom certified 42,837 signatures (exceeding the 34,098 required), placing an RCV repeal initiative on the 2026 ballot. This will be the second repeal attempt after the 2024 measure failed by just 0.23% — the narrowest ballot measure result in Alaska history." },
      { date: "Jan 2026", headline: "2026 Senate Race Will Use Top-Four System", text: "The competitive U.S. Senate race between incumbent Dan Sullivan (R) and challenger Mary Peltola (D) will be conducted under Alaska's top-four + RCV system. A jungle primary on August 18 will narrow the field to four candidates for the November ranked-choice general." },
      { date: "Feb 2026", headline: "Legislature Considers Pre-Empting Ballot Measure", text: "The Alaska Legislature could pass 'substantially similar' legislation to the repeal initiative, potentially removing it from the ballot. The legislative session runs January 20 – May 20, 2026." },
    ],
    advocacyLinks: [
      { label: "Alaskans for Better Elections", url: "https://alaskansforbetterelections.com", desc: "Coalition defending open primaries + RCV" },
      { label: "Alaska Division of Elections", url: "https://www.elections.alaska.gov", desc: "Official election information" },
      { label: "Register to Vote", url: "https://voterregistration.alaska.gov", desc: "Alaska online voter registration" },
      { label: "Protect Alaska's Elections", url: "https://protectalaskaselections.com", desc: "Campaign to defend current system" },
    ],
    secretaryOfState: { title: "Lt. Governor (oversees elections)", name: "Nancy Dahlstrom", url: "https://ltgov.alaska.gov" },
    stateLegUrl: "https://akleg.gov",
  },

  FL: {
    name: "Florida", abbr: "FL", federal: "closed", state: "closed",
    population: "22,244,823", congressional: 28, govParty: "R", governor: "Ron DeSantis (R)",
    regDeadline: "29 days before election", sameDay: false, onlineReg: true,
    photoId: true, idNotes: "Photo and signature ID required at polls.",
    senators: [
      { name: "Rick Scott", party: "R", since: "2019", nextElection: "2030", phone: "(202) 224-5274", website: "https://www.rickscott.senate.gov", contactUrl: "https://www.rickscott.senate.gov/contact_rick" },
      { name: "Ashley Moody", party: "R", since: "2025", nextElection: "2026 (special)", phone: "(202) 224-3041", website: "https://www.moody.senate.gov", contactUrl: "https://www.moody.senate.gov/contact" },
    ],
    representatives: [
      { name: "28 Representatives", party: "Mixed", district: "Districts 1–28", since: "", phone: "", website: "https://www.govtrack.us/congress/members/FL", contactUrl: "https://www.house.gov/representatives/find-your-representative" },
    ],
    notes: "Florida is a closed primary state — only registered party members may vote in their party's primary. With over 3.8 million registered No Party Affiliation (NPA) voters, Florida has one of the largest disenfranchised voter populations in the country. NPA voters can only vote on nonpartisan races and ballot measures in primaries.",
    keyFact: "3.8+ million Florida voters registered as No Party Affiliation are locked out of primary elections that often decide the outcome in non-competitive districts.",
    recentNews: [
      { date: "Oct 2025", headline: "Survey: 96% of NPA Voters Support Open Primaries", text: "A Florida Open Primaries / Open Primaries survey of 1,310 voters found that 96% of NPA voters and 93% of Democratic voters support opening primary elections to all registered voters regardless of party." },
      { date: "Jan 2026", headline: "Special Senate Election Highlights Closed Primary Issue", text: "Following Marco Rubio's resignation to become Secretary of State, Gov. DeSantis appointed Ashley Moody to the seat. The 2026 special election will use Florida's closed primary system, meaning NPA voters are excluded from the partisan primaries that will select major-party nominees." },
      { date: "2026", headline: "Partisan School Board Primaries Take Effect", text: "Amendment 1, approved in 2024, changed school board races to partisan elections beginning in 2026 — further expanding the scope of Florida's closed primary system." },
    ],
    advocacyLinks: [
      { label: "Florida Open Primaries", url: "https://flopenprimaries.org", desc: "Campaign to open Florida's primaries" },
      { label: "Florida Division of Elections", url: "https://dos.fl.gov/elections/", desc: "Official election information" },
      { label: "Register to Vote", url: "https://registertovoteflorida.gov", desc: "Florida online voter registration" },
      { label: "Open Primaries — Let Us Vote", url: "https://openprimaries.org/letusvote", desc: "National campaign for open primaries" },
    ],
    secretaryOfState: { title: "Secretary of State", name: "Cord Byrd", url: "https://dos.fl.gov" },
    stateLegUrl: "https://www.myfloridahouse.gov",
  },

  GA: {
    name: "Georgia", abbr: "GA", federal: "open", state: "open",
    population: "10,912,876", congressional: 14, govParty: "R", governor: "Brian Kemp (R)",
    regDeadline: "29 days before election (April 20 for 2026 primary)", sameDay: false, onlineReg: true,
    photoId: true, idNotes: "Valid photo ID required (GA driver's license, student ID from GA public college, etc.)",
    senators: [
      { name: "Jon Ossoff", party: "D", since: "2021", nextElection: "2026", phone: "(202) 224-3521", website: "https://www.ossoff.senate.gov", contactUrl: "https://www.ossoff.senate.gov/contact/" },
      { name: "Raphael Warnock", party: "D", since: "2021", nextElection: "2028", phone: "(202) 224-3643", website: "https://www.warnock.senate.gov", contactUrl: "https://www.warnock.senate.gov/contact/" },
    ],
    representatives: [
      { name: "14 Representatives", party: "8R, 6D, 1 Vacancy", district: "Districts 1–14", since: "", phone: "", website: "https://www.govtrack.us/congress/members/GA", contactUrl: "https://www.house.gov/representatives/find-your-representative" },
    ],
    notes: "Georgia has a fully open primary with no party registration — voters simply choose which party's ballot to request on Election Day. A candidate must receive a majority (50%+1) to win; if not, a runoff between the top two is held. Georgia has become one of the most competitive battleground states in the country.",
    keyFact: "Georgia does not register voters by party. On primary day, every voter chooses which party's ballot to take — no prior party affiliation required.",
    recentNews: [
      { date: "Mar 2026", headline: "2026 Primary Set for May 19", text: "Georgia's primary election is May 19, 2026, with voter registration closing April 20. The open primary will feature competitive races for Governor (open seat), U.S. Senate, and dozens of state legislative seats." },
      { date: "Jan 2026", headline: "Ossoff Senate Race as Top National Battleground", text: "Sen. Jon Ossoff (D) faces a competitive re-election in one of only two Democratic-held Senate seats in states Trump won in 2024. Republican candidates include U.S. Reps. Buddy Carter and Mike Collins, and former football coach Derek Dooley." },
      { date: "2025–2026", headline: "Record Number of Open Seats", text: "With Gov. Kemp term-limited and all four top constitutional offices open simultaneously for the first time in modern Georgia history, the 2026 cycle features an unprecedented number of competitive races." },
    ],
    advocacyLinks: [
      { label: "Georgia Secretary of State — My Voter Page", url: "https://mvp.sos.ga.gov/s/", desc: "Check registration, find polling place, view sample ballot" },
      { label: "Register to Vote in Georgia", url: "https://registertovote.sos.ga.gov", desc: "Online voter registration" },
      { label: "Georgia Secretary of State — Elections", url: "https://sos.ga.gov/elections", desc: "Official election information" },
      { label: "Election Protection — Georgia", url: "https://866ourvote.org/state/georgia/", desc: "Voter rights information and hotline" },
    ],
    secretaryOfState: { title: "Secretary of State", name: "Brad Raffensperger (R)", url: "https://sos.ga.gov" },
    stateLegUrl: "https://www.legis.ga.gov",
  },

  CA: {
    name: "California", abbr: "CA", federal: "top-two", state: "top-two",
    population: "39,029,342", congressional: 52, govParty: "D", governor: "Gavin Newsom (D)",
    regDeadline: "15 days before (conditional same-day registration available)", sameDay: true, onlineReg: true,
    photoId: false, idNotes: "No photo ID required for most voters. First-time voters who did not provide ID when registering may need to show ID.",
    senators: [
      { name: "Alex Padilla", party: "D", since: "2021", nextElection: "2028", phone: "(202) 224-3553", website: "https://www.padilla.senate.gov", contactUrl: "https://www.padilla.senate.gov/contact/" },
      { name: "Adam Schiff", party: "D", since: "2024", nextElection: "2030", phone: "(202) 224-3841", website: "https://www.schiff.senate.gov", contactUrl: "https://www.schiff.senate.gov/contact" },
    ],
    representatives: [
      { name: "52 Representatives", party: "Mixed", district: "Districts 1–52", since: "", phone: "", website: "https://www.govtrack.us/congress/members/CA", contactUrl: "https://www.house.gov/representatives/find-your-representative" },
    ],
    notes: "California uses a top-two nonpartisan primary for state and congressional races. All candidates appear on a single ballot regardless of party; the top two vote-getters advance to the general election. This can result in two candidates of the same party facing off in November. Presidential primaries still use a party-based system.",
    keyFact: "Under top-two, California regularly sees same-party general election matchups — two Democrats or two Republicans competing in November.",
    recentNews: [
      { date: "Q1 2026", headline: "Top-Two System Enters 15th Year", text: "California's top-two primary, adopted via Proposition 14 in 2010 and first used in 2012, has been in place for over a decade. Analysis continues to show increased crossover voting and more competitive general elections in some districts." },
      { date: "2025", headline: "Presidential Primary Remains Party-Based", text: "Unlike state and congressional races, California's presidential primary still operates under party rules, with each party setting its own participation policies for selecting convention delegates." },
    ],
    advocacyLinks: [
      { label: "California Secretary of State — Elections", url: "https://www.sos.ca.gov/elections", desc: "Official election info, voter lookup" },
      { label: "Register to Vote", url: "https://registertovote.ca.gov", desc: "California online voter registration" },
      { label: "Find Your Representatives", url: "https://findyourrep.legislature.ca.gov", desc: "CA state legislature rep finder" },
      { label: "Voter's Edge California", url: "https://votersedge.org/ca", desc: "Nonpartisan voter guide" },
    ],
    secretaryOfState: { title: "Secretary of State", name: "Shirley Weber (D)", url: "https://www.sos.ca.gov" },
    stateLegUrl: "https://leginfo.legislature.ca.gov",
  },

  NC: {
    name: "North Carolina", abbr: "NC", federal: "semi-closed", state: "semi-closed",
    population: "10,698,973", congressional: 14, govParty: "D", governor: "Josh Stein (D)",
    regDeadline: "25 days before election; same-day during early voting", sameDay: true, onlineReg: true,
    photoId: true, idNotes: "Photo ID required beginning 2023. Accepted forms include driver's license, passport, and student IDs from qualifying institutions.",
    senators: [
      { name: "Thom Tillis", party: "R", since: "2015", nextElection: "2026", phone: "(202) 224-6342", website: "https://www.tillis.senate.gov", contactUrl: "https://www.tillis.senate.gov/contact" },
      { name: "Ted Budd", party: "R", since: "2023", nextElection: "2028", phone: "(202) 224-3154", website: "https://www.budd.senate.gov", contactUrl: "https://www.budd.senate.gov/contact" },
    ],
    representatives: [
      { name: "14 Representatives", party: "10R, 4D", district: "Districts 1–14", since: "", phone: "", website: "https://www.govtrack.us/congress/members/NC", contactUrl: "https://www.house.gov/representatives/find-your-representative" },
    ],
    notes: "North Carolina uses a semi-closed primary: voters registered with a party must vote in that party's primary, but unaffiliated voters may choose either party's primary on Election Day. NC requires a candidate to win a majority in most primary races; if no one reaches 30%, a runoff may be held.",
    keyFact: "Unaffiliated voters are the fastest-growing registration group in North Carolina and can participate in either party's primary.",
    recentNews: [
      { date: "2025–2026", headline: "Tillis Retirement Opens Competitive Senate Race", text: "Republican Sen. Thom Tillis announced he will not seek re-election in 2026, creating one of the most competitive open-seat Senate races in the country. Multiple candidates from both parties have entered the race." },
      { date: "Q1 2026", headline: "Unaffiliated Voters Continue to Grow", text: "North Carolina's unaffiliated voter registration continues to outpace both parties. These voters can choose either party's primary under the semi-closed system, giving them significant influence." },
    ],
    advocacyLinks: [
      { label: "NC State Board of Elections", url: "https://www.ncsbe.gov", desc: "Official election information, voter lookup" },
      { label: "Register to Vote", url: "https://www.ncsbe.gov/registering/how-register", desc: "NC voter registration" },
      { label: "Find Your Representatives", url: "https://www.ncleg.gov/FindYourLegislators", desc: "NC General Assembly member finder" },
      { label: "Democracy NC", url: "https://democracync.org", desc: "Nonpartisan voter engagement" },
    ],
    secretaryOfState: { title: "State Board of Elections (Executive Director)", name: "Karen Brinson Bell", url: "https://www.ncsbe.gov" },
    stateLegUrl: "https://www.ncleg.gov",
  },

  OH: {
    name: "Ohio", abbr: "OH", federal: "semi-open", state: "semi-open",
    population: "11,785,935", congressional: 15, govParty: "R", governor: "Mike DeWine (R)",
    regDeadline: "30 days before election", sameDay: false, onlineReg: true,
    photoId: true, idNotes: "Photo ID required. Accepted forms include driver's license, state ID, military ID, or US passport.",
    senators: [
      { name: "Sherrod Brown", party: "D", since: "2007", nextElection: "N/A (lost 2024)", phone: "", website: "", contactUrl: "" },
      { name: "Bernie Moreno", party: "R", since: "2025", nextElection: "2030", phone: "(202) 224-2315", website: "https://www.moreno.senate.gov", contactUrl: "https://www.moreno.senate.gov/contact" },
    ],
    representatives: [
      { name: "15 Representatives", party: "10R, 5D", district: "Districts 1–15", since: "", phone: "", website: "https://www.govtrack.us/congress/members/OH", contactUrl: "https://www.house.gov/representatives/find-your-representative" },
    ],
    notes: "Ohio uses a semi-open primary: voters do not register by party, but when they vote in a primary they must request a specific party's ballot. That choice becomes part of their public voting record. This means their primary participation history is recorded, but they can switch parties in each election cycle.",
    keyFact: "Ohio doesn't register voters by party — but your choice of primary ballot is recorded and becomes public record.",
    recentNews: [
      { date: "Q1 2026", headline: "2026 Primary Set for May 5", text: "Ohio's semi-open primary will feature competitive races including the gubernatorial race, where Gov. DeWine is term-limited, creating an open seat." },
      { date: "2024–2025", headline: "Senate Seat Flipped in 2024", text: "Republican Bernie Moreno defeated longtime Democratic Sen. Sherrod Brown in 2024, flipping one of Democrats' most vulnerable Senate seats. Ohio continues its trend toward Republicans at the federal level." },
    ],
    advocacyLinks: [
      { label: "Ohio Secretary of State — Elections", url: "https://www.ohiosos.gov/elections-voting/", desc: "Official election info, voter lookup" },
      { label: "Register to Vote", url: "https://www.ohiosos.gov/elections-voting/register/", desc: "Ohio voter registration" },
      { label: "Find Your Ohio Legislators", url: "https://www.legislature.ohio.gov/members/find-my-legislators", desc: "State legislature member finder" },
      { label: "League of Women Voters Ohio", url: "https://www.lwvohio.org", desc: "Nonpartisan voter information" },
    ],
    secretaryOfState: { title: "Secretary of State", name: "Frank LaRose (R)", url: "https://www.ohiosos.gov" },
    stateLegUrl: "https://www.legislature.ohio.gov",
  },
};

// ─── ALL 50 STATES (basic classification) ───────────────────────────────────
const ALL_STATES = {
  AL:{n:"Alabama",t:"open"},AK:{n:"Alaska",t:"top-four"},AZ:{n:"Arizona",t:"semi-closed"},AR:{n:"Arkansas",t:"open"},
  CA:{n:"California",t:"top-two"},CO:{n:"Colorado",t:"semi-open"},CT:{n:"Connecticut",t:"closed"},DE:{n:"Delaware",t:"closed"},
  FL:{n:"Florida",t:"closed"},GA:{n:"Georgia",t:"open"},HI:{n:"Hawaii",t:"semi-open"},ID:{n:"Idaho",t:"closed"},
  IL:{n:"Illinois",t:"open"},IN:{n:"Indiana",t:"open"},IA:{n:"Iowa",t:"semi-closed"},KS:{n:"Kansas",t:"semi-closed"},
  KY:{n:"Kentucky",t:"closed"},LA:{n:"Louisiana",t:"top-two"},ME:{n:"Maine",t:"semi-closed"},MD:{n:"Maryland",t:"closed"},
  MA:{n:"Massachusetts",t:"semi-closed"},MI:{n:"Michigan",t:"open"},MN:{n:"Minnesota",t:"open"},MS:{n:"Mississippi",t:"open"},
  MO:{n:"Missouri",t:"open"},MT:{n:"Montana",t:"open"},NE:{n:"Nebraska",t:"semi-closed"},NV:{n:"Nevada",t:"closed"},
  NH:{n:"New Hampshire",t:"semi-closed"},NJ:{n:"New Jersey",t:"semi-closed"},NM:{n:"New Mexico",t:"closed"},NY:{n:"New York",t:"closed"},
  NC:{n:"North Carolina",t:"semi-closed"},ND:{n:"North Dakota",t:"open"},OH:{n:"Ohio",t:"semi-open"},OK:{n:"Oklahoma",t:"semi-closed"},
  OR:{n:"Oregon",t:"closed"},PA:{n:"Pennsylvania",t:"closed"},RI:{n:"Rhode Island",t:"semi-closed"},SC:{n:"South Carolina",t:"open"},
  SD:{n:"South Dakota",t:"semi-closed"},TN:{n:"Tennessee",t:"open"},TX:{n:"Texas",t:"open"},UT:{n:"Utah",t:"semi-open"},
  VT:{n:"Vermont",t:"open"},VA:{n:"Virginia",t:"open"},WA:{n:"Washington",t:"top-two"},WV:{n:"West Virginia",t:"semi-closed"},
  WI:{n:"Wisconsin",t:"open"},WY:{n:"Wyoming",t:"closed"},
};

// ─── SVG Paths ───────────────────────────────────────────────────────────────
const SP = {
  AL:"M628,466 L628,534 L622,540 L615,538 L609,545 L620,548 L622,558 L613,558 L613,466Z",
  AK:"M161,485 L183,485 L183,510 L199,510 L199,530 L172,530 L161,519Z",
  AZ:"M205,444 L270,444 L277,530 L208,530 L197,499Z",
  AR:"M547,468 L610,464 L613,466 L613,520 L607,524 L545,524 L543,497Z",
  CA:"M120,310 L170,320 L184,380 L202,440 L196,500 L168,500 L130,435 L108,370Z",
  CO:"M280,348 L370,348 L370,412 L280,412Z",
  CT:"M822,262 L848,254 L854,270 L838,280 L822,274Z",
  DE:"M790,338 L800,330 L806,355 L796,362Z",
  FL:"M630,558 L700,545 L730,555 L732,582 L718,620 L690,652 L670,656 L660,640 L665,610 L645,590 L630,572Z",
  GA:"M650,466 L700,458 L710,466 L712,535 L700,545 L660,548 L647,545 L643,535 L650,520Z",
  HI:"M270,570 L290,565 L298,575 L285,585 L270,578Z",
  ID:"M220,190 L260,185 L275,260 L267,310 L235,310 L218,260Z",
  IL:"M580,302 L600,298 L608,340 L612,400 L604,420 L590,432 L575,420 L570,380 L575,340Z",
  IN:"M610,310 L644,306 L648,400 L636,416 L610,416 L604,400Z",
  IA:"M500,280 L570,276 L578,300 L578,340 L510,344 L498,320Z",
  KS:"M390,388 L490,384 L492,440 L390,444Z",
  KY:"M612,400 L700,370 L714,380 L710,410 L680,420 L625,432 L608,420Z",
  LA:"M545,524 L607,524 L610,570 L600,586 L576,590 L560,576 L558,555 L540,555Z",
  ME:"M850,160 L864,152 L874,184 L870,220 L852,232 L840,210 L844,180Z",
  MD:"M738,338 L790,325 L800,330 L796,362 L780,370 L750,370 L738,356Z",
  MA:"M830,246 L862,237 L868,248 L852,254 L830,258Z",
  MI:"M600,210 L620,198 L654,208 L660,250 L650,280 L630,290 L610,285 L596,260Z",
  MN:"M480,160 L540,156 L548,220 L546,270 L500,274 L488,240 L478,200Z",
  MS:"M585,468 L628,466 L628,534 L622,540 L615,538 L609,545 L600,558 L588,560 L582,524Z",
  MO:"M510,370 L570,362 L588,370 L592,432 L575,458 L540,468 L510,462 L498,430 L510,398Z",
  MT:"M244,148 L360,142 L365,220 L255,228 L244,188Z",
  NE:"M370,310 L478,302 L492,338 L490,376 L390,380 L370,360Z",
  NV:"M170,270 L220,260 L240,370 L210,440 L170,430 L156,360Z",
  NH:"M842,180 L854,175 L852,232 L840,242 L836,220Z",
  NJ:"M790,290 L804,284 L808,322 L796,344 L784,338Z",
  NM:"M270,444 L362,440 L368,530 L277,534Z",
  NY:"M735,210 L790,200 L820,230 L830,246 L822,262 L800,270 L780,280 L740,278 L730,256Z",
  NC:"M670,410 L760,394 L780,404 L770,418 L730,435 L695,438 L668,440Z",
  ND:"M380,154 L470,150 L476,208 L382,212Z",
  OH:"M648,290 L700,280 L710,340 L700,370 L660,380 L644,370 L648,340Z",
  OK:"M370,432 L430,428 L490,424 L498,430 L498,472 L430,478 L395,480 L382,460 L370,456Z",
  OR:"M115,190 L200,178 L218,242 L200,270 L145,278 L108,250Z",
  PA:"M720,280 L790,270 L790,290 L784,338 L740,345 L720,338Z",
  RI:"M848,260 L856,256 L858,270 L850,274Z",
  SC:"M690,436 L728,426 L742,440 L730,468 L700,470 L680,456Z",
  SD:"M380,218 L470,214 L478,268 L478,302 L382,308Z",
  TN:"M590,428 L700,412 L710,420 L700,440 L660,448 L590,460Z",
  TX:"M350,480 L430,478 L498,472 L510,466 L530,490 L540,555 L530,600 L500,640 L460,660 L410,650 L370,610 L350,560Z",
  UT:"M235,310 L280,306 L290,412 L240,415 L230,370Z",
  VT:"M830,178 L842,175 L842,230 L830,238Z",
  VA:"M690,360 L770,348 L790,370 L780,395 L760,394 L710,400 L700,380 L690,380Z",
  WA:"M130,120 L215,112 L224,185 L200,192 L148,196 L120,170Z",
  WV:"M700,340 L730,338 L740,365 L720,390 L700,380 L690,360Z",
  WI:"M530,186 L580,178 L596,220 L598,270 L578,290 L544,296 L530,270 L520,230Z",
  WY:"M270,230 L362,224 L368,306 L280,312Z",
};

function getCentroid(path) {
  const nums = path.match(/\d+/g).map(Number);
  let sx=0,sy=0,c=0;
  for(let i=0;i<nums.length;i+=2){sx+=nums[i];sy+=nums[i+1];c++;}
  return [sx/c,sy/c];
}

// ─── Components ──────────────────────────────────────────────────────────────

function Badge({type,size="sm"}){
  const i=PRIMARY_TYPES[type]; if(!i) return null;
  const s=size==="sm"?{padding:"2px 8px",fontSize:"10px",borderRadius:"3px"}:{padding:"4px 12px",fontSize:"12px",borderRadius:"4px"};
  return <span style={{...s,display:"inline-block",background:i.color+"18",color:i.color,fontWeight:600,letterSpacing:"0.04em",border:`1px solid ${i.color}30`}}>{i.label}</span>;
}

function RepCard({rep}){
  const partyColor = rep.party==="D"?"#60A5FA":rep.party==="R"?"#F87171":"#9CA3AF";
  return (
    <div style={{background:"#111318",border:"1px solid #1e2128",borderRadius:8,padding:"14px 16px",marginBottom:8}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{width:6,height:6,borderRadius:"50%",background:partyColor,flexShrink:0}}/>
          <span style={{color:"#E8E8E8",fontSize:14,fontWeight:600}}>{rep.name}</span>
        </div>
        <span style={{fontSize:10,color:"#666",background:"#1a1d24",padding:"2px 6px",borderRadius:3}}>{rep.party}</span>
      </div>
      {rep.district&&<div style={{fontSize:11,color:"#666",marginBottom:4}}>{rep.district}{rep.since?` · Since ${rep.since}`:""}{rep.nextElection?` · Next election: ${rep.nextElection}`:""}</div>}
      <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
        {rep.phone&&<a href={`tel:${rep.phone}`} style={{fontSize:11,color:"#60A5FA",textDecoration:"none"}}>📞 {rep.phone}</a>}
        {rep.website&&<a href={rep.website} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:"#60A5FA",textDecoration:"none"}}>🌐 Website</a>}
        {rep.contactUrl&&<a href={rep.contactUrl} target="_blank" rel="noopener noreferrer" style={{fontSize:11,color:"#34D399",textDecoration:"none",fontWeight:600}}>✉ Contact</a>}
      </div>
    </div>
  );
}

function NewsCard({item}){
  return (
    <div style={{borderLeft:"2px solid #60A5FA",paddingLeft:14,marginBottom:16}}>
      <div style={{fontSize:10,color:"#60A5FA",fontWeight:700,letterSpacing:"0.08em",marginBottom:2}}>{item.date}</div>
      <div style={{fontSize:13,color:"#E8E8E8",fontWeight:600,marginBottom:4}}>{item.headline}</div>
      <div style={{fontSize:12,color:"#999",lineHeight:1.6}}>{item.text}</div>
    </div>
  );
}

function LinkCard({item}){
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" style={{
      display:"block",padding:"12px 16px",background:"#111318",borderRadius:8,marginBottom:8,
      textDecoration:"none",border:"1px solid #1e2128",transition:"border-color 0.2s",
    }}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{color:"#E8E8E8",fontSize:13,fontWeight:600}}>{item.label}</span>
        <span style={{color:"#60A5FA",fontSize:14}}>↗</span>
      </div>
      {item.desc&&<div style={{fontSize:11,color:"#666",marginTop:4}}>{item.desc}</div>}
    </a>
  );
}

// ─── Detail Panel ────────────────────────────────────────────────────────────
function Panel({abbr,onClose}){
  const [tab,setTab]=useState("overview");
  const s=SHOWCASE[abbr];
  if(!s) return (
    <div style={{position:"absolute",top:0,right:0,width:"min(420px,100%)",height:"100%",background:"#0c0e12",borderLeft:"1px solid #1a1d24",zIndex:20,display:"flex",flexDirection:"column",animation:"sIn .25s ease-out"}}>
      <style>{`@keyframes sIn{from{transform:translateX(30px);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
      <div style={{padding:24,borderBottom:"1px solid #1a1d24",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:10,color:"#555",letterSpacing:"0.12em",fontWeight:600}}>STATE PROFILE</div>
          <h2 style={{margin:"4px 0 0",color:"#fff",fontSize:24,fontWeight:700,fontFamily:"'DM Serif Display',serif"}}>{ALL_STATES[abbr]?.n}</h2>
        </div>
        <button onClick={onClose} style={{background:"#1a1d24",border:"1px solid #222",borderRadius:6,color:"#666",cursor:"pointer",width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>✕</button>
      </div>
      <div style={{padding:24,flex:1}}>
        <Badge type={ALL_STATES[abbr]?.t} size="md"/>
        <p style={{color:"#999",fontSize:13,lineHeight:1.7,marginTop:16}}>{PRIMARY_TYPES[ALL_STATES[abbr]?.t]?.desc}</p>
        <div style={{marginTop:24,padding:16,background:"#111318",borderRadius:8,border:"1px dashed #2a2d35"}}>
          <div style={{fontSize:11,color:"#60A5FA",fontWeight:600,marginBottom:6}}>SHOWCASE STATE COMING SOON</div>
          <p style={{color:"#666",fontSize:12,lineHeight:1.6,margin:0}}>This state has basic classification data. Full profiles with representatives, voter registration details, recent news, and advocacy links are available for the six showcase states: Alaska, California, Florida, Georgia, North Carolina, and Ohio.</p>
        </div>
      </div>
    </div>
  );

  const typeInfo=PRIMARY_TYPES[s.federal];
  const tabs=[{id:"overview",label:"Overview"},{id:"reps",label:"Representation"},{id:"news",label:"Latest News"},{id:"action",label:"Take Action"}];

  return (
    <div style={{position:"absolute",top:0,right:0,width:"min(440px,100%)",height:"100%",background:"#0c0e12",borderLeft:"1px solid #1a1d24",zIndex:20,display:"flex",flexDirection:"column",animation:"sIn .25s ease-out",overflowY:"auto"}}>
      <style>{`@keyframes sIn{from{transform:translateX(30px);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>

      {/* Header */}
      <div style={{padding:"24px 24px 16px",borderBottom:"1px solid #1a1d24",flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:9,color:"#555",letterSpacing:"0.15em",fontWeight:700}}>PRIMARY SYSTEMS ATLAS</div>
            <h2 style={{margin:"4px 0 0",color:"#fff",fontSize:28,fontWeight:700,fontFamily:"'DM Serif Display',serif"}}>{s.name}</h2>
          </div>
          <button onClick={onClose} style={{background:"#1a1d24",border:"1px solid #222",borderRadius:6,color:"#666",cursor:"pointer",width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>✕</button>
        </div>
        <div style={{display:"flex",gap:8,marginTop:10,alignItems:"center",flexWrap:"wrap"}}>
          <Badge type={s.federal} size="md"/>
          <span style={{fontSize:10,color:"#555"}}>Federal & State</span>
        </div>
        {s.keyFact&&<div style={{marginTop:12,padding:"10px 14px",background:typeInfo.color+"0D",borderLeft:`3px solid ${typeInfo.color}`,borderRadius:"0 6px 6px 0",fontSize:12,color:typeInfo.color,lineHeight:1.6,fontWeight:500}}>{s.keyFact}</div>}
      </div>

      {/* Tabs */}
      <div style={{display:"flex",borderBottom:"1px solid #1a1d24",padding:"0 16px",flexShrink:0,overflowX:"auto"}}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            padding:"10px 14px",border:"none",borderBottom:tab===t.id?`2px solid #60A5FA`:"2px solid transparent",
            background:"transparent",color:tab===t.id?"#E8E8E8":"#555",fontWeight:tab===t.id?600:400,
            fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",transition:"all .15s",whiteSpace:"nowrap",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{padding:"20px 24px",flex:1,overflowY:"auto"}}>

        {tab==="overview"&&<div>
          <div style={{background:"#111318",borderRadius:8,padding:16,marginBottom:16,border:"1px solid #1a1d24"}}>
            <div style={{fontSize:10,color:typeInfo.color,fontWeight:700,letterSpacing:"0.08em",marginBottom:6}}>HOW THIS PRIMARY WORKS</div>
            <p style={{color:"#bbb",fontSize:13,lineHeight:1.7,margin:0}}>{typeInfo.desc}</p>
          </div>
          <div style={{background:"#111318",borderRadius:8,padding:16,marginBottom:16,border:"1px solid #1a1d24"}}>
            <div style={{fontSize:10,color:"#34D399",fontWeight:700,letterSpacing:"0.08em",marginBottom:6}}>STATE-SPECIFIC DETAILS</div>
            <p style={{color:"#bbb",fontSize:13,lineHeight:1.7,margin:0}}>{s.notes}</p>
          </div>
          <div style={{fontSize:10,color:"#555",fontWeight:700,letterSpacing:"0.08em",marginBottom:10}}>VOTER REGISTRATION</div>
          {[
            ["Registration Deadline",s.regDeadline],
            ["Same-Day Registration",s.sameDay?"✅ Available":"❌ Not available"],
            ["Online Registration",s.onlineReg?"✅ Available":"❌ Not available"],
            ["Photo ID Required",s.photoId?"Yes":"No"],
            ["ID Details",s.idNotes],
            ["Population",s.population],
            ["Congressional Districts",s.congressional],
            ["Governor",s.governor],
          ].map(([l,v],i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #151820",gap:12}}>
              <span style={{color:"#666",fontSize:12,flexShrink:0}}>{l}</span>
              <span style={{color:"#ccc",fontSize:12,fontWeight:500,textAlign:"right"}}>{v}</span>
            </div>
          ))}
        </div>}

        {tab==="reps"&&<div>
          <div style={{fontSize:10,color:"#555",fontWeight:700,letterSpacing:"0.08em",marginBottom:10}}>U.S. SENATORS</div>
          {s.senators.map((r,i)=><RepCard key={i} rep={{...r,district:"U.S. Senate"}}/>)}
          <div style={{fontSize:10,color:"#555",fontWeight:700,letterSpacing:"0.08em",margin:"20px 0 10px"}}>U.S. HOUSE</div>
          {s.representatives.map((r,i)=><RepCard key={i} rep={r}/>)}
          <div style={{fontSize:10,color:"#555",fontWeight:700,letterSpacing:"0.08em",margin:"20px 0 10px"}}>STATE GOVERNMENT</div>
          <LinkCard item={{label:`${s.secretaryOfState.title}: ${s.secretaryOfState.name}`,url:s.secretaryOfState.url,desc:"Official elections oversight"}}/>
          <LinkCard item={{label:"State Legislature",url:s.stateLegUrl,desc:"Find your state legislators"}}/>
          <LinkCard item={{label:"Find Your U.S. Representative",url:"https://www.house.gov/representatives/find-your-representative",desc:"Enter your zip code to find your House member"}}/>
        </div>}

        {tab==="news"&&<div>
          <div style={{fontSize:10,color:"#555",fontWeight:700,letterSpacing:"0.08em",marginBottom:14}}>RECENT DEVELOPMENTS — LAST 90 DAYS</div>
          {s.recentNews.map((n,i)=><NewsCard key={i} item={n}/>)}
          <div style={{marginTop:16,padding:14,background:"#111318",borderRadius:8,border:"1px solid #1a1d24"}}>
            <p style={{color:"#555",fontSize:11,lineHeight:1.6,margin:0}}>In production, this section would auto-populate via the Comms Engine with curated news on primary reform legislation, court cases, ballot initiatives, and voter rights developments for this state.</p>
          </div>
        </div>}

        {tab==="action"&&<div>
          <div style={{fontSize:10,color:"#555",fontWeight:700,letterSpacing:"0.08em",marginBottom:10}}>RESOURCES & ADVOCACY</div>
          {s.advocacyLinks.map((l,i)=><LinkCard key={i} item={l}/>)}
          <div style={{marginTop:20,padding:16,background:"#111318",borderRadius:8,border:"1px dashed #60A5FA30"}}>
            <div style={{fontSize:11,color:"#60A5FA",fontWeight:700,marginBottom:6}}>📧 CONTACT YOUR REPS</div>
            <p style={{color:"#777",fontSize:12,lineHeight:1.6,margin:0}}>In production, this section would include a zip code lookup powered by the Google Civic Information API that surfaces your specific representatives with direct phone numbers, email contact forms, and pre-written advocacy scripts for primary reform.</p>
          </div>
        </div>}
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App(){
  const [sel,setSel]=useState(null);
  const [hov,setHov]=useState(null);
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");

  const counts={};
  Object.values(ALL_STATES).forEach(s=>{counts[s.t]=(counts[s.t]||0)+1;});

  const searchResults=search.length>1?Object.entries(ALL_STATES).filter(([k,v])=>v.n.toLowerCase().includes(search.toLowerCase())||k.toLowerCase().includes(search.toLowerCase())).slice(0,6):[];

  const getColor=(abbr)=>{
    const t=ALL_STATES[abbr]?.t;
    if(!t)return "#222";
    if(filter!=="all"&&t!==filter)return "#151820";
    return PRIMARY_TYPES[t]?.color||"#333";
  };

  const isShowcase=(abbr)=>!!SHOWCASE[abbr];

  return (
    <div style={{width:"100%",minHeight:"100vh",background:"#0a0b0f",fontFamily:"'DM Sans',sans-serif",color:"#E0E0E0",position:"relative",overflow:"hidden"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet"/>

      {/* Header */}
      <div style={{padding:"20px 28px 16px",borderBottom:"1px solid #151820",display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:9,color:"#60A5FA",letterSpacing:"0.2em",fontWeight:700}}>PRIMARY SYSTEMS ATLAS</div>
          <h1 style={{margin:"2px 0 0",fontSize:24,fontWeight:700,fontFamily:"'DM Serif Display',serif",color:"#fff"}}>How America Votes</h1>
          <p style={{margin:"4px 0 0",fontSize:12,color:"#444",maxWidth:480}}>
            An interactive guide to every state's primary system. Click a state to explore who can vote, how it works, and how to get involved.
            <span style={{color:"#60A5FA",marginLeft:4}}>★ Starred states</span><span style={{color:"#444"}}> have full profiles.</span>
          </p>
        </div>
        <div style={{position:"relative"}}>
          <input type="text" placeholder="Search states..." value={search} onChange={e=>setSearch(e.target.value)}
            style={{background:"#111318",border:"1px solid #1e2128",borderRadius:6,padding:"8px 14px",color:"#E0E0E0",fontSize:12,width:180,outline:"none",fontFamily:"'DM Sans',sans-serif"}}/>
          {searchResults.length>0&&<div style={{position:"absolute",top:"100%",left:0,right:0,marginTop:4,background:"#111318",border:"1px solid #1e2128",borderRadius:6,overflow:"hidden",zIndex:30}}>
            {searchResults.map(([k,v])=>(
              <div key={k} onClick={()=>{setSel(k);setSearch("");}} style={{padding:"8px 14px",cursor:"pointer",borderBottom:"1px solid #1a1d24",fontSize:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{color:"#E0E0E0"}}>{isShowcase(k)?"★ ":""}{v.n}</span>
                <Badge type={v.t}/>
              </div>
            ))}
          </div>}
        </div>
      </div>

      {/* Filters */}
      <div style={{padding:"8px 28px",display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",borderBottom:"1px solid #111318"}}>
        <button onClick={()=>setFilter("all")} style={{padding:"3px 10px",borderRadius:14,border:`1px solid ${filter==="all"?"#333":"#1a1d24"}`,background:filter==="all"?"#1a1d24":"transparent",color:filter==="all"?"#ccc":"#555",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>All ({Object.keys(ALL_STATES).length})</button>
        {Object.entries(PRIMARY_TYPES).map(([k,info])=>(
          <button key={k} onClick={()=>setFilter(filter===k?"all":k)} style={{padding:"3px 10px",borderRadius:14,border:`1px solid ${filter===k?info.color+"60":"#1a1d24"}`,background:filter===k?info.color+"15":"transparent",color:filter===k?info.color:"#555",fontSize:10,fontWeight:500,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",display:"flex",alignItems:"center",gap:4}}>
            <span style={{width:6,height:6,borderRadius:"50%",background:info.color}}/>
            {info.label} ({counts[k]||0})
          </button>
        ))}
      </div>

      {/* Map + Panel */}
      <div style={{position:"relative",display:"flex",flex:1,minHeight:"calc(100vh - 140px)"}}>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px 28px",transition:"all .3s"}}>
          <svg viewBox="90 100 810 590" style={{width:"100%",maxWidth:sel?"calc(100% - 440px)":"100%",height:"auto",maxHeight:"calc(100vh - 180px)",transition:"max-width .3s"}}>
            <defs>
              <pattern id="g" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#111318" strokeWidth="0.4"/>
              </pattern>
            </defs>
            <rect x="90" y="100" width="810" height="590" fill="url(#g)"/>

            {Object.entries(SP).map(([abbr,path])=>{
              const isFilt=filter!=="all"&&ALL_STATES[abbr]?.t!==filter;
              const isSel=sel===abbr;
              const isHov=hov===abbr;
              const sc=isShowcase(abbr);
              const [cx,cy]=getCentroid(path);
              return (
                <g key={abbr}>
                  <path d={path} fill={getColor(abbr)}
                    fillOpacity={isFilt?.1:isSel?1:isHov?.85:.55}
                    stroke={isSel?"#fff":isHov?"#fff":"#0a0b0f"}
                    strokeWidth={isSel?2.5:isHov?1.5:1}
                    style={{cursor:"pointer",transition:"all .15s"}}
                    onClick={()=>setSel(abbr===sel?null:abbr)}
                    onMouseEnter={()=>setHov(abbr)}
                    onMouseLeave={()=>setHov(null)}/>
                  {!isFilt&&<text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={sc?"9":"8"} fontWeight={sc?"700":"500"} fontFamily="DM Sans,sans-serif" style={{pointerEvents:"none",opacity:isHov||isSel?1:sc?.8:.5}}>{abbr}</text>}
                </g>
              );
            })}
          </svg>

          {/* Tooltip */}
          {hov&&!sel&&ALL_STATES[hov]&&(
            <div style={{position:"absolute",bottom:20,left:"50%",transform:"translateX(-50%)",background:"#111318",border:"1px solid #1e2128",borderRadius:8,padding:"10px 16px",display:"flex",alignItems:"center",gap:12,zIndex:10,boxShadow:"0 8px 24px rgba(0,0,0,.5)"}}>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:"#fff",fontFamily:"'DM Serif Display',serif"}}>{isShowcase(hov)?"★ ":""}{ALL_STATES[hov].n}</div>
                <div style={{fontSize:10,color:"#555",marginTop:1}}>{isShowcase(hov)?"Full profile available — click to explore":"Click for basic info"}</div>
              </div>
              <Badge type={ALL_STATES[hov].t}/>
            </div>
          )}
        </div>

        {sel&&<Panel abbr={sel} onClose={()=>setSel(null)}/>}
      </div>

      {/* Footer */}
      <div style={{padding:"10px 28px",borderTop:"1px solid #111318",display:"flex",gap:16,flexWrap:"wrap",fontSize:10,color:"#333",alignItems:"center"}}>
        {Object.entries(PRIMARY_TYPES).map(([k,info])=>(
          <span key={k} style={{display:"flex",alignItems:"center",gap:4}}>
            <span style={{width:6,height:6,borderRadius:"50%",background:info.color}}/>
            <strong style={{color:"#555"}}>{counts[k]||0}</strong> {info.label}
          </span>
        ))}
        <span style={{marginLeft:"auto",color:"#2a2d35"}}>★ = Full profile | Prototype MVP — March 2026</span>
      </div>
    </div>
  );
}
