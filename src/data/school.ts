export const SCHOOL = {
  name: "Saraswati Vidya Mandir Senior Secondary School",
  shortName: "Saraswati Vidya Mandir",
  subtitle: "Senior Secondary School",
  mottoDevanagari: "सा विद्या या विमुक्तये",
  mottoTranslation: "Knowledge is that which liberates",
  affiliationBody: "Central Board of Secondary Education (CBSE)",
  vidyaBharatiLabel: "Vidya Bharati Akhil Bharatiya Shiksha Sansthan",
  affiliationNo: "2130136",
  schoolCode: "60057",
  address: "D-1, Kamla Nagar, Agra - 282004",
  fullAddress: "D-1, Kamla Nagar, Agra - 282004, Uttar Pradesh",
  phone: "+91 7466995311",
  phoneHref: "tel:+917466995311",
  whatsappHref: "https://wa.me/917466995311",
  email: "svmknagra@yahoo.in",
  emailHref: "mailto:svmknagra@yahoo.in",
  loginHref: "https://avp.schoolaxis.in/login",
  websiteUrl: "https://svmkna.in/",
  logo: "/images/brand/svm-logo.png",
  heroImage: "/images/opt/hero-campus.jpg",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Saraswati%20Vidya%20Mandir%20Senior%20Secondary%20School%20D-1%20Kamla%20Nagar%20Agra%20282004&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=Saraswati+Vidya+Mandir+Senior+Secondary+School+D-1+Kamla+Nagar+Agra+282004",
} as const;

export const CREDENTIAL_STATS = [
  { label: "CBSE Affiliation", value: "2130136", isNumeric: false, sub: "Senior Secondary" },
  { label: "School Code", value: "60057", isNumeric: false, sub: "CBSE Registered" },
  { label: "Campus Area", numeric: 8541, suffix: " sq. m.", sub: "Gyan Bhawan, Kamla Nagar" },
  { label: "Dedicated Faculty", numeric: 62, suffix: "", sub: "19 PGT · 43 TGT" },
  { label: "Laboratories", numeric: 8, suffix: "", sub: "75 sq. m. · Incl. Computer" },
] as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Leadership", href: "#leadership" },
  { label: "Gallery", href: "#gallery" },
  { label: "Disclosures", href: "#disclosure" },
  { label: "Contact", href: "#contact" },
] as const;

export const PHILOSOPHY = {
  welcome: [
    "Saraswati Vidya Mandir Senior Secondary School, located at D-1, Kamla Nagar, Agra, is committed to fostering excellence, creativity, and innovation in education. Our school is more than just a place of learning—it is a vibrant community where children grow into confident, responsible citizens of tomorrow.",
    "We blend Indian culture, ethics, and values with contemporary, NEP-aligned teaching methodologies so that every student develops both strong academic foundations and the character to lead in a rapidly changing world.",
  ],
  vision: {
    statement:
      "Saraswati Vidya Mandir prepares students to understand, contribute to, and succeed in a rapidly changing society, making the world a better and more just place. We ensure that students develop both the skills a sound education provides and the competencies essential for leadership in the emerging creative economy.",
    points: [
      "Create a stimulating learning environment that encourages innovation and inquiry.",
      "Build a culture of excellence through collaboration, integrity, and leadership.",
      "Promote ethical thinking, empathy, and social responsibility.",
      "Empower students with knowledge, skills, and values for a rapidly evolving world.",
      "Blend modern technology with traditional wisdom to deliver transformative education.",
    ],
  },
  mission: {
    statement:
      "Our mission is to develop well-rounded, confident, and responsible individuals who aspire to achieve their full potential—by providing a welcoming, happy, safe, and supportive learning environment in which everyone is valued and every achievement is celebrated.",
    points: [
      "Deliver value-based education integrated with 21st-century skills.",
      "Instil curiosity, courage, and confidence in every learner.",
      "Integrate digital tools and experiential learning methods.",
      "Provide a safe and inclusive space for intellectual and emotional growth.",
      "Develop responsible citizens who contribute to nation-building and global progress.",
    ],
  },
  pedagogy: [
    {
      title: "Smart Classrooms",
      text: "Interactive whiteboards and digital content make lessons engaging, visual, and easily understood—fostering 21st-century learning skills from the start.",
    },
    {
      title: "Experienced Faculty",
      text: "62 trained educators—19 PGT and 43 TGT—use progressive, student-centric methods to ignite curiosity and encourage critical thinking.",
    },
    {
      title: "Personalised Learning Support",
      text: "Individual attention, remedial sessions, and a dedicated Counsellor & Wellness Teacher (Mr. Manoj Yadav) help every learner thrive.",
    },
    {
      title: "Technology Integration",
      text: "School-wide ERP systems, syllabus tracking tools, real-time assessment analytics, virtual reality modules, and AI-enhanced teaching methodologies.",
    },
  ],
} as const;

export const NOTICES = [
  {
    id: "admissions",
    tag: "Admissions",
    title: "Admissions Open!",
    detail: "Enrol now for the upcoming academic session (Classes LKG to XII).",
    featured: true,
    href: "#contact",
  },
  {
    id: "holiday",
    tag: "Circular",
    title: "Upcoming Holiday Announcement",
    detail: "School will remain closed on specified dates as per the academic calendar.",
    featured: false,
  },
  {
    id: "trip",
    tag: "Activity",
    title: "School Trip Registration",
    detail: "Exciting educational tour ahead for participating classes.",
    featured: false,
  },
  {
    id: "science-fair",
    tag: "Event",
    title: "Annual Science Fair",
    detail: "Showcase your innovations, working models, and research projects.",
    featured: false,
  },
  {
    id: "midterm",
    tag: "Examinations",
    title: "Mid-Term Exam Schedule",
    detail: "Check the latest exam timetable.",
    featured: false,
  },
] as const;

export const DOWNLOADS = [
  {
    title: "Admission Form",
    description: "Request the latest admission form to apply for the upcoming session.",
    format: "Office Copy",
    href: "#contact",
  },
  {
    title: "School Prospectus",
    description: "Information about our curriculum, facilities, and achievements.",
    format: "Office Copy",
    href: "#contact",
  },
  {
    title: "Fee Structure",
    description: "Annual fee structure for classes from LKG to Class XII.",
    format: "Office Copy",
    href: "#contact",
  },
  {
    title: "Academic Calendar",
    description: "Key dates, examinations, and events for the academic year.",
    format: "Office Copy",
    href: "#contact",
  },
  {
    title: "Event Brochure",
    description: "Details about our annual events and school festivals.",
    format: "Office Copy",
    href: "#contact",
  },
  {
    title: "School Handbook",
    description: "Policies, guidelines, and essential school information.",
    format: "Office Copy",
    href: "#contact",
  },
] as const;

export const FAQS = [
  {
    question: "Which board is the school affiliated with, and what are its official codes?",
    answer:
      "Saraswati Vidya Mandir Senior Secondary School is affiliated with the Central Board of Secondary Education (CBSE) under Affiliation No. 2130136 and School Code 60057.",
  },
  {
    question: "Which classes are offered at the Kamla Nagar campus?",
    answer:
      "The school covers classes from LKG to Class XII (Senior Secondary). Use the admission enquiry form or call +91 7466995311 to confirm seat availability for the class you are applying for.",
  },
  {
    question: "What laboratories, library, and academic facilities are on campus?",
    answer:
      "Spread across 8,541 sq. mtr., the campus includes 8 laboratories (75 sq. mtr. each, including Computer Labs) for Physics, Chemistry, Biology, Composite Science, Mathematics, and Languages, high-speed internet, interactive smart classrooms, a well-stocked Library & Reading Zone, indoor sports arena, playgrounds, music studio, and a Health & Wellness Centre.",
  },
  {
    question: "Is school transportation available, and how is student safety managed?",
    answer:
      "Yes. School buses are equipped with GPS tracking, seat belts, and first-aid kits, operated by trained drivers with on-board attendants. Any change to a regular pickup or drop point must be communicated a day in advance. On campus, safety measures include 24×7 CCTV coverage, guarded entry gates, visitor ID checks, scheduled mock drills, fire safety gear, lady staff support, and supervised dispersal.",
  },
  {
    question: "What faculty and student wellness support does the school provide?",
    answer:
      "As published in the school’s Mandatory Public Disclosure, there are 62 teachers in total (19 PGT and 43 TGT) with a teachers-to-section ratio of 1:3, along with a dedicated Counsellor & Wellness Teacher (Mr. Manoj Yadav), remedial sessions, and regular parent-teacher meetings.",
  },
  {
    question: "How can parents obtain the Admission Form, Prospectus, or Fee Structure?",
    answer:
      "Contact the school office directly by phone (+91 7466995311), WhatsApp, email (svmknagra@yahoo.in), or the online enquiry form below to request the latest official PDF copies of the Admission Form, Prospectus, Fee Structure, Academic Calendar, Event Brochure, or School Handbook.",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    eyebrow: "CBSE Assessment",
    title: "SAFAL Server-Based Exams",
    description: "Successfully conducted CBSE SAFAL server-based assessments for Classes 5 and 8.",
  },
  {
    eyebrow: "Civic Innovation",
    title: "Digital Student Council Elections",
    description: "Award-winning digital election system powering the school's Student Parliament.",
  },
  {
    eyebrow: "School Tech",
    title: "In-House ERP Automation",
    description: "Home-grown timetable, examination result, and fee automation software.",
  },
  {
    eyebrow: "Athletics · 2024",
    title: "Inter-School Champions",
    description:
      "Inter-School Football Tournament Champions 2024, Cricket League Champions, and state-level participation in athletics, badminton, and volleyball.",
  },
] as const;

export const FACILITY_CHAPTERS = [
  {
    id: "labs",
    num: "01",
    label: "Laboratories",
    title: "8 Hands-On Science & Specialized Labs",
    image: "/images/opt/chemistry-titration.jpg",
    imageAlt: "Senior students conducting a chemistry titration experiment at Saraswati Vidya Mandir Agra",
    description:
      "Meticulously designed laboratories (75 sq. mtr. each) bridge textbook theory with practical discovery across Physics, Chemistry, Biology, Composite Science, Mathematics, and Languages.",
    highlights: [
      "Physics experiments & apparatus",
      "Chemistry titration & activity stations",
      "Biology observation & lab sessions",
      "Composite Science Lab access",
      "Maths & Language Labs for applied learning",
      "Regular equipment checks, first aid & safety drills",
    ],
  },
  {
    id: "library",
    num: "02",
    label: "Library",
    title: "Library & Quiet Reading Zone",
    image: "/images/opt/library.jpg",
    imageAlt: "Students reading and researching inside the library at Saraswati Vidya Mandir Kamla Nagar",
    description:
      "A calm sanctuary for research, literature, and scholarly pursuits—housing age-appropriate books, periodicals, digital catalogs, and e-resources guided by dedicated staff.",
    highlights: [
      "Age-appropriate book collection",
      "Digital library catalogs & e-resources",
      "Weekly dedicated library periods",
      "Reading clubs & collaborative study spaces",
    ],
  },
  {
    id: "digital",
    num: "03",
    label: "Digital & Computing",
    title: "Smart Classrooms & Computer Lab",
    image: "/images/opt/smart-classroom.jpg",
    imageAlt: "Teacher instructing senior students on an interactive digital smart board at SVM Agra",
    description:
      "High-speed internet, interactive smart boards, modern computing devices, and connected parent tools bring real-time academic clarity to students and families.",
    highlights: [
      "Interactive digital whiteboards & A/V lessons",
      "Modern computer lab for coding & projects",
      "Parent-school app & direct teacher messaging",
      "Online homework, e-report cards & digital circulars",
      "Online fee payment & attendance alerts",
      "School-wide ERP & real-time assessment analytics",
    ],
  },
  {
    id: "sports",
    num: "04",
    label: "Sports & Yoga",
    title: "Physical Education, Courts & Martial Arts",
    image: "/images/opt/yoga-session.jpg",
    imageAlt: "Students practicing yoga together in the indoor sports hall at SVM Kamla Nagar",
    description:
      "A structured sports programme spanning football, basketball, cricket, athletics, badminton, volleyball, taekwondo, and daily yoga—built on fair play, discipline, and perseverance.",
    highlights: [
      "Indoor sports arena & extensive playgrounds",
      "Qualified coaches for every sport",
      "Inter-house & inter-school tournaments",
      "Regular yoga, fitness & martial arts sessions",
      "Annual Sports Day track & field events",
      "Upcoming lawn tennis courts",
    ],
  },
  {
    id: "music",
    num: "05",
    label: "Music & Arts",
    title: "Performing Arts, Band & Creative Expression",
    image: "/images/opt/orchestra-banner.jpg",
    imageAlt: "SVM student orchestra playing tabla, dholak, drums, and keyboard beneath the school banner",
    description:
      "From classical vocal and instrumental ensembles to stage performances, marching bands, drawing, and clay modelling, students develop artistic discipline and confidence.",
    highlights: [
      "Music studio, classical & contemporary ensembles",
      "Marching band & stage performances",
      "Dance practice & talent hunt shows",
      "Art & craft corner, drawing & clay modelling",
      "Creative workshops & poster making",
      "School exhibitions & cultural celebrations",
    ],
  },
  {
    id: "transport",
    num: "06",
    label: "Transport",
    title: "Safe, GPS-Tracked Bus Fleet",
    image: "/images/opt/transport-buses.jpg",
    imageAlt: "Fleet of yellow Saraswati Vidya Mandir school buses parked inside the Agra campus",
    description:
      "Our fleet of maintained school buses ensures safe, punctual pickup and drop-off across designated Agra localities, operated by trained drivers with on-board attendants.",
    highlights: [
      "GPS tracking & live bus monitoring",
      "Seat belts & on-board first-aid kits",
      "Trained drivers with bus attendants",
      "Daily cleaning & scheduled vehicle inspections",
      "Fixed pickup points & route optimisation",
      "Clear student code of conduct",
    ],
  },
] as const;

export const SAFETY_PILLARS = [
  "24×7 CCTV coverage across campus",
  "Guarded entry & exit gates",
  "Mandatory visitor ID checks",
  "Scheduled safety mock drills",
  "Dedicated lady staff support",
  "Fire safety equipment on site",
  "Supervised student dispersal",
  "First-aid & Health and Wellness Centre",
] as const;

export const LEADERS = [
  {
    name: "Rakesh Mangal",
    role: "President",
    image: "/images/opt/leader-rakesh-mangal.jpg",
    objectPosition: "object-[center_18%]",
  },
  {
    name: "Amit Kumar Agarwal",
    role: "Vice-President & Manager",
    image: "/images/opt/leader-amit-agarwal.jpg",
    objectPosition: "object-[center_18%]",
  },
  {
    name: "Deepak Agarwal",
    role: "Treasurer",
    image: "/images/opt/leader-deepak-agarwal.jpg",
    objectPosition: "object-[center_15%]",
  },
  {
    name: "Krishna Kant Dwivedi",
    role: "Principal",
    image: "/images/opt/leader-krishna-kant-dwivedi.jpg",
    objectPosition: "object-[center_12%]",
  },
] as const;

export const LEADERSHIP_MESSAGES = [
  {
    id: "president",
    tab: "President's Message",
    author: "Rakesh Mangal Ji",
    designation: "President / Chairman, SVM Kamla Nagar, Agra",
    paragraphs: [
      "Dear Students, Parents, and Faculty,",
      "It is my great honor to welcome you to SVM, Kamla Nagar, Agra. Our institution is built on a foundation of academic excellence, innovation, and holistic development. We aim to foster a nurturing environment where students are encouraged to dream big, think critically, and embrace learning beyond the classroom.",
      "As we continue to grow, our commitment remains unwavering—to provide quality education that equips students with the skills and values necessary to excel in an ever-changing world.",
      "Together, let’s shape a future filled with knowledge, integrity, and success.",
    ],
  },
  {
    id: "manager",
    tab: "Vice-President & Manager",
    author: "Amit Kumar Agarwal",
    designation: "Vice-President & Manager, Saraswati Vidya Mandir, Kamla Nagar, Agra",
    paragraphs: [
      "Welcome to the official website of Saraswati Vidya Mandir, Kamla Nagar, Agra.",
      "It gives me immense pleasure to connect with students, parents, and well-wishers through this platform. Our institution is committed to providing quality education that not only focuses on academic excellence but also nurtures moral values, discipline, and a strong sense of responsibility towards society.",
      "At Saraswati Vidya Mandir, we believe that education is the foundation for building a strong character and a bright future. Our aim is to create an environment where students are encouraged to think independently, develop creativity, and grow into confident and responsible citizens of the nation. Along with modern education, we place special emphasis on Indian culture, ethics, and values.",
      "Our dedicated teachers and staff work tirelessly to guide and inspire students to achieve their full potential in academics, sports, and co-curricular activities. We strive to ensure that every child receives the support and opportunities needed to develop their talents and skills.",
      "I extend my heartfelt gratitude to the parents for their trust and cooperation. Together, let us continue to shape the future of our children and contribute to building a strong and prosperous nation.",
    ],
  },
  {
    id: "principal",
    tab: "Principal's Desk",
    author: "Mr. Amit Chaturvedi",
    designation: "M.A., B.Ed. · Published Principal's Message, SVM Kamla Nagar, Agra",
    paragraphs: [
      "Welcome to Saraswati Vidya Mandir, Kamla Nagar, Agra. It is my distinct pleasure to share our journey toward creating an unparalleled educational experience. Our school stands as a beacon of academic excellence, a nurturing home for innovation, and a place where every student is encouraged to discover and hone their unique talents. I firmly believe that education is more than just imparting knowledge—it is about inspiring curiosity, fostering personal growth, and building a community where future leaders are born.",
      "Here at Saraswati Vidya Mandir, we leverage a blend of traditional values and modern teaching methodologies to spark the light of learning in every classroom. Our dedicated team of educators works passionately to ensure that our students not only excel academically but also emerge as well-rounded individuals ready to navigate an ever-changing world. Our state-of-the-art facilities, diverse extracurricular programs, and inclusive culture are all testament to our commitment to shaping minds and futures.",
      "Every day, we strive to create an environment where ideas flourish and dreams take flight. We are devoted to continuous improvement and innovation, ensuring that every aspect of our institution supports the holistic development of our students. I invite you to explore our campus, experience our vibrant community, and join us in our pursuit of excellence at Saraswati Vidya Mandir.",
    ],
  },
] as const;

export type GalleryCategory = "All" | "Campus & Labs" | "Sports & Yoga" | "Cultural & Arts" | "Student Life";

export const GALLERY_ITEMS: Array<{
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  span?: string;
}> = [
  {
    src: "/images/opt/about-campus.jpg",
    title: "Gyan Bhawan Courtyard",
    caption: "The main academic wing housing laboratories, library, and computer rooms.",
    category: "Campus & Labs",
    span: "md:col-span-2",
  },
  {
    src: "/images/opt/academics-microscope.jpg",
    title: "Practical Biology",
    caption: "Senior secondary students conducting microscopy sessions in uniform.",
    category: "Campus & Labs",
  },
  {
    src: "/images/opt/student-parliament.jpg",
    title: "Student Parliament Oath",
    caption: "Student council members taking the oath of office at SVM Kamla Nagar.",
    category: "Student Life",
  },
  {
    src: "/images/opt/science-lab.jpg",
    title: "Chemistry Laboratory",
    caption: "Equipped titration benches and supervised practical instruction.",
    category: "Campus & Labs",
  },
  {
    src: "/images/opt/taekwondo-bout.jpg",
    title: "Martial Arts & Taekwondo",
    caption: "Disciplined sparring matches in the school's indoor sports arena.",
    category: "Sports & Yoga",
  },
  {
    src: "/images/opt/marching-band.jpg",
    title: "School Marching Band",
    caption: "Students leading the ceremonial parade with drums and flags.",
    category: "Cultural & Arts",
  },
  {
    src: "/images/opt/cultural-stage.jpg",
    title: "Cultural Stage Heritage",
    caption: "Celebrating Indian traditions through student theatre and music.",
    category: "Cultural & Arts",
  },
  {
    src: "/images/opt/science-exhibition.jpg",
    title: "Science Exhibition",
    caption: "Students presenting working sustainability models to faculty mentors.",
    category: "Student Life",
  },
  {
    src: "/images/opt/computer-lab.jpg",
    title: "Computer Laboratory",
    caption: "Hands-on computing, digital literacy, and project work.",
    category: "Campus & Labs",
  },
  {
    src: "/images/opt/clay-art.jpg",
    title: "Art & Clay Craft",
    caption: "Fine arts students hand-painting clay sculptures during studio sessions.",
    category: "Cultural & Arts",
  },
  {
    src: "/images/opt/sports-taekwondo.jpg",
    title: "Combat Sports Training",
    caption: "Competitive taekwondo preparation with certified coaching.",
    category: "Sports & Yoga",
  },
];

export const MPD_ROWS = [
  { sl: "01", info: "Name of the School", value: "Saraswati Vidya Mandir Senior Secondary School" },
  { sl: "02", info: "Affiliation No.", value: "2130136" },
  { sl: "03", info: "School Code", value: "60057" },
  { sl: "04", info: "Complete Address with PIN Code", value: "D-1, Kamla Nagar, Agra - 282004" },
  { sl: "05", info: "Principal Name (MPD Record)", value: "Mr. Amit Chaturvedi" },
  { sl: "06", info: "Principal Qualification", value: "M.A., B.Ed." },
  { sl: "07", info: "School Email ID", value: "svmknagra@yahoo.in" },
  { sl: "08", info: "Contact Details", value: "+91-7466995311" },
  { sl: "09", info: "Total No. of Teachers", value: "62" },
  { sl: "10", info: "PGT (Post Graduate Teachers)", value: "19" },
  { sl: "11", info: "TGT (Trained Graduate Teachers)", value: "43" },
  { sl: "12", info: "Teachers : Section Ratio", value: "1:3" },
  { sl: "13", info: "Counsellor & Wellness Teacher", value: "Mr. Manoj Yadav" },
  { sl: "14", info: "Details of Special Educator", value: "Not listed on portal" },
  { sl: "15", info: "Total Campus Area (sq. mtr.)", value: "8,541" },
  { sl: "16", info: "Classrooms (No. & Size in sq. mtr.)", value: "Not listed on portal" },
  { sl: "17", info: "Laboratories incl. Computer Labs (No. & Size)", value: "8 & 75 sq. mtr." },
  { sl: "18", info: "Internet Facility", value: "Yes" },
  { sl: "19", info: "No. of Girls Toilets", value: "10" },
  { sl: "20", info: "No. of Boys Toilets", value: "45" },
] as const;

export const CLASS_OPTIONS = [
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI",
  "Class XII",
] as const;
