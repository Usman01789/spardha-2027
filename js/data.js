/* ============================================================
   SPARDHA 2027 — Shared tournament data
   All pages read from this single source of truth.
   ============================================================ */

const SPARDHA = {
  name: "SPARDHA 2027",
  tagline: "Inter-College Sports Championship",
  organiser: "Department of Artificial Intelligence & Machine Learning",
  dates: "12 – 15 March 2027",
  venue: "University Sports Complex, Bengaluru",
  startISO: "2027-03-12T09:00:00+05:30",

  sports: [
    {
      name: "Cricket",
      slug: "cricket",
      image: "images/cricket.jpg",
      format: "11-a-side · 20 overs",
      desc: "Powerplay thrills, death-over finishes and a battle of nerves under the lights.",
      baseFee: 1500,
      perPlayer: 100,
      maxPlayers: 15,
      minPlayers: 11,
      venue: "Main Ground"
    },
    {
      name: "Football",
      slug: "football",
      image: "images/football.jpg",
      format: "7-a-side · 30 minutes",
      desc: "Fast, physical and relentless. Seven players, one trophy, zero excuses.",
      baseFee: 1200,
      perPlayer: 100,
      maxPlayers: 14,
      minPlayers: 7,
      venue: "Football Turf"
    },
    {
      name: "Basketball",
      slug: "basketball",
      image: "images/basketball.jpg",
      format: "5v5 · 4 quarters",
      desc: "High-tempo hoops with four ten-minute quarters and a shot clock that never sleeps.",
      baseFee: 1000,
      perPlayer: 100,
      maxPlayers: 12,
      minPlayers: 5,
      venue: "Indoor Arena"
    },
    {
      name: "Badminton",
      slug: "badminton",
      image: "images/badminton.jpg",
      format: "Singles & doubles",
      desc: "Lightning reflexes and pinpoint smashes across five rubbers per team tie.",
      baseFee: 600,
      perPlayer: 100,
      maxPlayers: 8,
      minPlayers: 4,
      venue: "Indoor Arena"
    },
    {
      name: "Volleyball",
      slug: "volleyball",
      image: "images/volleyball.jpg",
      format: "6v6 · best of 3",
      desc: "Big blocks, bigger spikes and rallies that decide the set in the final point.",
      baseFee: 800,
      perPlayer: 100,
      maxPlayers: 12,
      minPlayers: 6,
      venue: "Volleyball Court"
    },
    {
      name: "Athletics",
      slug: "athletics",
      image: "images/athletics.jpg",
      format: "Track & field events",
      desc: "Sprints, relays, jumps and throws — the purest test of speed and strength.",
      baseFee: 400,
      perPlayer: 100,
      maxPlayers: 10,
      minPlayers: 4,
      venue: "Athletics Track"
    }
  ],

  teams: [
    {
      id: "T01", name: "Mysore Mavericks", abbr: "MM", sport: "Cricket",
      college: "AIML Institute of Technology", captain: "Arjun Rao",
      email: "arjun.rao@aiml.edu.in", mobile: "9845012301", players: 14,
      color: "#d4ff3f", seed: 1
    },
    {
      id: "T02", name: "Coastal Titans", abbr: "CT", sport: "Cricket",
      college: "St. Joseph's College", captain: "Rohan Shetty",
      email: "rohan.shetty@sjc.edu.in", mobile: "9880123456", players: 13,
      color: "#5ec8ff", seed: 2
    },
    {
      id: "T03", name: "Royal Strikers", abbr: "RS", sport: "Cricket",
      college: "RV College of Engineering", captain: "Vikram Nair",
      email: "vikram.nair@rvce.edu.in", mobile: "9901234567", players: 12,
      color: "#ffb03a", seed: 3
    },
    {
      id: "T04", name: "United Strikers FC", abbr: "USF", sport: "Football",
      college: "Christ University", captain: "Aditya Menon",
      email: "aditya.menon@christ.edu.in", mobile: "9845098765", players: 12,
      color: "#ff5d6c", seed: 1
    },
    {
      id: "T05", name: "Deccan Dynamos", abbr: "DD", sport: "Football",
      college: "BMS College of Engineering", captain: "Sameer Khan",
      email: "sameer.khan@bmsce.edu.in", mobile: "9880456789", players: 11,
      color: "#a78bfa", seed: 2
    },
    {
      id: "T06", name: "Coastal United", abbr: "CU", sport: "Football",
      college: "Jain University", captain: "Nikhil D'Souza",
      email: "nikhil.dsouza@jain.edu.in", mobile: "9912345678", players: 10,
      color: "#34d399", seed: 3
    },
    {
      id: "T07", name: "Hoops Academy", abbr: "HA", sport: "Basketball",
      college: "Mount Carmel College", captain: "Rahul Verma",
      email: "rahul.verma@mcc.edu.in", mobile: "9845123987", players: 9,
      color: "#ff9f43", seed: 1
    },
    {
      id: "T08", name: "Slam Dunkers", abbr: "SD", sport: "Basketball",
      college: "PES University", captain: "Karan Malhotra",
      email: "karan.malhotra@pes.edu.in", mobile: "9880678912", players: 8,
      color: "#5ec8ff", seed: 2
    },
    {
      id: "T09", name: "Court Kings", abbr: "CK", sport: "Basketball",
      college: "Dayananda Sagar College", captain: "Farhan Ali",
      email: "farhan.ali@dsu.edu.in", mobile: "9901567890", players: 8,
      color: "#d4ff3f", seed: 3
    },
    {
      id: "T10", name: "Smash Kings", abbr: "SK", sport: "Badminton",
      college: "Christ University", captain: "Ananya Iyer",
      email: "ananya.iyer@christ.edu.in", mobile: "9845234567", players: 6,
      color: "#ffb03a", seed: 1
    },
    {
      id: "T11", name: "Net Ninjas", abbr: "NN", sport: "Badminton",
      college: "St. Joseph's College", captain: "Meera Pillai",
      email: "meera.pillai@sjc.edu.in", mobile: "9880789012", players: 6,
      color: "#a78bfa", seed: 2
    },
    {
      id: "T12", name: "Shuttle Storm", abbr: "SS", sport: "Badminton",
      college: "RV College of Engineering", captain: "Tanvi Desai",
      email: "tanvi.desai@rvce.edu.in", mobile: "9901890123", players: 5,
      color: "#34d399", seed: 3
    },
    {
      id: "T13", name: "Spikers United", abbr: "SU", sport: "Volleyball",
      college: "BMS College of Engineering", captain: "Harshith Gowda",
      email: "harshith.gowda@bmsce.edu.in", mobile: "9845345678", players: 10,
      color: "#ff5d6c", seed: 1
    },
    {
      id: "T14", name: "Block Party", abbr: "BP", sport: "Volleyball",
      college: "Jain University", captain: "Shreya Kamath",
      email: "shreya.kamath@jain.edu.in", mobile: "9880890123", players: 9,
      color: "#5ec8ff", seed: 2
    },
    {
      id: "T15", name: "Ace Attackers", abbr: "AA", sport: "Volleyball",
      college: "Mount Carmel College", captain: "Divya Reddy",
      email: "divya.reddy@mcc.edu.in", mobile: "9901901234", players: 9,
      color: "#ffb03a", seed: 3
    },
    {
      id: "T16", name: "Track Blazers", abbr: "TB", sport: "Athletics",
      college: "PES University", captain: "Manish Kumar",
      email: "manish.kumar@pes.edu.in", mobile: "9845456789", players: 8,
      color: "#d4ff3f", seed: 1
    },
    {
      id: "T17", name: "Sprint Society", abbr: "SPR", sport: "Athletics",
      college: "Christ University", captain: "Aishwarya Rao",
      email: "aishwarya.rao@christ.edu.in", mobile: "9880901234", players: 7,
      color: "#a78bfa", seed: 2
    },
    {
      id: "T18", name: "Field Force", abbr: "FF", sport: "Athletics",
      college: "Dayananda Sagar College", captain: "Girish Patil",
      email: "girish.patil@dsu.edu.in", mobile: "9901012345", players: 7,
      color: "#34d399", seed: 3
    }
  ],

  players: [
    { id: "P01", name: "Arjun Rao", jersey: 7, position: "Batter", team: "Mysore Mavericks", sport: "Cricket", age: 21, email: "arjun.rao@aiml.edu.in", mobile: "9845012301" },
    { id: "P02", name: "Karthik S", jersey: 18, position: "Bowler", team: "Mysore Mavericks", sport: "Cricket", age: 22, email: "karthik.s@aiml.edu.in", mobile: "9845012302" },
    { id: "P03", name: "Suresh Babu", jersey: 33, position: "All-rounder", team: "Mysore Mavericks", sport: "Cricket", age: 24, email: "suresh.babu@aiml.edu.in", mobile: "9845012303" },
    { id: "P04", name: "Rohan Shetty", jersey: 10, position: "All-rounder", team: "Coastal Titans", sport: "Cricket", age: 20, email: "rohan.shetty@sjc.edu.in", mobile: "9880123456" },
    { id: "P05", name: "Manoj Patil", jersey: 45, position: "Wicket-keeper", team: "Coastal Titans", sport: "Cricket", age: 23, email: "manoj.patil@sjc.edu.in", mobile: "9880123457" },
    { id: "P06", name: "Vikram Nair", jersey: 1, position: "Batter", team: "Royal Strikers", sport: "Cricket", age: 21, email: "vikram.nair@rvce.edu.in", mobile: "9901234567" },
    { id: "P07", name: "Sanjay Gowda", jersey: 27, position: "Bowler", team: "Royal Strikers", sport: "Cricket", age: 22, email: "sanjay.gowda@rvce.edu.in", mobile: "9901234568" },
    { id: "P08", name: "Aditya Menon", jersey: 9, position: "Forward", team: "United Strikers FC", sport: "Football", age: 20, email: "aditya.menon@christ.edu.in", mobile: "9845098765" },
    { id: "P09", name: "Noel D'Souza", jersey: 4, position: "Defender", team: "United Strikers FC", sport: "Football", age: 21, email: "noel.dsouza@christ.edu.in", mobile: "9845098766" },
    { id: "P10", name: "Sameer Khan", jersey: 10, position: "Midfielder", team: "Deccan Dynamos", sport: "Football", age: 22, email: "sameer.khan@bmsce.edu.in", mobile: "9880456789" },
    { id: "P11", name: "Nikhil D'Souza", jersey: 7, position: "Winger", team: "Coastal United", sport: "Football", age: 19, email: "nikhil.dsouza@jain.edu.in", mobile: "9912345678" },
    { id: "P12", name: "Anil Kumar", jersey: 55, position: "Goalkeeper", team: "Coastal United", sport: "Football", age: 23, email: "anil.kumar@jain.edu.in", mobile: "9912345679" },
    { id: "P13", name: "Rahul Verma", jersey: 23, position: "Point Guard", team: "Hoops Academy", sport: "Basketball", age: 21, email: "rahul.verma@mcc.edu.in", mobile: "9845123987" },
    { id: "P14", name: "Priya Nair", jersey: 16, position: "Shooting Guard", team: "Hoops Academy", sport: "Basketball", age: 20, email: "priya.nair@mcc.edu.in", mobile: "9845123988" },
    { id: "P15", name: "Karan Malhotra", jersey: 11, position: "Shooting Guard", team: "Slam Dunkers", sport: "Basketball", age: 22, email: "karan.malhotra@pes.edu.in", mobile: "9880678912" },
    { id: "P16", name: "Farhan Ali", jersey: 8, position: "Center", team: "Court Kings", sport: "Basketball", age: 20, email: "farhan.ali@dsu.edu.in", mobile: "9901567890" },
    { id: "P17", name: "Ananya Iyer", jersey: 3, position: "Singles", team: "Smash Kings", sport: "Badminton", age: 19, email: "ananya.iyer@christ.edu.in", mobile: "9845234567" },
    { id: "P18", name: "Meera Pillai", jersey: 5, position: "Doubles", team: "Net Ninjas", sport: "Badminton", age: 20, email: "meera.pillai@sjc.edu.in", mobile: "9880789012" },
    { id: "P19", name: "Tanvi Desai", jersey: 2, position: "Doubles", team: "Shuttle Storm", sport: "Badminton", age: 21, email: "tanvi.desai@rvce.edu.in", mobile: "9901890123" },
    { id: "P20", name: "Harshith Gowda", jersey: 6, position: "Setter", team: "Spikers United", sport: "Volleyball", age: 22, email: "harshith.gowda@bmsce.edu.in", mobile: "9845345678" },
    { id: "P21", name: "Shreya Kamath", jersey: 12, position: "Libero", team: "Block Party", sport: "Volleyball", age: 20, email: "shreya.kamath@jain.edu.in", mobile: "9880890123" },
    { id: "P22", name: "Divya Reddy", jersey: 4, position: "Spiker", team: "Ace Attackers", sport: "Volleyball", age: 21, email: "divya.reddy@mcc.edu.in", mobile: "9901901234" },
    { id: "P23", name: "Manish Kumar", jersey: 21, position: "Sprinter", team: "Track Blazers", sport: "Athletics", age: 20, email: "manish.kumar@pes.edu.in", mobile: "9845456789" },
    { id: "P24", name: "Aishwarya Rao", jersey: 14, position: "Hurdler", team: "Sprint Society", sport: "Athletics", age: 19, email: "aishwarya.rao@christ.edu.in", mobile: "9880901234" },
    { id: "P25", name: "Girish Patil", jersey: 9, position: "Long Jump", team: "Field Force", sport: "Athletics", age: 22, email: "girish.patil@dsu.edu.in", mobile: "9901012345" },
    { id: "P26", name: "Deepa Shetty", jersey: 6, position: "Sprinter", team: "Track Blazers", sport: "Athletics", age: 21, email: "deepa.shetty@pes.edu.in", mobile: "9845456790" }
  ],

  fixtures: [
    { id: "F01", sport: "Cricket", round: "League", teamA: "Mysore Mavericks", teamB: "Coastal Titans", date: "2027-03-12", day: "Day 1", time: "09:00", venue: "Main Ground", status: "Completed" },
    { id: "F02", sport: "Cricket", round: "League", teamA: "Royal Strikers", teamB: "Mysore Mavericks", date: "2027-03-13", day: "Day 2", time: "09:00", venue: "Main Ground", status: "Completed" },
    { id: "F03", sport: "Cricket", round: "League", teamA: "Coastal Titans", teamB: "Royal Strikers", date: "2027-03-14", day: "Day 3", time: "09:00", venue: "Main Ground", status: "Scheduled" },
    { id: "F04", sport: "Football", round: "League", teamA: "United Strikers FC", teamB: "Deccan Dynamos", date: "2027-03-12", day: "Day 1", time: "10:30", venue: "Football Turf", status: "Completed" },
    { id: "F05", sport: "Football", round: "League", teamA: "Coastal United", teamB: "Deccan Dynamos", date: "2027-03-13", day: "Day 2", time: "10:30", venue: "Football Turf", status: "Completed" },
    { id: "F06", sport: "Football", round: "League", teamA: "United Strikers FC", teamB: "Coastal United", date: "2027-03-14", day: "Day 3", time: "10:30", venue: "Football Turf", status: "Completed" },
    { id: "F07", sport: "Basketball", round: "League", teamA: "Hoops Academy", teamB: "Slam Dunkers", date: "2027-03-12", day: "Day 1", time: "12:00", venue: "Indoor Arena", status: "Completed" },
    { id: "F08", sport: "Basketball", round: "League", teamA: "Court Kings", teamB: "Slam Dunkers", date: "2027-03-13", day: "Day 2", time: "12:00", venue: "Indoor Arena", status: "Completed" },
    { id: "F09", sport: "Basketball", round: "League", teamA: "Hoops Academy", teamB: "Court Kings", date: "2027-03-14", day: "Day 3", time: "12:00", venue: "Indoor Arena", status: "Scheduled" },
    { id: "F10", sport: "Badminton", round: "League", teamA: "Smash Kings", teamB: "Net Ninjas", date: "2027-03-12", day: "Day 1", time: "14:00", venue: "Indoor Arena", status: "Completed" },
    { id: "F11", sport: "Badminton", round: "League", teamA: "Shuttle Storm", teamB: "Net Ninjas", date: "2027-03-13", day: "Day 2", time: "14:00", venue: "Indoor Arena", status: "Completed" },
    { id: "F12", sport: "Badminton", round: "League", teamA: "Smash Kings", teamB: "Shuttle Storm", date: "2027-03-14", day: "Day 3", time: "14:00", venue: "Indoor Arena", status: "Scheduled" },
    { id: "F13", sport: "Volleyball", round: "League", teamA: "Spikers United", teamB: "Block Party", date: "2027-03-12", day: "Day 1", time: "15:30", venue: "Volleyball Court", status: "Completed" },
    { id: "F14", sport: "Volleyball", round: "League", teamA: "Ace Attackers", teamB: "Block Party", date: "2027-03-13", day: "Day 2", time: "15:30", venue: "Volleyball Court", status: "Completed" },
    { id: "F15", sport: "Volleyball", round: "League", teamA: "Spikers United", teamB: "Ace Attackers", date: "2027-03-14", day: "Day 3", time: "15:30", venue: "Volleyball Court", status: "Scheduled" },
    { id: "F16", sport: "Athletics", round: "League", teamA: "Track Blazers", teamB: "Sprint Society", date: "2027-03-12", day: "Day 1", time: "16:30", venue: "Athletics Track", status: "Completed" },
    { id: "F17", sport: "Athletics", round: "League", teamA: "Field Force", teamB: "Sprint Society", date: "2027-03-13", day: "Day 2", time: "16:30", venue: "Athletics Track", status: "Completed" },
    { id: "F18", sport: "Athletics", round: "League", teamA: "Track Blazers", teamB: "Field Force", date: "2027-03-14", day: "Day 3", time: "16:30", venue: "Athletics Track", status: "Scheduled" }
  ],

  results: [
    { id: "R01", sport: "Cricket", round: "League", teamA: "Mysore Mavericks", teamB: "Coastal Titans", scoreA: 168, scoreB: 152, detail: "MM 168/6 (20 ov) · CT 152/9 (20 ov)", date: "12 Mar 2027", venue: "Main Ground" },
    { id: "R02", sport: "Cricket", round: "League", teamA: "Royal Strikers", teamB: "Mysore Mavericks", scoreA: 145, scoreB: 149, detail: "RS 145 all out · MM 149/4 (18.1 ov)", date: "13 Mar 2027", venue: "Main Ground" },
    { id: "R03", sport: "Football", round: "League", teamA: "United Strikers FC", teamB: "Deccan Dynamos", scoreA: 3, scoreB: 1, detail: "Full time · USF 3 – 1 DD", date: "12 Mar 2027", venue: "Football Turf" },
    { id: "R04", sport: "Football", round: "League", teamA: "Coastal United", teamB: "Deccan Dynamos", scoreA: 2, scoreB: 2, detail: "Full time · CU 2 – 2 DD", date: "13 Mar 2027", venue: "Football Turf" },
    { id: "R05", sport: "Football", round: "League", teamA: "United Strikers FC", teamB: "Coastal United", scoreA: 1, scoreB: 0, detail: "Full time · USF 1 – 0 CU", date: "14 Mar 2027", venue: "Football Turf" },
    { id: "R06", sport: "Basketball", round: "League", teamA: "Hoops Academy", teamB: "Slam Dunkers", scoreA: 78, scoreB: 64, detail: "Final · HA 78 – 64 SD", date: "12 Mar 2027", venue: "Indoor Arena" },
    { id: "R07", sport: "Basketball", round: "League", teamA: "Court Kings", teamB: "Slam Dunkers", scoreA: 71, scoreB: 69, detail: "Final · CK 71 – 69 SD", date: "13 Mar 2027", venue: "Indoor Arena" },
    { id: "R08", sport: "Badminton", round: "League", teamA: "Smash Kings", teamB: "Net Ninjas", scoreA: 3, scoreB: 2, detail: "Team tie · SK 3 – 2 NN", date: "12 Mar 2027", venue: "Indoor Arena" },
    { id: "R09", sport: "Badminton", round: "League", teamA: "Shuttle Storm", teamB: "Net Ninjas", scoreA: 2, scoreB: 3, detail: "Team tie · SS 2 – 3 NN", date: "13 Mar 2027", venue: "Indoor Arena" },
    { id: "R10", sport: "Volleyball", round: "League", teamA: "Spikers United", teamB: "Block Party", scoreA: 3, scoreB: 1, detail: "Sets · SU 3 – 1 BP", date: "12 Mar 2027", venue: "Volleyball Court" },
    { id: "R11", sport: "Volleyball", round: "League", teamA: "Ace Attackers", teamB: "Block Party", scoreA: 2, scoreB: 3, detail: "Sets · AA 2 – 3 BP", date: "13 Mar 2027", venue: "Volleyball Court" },
    { id: "R12", sport: "Athletics", round: "League", teamA: "Track Blazers", teamB: "Sprint Society", scoreA: 86, scoreB: 74, detail: "Meet points · TB 86 – 74 SPR", date: "12 Mar 2027", venue: "Athletics Track" },
    { id: "R13", sport: "Athletics", round: "League", teamA: "Field Force", teamB: "Sprint Society", scoreA: 68, scoreB: 71, detail: "Meet points · FF 68 – 71 SPR", date: "13 Mar 2027", venue: "Athletics Track" }
  ],

  venues: [
    { name: "Main Ground", sports: "Cricket", capacity: "5,000", surface: "Natural turf", facilities: "Pavilion, scoreboard, floodlights" },
    { name: "Football Turf", sports: "Football", capacity: "2,000", surface: "Artificial turf", facilities: "Team dugouts, changing rooms" },
    { name: "Indoor Arena", sports: "Basketball, Badminton", capacity: "1,200", surface: "Wooden court", facilities: "2 courts, AC hall, seating" },
    { name: "Volleyball Court", sports: "Volleyball", capacity: "800", surface: "Synthetic court", facilities: "2 courts, warm-up area" },
    { name: "Athletics Track", sports: "Athletics", capacity: "3,000", surface: "8-lane synthetic", facilities: "Photo finish, long jump pit" }
  ]
};

/* ---------- Shared helpers ---------- */

function getSport(name) {
  return SPARDHA.sports.find(function (s) {
    return s.name === name;
  });
}

function getTeam(name) {
  return SPARDHA.teams.find(function (t) {
    return t.name === name;
  });
}

function teamFee(team) {
  var sport = getSport(team.sport);
  if (!sport) return 0;
  return sport.baseFee + sport.perPlayer * Number(team.players);
}

function formatINR(value) {
  return "₹" + Number(value).toLocaleString("en-IN");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nextId(prefix, list) {
  var max = 0;
  list.forEach(function (item) {
    var number = parseInt(String(item.id).replace(/\D/g, ""), 10);
    if (number > max) max = number;
  });
  return prefix + String(max + 1).padStart(2, "0");
}
