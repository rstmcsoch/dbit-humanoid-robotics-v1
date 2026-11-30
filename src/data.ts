import hero from "./assets_data/hero";
import hand from "./assets_data/hand";
import kitchen from "./assets_data/kitchen";
import warehouse from "./assets_data/warehouse";
import care from "./assets_data/care";
import lab from "./assets_data/lab";
import face from "./assets_data/face";
import actuator from "./assets_data/actuator";
import lineup from "./assets_data/lineup";
import p1 from "./assets_data/team/p1";
import p2 from "./assets_data/team/p2";
import p3 from "./assets_data/team/p3";
import p4 from "./assets_data/team/p4";
import p5 from "./assets_data/team/p5";
import p6 from "./assets_data/team/p6";

export const img = { hero, hand, kitchen, warehouse, care, lab, face, actuator, lineup };

export const navLinks = [
  { label: "Robots", href: "#robots" },
  { label: "Technology", href: "#technology" },
  { label: "The field", href: "#field" },
  { label: "Research", href: "#research" },
  { label: "Team", href: "#team" },
  { label: "DYPOL LABS", href: "#dypol" },
];

export const chores = [
  "Loading the dishwasher",
  "Folding laundry",
  "Carrying groceries upstairs",
  "Opening doors for you",
  "Handing over a glass of water",
  "Watering the plants",
  "Fetching the post",
  "Helping out of an armchair",
  "Wiping the counter",
  "Reminding about medication",
  "Tidying the hallway",
  "Restocking the pantry",
];

export const models = [
  {
    no: "01",
    name: "Origin",
    tag: "For the home",
    pos: "2% 50%",
    blurb:
      "The one we're proudest of. Light enough to be carried by two people, quiet enough to run at night, and sized to fit through a normal doorway and up a normal staircase.",
    specs: [
      ["Height", "170 cm"],
      ["Weight", "58 kg"],
      ["Carry", "20 kg"],
      ["Runtime", "5 h"],
    ],
  },
  {
    no: "02",
    name: "Forge",
    tag: "For back rooms & depots",
    pos: "50% 50%",
    blurb:
      "Broader frame, stronger legs, hot-swappable battery. Forge takes the repetitive lifting and tote handling that hurts human backs, and works alongside the people on the shift.",
    specs: [
      ["Height", "178 cm"],
      ["Weight", "74 kg"],
      ["Carry", "35 kg"],
      ["Runtime", "6 h swap"],
    ],
  },
  {
    no: "03",
    name: "Care",
    tag: "For clinics & elder care",
    pos: "98% 50%",
    blurb:
      "Softer shell, slower motion, a two-armed transfer assist. Care helps people stand, sit and walk safely, and calls a human the moment something looks wrong.",
    specs: [
      ["Height", "165 cm"],
      ["Weight", "52 kg"],
      ["Assist", "45 kg"],
      ["Runtime", "5 h"],
    ],
  },
];

export const anatomy = [
  {
    key: "Perception",
    image: face,
    pos: "60% 40%",
    title: "Eyes that read a room, not just a picture.",
    body: "Six cameras and a depth sensor sit behind the visor, with a four-microphone array for voice. Everything is fused on the robot, so a doorbell or a dropped glass is understood in under 80 milliseconds, and nothing leaves the house unless you say so.",
    figs: [["6", "cameras"], ["4", "microphones"], ["80 ms", "sense-to-act"]],
  },
  {
    key: "Dexterity",
    image: hand,
    pos: "50% 45%",
    title: "Sixteen joints per hand, and a light touch.",
    body: "Tendon-driven fingers with tactile fingertips that feel a force as small as three grams. That's the difference between holding a coffee cup and crushing it, and it's where we spend most of our research hours.",
    figs: [["16", "DoF per hand"], ["3 g", "touch threshold"], ["2 kg", "per-hand grip"]],
  },
  {
    key: "Actuation",
    image: actuator,
    pos: "50% 50%",
    title: "Joints built to be backdriven, not just driven.",
    body: "Quasi-direct-drive actuators with low gear ratios, so a joint gives way when a person pushes it. 42 joints in total, each one designed in-house, each one swappable in under ten minutes with a single tool.",
    figs: [["42", "joints"], ["10 min", "joint swap"], ["58 dB", "walking noise"]],
  },
  {
    key: "Cognition",
    image: lab,
    pos: "50% 50%",
    title: "A vision-language-action model that lives on board.",
    body: "Ask for a task in plain speech and DBIT turns it into motion. The model is trained in simulated homes and on teleoperated demonstrations by our engineers, then runs fully on the robot's own computer.",
    figs: [["On-device", "inference"], ["2,400", "sim homes"], ["30 Hz", "control loop"]],
  },
  {
    key: "Safety",
    image: care,
    pos: "70% 40%",
    title: "Soft where it touches, strict where it matters.",
    body: "Padded shell, torque-limited joints, a force budget that tightens around people, and a hardware emergency stop that doesn't depend on software. Care and Origin are designed against the same standards used for collaborative robots.",
    figs: [["80 N", "contact limit"], ["< 20 ms", "hardware stop"], ["IP54", "splash proof"]],
  },
];

export const metrics = [
  { value: 42, suffix: "", label: "Degrees of freedom", note: "whole body", pct: 0.78 },
  { value: 16, suffix: "", label: "Joints per hand", note: "tendon driven", pct: 0.62 },
  { value: 5, suffix: " h", label: "Typical runtime", note: "plus wireless dock", pct: 0.7 },
  { value: 20, suffix: " kg", label: "Carry capacity", note: "two-handed", pct: 0.55 },
  { value: 3, suffix: " g", label: "Touch threshold", note: "fingertip skin", pct: 0.9 },
];

export type FieldRow = {
  name: string;
  maker: string;
  height: number;
  weight: number;
  payload: number;
  runtime: number;
  note: string;
  us?: boolean;
};

export const field: FieldRow[] = [
  { name: "Figure 03", maker: "Figure AI", height: 168, weight: 61, payload: 20, runtime: 5, note: "Hand dexterity, wireless charging, factory-first" },
  { name: "Optimus Gen 3", maker: "Tesla", height: 173, weight: 57, payload: 20, runtime: 8, note: "Manufacturing scale, 22-DoF hands" },
  { name: "Atlas", maker: "Boston Dynamics", height: 190, weight: 90, payload: 30, runtime: 4, note: "Whole-body athleticism, 56 DoF" },
  { name: "Digit", maker: "Agility Robotics", height: 175, weight: 65, payload: 16, runtime: 4, note: "Proven in warehouse tote handling" },
  { name: "NEO", maker: "1X", height: 168, weight: 30, payload: 20, runtime: 4, note: "Soft body, built for homes" },
  { name: "Apollo", maker: "Apptronik", height: 173, weight: 73, payload: 25, runtime: 4, note: "Hot-swap battery, modular" },
  { name: "DBIT Origin", maker: "DYPOL LABS", height: 170, weight: 58, payload: 20, runtime: 5, note: "Design target: light, soft, repairable", us: true },
];

export const lessons = [
  { n: "A", t: "Hands decide usefulness", d: "Every serious program now races on finger count and touch sensing. So do we, with 16 joints per hand." },
  { n: "B", t: "Weight decides trust at home", d: "A 90 kg machine is a different promise than a 30 kg one. Origin targets the lighter end on purpose." },
  { n: "C", t: "Charging decides uptime", d: "Wireless docks and swappable packs beat bigger batteries. We're building both." },
];

export const research = [
  { t: "Tactile skin", d: "Fingertips that feel slip before it happens.", image: hand, pos: "55% 40%" },
  { t: "Whole-body control", d: "Walking, bending and carrying as one problem.", image: hero, pos: "50% 55%" },
  { t: "Language to action", d: "From 'could you set the table?' to motion.", image: face, pos: "55% 40%" },
  { t: "Compliant actuators", d: "Joints that yield to a human push.", image: actuator, pos: "50% 50%" },
  { t: "Simulated homes", d: "Thousands of kitchens before the first real one.", image: kitchen, pos: "50% 50%" },
  { t: "Safe contact", d: "How firmly is too firmly? We measure it.", image: care, pos: "60% 40%" },
];

export const scenes = [
  { time: "06:40", title: "Breakfast, tidied", body: "Origin clears last night's dishes, wipes the counter, and loads the dishwasher while the kettle boils.", image: kitchen },
  { time: "11:15", title: "A steady arm", body: "Care walks beside Margaret to the window and helps her stand from the armchair, one slow transfer at a time.", image: care },
  { time: "15:30", title: "The heavy part of the shift", body: "Forge carries totes from the dock to the pick line so nobody lifts the same 18 kg box four hundred times.", image: warehouse },
  { time: "21:00", title: "Hands that don't crush", body: "Laundry, cups, fruit, eggs. The fine work is where a humanoid either earns its place or doesn't.", image: hand },
];

export const roadmap = [
  { y: "2026", t: "Labs open", d: "Actuator, hand and controls labs begin work inside DYPOL LABS. First joint rigs on the bench." },
  { y: "2027", t: "Alpha prototypes", d: "Origin-α walks, balances and carries. Engineers teleoperate it to collect the first home demonstrations." },
  { y: "2028", t: "Pilot homes & clinics", d: "A small, supervised fleet of Origin and Care units in volunteer homes and partner care facilities." },
  { y: "2029", t: "First deliveries", d: "Limited production, serviced by DBIT technicians, with Forge arriving for partner depots." },
];

export const team = [
  { name: "Dr. Meera Iyer", role: "Head of Controls", years: "14 yrs · legged locomotion", image: p2, size: "lg" },
  { name: "Arjun Rao", role: "Principal Mechanical Engineer", years: "16 yrs · actuators", image: p1, size: "md" },
  { name: "Kenji Aoki", role: "Hand & Tactile Lead", years: "11 yrs · dexterous manipulation", image: p3, size: "md" },
  { name: "Lena Moreau", role: "Applied ML Lead", years: "9 yrs · robot learning", image: p4, size: "lg" },
  { name: "Samuel Okafor", role: "Safety & Certification", years: "18 yrs · machinery safety", image: p6, size: "md" },
  { name: "Tomás Lind", role: "Industrial Design", years: "12 yrs · consumer hardware", image: p5, size: "md" },
];

export const principles = [
  { t: "Soft by default", d: "Rounded, padded and slow near people. If a design choice makes it safer to be next to the robot, it wins over a faster demo." },
  { t: "Private on-device", d: "Cameras and microphones are processed on the robot. Nothing is uploaded without an explicit, revocable yes from you." },
  { t: "Repairable", d: "Any joint, battery or finger can be replaced by a trained technician with one tool. We publish service intervals." },
  { t: "A human can always step in", d: "Teleoperation is visible, logged and opt-in. A hardware stop works even if the software has crashed." },
];

export const faqs = [
  { q: "Is DBIT a real product I can buy today?", a: "Not yet. DBIT is in its research and prototype phase. Origin, Forge and Care are design targets we're building toward, and the roadmap above is where we expect to be. Join the waitlist and we'll write when something is real enough to show." },
  { q: "What is the relationship between DBIT and DYPOL LABS?", a: "DBIT is the humanoid robotics company of DYPOL LABS. Research, engineering, funding and facilities all come from DYPOL LABS, and every DBIT publication carries that credit." },
  { q: "Will it replace people?", a: "The work we're aiming at is the work people avoid or can't keep doing: heavy lifting, repetitive carrying, and physical help at home for someone who needs it. We design for helping a person, not standing in for one." },
  { q: "How do you handle privacy in the home?", a: "On-device processing is the default. Video and audio stay on the robot. When a human needs to help remotely, the session is visible, logged and requires your approval first." },
  { q: "How do you compare with Figure, Tesla and others?", a: "We study them closely and respect the work. Our difference is focus: lighter weight, softer contact, repairability and a home-first design rather than a factory-first one." },
  { q: "Can researchers or companies partner with DBIT?", a: "Yes. We open a small number of research collaborations each year, especially in tactile sensing, safe contact and robot learning. Use the form below and choose 'Research partner'." },
];

export const divisions = [
  { n: "DBIT", d: "Humanoid robotics", us: true },
  { n: "Materials", d: "Soft shells & skins" },
  { n: "Compute", d: "Edge AI hardware" },
  { n: "Energy", d: "Cells & charging" },
];
