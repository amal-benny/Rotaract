import santhoshAsset from "@/assets/santhosh.png";

export type Member = {
  id: string;
  name: string;
  photo: string;
  designation: string;
  rotaractPosition: string;
  businesses: string[];
  bio: string;
  achievements: { label: string; value: number; suffix?: string }[];
  social?: { label: string; href: string }[];
  contact?: { email?: string; phone?: string };
};

export const members: Member[] = [
  {
    id: "santhosh",
    name: "Santhosh",
    photo: santhoshAsset,
    designation: "Entrepreneur & Visionary",
    rotaractPosition: "Charter Member",
    businesses: ["Excel Cars", "Excel Tourist Home", "Excel Auto Consultant", "Excel Finance"],
    bio: "A serial entrepreneur driving four flagship enterprises across mobility, hospitality and finance — Santhosh is the quiet force behind some of the region's most trusted family businesses, and a pillar of fellowship within the Rotaract community.",
    achievements: [
      { label: "Years in Business", value: 18, suffix: "+" },
      { label: "Enterprises Led", value: 4 },
      { label: "Team Members", value: 60, suffix: "+" },
      { label: "Community Drives", value: 25, suffix: "+" },
    ],
    contact: { email: "santhosh@excelgroup.in", phone: "+91 98765 43210" },
  },
  {
    id: "arjun",
    name: "Arjun Menon",
    photo: "",
    designation: "Architect & Urbanist",
    rotaractPosition: "President",
    businesses: ["Menon & Associates", "Urban Lab Studio"],
    bio: "Leading the club with a quiet conviction that design can shape better communities.",
    achievements: [
      { label: "Projects Delivered", value: 42 },
      { label: "Civic Programs", value: 12 },
      { label: "Mentees", value: 30, suffix: "+" },
      { label: "Awards", value: 6 },
    ],
  },
  {
    id: "priya",
    name: "Priya Raghavan",
    photo: "",
    designation: "Pediatric Surgeon",
    rotaractPosition: "Vice President",
    businesses: ["City Children's Hospital"],
    bio: "Healing little lives by day, championing the club's health initiatives by evening.",
    achievements: [
      { label: "Surgeries", value: 1200, suffix: "+" },
      { label: "Free Camps", value: 38 },
      { label: "Lives Touched", value: 8000, suffix: "+" },
      { label: "Years of Service", value: 12 },
    ],
  },
  {
    id: "vikram",
    name: "Vikram Shetty",
    photo: "",
    designation: "Tech Founder",
    rotaractPosition: "Secretary",
    businesses: ["Northbeam Labs", "Shetty Ventures"],
    bio: "Builds software products that scale — and member experiences that connect.",
    achievements: [
      { label: "Products Shipped", value: 14 },
      { label: "Engineers Hired", value: 80, suffix: "+" },
      { label: "Patents", value: 3 },
      { label: "Talks Given", value: 22 },
    ],
  },
  {
    id: "anjali",
    name: "Anjali Krishnan",
    photo: "",
    designation: "Hotelier",
    rotaractPosition: "Treasurer",
    businesses: ["Krishnan Hospitality Group"],
    bio: "Brings warmth, precision and a steady financial hand to every gathering.",
    achievements: [
      { label: "Properties", value: 5 },
      { label: "Events Hosted", value: 200, suffix: "+" },
      { label: "Staff Trained", value: 120 },
      { label: "Awards", value: 4 },
    ],
  },
  {
    id: "rahul",
    name: "Rahul Nair",
    photo: "",
    designation: "Civil Contractor",
    rotaractPosition: "Sergeant-at-Arms",
    businesses: ["Nair Constructions"],
    bio: "Building the city, one foundation at a time.",
    achievements: [
      { label: "Projects", value: 65 },
      { label: "Sq.ft. Built", value: 2, suffix: "M+" },
      { label: "Jobs Created", value: 300, suffix: "+" },
      { label: "Years Active", value: 20 },
    ],
  },
  {
    id: "meera",
    name: "Meera Pillai",
    photo: "",
    designation: "Educator",
    rotaractPosition: "Director — Community Service",
    businesses: ["Sunrise Public School"],
    bio: "Champions every child's right to a good classroom.",
    achievements: [
      { label: "Students", value: 1800, suffix: "+" },
      { label: "Scholarships", value: 60 },
      { label: "Years Teaching", value: 22 },
      { label: "Schools Mentored", value: 8 },
    ],
  },
  {
    id: "kiran",
    name: "Kiran Das",
    photo: "",
    designation: "Chartered Accountant",
    rotaractPosition: "Director — Club Service",
    businesses: ["Das & Co."],
    bio: "The numbers behind every well-run committee.",
    achievements: [
      { label: "Clients Served", value: 220, suffix: "+" },
      { label: "Years of Practice", value: 16 },
      { label: "Audits", value: 400, suffix: "+" },
      { label: "Workshops", value: 18 },
    ],
  },
  {
    id: "deepa",
    name: "Deepa Iyer",
    photo: "",
    designation: "Fashion Designer",
    rotaractPosition: "Director — Professional Development",
    businesses: ["House of Deepa"],
    bio: "Stitches couture by day, mentors young creatives by night.",
    achievements: [
      { label: "Collections", value: 24 },
      { label: "Runway Shows", value: 9 },
      { label: "Artisans Employed", value: 45 },
      { label: "Awards", value: 5 },
    ],
  },
  {
    id: "george",
    name: "George Mathew",
    photo: "",
    designation: "Restaurateur",
    rotaractPosition: "Director — International Service",
    businesses: ["Mathew's Kitchen", "Coastal Grill"],
    bio: "Brings the world to the table — and the club to the world.",
    achievements: [
      { label: "Outlets", value: 6 },
      { label: "Cuisines", value: 12 },
      { label: "Plates Served", value: 500, suffix: "K+" },
      { label: "Awards", value: 7 },
    ],
  },
  {
    id: "sneha",
    name: "Sneha Varghese",
    photo: "",
    designation: "Clinical Psychologist",
    rotaractPosition: "Director — Youth Service",
    businesses: ["Calm Minds Clinic"],
    bio: "Quietly carrying the club's mental wellness mission forward.",
    achievements: [
      { label: "Sessions", value: 3500, suffix: "+" },
      { label: "Workshops", value: 40 },
      { label: "Schools Visited", value: 18 },
      { label: "Years", value: 10 },
    ],
  },
  {
    id: "joseph",
    name: "Joseph Thomas",
    photo: "",
    designation: "Logistics Entrepreneur",
    rotaractPosition: "Past President",
    businesses: ["Thomas Logistics"],
    bio: "The institutional memory of the club, and a friend to every member.",
    achievements: [
      { label: "Fleet", value: 80 },
      { label: "Routes", value: 25 },
      { label: "Years in Club", value: 14 },
      { label: "Members Mentored", value: 50, suffix: "+" },
    ],
  },
];
