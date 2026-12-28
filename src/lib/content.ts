import type { StaticImageData } from "next/image";
import foodWaste from "@/images/food-waste.jpg";
import biogas from "@/images/biogas.jpg";
import compost from "@/images/compost.jpg";
import growboxes from "@/images/growboxes.jpg";
import hydroponics from "@/images/hydroponics.jpg";
import energy from "@/images/energy.jpg";
import water from "@/images/water.jpg";
import campus from "@/images/campus.jpg";
import netZero from "@/images/net-zero.jpg";

export const milestones = [
  { title: "One school", text: "Proposed VNS pilot" },
  { title: "2030", text: "Green schools across Bengaluru" },
  { title: "2035", text: "A nationwide movement" },
  { title: "2047", text: "Three trees per citizen" },
];

export const beliefs = [
  {
    title: "Vision",
    text: "A greener, more resource-conscious India, led by young people and supported by the whole community.",
    more: [
      "2030: take the movement across Bengaluru.",
      "2035: establish Green Gang communities across India.",
      "2047: inspire every Indian to plant and nurture three trees.",
    ],
  },
  {
    title: "Mission",
    text: "Transform schools into practical learning places for circular living, growing food, saving water and making clean energy.",
    more: [
      "Children learn through participation, experimentation and measurable results.",
      "Growing food, reducing waste, recovering resources and caring for nature become part of everyday life.",
    ],
  },
  {
    title: "Objectives",
    text: "Reduce waste, recover resources, plant and nurture trees, record results and build a model others can copy.",
    more: [
      "Introduce source segregation and practical waste measurement.",
      "Convert suitable organic waste into biogas and safely recover nutrients for school gardens.",
      "Encourage children to grow their own food and understand the circular economy.",
      "Create opportunities for local farmers to share their knowledge.",
      "Explore the economic value of verified action, including resource savings and carbon credits where eligible.",
      "Build a nationwide network of young environmental leaders.",
    ],
  },
];

export const pilotSteps = [
  { title: "Measure", text: "Conduct a baseline study of school food waste and consumption patterns." },
  { title: "Reduce and segregate", text: "Encourage students to take only what they need and collect unavoidable food waste separately." },
  { title: "Recover", text: "Explore professionally operated biogas systems to support school kitchens, cookery clubs and common-area lighting where feasible." },
  { title: "Regenerate", text: "Convert safely treated organic residues into mature compost for school gardens." },
  { title: "Grow", text: "Engage children in hands-on cultivation, harvesting and learning about their food." },
  { title: "Replicate", text: "Document the results, develop an implementation guide, and help other schools establish their own Green Gangs." },
  { title: "Plant and nurture", text: "Plant fruit-bearing trees across the campus: a living food forest children can nurture, observe and harvest for years to come." },
];

export type Feature = {
  title: string;
  short: string;
  text: string;
  learn: string;
  first: string;
  image: StaticImageData;
  alt: string;
  focus?: string;
};

export const features: Feature[] = [
  {
    title: "Measure and reduce food waste", short: "Food waste", image: foodWaste, focus: "50% 30%",
    alt: "Students weighing leftover food in the school canteen",
    text: "Weigh lunchbox leftovers and kitchen waste, prevent avoidable waste and segregate organics at source.",
    learn: "Weighing, recording and comparing real data, and seeing how small choices at lunch add up.",
    first: "A weighing scale, labelled bins and a daily record sheet.",
  },
  {
    title: "Biogas and energy recovery", short: "Biogas and energy", image: biogas, focus: "50% 45%",
    alt: "A technician explaining a biogas unit to students",
    text: "Explore a professionally operated biogas plant for school kitchens and cookery clubs, plus common-area lighting where gas output permits.",
    learn: "How organic waste breaks down without air, and how the gas it gives off can be put to use.",
    first: "A waste baseline, a site and safety assessment, and trained operators. Students observe; they do not run the plant.",
  },
  {
    title: "Compost and soil health", short: "Compost and soil", image: compost, focus: "50% 30%",
    alt: "Two students holding mature compost above a compost bay",
    text: "Safely treat organic residue and return suitable mature compost to the school gardens.",
    learn: "What living soil is made of, and why it feeds plants better than bare earth.",
    first: "A shaded compost area, gloves, and an adult who checks when compost is mature enough to use.",
  },
  {
    title: "Solar GrowBoxes", short: "Solar GrowBoxes", image: growboxes, focus: "50% 60%",
    alt: "Two students beside a glass-fronted solar GrowBox full of greens",
    text: "Use suitable compound-wall edges, courtyard corners and pathways without obstructing playgrounds or access.",
    learn: "How light, water and temperature change the way a plant grows.",
    first: "A site survey that keeps play areas, exits and emergency routes clear.",
  },
  {
    title: "Hydroponic balconies", short: "Hydroponic balconies", image: hydroponics, focus: "50% 40%",
    alt: "A student checking lettuce in a trough along a sunny school corridor",
    text: "Grow fresh greens in recirculating water along suitable sunny balconies and corridors while maintaining safe access.",
    learn: "How plants take up nutrients, and how recirculating water lets a garden use it again and again.",
    first: "A check on sunlight, railing strength and corridor width.",
  },
  {
    title: "Renewable energy", short: "Renewable energy", image: energy, focus: "50% 60%",
    alt: "Solar panels and small wind turbines on a school roof among trees",
    text: "Assess rooftop solar and small wind turbines to reduce reliance on fossil energy.",
    learn: "Reading a meter, comparing units used with units generated, and spotting waste.",
    first: "A year of electricity bills and a professional roof and wind assessment.",
  },
  {
    title: "Water circularity", short: "Water circularity", image: water, focus: "50% 35%",
    alt: "A student watering plants beside a rainwater tank",
    text: "Harvest rainwater, treat wastewater through an appropriate sewage treatment plant (STP) and reuse suitably treated water for landscaping.",
    learn: "Where school water comes from, where it goes, and how much one roof can collect.",
    first: "A water audit. Treated water is tested, and kept away from food crops unless it is proven safe.",
  },
  {
    title: "Greener campuses", short: "Greener campuses", image: campus, focus: "50% 55%",
    alt: "Four students reading together under a mango tree",
    text: "Plant fruit-bearing and suitable timber trees, care for each tree and preserve space for children to play.",
    learn: "Naming trees, tracking their growth and noticing the birds and insects they bring.",
    first: "A planting map showing which species suits which spot, and who looks after it.",
  },
  {
    title: "Zero discharge and net zero", short: "Zero discharge and net zero", image: netZero, focus: "50% 45%",
    alt: "Aerial view of a school campus with solar roofs, gardens and trees",
    text: "Develop a responsible solid-waste recovery plan, measure energy, water and emissions, and verify progress towards the target.",
    learn: "How every other project on this page adds up to one honest number.",
    first: "Baselines for waste, water and energy. Without them, nobody can claim progress.",
  },
];

export const campusIdeas = [
  "Solar-powered GrowBoxes along compound walls and playground boundaries.",
  "Hydroponic troughs along sunny corridors and balconies, without obstructing movement.",
  "Vertical gardens in unused corners and suitable classroom balconies.",
  "Fruit-bearing trees in open spaces and timber trees along the perimeter.",
  "School food waste converted into biogas and compost to nourish the gardens.",
  "Students growing, harvesting and monitoring their own food.",
];

export const plan = [
  { title: "Organise", text: "Set up a student-led group with school approval, teacher guidance and support staff." },
  { title: "Measure", text: "Set baselines for food waste, water, energy and campus greenery." },
  { title: "Demonstrate", text: "Put safe, workable steps in place, assign duties and track results." },
  { title: "Replicate", text: "Share a practical guide. Bengaluru by 2030, India by 2035." },
];

export const metrics = [
  { title: "Food waste reduced and diverted", short: "Food waste reduced", how: "Weigh lunch and kitchen waste, then record where it goes", often: "Every school day" },
  { title: "Energy generated and used", short: "Energy generated", how: "Read electricity, solar and gas meters", often: "Every week" },
  { title: "Water saved and safely reused", short: "Water saved", how: "Read water meters and tank levels; test treated water", often: "Every week" },
  { title: "Food grown and harvested", short: "Food grown", how: "Weigh each harvest and note the crop and the bed", often: "Every harvest" },
  { title: "Trees planted and surviving", short: "Trees surviving", how: "Tag each tree, photograph it and check its health", often: "Every term" },
  { title: "Students and staff taking part", short: "People taking part", how: "Count who joins each activity, without publishing names", often: "Every activity" },
  { title: "Residual waste sent for recovery", short: "Waste recovered", how: "Weigh sorted dry waste handed to authorised recyclers", often: "Every collection" },
  { title: "Carbon footprint tracked", short: "Carbon tracked", how: "Combine energy, waste and travel records in one estimate", often: "Every year" },
];

export const films = [
  { file: "green-revolution", title: "Another Green Revolution", length: "0:51" },
  { file: "food-waste", title: "From lunchbox to soil", length: "0:32" },
  { file: "growboxes", title: "GrowBoxes on campus", length: "0:27" },
  { file: "hydroponics", title: "Growing without soil", length: "0:23" },
  { file: "water", title: "Closing the water loop", length: "0:23" },
  { file: "three-trees", title: "Three trees for every Indian", length: "0:37" },
];

export const roles = [
  { title: "Students", text: "Lead the way. Weigh the waste, plant the beds, keep the records and tell the story." },
  { title: "Teachers", text: "Turn the garden into a classroom. Link each activity to science, maths, geography and language." },
  { title: "Parents", text: "Carry the habit home. Pack what will be eaten, sort waste and lend a hand on planting days." },
  { title: "Support staff", text: "Share what you know about the kitchen, the water and the grounds. No plan works without you." },
  { title: "Farmers", text: "Teach what books cannot: reading the soil, saving seed and knowing when to harvest." },
  { title: "Schools", text: "Offer a corner, a wall or a roof. Start with one project and grow from there." },
];

export const principles = [
  { title: "Begin with yourself", text: "A movement is made of habits. Finishing your plate, closing a tap and watering a sapling all count." },
  { title: "Learn by doing", text: "Children remember the tomato they grew. Hands go in the soil first, and the textbook explains why it worked." },
  { title: "Measure before you promise", text: "We record where a school stands before setting a target, so any progress we report is real." },
  { title: "Everyone belongs", text: "Students, teachers, parents, support staff and farmers work side by side, whatever their background." },
];

export const loop = [
  { title: "Lunch", text: "Students take what they will eat. Leftovers are sorted and weighed." },
  { title: "Recover", text: "Suitable organic waste goes to a professionally run biogas unit or a compost bay." },
  { title: "Regenerate", text: "Safely treated, mature compost goes back into the soil." },
  { title: "Grow", text: "Garden beds, GrowBoxes and balconies turn it into fresh food." },
  { title: "Harvest", text: "Students pick, weigh and share the crop, and the loop starts again." },
];

export const schoolDay = [
  { time: "Before class", text: "The day’s garden team waters the beds and notes anything that has changed overnight." },
  { time: "In class", text: "Yesterday’s waste figures become a maths problem. A wilting leaf becomes a biology lesson." },
  { time: "At lunch", text: "Leftovers are sorted into the right bins and weighed. The number goes on the board for all to see." },
  { time: "In the afternoon", text: "Club time: planting, harvesting, labelling trees or cooking with something grown on campus." },
  { time: "Before home time", text: "Taps, lights and fans are checked. One student writes the day’s entry in the green log." },
];

export const safety = [
  "Trained adults run all biogas, electrical and water-treatment equipment.",
  "Corridors, exits and emergency routes stay clear.",
  "Playgrounds stay playgrounds. Food grows along the edges.",
  "Gloves, handwashing and supervision come with every soil and waste activity.",
];

export const horizons = [
  { year: "Today", title: "Prove it in one school", text: "Seek approval for the VNS pilot, record the baselines and start with projects that are safe and affordable." },
  { year: "2030", title: "Share it across Bengaluru", text: "Turn the pilot’s lessons into a practical guide, and support other schools as they set up their own Green Gangs." },
  { year: "2035", title: "Take it across India", text: "Connect Green Gang communities so a school in one state can learn from a school in another." },
  { year: "2047", title: "Three trees for every Indian", text: "Inspire every citizen to plant three trees, and to care for them until they can stand on their own." },
];

export const treeCare = [
  { title: "Choose well", text: "Pick a species that suits the soil, the space and the climate. Native and fruit-bearing trees come first." },
  { title: "Plant properly", text: "Dig wide, loosen the roots, add mature compost and support the trunk with a stake." },
  { title: "Water and mulch", text: "Water deeply while roots settle, and cover the soil with dry leaves to keep it cool." },
  { title: "Protect", text: "Guard young trees from grazing, trampling and strong wind, and loosen the ties as the trunk grows." },
  { title: "Check and record", text: "Give each tree a tag and a caretaker. Record its health every term, and replace any that are lost." },
];

export const nextSteps = [
  { title: "We receive your registration", text: "Your answers reach the Green Gang team by email." },
  { title: "We get in touch", text: "The team replies to the adult contact email you gave, never directly to a child." },
  { title: "You choose a first action", text: "Weigh a week of food waste, plant a seed or adopt a tree. Start wherever you are." },
];

export const faqs = [
  { q: "Who can join?", a: "Anyone who wants to help: students, teachers, parents, school support staff, farmers and neighbours. If you are under 18, a parent or guardian needs to fill in the form for you." },
  { q: "Do I need gardening experience?", a: "No. Curiosity is enough. You can begin with something as simple as weighing your food waste or looking after one plant." },
  { q: "My school is not part of the pilot. Can I still take part?", a: "Yes. You can start at home or with friends. Mention your school when you register, so we know where interest is growing." },
  { q: "Has the pilot at Vidyaniketan School been approved?", a: "Not yet. It is a proposal, and depends on approval by the school authorities and Mrs. Hansa Vithani’s agreement to mentor it." },
  { q: "Are the pictures on this website real?", a: "Apart from the portrait of AB, our Youth Ambassador, which also appears in one film, they are illustrations made with AI. They show what a Green School could look like, not existing installations or real students." },
  { q: "What happens to my details?", a: "Your answers are emailed to the Green Gang team at ab@vanaprastha.life for registration and follow-up. This website does not store them. You can ask for them to be deleted at any time; our privacy page explains how." },
];
