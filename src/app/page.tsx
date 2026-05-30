"use client";

import { type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  {
    label: "About",
    href: "/",
    submenu: ["Our School", "CBSE Houses"],
  },
  { label: "Curriculum", href: "/" },
  { label: "Life With Us", href: "/" },
  { label: "Admissions", href: "/" },
  { label: "Resources", href: "/" },
  { label: "Careers", href: "/" },
  { label: "Contact", href: "/" },
];

const announcementMessage =
  "Please be informed that all payment services will be temporarily blocked from Sunday (29-01-2026) to Monday (30-01-2026) due to scheduled maintenance and system upgrade activities. During this period, users may not be able to make online payments or access payment-related services.";

const isUnderMaintenance = false;

const getSubmenuHref = (label: string) =>
  label === "CBSE Houses" ? "/aboutus/cbse-houses" : "/";

const legacyStats = [
  {
    value: "950+",
    label: "Schools",
    description: ["Academic Excellence", "Across India"],
    icon: "school",
  },
  {
    value: "950000+",
    label: "Students",
    description: ["Shaping Future", "Achievers"],
    icon: "students",
  },
  {
    value: "55,000+",
    label: "Staffs",
    description: ["Experienced Teaching &", "Support Team"],
    icon: "staff",
  },
  {
    value: "41+",
    label: "Years",
    description: ["Trusted Educational", "Legacy"],
    icon: "shield",
  },
];

const legacyStatCardStyles = [
  {
    accent: "#133f8f",
    soft: "rgba(19,63,143,0.08)",
    border: "rgba(19,63,143,0.18)",
    iconStart: "#224fc5",
    iconEnd: "#0d3b91",
    glow: "rgba(19,63,143,0.24)",
  },
  {
    accent: "#31723e",
    soft: "rgba(49,114,62,0.08)",
    border: "rgba(49,114,62,0.18)",
    iconStart: "#5b9859",
    iconEnd: "#2f6f3a",
    glow: "rgba(49,114,62,0.22)",
  },
  {
    accent: "#d3542c",
    soft: "rgba(211,84,44,0.08)",
    border: "rgba(211,84,44,0.2)",
    iconStart: "#ef7b34",
    iconEnd: "#cc421e",
    glow: "rgba(211,84,44,0.22)",
  },
  {
    accent: "#e6a21a",
    soft: "rgba(230,162,26,0.09)",
    border: "rgba(230,162,26,0.24)",
    iconStart: "#ffbd28",
    iconEnd: "#e09705",
    glow: "rgba(230,162,26,0.24)",
  },
];

const legacyStatTargets = legacyStats.map((stat) =>
  Number.parseInt(stat.value.replace(/\D/g, ""), 10),
);

const LegacyStatIcon = ({ icon }: { icon: string }) => {
  const common = {
    "aria-hidden": true,
    viewBox: "0 0 48 48",
    fill: "none",
    className: "h-8 w-8 text-white sm:h-9 sm:w-9",
  };

  if (icon === "students") {
    return (
      <svg {...common}>
        <circle cx="24" cy="15" r="5.2" fill="currentColor" />
        <circle cx="13.5" cy="18" r="4.2" fill="currentColor" opacity="0.9" />
        <circle cx="34.5" cy="18" r="4.2" fill="currentColor" opacity="0.9" />
        <path
          d="M14 35v-5.4c0-5.2 4.1-9.4 10-9.4s10 4.2 10 9.4V35"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M6.5 34v-4.2c0-4 2.8-7.2 7.3-7.2M41.5 34v-4.2c0-4-2.8-7.2-7.3-7.2"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    );
  }

  if (icon === "staff") {
    return (
      <svg {...common}>
        <circle cx="24" cy="14" r="6.2" fill="currentColor" />
        <path
          d="M14 33c0-5.5 4-10 10-10s10 4.5 10 10"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M11 34.5h26M9 39h30"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === "shield") {
    return (
      <svg {...common}>
        <path
          d="M24 6.5c5.2 4 10.5 5.4 16.5 5.6v10.7c0 9.3-6.5 15.1-16.5 19.5C14 37.9 7.5 32.1 7.5 22.8V12.1C13.5 11.9 18.8 10.5 24 6.5Z"
          fill="currentColor"
        />
        <path
          d="m24 16.2 2.1 4.2 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7 2.1-4.2Z"
          fill="#E6A21A"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        d="M9 39h30M13 39V19.5l11-7.8 11 7.8V39"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 39v-9h10v9M18 24h4M26 24h4M11 18.5 24 9l13 9.5M24 9V5.5h7"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 17.5v5M21.5 20h5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
};

const aboutExperiencePillars = [
  {
    label: "Collaborations",
    title: "Multicultural Campus",
    description:
      "A vibrant learning environment shaped by diverse peers, shared ambition, and a global outlook on education.",
    image: "/hero-banners/home/3.jpeg",
  },
  {
    label: "Degree Opportunities",
    title: "Dual-Degree Opportunities",
    description:
      "Pursue articulation programs, participate in study tours, and engage in cultural exchange pathways built around future-ready learning.",
    image: "/imageSection/10.jpeg",
  },
  {
    label: "Language and Culture",
    title: "Language and Culture Immersion",
    description:
      "Build confidence through global communication, intercultural exposure, and programs that broaden both perspective and expression.",
    image: "/hero-banners/home/5.jpeg",
  },
  {
    label: "International Research Projects",
    title: "Research with Global Relevance",
    description:
      "Work on collaborative projects, inquiry-driven learning, and structured academic exploration that connect classroom learning to real-world problems.",
    image: "/hero-banners/home/1.jpeg",
  },
  {
    label: "Global Faculty",
    title: "Mentorship from Global Faculty",
    description:
      "Learn with expert mentors and visiting educators who bring diverse experience, academic rigor, and international perspective.",
    image: "/hero-banners/home/4.jpeg",
  },
  {
    label: "Career Pathways",
    title: "Career Pathways with Purpose",
    description:
      "Move from aspiration to direction with exposure to future careers, skill-building opportunities, and guided long-term planning.",
    image: "/imageSection/5.jpg",
  },
];

const studentStories = [
  {
    name: "Shardul J.",
    role: "Competitive Scholar",
    thumb: "/imageSection/1.webp",
    image: "/imageSection/10.jpeg",
    quoteTitle: "Focused Learner to Confident Achiever",
    quote:
      "The academic discipline and supportive mentors at Sri Chaitanya helped me stay consistent, improve my performance, and build confidence for bigger goals.",
  },
  {
    name: "Anand B.",
    role: "Future Engineer",
    thumb: "/imageSection/2.jfif",
    image: "/imageSection/11.jpeg",
    quoteTitle: "Aspiring Engineer with a Strong Foundation",
    quote:
      "I gained clarity, routine, and the kind of academic preparation that helped me take on competitive exams with a stronger mindset.",
  },
  {
    name: "games",
    role: "Chess Compidition",
    thumb: "/imageSection/3.avif",
    image: "/imageSection/12.jfif",
    quoteTitle: "From an Aspiring Athlete to an International Cricketer",
    quote:
      "Lots of credit for my success in cricket goes to the school environment that helped me pursue my sports career alongside my academics.",
  },
  {
    name: "Vandana C.",
    role: "Global Research Student",
    thumb: "/imageSection/4.avif",
    image: "/imageSection/9.webp",
    quoteTitle: "From Curiosity to Global Exposure",
    quote:
      "The culture of mentorship, teamwork, and disciplined learning encouraged me to aim higher and explore new academic pathways with confidence.",
  },
];

const campusGalleryItems = [
  {
    title: "Baby League",
    image: "/blog/1.jpeg",
    category: "Academics",
    icon: "users",
    span: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Academic Expo",
    image: "/blog/2.png",
    category: "Academics",
    icon: "flask",
    span: "lg:col-span-1 lg:row-span-2",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Cultural Showcase",
    image: "/blog/3.jpg",
    category: "Arts & Culture",
    icon: "palette",
    span: "lg:col-span-2 lg:row-span-3",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Creative Learning",
    image: "/blog/4.jpg",
    category: "Academics",
    icon: "book",
    span: "lg:col-span-1 lg:row-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Sports Spirit",
    image: "/blog/5.webp",
    category: "Sports",
    icon: "ball",
    span: "lg:col-span-2 lg:row-span-1",
    aspect: "aspect-[16/7]",
  },
  {
    title: "Annual Day Celebrations",
    image: "/blog/6.avif",
    category: "Events",
    icon: "calendar",
    span: "lg:col-span-1 lg:row-span-1",
    aspect: "aspect-[4/3]",
  },
];

const branchLocations = [
  {
    name: "Sri Chaitanya Techno School - Ameerpet",
    address:
      "Near Metro Station, Ameerpet Main Road, Hyderabad, Telangana 500016, India",
    top: "30%",
    left: "36%",
  },
  {
    name: "Sri Chaitanya Olympiad School - Kukatpally",
    address:
      "KPHB Colony, Kukatpally, Hyderabad, Telangana 500072, India",
    top: "22%",
    left: "28%",
  },
  {
    name: "Sri Chaitanya School - Dilsukhnagar",
    address:
      "Dilsukhnagar Cross Road, Hyderabad, Telangana 500060, India",
    top: "66%",
    left: "59%",
  },
  {
    name: "Sri Chaitanya School - Miyapur",
    address: "Miyapur Main Road, Hyderabad, Telangana 500049, India",
    top: "26%",
    left: "22%",
  },
  {
    name: "Sri Chaitanya School - Vanasthalipuram",
    address:
      "Vanasthalipuram Ring Road, Hyderabad, Telangana 500070, India",
    top: "78%",
    left: "67%",
  },
  {
    name: "Sri Chaitanya School - Secunderabad",
    address:
      "Sardar Patel Road, Secunderabad, Telangana 500003, India",
    top: "16%",
    left: "48%",
  },
];

const featuredCities = [
  { name: "Delhi", image: "/admission-cities/delhi-city.webp" },
  { name: "Gurugram", image: "/admission-cities/gurugram-city.webp" },
  { name: "Hyderabad", image: "/admission-cities/hyderabad-city.webp" },
  { name: "Indore", image: "/admission-cities/indore-city.webp" },
  { name: "Jabalpur", image: "/admission-cities/jabalpur-city.webp" },
  { name: "Jaipur", image: "/admission-cities/jaipur-city.webp" },
  { name: "Jodhpur", image: "/admission-cities/jodhpur-city.webp" },
  { name: "Mumbai", image: "/admission-cities/mumbai-city.webp" },
  { name: "Pune", image: "/admission-cities/pune-city.webp" },
  { name: "Chennai", image: "/admission-cities/chennai-city.webp" },
  { name: "Kolkata", image: "/admission-cities/kolkata-city.webp" },
  { name: "Bhopal", image: "/admission-cities/bhopal-city.webp" },
  { name: "Nagpur", image: "/admission-cities/nagpur-city.webp" },
  { name: "Rohtak", image: "/admission-cities/rohtak-city.webp" },
  { name: "Sonipat", image: "/admission-cities/sonipat-city.webp" },
  { name: "Tumkur", image: "/admission-cities/tumkur-city.webp" },
  { name: "Ahmednagar", image: "/admission-cities/ahmednagar-city.webp" },
  { name: "Aurangabad", image: "/admission-cities/aurangabad-city.webp" },
];

const admissionBranchesByCity: Record<string, string[]> = {
  Delhi: ["Delhi NCR Branch", "Rohini Branch", "Dwarka Branch"],
  Gurugram: ["Sector 14 Branch", "DLF Phase Branch", "Sohna Road Branch"],
  Hyderabad: ["Madhapur Branch", "Ameerpet Branch", "Kukatpally Branch"],
  Indore: ["Vijay Nagar Branch", "Palasia Branch", "Bhawarkuan Branch"],
  Jabalpur: ["Napier Town Branch", "Madan Mahal Branch", "Adhartal Branch"],
  Jaipur: ["Malviya Nagar Branch", "Vaishali Nagar Branch", "Mansarovar Branch"],
  Jodhpur: ["Ratanada Branch", "Paota Branch", "Shastri Nagar Branch"],
  Mumbai: ["Andheri Branch", "Powai Branch", "Thane Branch"],
  Pune: ["Kothrud Branch", "Wakad Branch", "Hadapsar Branch"],
  Chennai: ["Anna Nagar Branch", "Velachery Branch", "OMR Branch"],
  Kolkata: ["Salt Lake Branch", "New Town Branch", "Behala Branch"],
  Bhopal: ["MP Nagar Branch", "Arera Colony Branch", "Kolar Road Branch"],
  Nagpur: ["Dharampeth Branch", "Manish Nagar Branch", "Wardha Road Branch"],
  Rohtak: ["Model Town Branch", "Sector 14 Branch", "Delhi Road Branch"],
  Sonipat: ["Sector 15 Branch", "Murthal Road Branch", "Civil Lines Branch"],
  Tumkur: ["Ashok Nagar Branch", "Sira Gate Branch", "Gubbi Branch"],
  Ahmednagar: ["Savedi Branch", "Pipeline Road Branch", "MIDC Branch"],
  Aurangabad: ["Cidco Branch", "Jalna Road Branch", "Beed Bypass Branch"],
};

const academicYearOptions = [
  "2025-26",
  "2026-27",
  "2027-28",
];

const admissionsBannerSlides = [
  { type: "image", src: "/hero-banners/home/1.jpeg", width: 1920, height: 500 },
  { type: "image", src: "/hero-banners/home/2.jpeg", width: 1920, height: 500 },
  { type: "image", src: "/hero-banners/home/3.jpeg", width: 1920, height: 500 },
  { type: "image", src: "/hero-banners/home/4.jpeg", width: 1920, height: 500 },
  { type: "image", src: "/hero-banners/home/5.jpeg", width: 1920, height: 501 },
  { type: "video", src: "/hero-banners/home/hero.mp4" },
] as const;

const socialNewsItems = [
  {
    platform: "Instagram",
    handle: "@srichaitanya_schools",
    date: "New Update",
    title: "Campus moments from academic expo week",
    description:
      "Students showcased creative projects, interactive models, and collaborative learning highlights from across the campus.",
    image: "/hero-banners/home/2.jpeg",
    accent: "bg-[#173B6C]",
  },
  {
    platform: "YouTube",
    handle: "Sri Chaitanya Schools",
    date: "Video Highlight",
    title: "Student success story and mentorship spotlight",
    description:
      "A featured story sharing how structured mentoring, discipline, and guidance shaped a high-achieving learner journey.",
    image: "/imageSection/3.avif",
    accent: "bg-[#41644A]",
  },
  {
    platform: "Facebook",
    handle: "Sri Chaitanya Schools",
    date: "Community Post",
    title: "Celebrating sports, culture, and all-round growth",
    description:
      "Snapshots from inter-school events, cultural performances, and co-curricular achievements shared with our school community.",
    image: "/imageSection/11.jpeg",
    accent: "bg-[#D39B44]",
  },
];

const whyChooseItems = [
  {
    number: "01",
    title: "High-Impact Networking Connections",
    description:
      "Connect with an extensive network of leaders, mentors, innovators, and academic experts for collaboration, guidance, and future-ready opportunities.",
    images: ["/hero-banners/home/3.jpeg", "/hero-banners/home/2.jpeg"],
  },
  {
    number: "02",
    title: "Tech-driven collaborative and fluid learning environments",
    description:
      "Experience smart classrooms, collaborative learning ecosystems, and flexible academic frameworks that help students learn with clarity, confidence, and consistency.",
    images: ["/hero-banners/home/1.jpeg", "/hero-banners/home/5.jpeg"],
  },
  {
    number: "03",
    title: "360-degree support in building a personal brand",
    description:
      "Carve out a niche in the professional arena by elevating your personal brand through leadership programs and personalised mentorship, gaining attributes like resilience, adaptability, and strategic foresight, and emerging as a goal-oriented individual.",
    images: ["/hero-banners/home/4.jpeg", "/hero-banners/home/4.png"],
  },
  {
    number: "04",
    title: "Multi-Disciplinary University",
    description:
      "Explore a learning ecosystem where academics, innovation, arts, research, and practical exposure work together to support broad-based student development.",
    images: ["/hero-banners/home/5.jpeg", "/hero-banners/home/3.jpeg"],
  },
  {
    number: "05",
    title: "Global Vision",
    description:
      "Develop the mindset, communication skills, and cultural awareness needed to thrive in an increasingly connected global learning environment.",
    images: ["/hero-banners/home/2.jpeg", "/hero-banners/home/1.jpeg"],
  },
];

const footerGalleryCards = [
  {
    src: "/hero-banners/home/2.jpeg",
    alt: "Students participating in a classroom activity",
    marginLeft: 0,
    rotate: -6,
    y: 14,
    z: 1,
    objectPosition: "center",
  },
  {
    src: "/imageSection/1.webp",
    alt: "Sri Chaitanya students with their teacher",
    marginLeft: -54,
    rotate: 3,
    y: 6,
    z: 5,
    objectPosition: "center",
  },
  {
    src: "/hero-banners/home/3.jpeg",
    alt: "Students studying with faculty guidance",
    marginLeft: -36,
    rotate: -4,
    y: 11,
    z: 7,
    objectPosition: "center",
  },
  {
    src: "/imageSection/10.jpeg",
    alt: "Focused academic classroom session",
    marginLeft: -46,
    rotate: 5,
    y: 4,
    z: 4,
    objectPosition: "center",
  },
  {
    src: "/imageSection/6.webp",
    alt: "Young learners in class",
    marginLeft: -42,
    rotate: -7,
    y: 9,
    z: 8,
    objectPosition: "center",
  },
  {
    src: "/imageSection/11.jpeg",
    alt: "Student exploring library shelves",
    marginLeft: -28,
    rotate: 2,
    y: 2,
    z: 6,
    objectPosition: "center",
  },
  {
    src: "/imageSection/9.webp",
    alt: "Student achievement poster",
    marginLeft: -38,
    rotate: -4,
    y: 8,
    z: 9,
    objectPosition: "center",
  },
  {
    src: "/imageSection/12.jfif",
    alt: "Academic excellence announcement",
    marginLeft: -32,
    rotate: 4,
    y: 7,
    z: 5,
    objectPosition: "center",
  },
  {
    src: "/imageSection/2.jfif",
    alt: "Students celebrating certificates",
    marginLeft: -42,
    rotate: -6,
    y: 5,
    z: 10,
    objectPosition: "center",
  },
  {
    src: "/imageSection/3.avif",
    alt: "Students presenting robotics work",
    marginLeft: -34,
    rotate: 3,
    y: 9,
    z: 6,
    objectPosition: "center",
  },
  {
    src: "/imageSection/4.avif",
    alt: "Student holding a creative project",
    marginLeft: -36,
    rotate: -3,
    y: 3,
    z: 7,
    objectPosition: "center",
  },
  {
    src: "/imageSection/8.jfif",
    alt: "Sri Chaitanya school students",
    marginLeft: -40,
    rotate: 5,
    y: 10,
    z: 3,
    objectPosition: "center",
  },
];

const footerGalleryCardSize = {
  width: 205,
  height: 270,
};

const footerQuickLinks = [
  "Home",
  "About Us",
  "Academics",
  "Admissions",
  "Student Life",
  "Careers",
  "Contact Us",
];

const footerCategories = [
  "CBSE Curriculum",
  "IIT-JEE Advanced",
  "NEET Coaching",
  "Olympiads",
  "Competitive Exams",
];

const footerBranches = [
  {
    name: "Madhapur Main Branch",
    area: "Kavuri Hills, 0.5 km",
    rating: "4.8",
    image: "/hero-banners/home/3.jpeg",
  },
  {
    name: "Ameerpet Branch",
    area: "Ameerpet, 2.1 km",
    rating: "4.6",
    image: "/hero-banners/home/5.jpeg",
  },
  {
    name: "Kukatpally Branch",
    area: "Kukatpally, 6.3 km",
    rating: "4.5",
    image: "/hero-banners/home/1.jpeg",
  },
];

const footerSocialLinks = [
  { label: "Facebook", icon: "facebook", href: "/", color: "#173B6C" },
  { label: "Instagram", icon: "instagram", href: "/", color: "#B85C38" },
  { label: "YouTube", icon: "youtube", href: "/", color: "#B85C38" },
  { label: "LinkedIn", icon: "linkedin", href: "/", color: "#41644A" },
];

const FooterSocialIcon = ({ icon }: { icon: string }) => {
  if (icon === "facebook") {
    return <span className="text-[21px] font-bold leading-none">f</span>;
  }

  if (icon === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="16.6" cy="7.4" r="1" fill="currentColor" />
      </svg>
    );
  }

  if (icon === "youtube") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <rect x="3.5" y="6.5" width="17" height="11" rx="3.2" fill="currentColor" />
        <path d="m10.5 9.6 5 2.9-5 2.9z" fill="#173B6C" />
      </svg>
    );
  }

  if (icon === "linkedin") {
    return <span className="text-[13px] font-black uppercase leading-none">in</span>;
  }

  return <span className="text-[18px] font-medium leading-none">X</span>;
};

const FooterCategoryIcon = ({ label }: { label: string }) => {
  const commonPathProps = {
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (label.includes("CBSE")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path {...commonPathProps} d="M4 5.5h6.2A3.8 3.8 0 0 1 14 9.3v9.2H7.8A3.8 3.8 0 0 0 4 22V5.5Z" />
        <path {...commonPathProps} d="M20 5.5h-6.2A3.8 3.8 0 0 0 10 9.3v9.2h6.2A3.8 3.8 0 0 1 20 22V5.5Z" />
      </svg>
    );
  }

  if (label.includes("IIT")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path {...commonPathProps} d="m3 8.5 9-4 9 4-9 4-9-4Z" />
        <path {...commonPathProps} d="M6 11v5c3.2 2.4 8.8 2.4 12 0v-5" />
      </svg>
    );
  }

  if (label.includes("NEET")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path {...commonPathProps} d="M6 4v7a6 6 0 0 0 12 0V4" />
        <path {...commonPathProps} d="M8 4v6a4 4 0 0 0 8 0V4" />
        <path {...commonPathProps} d="M12 17v1.5a2.5 2.5 0 0 0 5 0V17" />
        <circle cx="17" cy="16.5" r="1.5" stroke="currentColor" strokeWidth="1.9" />
      </svg>
    );
  }

  if (label.includes("Olympiads")) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path {...commonPathProps} d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
        <path {...commonPathProps} d="M6 5H4v2a4 4 0 0 0 4 4M18 5h2v2a4 4 0 0 1-4 4M12 12v4M9 20h6M10 16h4" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path {...commonPathProps} d="M7 3v3M17 3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path {...commonPathProps} d="M8 13h3M13 13h3M8 16h3" />
    </svg>
  );
};

const FooterGallery = () => (
  <section className="relative z-30 h-[220px] w-full overflow-hidden bg-white sm:h-[274px] lg:h-[336px]">
    <div className="absolute inset-x-0 bottom-0 h-[220px] sm:h-[274px] lg:h-[336px]">
      <div className="absolute left-1/2 bottom-[-62px] z-10 flex min-w-max -translate-x-1/2 items-end">
        {footerGalleryCards.map((item, index) => {
          const width = `clamp(${Math.round(footerGalleryCardSize.width * 0.52)}px, ${(
            footerGalleryCardSize.width / 19.2
          ).toFixed(2)}vw, ${footerGalleryCardSize.width}px)`;
          const height = `clamp(${Math.round(footerGalleryCardSize.height * 0.62)}px, ${(
            footerGalleryCardSize.height / 13.44
          ).toFixed(2)}vw, ${footerGalleryCardSize.height}px)`;
          const marginLeft =
            item.marginLeft === 0
              ? 0
              : `clamp(${Math.round(item.marginLeft * 0.58)}px, ${(
                  item.marginLeft / 19.2
                ).toFixed(2)}vw, ${item.marginLeft}px)`;

          return (
            <article
              key={`${item.src}-${index}`}
              className="footer-gallery-card relative shrink-0 overflow-hidden border-[4px] border-white bg-white sm:border-[5px]"
              style={{
                "--gallery-card-y": `${item.y}px`,
                "--gallery-card-rotate": `${item.rotate}deg`,
                "--gallery-card-hover-y": `-${Math.max(36, footerGalleryCardSize.height * 0.16)}px`,
                width,
                height,
                marginLeft,
                zIndex: item.z,
              } as CSSProperties}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 52vw, (max-width: 1024px) 26vw, 18vw"
                className="object-cover"
                style={{ objectPosition: item.objectPosition }}
              />
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

const Footer = ({ children }: { children: ReactNode }) => (
  <footer className="relative isolate z-10 -mt-[34px] overflow-hidden border-t border-[#D39B44]/80 bg-[radial-gradient(circle_at_12%_5%,rgba(22,71,123,0.36)_0%,rgba(22,71,123,0)_31%),linear-gradient(115deg,#031A34_0%,#08284F_52%,#041B37_100%)] text-[#F4F0E7] sm:-mt-[42px] lg:-mt-[48px]">
    {children}
  </footer>
);

const CampusMomentIcon = ({ icon }: { icon: string }) => {
  const commonPathProps = {
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (icon === "users") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <path {...commonPathProps} d="M16 20v-1.5a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V20" />
        <path {...commonPathProps} d="M10 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path {...commonPathProps} d="M20 20v-1.5a3.5 3.5 0 0 0-3-3.45" />
        <path {...commonPathProps} d="M15.5 5.25a3 3 0 0 1 0 5.5" />
      </svg>
    );
  }

  if (icon === "flask") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <path {...commonPathProps} d="M9 3h6" />
        <path {...commonPathProps} d="M10 3v5.3L5.4 17a3 3 0 0 0 2.65 4.4h7.9A3 3 0 0 0 18.6 17L14 8.3V3" />
        <path {...commonPathProps} d="M8 15h8" />
      </svg>
    );
  }

  if (icon === "ball") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <circle {...commonPathProps} cx="12" cy="12" r="8" />
        <path {...commonPathProps} d="m9 5.1 3 2.2 3-2.2" />
        <path {...commonPathProps} d="m6.1 10 3.3 1.4L9 15" />
        <path {...commonPathProps} d="m17.9 10-3.3 1.4L15 15" />
        <path {...commonPathProps} d="m9 18.9 3-2.2 3 2.2" />
      </svg>
    );
  }

  if (icon === "palette") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <path {...commonPathProps} d="M12 4a8 8 0 0 0-2.4 15.65c.9.28 1.4-.24 1.4-.9 0-.52-.38-.95-.38-1.48 0-.74.6-1.27 1.34-1.27h1.42A6.62 6.62 0 0 0 20 9.38C20 6.4 16.42 4 12 4Z" />
        <path {...commonPathProps} d="M7.6 10.2h.01M10 7.6h.01M14 7.6h.01M16.4 10.2h.01" />
      </svg>
    );
  }

  if (icon === "calendar") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <path {...commonPathProps} d="M7 3v3M17 3v3M4 9h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path {...commonPathProps} d="M8 13h3M13 13h3M8 16h3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
      <path {...commonPathProps} d="M12 3l1.9 5.4 5.7.15-4.5 3.5 1.6 5.5L12 14.35 7.3 17.55l1.6-5.5-4.5-3.5 5.7-.15L12 3Z" />
    </svg>
  );
};

export default function Home() {
  const legacyIntroRef = useRef<HTMLDivElement | null>(null);
  const legacyStatsRef = useRef<HTMLDivElement | null>(null);
  const storyCarouselRef = useRef<HTMLDivElement | null>(null);
  const featuredCitiesSectionRef = useRef<HTMLDivElement | null>(null);
  const campusGalleryRef = useRef<HTMLDivElement | null>(null);
  const admissionsBannerVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    "About",
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [storyCardsPerView, setStoryCardsPerView] = useState(2);
  const [activeWhyChooseIndex, setActiveWhyChooseIndex] = useState(0);
  const [activeAboutPillarIndex, setActiveAboutPillarIndex] = useState(1);
  const [featuredCitiesPerView, setFeaturedCitiesPerView] = useState(
    featuredCities.length,
  );
  const [featuredCityStartIndex, setFeaturedCityStartIndex] = useState(0);
  const [admissionsBannerIndex, setAdmissionsBannerIndex] = useState(3);
  const [aboutPillarsIntroVisible, setAboutPillarsIntroVisible] = useState(false);
  const [featuredCitiesVisible, setFeaturedCitiesVisible] = useState(false);
  const [campusGalleryVisible, setCampusGalleryVisible] = useState(false);
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [isAdmissionModalClosing, setIsAdmissionModalClosing] = useState(false);
  const [admissionForm, setAdmissionForm] = useState({
    parentName: "",
    countryCode: "+91",
    mobile: "",
    email: "",
    academicYear: academicYearOptions[1],
    city: featuredCities[0].name,
    branchName: admissionBranchesByCity[featuredCities[0].name][0],
  });
  const [legacyIntroVisible, setLegacyIntroVisible] = useState(false);
  const [legacyStatsVisible, setLegacyStatsVisible] = useState(false);
  const [animatedLegacyCounts, setAnimatedLegacyCounts] = useState(
    legacyStatTargets.map(() => 0),
  );

  const visibleFeaturedCities = Array.from(
    { length: Math.min(featuredCitiesPerView, featuredCities.length) },
    (_, offset) =>
      featuredCities[(featuredCityStartIndex + offset) % featuredCities.length],
  );
  const handleFeaturedCityPrev = () => {
    setFeaturedCityStartIndex((prev) =>
      (prev - 1 + featuredCities.length) % featuredCities.length,
    );
  };

  const handleFeaturedCityNext = () => {
    setFeaturedCityStartIndex((prev) => (prev + 1) % featuredCities.length);
  };

  const cycleStudentStories = useCallback((step: number) => {
    const maxStartIndex = Math.max(studentStories.length - storyCardsPerView, 0);

    setActiveStoryIndex((prev) => {
      if (prev + step > maxStartIndex) {
        return 0;
      }

      if (prev + step < 0) {
        return maxStartIndex;
      }

      return prev + step;
    });
  }, [storyCardsPerView]);

  const handleOpenAdmissionModal = (cityName: string) => {
    const cityBranches = admissionBranchesByCity[cityName] ?? [];

    setIsAdmissionModalClosing(false);
    setAdmissionForm((prev) => ({
      ...prev,
      city: cityName,
      branchName: cityBranches[0] ?? "",
    }));
    setIsAdmissionModalOpen(true);
  };

  const handleCloseAdmissionModal = () => {
    setIsAdmissionModalClosing(true);
    window.setTimeout(() => {
      setIsAdmissionModalOpen(false);
      setIsAdmissionModalClosing(false);
    }, 240);
  };

  const handleAdmissionFormChange = (
    field: keyof typeof admissionForm,
    value: string,
  ) => {
    setAdmissionForm((prev) => ({ ...prev, [field]: value }));
  };

  const selectedCityBranches =
    admissionBranchesByCity[admissionForm.city] ?? [];

  useEffect(() => {
    if (!isMenuOpen && !isAdmissionModalOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isAdmissionModalOpen, isMenuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setAboutPillarsIntroVisible(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setAdmissionsBannerIndex(
        (prev) => (prev + 1) % admissionsBannerSlides.length,
      );
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    admissionsBannerVideoRefs.current.forEach((video, index) => {
      if (!video) {
        return;
      }

      if (index !== admissionsBannerIndex) {
        video.pause();
        return;
      }

      video.currentTime = 0;
      void video.play().catch(() => {
        // Some browsers still block autoplay in edge cases; muted inline playback
        // keeps this eligible once the browser allows media playback.
      });
    });
  }, [admissionsBannerIndex]);

  useEffect(() => {
    const syncStoryCardsPerView = () => {
      setStoryCardsPerView(window.innerWidth >= 1280 ? 2 : 1);
    };

    syncStoryCardsPerView();
    window.addEventListener("resize", syncStoryCardsPerView);

    return () => window.removeEventListener("resize", syncStoryCardsPerView);
  }, []);

  useEffect(() => {
    const syncFeaturedCitiesPerView = () => {
      const nextPerView =
        window.innerWidth >= 1280 ? 7 : featuredCities.length;

      setFeaturedCitiesPerView(nextPerView);
      setFeaturedCityStartIndex((prev) =>
        nextPerView >= featuredCities.length ? 0 : prev,
      );
    };

    syncFeaturedCitiesPerView();
    window.addEventListener("resize", syncFeaturedCitiesPerView);

    return () => window.removeEventListener("resize", syncFeaturedCitiesPerView);
  }, []);

  useEffect(() => {
    const section = featuredCitiesSectionRef.current;

    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry], currentObserver) => {
        if (!entry?.isIntersecting) {
          return;
        }

        setFeaturedCitiesVisible(true);
        currentObserver.unobserve(section);
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      cycleStudentStories(1);
    }, 3600);

    return () => window.clearInterval(intervalId);
  }, [cycleStudentStories]);

  useEffect(() => {
    const maxStartIndex = Math.max(studentStories.length - storyCardsPerView, 0);

    const frameId = window.requestAnimationFrame(() => {
      setActiveStoryIndex((prev) => Math.min(prev, maxStartIndex));
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [storyCardsPerView]);

  useEffect(() => {
    const carousel = storyCarouselRef.current;

    if (!carousel) {
      return;
    }

    const targetCard = carousel.children.item(activeStoryIndex) as HTMLElement | null;

    if (!targetCard) {
      return;
    }

    carousel.scrollTo({
      left: targetCard.offsetLeft,
      behavior: "smooth",
    });
  }, [activeStoryIndex]);

  useEffect(() => {
    const element = legacyIntroRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        setLegacyIntroVisible(
          entry.isIntersecting && entry.intersectionRatio >= 0.18,
        );
      },
      {
        threshold: [0, 0.18],
        rootMargin: "0px 0px -12% 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = legacyStatsRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        if (entry.intersectionRatio >= 0.35) {
          setAnimatedLegacyCounts(legacyStatTargets.map(() => 0));
          setLegacyStatsVisible(true);
          return;
        }

        setLegacyStatsVisible(false);
        setAnimatedLegacyCounts(legacyStatTargets.map(() => 0));
      },
      {
        threshold: [0, 0.35],
        rootMargin: "0px 0px -4% 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const gallery = campusGalleryRef.current;

    if (!gallery) {
      return;
    }

    const revealGallery = () => setCampusGalleryVisible(true);
    const isGalleryInView = () => {
      const rect = gallery.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      return rect.top <= viewportHeight * 0.88 && rect.bottom >= 0;
    };

    if (isGalleryInView()) {
      revealGallery();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry], currentObserver) => {
        if (!entry?.isIntersecting) {
          return;
        }

        revealGallery();
        currentObserver.unobserve(gallery);
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -4% 0px",
      },
    );

    observer.observe(gallery);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!legacyStatsVisible) {
      return;
    }

    const duration = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);

      setAnimatedLegacyCounts(
        legacyStatTargets.map((target) => Math.round(target * eased)),
      );

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
        return;
      }

      setAnimatedLegacyCounts(legacyStatTargets);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(frameId);
  }, [legacyStatsVisible]);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-wave-reveal]"),
    );

    if (!elements.length) {
      return;
    }

    const restartReveal = (element: HTMLElement, delay: number) => {
      window.setTimeout(() => {
        element.classList.remove("is-visible");
        void element.offsetWidth;
        element.classList.add("is-visible");
      }, delay);
    };

    const revealIfInView = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      if (rect.top <= viewportHeight * 0.9 && rect.bottom >= 0) {
        restartReveal(element, 60);
        return true;
      }

      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (!entry.isIntersecting) {
            element.classList.remove("is-visible");
            return;
          }

          if (!element.classList.contains("is-visible")) {
            restartReveal(element, 40);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    const frameId = window.requestAnimationFrame(() => {
      elements.forEach((element) => {
        observer.observe(element);

        if (revealIfInView(element)) {
          return;
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-reveal]"),
    );

    if (!elements.length) {
      return;
    }

    const revealIfInView = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      if (rect.top <= viewportHeight * 0.92 && rect.bottom >= 0) {
        window.setTimeout(() => {
          element.classList.add("is-visible");
        }, 40);
        return true;
      }

      return false;
    };

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (!entry.isIntersecting) {
            return;
          }

          window.setTimeout(() => {
            element.classList.add("is-visible");
          }, 40);

          currentObserver.unobserve(element);
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -4% 0px",
      },
    );

    const frameId = window.requestAnimationFrame(() => {
      elements.forEach((element) => {
        if (revealIfInView(element)) {
          return;
        }

        observer.observe(element);
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);
  const headerIsSolid = true;
  const headerTextClass = headerIsSolid ? "text-[#173B6C]" : "!text-[#F4F0E7]";
  const logoTitleClass = headerIsSolid ? "text-[#173B6C]" : "text-[#F4F0E7]";
  const logoSubtitleClass = headerIsSolid ? "text-[#41644A]" : "text-[#F4F0E7]/78";
  const headerEnterClass = headerIsSolid
    ? "translate-y-0 opacity-100"
    : "-translate-y-2 opacity-95";

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F4F0E7]">
      <header
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transform-gpu border-b transition-[clip-path,opacity,box-shadow,background-color,backdrop-filter] duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
            headerIsSolid
              ? "border-transparent bg-transparent opacity-100 shadow-none [clip-path:inset(0_0_0_0_round_0px)]"
              : "border-transparent bg-[#F4F0E7]/0 opacity-0 shadow-none [clip-path:inset(0_0_100%_0_round_0px)]"
          }`}
        />
        <div className="relative z-10 mx-auto w-full max-w-[1510px] px-2 sm:px-2.5 lg:px-3">
          <div
            className={`flex items-center justify-between gap-4 rounded-[18px] border border-[#F4F0E7]/55 bg-[#F4F0E7]/72 px-3 py-3 shadow-[0_14px_34px_rgba(23,59,108,0.12)] backdrop-blur-xl transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] min-[1317px]:mt-4 min-[1317px]:grid min-[1317px]:grid-cols-[240px_minmax(0,1fr)] min-[1317px]:items-center min-[1317px]:gap-0 min-[1317px]:rounded-[24px] min-[1317px]:border min-[1317px]:border-[#F4F0E7]/70 min-[1317px]:bg-[#F4F0E7]/92 min-[1317px]:px-5 min-[1317px]:py-3 min-[1317px]:shadow-[0_18px_48px_rgba(23,59,108,0.14)] min-[1317px]:backdrop-blur-xl ${headerEnterClass}`}
            style={{
              animation:
                "navDropIn 880ms cubic-bezier(0.22,1,0.36,1) 100ms both",
            }}
          >
            <Link
              href="/"
              className="relative z-10 shrink-0 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] min-[1317px]:pl-2"
              aria-label="Sri Chaitanya Schools Home"
            >
              <div className="flex items-center gap-3 min-[1317px]:px-1 min-[1317px]:py-1">
                <Image
                  src="/logos/logo_transparent_fixed.png"
                  alt="Sri Chaitanya Schools logo"
                  width={92}
                  height={92}
                  priority
                  className="h-[58px] w-auto"
                />
                <div className="flex min-w-[220px] flex-col">
                  <span
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                    className={`whitespace-nowrap text-[18px] font-extrabold tracking-[-0.04em] transition-colors duration-500 sm:text-[20px] ${logoTitleClass}`}
                  >
                    Sri Chaitanya
                  </span>
                  <span
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                    className={`mt-0.5 text-[11px] font-medium tracking-[-0.01em] transition-colors duration-500 sm:text-[12px] ${logoSubtitleClass}`}
                  >
                    Madhapur, Hyderabad
                  </span>
                </div>
              </div>
            </Link>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(23,59,108,0.10)] transition-all min-[1317px]:hidden ${
                headerIsSolid
                  ? "border-[#D39B44] bg-[#F4F0E7] text-[#D39B44] hover:border-[#D39B44] hover:bg-[#F4F0E7]"
                  : "border-[#F4F0E7]/35 bg-[#F4F0E7]/10 text-[#F4F0E7] backdrop-blur-md hover:border-[#F4F0E7]/60 hover:bg-[#F4F0E7]/16"
              }`}
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-[2px] w-5 rounded-full bg-current" />
                <span className="block h-[2px] w-4 rounded-full bg-current" />
                <span className="block h-[2px] w-5 rounded-full bg-current" />
              </span>
            </button>

            <div className="hidden min-w-0 flex-1 flex-col items-end min-[1317px]:flex">
              <div className="flex w-full items-center justify-end gap-2">
                <nav
                  aria-label="Primary"
                  className="flex items-center justify-end"
                >
                  {navLinks.map((item, index) => (
                    <div
                      key={item.label}
                      className="group relative flex items-center"
                    >
                      <Link
                        href={item.href}
                        className={`px-[10px] text-[15px] font-medium leading-none tracking-[-0.01em] transition-colors duration-300 hover:text-[#D39B44] ${headerTextClass}`}
                      >
                        {item.label}
                      </Link>
                      {item.submenu ? (
                        <div className="pointer-events-none absolute left-0 top-full z-30 pt-[16px] opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                          <div className="min-w-[250px] rounded-[18px] border border-[#D39B44] bg-[#F4F0E7] py-4 shadow-[0_22px_55px_rgba(23,59,108,0.14)]">
                            {item.submenu.map((subItem) => (
                              <Link
                                key={subItem}
                                href={getSubmenuHref(subItem)}
                                className="block px-8 py-3 text-[15px] font-medium text-[#173B6C] transition-colors hover:bg-[#F4F0E7] hover:text-[#D39B44]"
                              >
                                {subItem}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      {index < navLinks.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="px-[4px] text-[15px] font-normal leading-none text-[#D39B44]"
                        >
                          |
                        </span>
                      ) : null}
                    </div>
                  ))}
                </nav>
                <Link
                  href="/"
                  className="group relative !text-white z-10 ml-[10px] inline-flex min-h-[46px] min-w-[186px] items-center justify-center overflow-hidden rounded-full bg-[#D39B44] px-6 py-3 text-[13px] font-extrabold uppercase leading-none tracking-[0.04em] shadow-[0_14px_28px_rgba(211,155,68,0.30)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:!text-white hover:shadow-[0_18px_34px_rgba(211,155,68,0.38)]"
                >
                  <span className="absolute inset-0 bg-[linear-gradient(135deg,#D39B44_0%,#B85C38_52%,#41644A_100%)] opacity-0 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100" />
                  <span className="absolute inset-x-5 top-[7px] h-[1px] bg-[#F4F0E7]/60 opacity-70 transition-opacity duration-400 group-hover:opacity-100" />
                  <span className="absolute -left-[38%] top-[-15%] h-[130%] w-[22%] rotate-[18deg] bg-[linear-gradient(90deg,rgba(244,240,231,0)_0%,rgba(244,240,231,0.18)_22%,rgba(244,240,231,0.72)_50%,rgba(244,240,231,0.18)_78%,rgba(244,240,231,0)_100%)] opacity-0 blur-[1px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-[118%] group-hover:opacity-100" />
                  <span className="relative z-10 inline-flex items-center gap-4">
                    <span>APPLY NOW</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:scale-110"
                    >
                      <path
                        d="M3.75 10h12.5M11.25 5.5 16.25 10l-5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div
            className={`fixed inset-0 z-40 bg-[#173B6C]/45 transition-opacity duration-300 min-[1317px]:hidden ${
              isMenuOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0"
            }`}
            onClick={closeMenu}
          />

          <aside
            aria-label="Mobile navigation"
            className={`fixed inset-y-0 left-0 z-50 flex w-[377px] max-w-[88vw] flex-col bg-[#F4F0E7] shadow-[0_12px_40px_rgba(23,59,108,0.18)] transition-transform duration-300 min-[1317px]:hidden ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#D39B44] px-5 py-4">
              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-3"
                aria-label="Sri Chaitanya Schools Home"
              >
                <Image
                  src="/logos/logo_transparent_fixed.png"
                  alt="Sri Chaitanya Schools logo"
                  width={92}
                  height={92}
                  className="h-11 w-auto"
                />
                <div className="flex flex-col">
                  <span
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                    className="text-[16px] font-extrabold tracking-[-0.04em] text-[#173B6C]"
                  >
                    Sri Chaitanya
                  </span>
                  <span
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                    className="mt-0.5 text-[10px] font-medium tracking-[-0.01em] text-[#41644A]"
                  >
                    Madhapur, Hyderabad
                  </span>
                </div>
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenu}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D39B44] bg-[#F4F0E7] text-[#D39B44] transition-all hover:border-[#D39B44] hover:bg-[#F4F0E7]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="h-4.5 w-4.5"
                >
                  <path d="M6 6 18 18" />
                  <path d="M18 6 6 18" />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Primary mobile"
              className="flex flex-col px-5 py-4 text-[15px] font-semibold text-[#173B6C]"
            >
              {navLinks.map((item) =>
                item.submenu ? (
                  <div key={item.label} className="border-b border-[#D39B44]">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileDropdown((current) =>
                          current === item.label ? null : item.label,
                        )
                      }
                      className="flex w-full items-center justify-between py-3 text-left font-semibold text-[#D39B44]"
                    >
                      <span>{item.label}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F0E7] text-[#D39B44]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`h-4 w-4 transition-transform ${
                            openMobileDropdown === item.label
                              ? "rotate-180"
                              : "rotate-0"
                          }`}
                        >
                          <path d="m6 14 6-6 6 6" />
                        </svg>
                      </span>
                    </button>

                    {openMobileDropdown === item.label ? (
                      <div className="bg-[#F4F0E7] pb-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem}
                            href={getSubmenuHref(subItem)}
                            onClick={closeMenu}
                            className="block px-6 py-3 text-[15px] font-medium text-[#173B6C] transition-colors hover:text-[#D39B44]"
                          >
                            {subItem}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className="border-b border-[#D39B44] py-3 transition-colors hover:text-[#D39B44]"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="px-5 pb-5 pt-2">
              <Link
                href="/"
                onClick={closeMenu}
                className="group relative inline-flex min-h-[46px] w-full items-center justify-center overflow-hidden rounded-[6px] bg-[#D39B44] px-6 py-3 text-[13px] font-extrabold uppercase tracking-[0.04em] !text-[#173B6C] shadow-[0_14px_28px_rgba(211,155,68,0.26)] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:!text-white"
              >
                <span className="absolute inset-0 bg-[#173B6C]/55 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-origin:left_center] scale-x-0 group-hover:scale-x-100" />
                <span className="relative z-10 inline-flex items-center gap-4">
                  <span>APPLY NOW</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path
                      d="M3.75 10h12.5M11.25 5.5 16.25 10l-5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </aside>
        </div>

        {isUnderMaintenance ? (
          <div className="overflow-hidden border-t border-[#173B6C] bg-[#173B6C] py-2.5">
            <div className="flex w-max min-w-full animate-[marquee_26s_linear_infinite] whitespace-nowrap">
              <div className="flex shrink-0 items-center gap-12 pr-12 text-[15px] font-semibold tracking-[0.01em] text-[#D39B44]">
                <span>{announcementMessage}</span>
                <span className="text-[#F4F0E7]/50">|</span>
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-12 pr-12 text-[15px] font-semibold tracking-[0.01em] text-[#D39B44]"
              >
                <span>{announcementMessage}</span>
                <span className="text-[#F4F0E7]/50">|</span>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <section className="home-hero-section pt-8 max-[600px]:pt-0 min-[1317px]:pt-0">
        <div className="relative w-full overflow-hidden">
          <picture className="home-hero-media block">
            <source
              media="(max-width: 600px)"
              srcSet="/mobile-header.png?v=20260508-1"
            />
            <img
              src="/header-new.png?v=20260508-1"
              alt="Sri Chaitanya header banner"
              loading="eager"
              className="home-hero-image block h-auto w-full"
            />
          </picture>
          <div className="absolute inset-0 z-[2] flex w-full items-start">
            <div className="home-hero-content-frame px-5 pt-[14%] sm:px-8 sm:pt-[13%] lg:px-12 lg:pt-[12%] xl:px-16 xl:pt-[10.5%]">
              <div className="home-hero-copy ml-4 max-w-[560px] sm:ml-8 lg:ml-12 xl:max-w-[640px]">
                <p
                  data-section-reveal
                  className="home-hero-eyebrow section-reveal-up inline-flex items-center gap-1.5 rounded-full border border-[#F4F0E7]/70 bg-[#F4F0E7]/50 px-2 py-1 text-[6px] font-bold uppercase tracking-[0.24em] text-[#173B6C] shadow-[0_10px_24px_rgba(23,59,108,0.08)] backdrop-blur-[6px] sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[8px] md:text-[9px] lg:gap-3 lg:px-4 lg:py-2 lg:text-[12px]"
                  style={{ animationDelay: "80ms" }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D39B44] lg:h-2 lg:w-2" />
                  Future-Ready Learning
                </p>
                <h1
                  style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                  className="home-hero-title mt-3 max-w-[620px] text-[23px] font-light leading-[1.08] tracking-[-0.06em] text-[#173B6C] sm:mt-4 sm:text-[30px] md:text-[32px] lg:mt-5 lg:text-[54px] xl:text-[54px]"
                >
                  <span
                    className="block"
                    style={{
                      animation:
                        "heroLineReveal 880ms cubic-bezier(0.16,1,0.3,1) 120ms both",
                    }}
                  >
                    Shaping bright
                  </span>
                  <span
                    className="block font-extrabold text-[#173B6C]"
                    style={{
                      animation:
                        "heroLineReveal 920ms cubic-bezier(0.16,1,0.3,1) 260ms both",
                    }}
                  >
                    futures with
                  </span>
                  <span
                    className="block font-extrabold text-[#173B6C]"
                    style={{
                      animation:
                        "heroLineReveal 920ms cubic-bezier(0.16,1,0.3,1) 400ms both",
                    }}
                  >
                    academic excellence
                  </span>
                </h1>
                <p
                  className="home-hero-description mt-3 max-w-[245px] text-[9px] leading-[1.5] text-[#41644A] sm:mt-4 sm:max-w-[360px] sm:text-[13px] sm:leading-[1.6] lg:mt-6 lg:max-w-[520px] lg:text-[18px] lg:leading-7"
                  style={{
                    animation:
                      "heroTextReveal 980ms cubic-bezier(0.22,1,0.36,1) 520ms both",
                  }}
                >
                  Discover a nurturing learning environment designed to help
                  every student grow with confidence, discipline, and purpose.
                </p>
                <Link
                  href="/"
                  className="home-hero-action group relative mt-4 inline-flex min-h-[42px] min-w-[188px] items-center justify-between gap-3 overflow-hidden rounded-[14px] border border-white/75 bg-white px-3 py-2 !text-[#173B6C] shadow-[0_10px_24px_rgba(23,59,108,0.14),inset_0_1px_0_rgba(244,240,231,0.9)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#D39B44]/45 hover:shadow-[0_16px_34px_rgba(23,59,108,0.20)] sm:mt-5 sm:min-h-[50px] sm:min-w-[230px] sm:px-4 sm:py-2.5 lg:mt-8 lg:min-h-[58px] lg:min-w-[264px] lg:rounded-[18px] lg:px-5 lg:py-3"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2A313] text-white shadow-[0_6px_14px_rgba(211,155,68,0.32)] transition-transform duration-300 group-hover:scale-105 sm:h-8 sm:w-8 lg:h-9 lg:w-9">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5"
                    >
                      <path
                        d="M16.6 3.8 3.8 9.6c-.7.3-.7 1.2.1 1.4l4 1 1.1 4c.2.7 1.1.8 1.4.1l5.8-12.8c.2-.4-.2-.8-.6-.6Z"
                        fill="currentColor"
                      />
                      <path
                        d="m8.2 11.8 3.9-3.9"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span className="flex min-w-0 flex-1 items-center justify-start text-left">
                    <span className="whitespace-nowrap text-[10px] font-extrabold uppercase leading-none tracking-[0.04em] text-[#173B6C] sm:text-[13px] lg:text-[15px]">
                      Admission 2026-2027
                    </span>
                  </span>
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#173B6C] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#F4F0E7] sm:h-7 sm:w-7 lg:h-8 lg:w-8">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                    >
                      <path
                        d="M4 10h11.5M11 5.5 15.5 10 11 14.5"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F0] pb-3 sm:pb-4 lg:pb-5">
        <div className="px-3 pt-8 sm:px-5 sm:pt-10 lg:px-8 lg:pt-12">
          <div className="mx-auto w-full max-w-[1320px]">
            <div className="relative overflow-hidden rounded-[24px] bg-transparent px-4 pb-7 pt-4 sm:rounded-[26px] sm:px-5 sm:pb-8 sm:pt-5">

              <div className="relative aspect-[1920/500] overflow-hidden rounded-[18px] bg-transparent shadow-[0_18px_44px_rgba(23,59,108,0.14)] sm:rounded-[20px]">
                <div
                  className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                  style={{
                    transform: `translate3d(-${admissionsBannerIndex * 100}%, 0, 0)`,
                  }}
                >
                  {admissionsBannerSlides.map((slide, index) => (
                    <div
                      key={slide.src}
                      aria-hidden={index !== admissionsBannerIndex}
                      className="relative h-full min-w-full flex-none"
                    >
                      {slide.type === "image" ? (
                        <Image
                          src={slide.src}
                          alt={`Admissions banner ${index + 1}`}
                          width={slide.width}
                          height={slide.height}
                          sizes="100vw"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <video
                          ref={(element) => {
                            admissionsBannerVideoRefs.current[index] = element;
                          }}
                          src={slide.src}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-4 flex items-center justify-center gap-3">
                {admissionsBannerSlides.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Go to banner slide ${index + 1}`}
                    onClick={() => setAdmissionsBannerIndex(index)}
                    className={`rounded-full transition-all duration-300 ${
                      index === admissionsBannerIndex
                        ? "h-[6px] w-7 bg-[#B85C38]"
                        : "h-[6px] w-[6px] bg-[#F8F4EC]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#FAF7F0] px-3 pb-10 pt-4 sm:px-5 sm:pb-12 sm:pt-5 lg:px-6 lg:pb-14 lg:pt-6">
        <div
          aria-hidden="true"
          className="absolute left-0 top-6 hidden h-24 w-36 opacity-70 sm:block"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(230,162,26,0.18) 2px, transparent 2.5px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-4 hidden h-24 w-44 opacity-70 sm:block"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(230,162,26,0.18) 2px, transparent 2.5px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[330px] w-[230px] overflow-hidden sm:block lg:h-[360px] lg:w-[270px]"
        >
          <div
            className="absolute left-6 top-10 h-[108px] w-[108px] opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(230,162,26,0.28) 2px, transparent 2.7px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div className="absolute -bottom-[86px] -left-[124px] h-[300px] w-[300px] rounded-full bg-[#E8DEC8]/58 lg:h-[340px] lg:w-[340px]" />
          <div
            className="absolute -bottom-[116px] -left-[112px] h-[270px] w-[380px] rounded-[50%] border-t border-[#E6A21A]/62 lg:h-[300px] lg:w-[430px]"
            style={{ transform: "rotate(8deg)" }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 hidden h-[330px] w-[230px] overflow-hidden sm:block lg:h-[360px] lg:w-[270px]"
        >
          <div
            className="absolute right-7 top-7 h-[108px] w-[108px] opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(230,162,26,0.28) 2px, transparent 2.7px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div
            className="absolute -bottom-16 right-[18px] h-[240px] w-[150px] bg-[#E8DEC8]/44 lg:h-[270px] lg:w-[172px]"
            style={{
              clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
              transform: "rotate(3deg)",
            }}
          />
          <div
            className="absolute -bottom-20 -right-[30px] h-[280px] w-[190px] bg-[#E8DEC8]/52 lg:h-[310px] lg:w-[220px]"
            style={{
              clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
              transform: "rotate(-2deg)",
            }}
          />
          <div
            className="absolute -bottom-[94px] right-[78px] h-[235px] w-[130px] bg-[#EFE7D8]/55 lg:h-[270px] lg:w-[155px]"
            style={{
              clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
              transform: "rotate(-8deg)",
            }}
          />
        </div>
        <div className="relative mx-auto w-full max-w-[1510px]">
          <div
            ref={legacyIntroRef}
            className={`mx-auto max-w-[960px] text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              legacyIntroVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <div
              className={`mx-auto mb-3 flex w-[150px] items-center justify-center gap-3 text-[#E6A21A] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[210px] ${
                legacyIntroVisible ? "scale-100 opacity-100" : "scale-90 opacity-0"
              }`}
            >
              <span className="h-px flex-1 bg-[#E6A21A]" />
              <span className="h-2 w-2 rounded-full bg-[#E6A21A]" />
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7 fill-current sm:h-8 sm:w-8">
                <path d="m12 1.8 2.8 6 6.5.8-4.8 4.5 1.3 6.4-5.8-3.2-5.8 3.2 1.3-6.4-4.8-4.5 6.5-.8L12 1.8Z" />
              </svg>
              <span className="h-2 w-2 rounded-full bg-[#E6A21A]" />
              <span className="h-px flex-1 bg-[#E6A21A]" />
            </div>

            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading mx-auto w-full text-[32px] font-light leading-[1.04] text-[#173B6C] sm:text-[44px] lg:text-[56px]"
            >
              An Illustrious{" "}
              <span className="font-extrabold text-[#E6A21A]">Legacy</span>
              <span className="block font-extrabold text-[#173B6C]">
                we continue to Shape
              </span>
            </h2>

            <div
              className={`mx-auto mt-4 flex w-[92px] items-center justify-center gap-3 text-[#E6A21A] transition-all delay-150 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                legacyIntroVisible ? "scale-100 opacity-100" : "scale-90 opacity-0"
              }`}
            >
              <span className="h-px flex-1 bg-current" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#173B6C]" />
              <span className="h-px flex-1 bg-current" />
            </div>

            <p
              className={`mx-auto mt-5 max-w-[720px] text-[14px] leading-6 text-[#3C4650]/80 transition-all delay-200 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[17px] sm:leading-7 ${
                legacyIntroVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              A journey of excellence, innovation, and leadership
              <span className="block">
                that inspires generations and builds a better tomorrow.
              </span>
            </p>
          </div>

          <div
            ref={legacyStatsRef}
            className="mx-auto mt-7 grid max-w-[700px] grid-cols-1 justify-items-center gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 xl:max-w-[1320px] xl:grid-cols-4"
          >
            {legacyStats.map((stat, index) => {
              const cardStyle =
                legacyStatCardStyles[index % legacyStatCardStyles.length];

              return (
                <article
                  key={stat.label}
                  style={{
                    borderColor: cardStyle.border,
                    transitionDelay: `${index * 90}ms`,
                    boxShadow: `0 28px 54px rgba(23,59,108,0.08), 0 0 0 1px rgba(255,255,255,0.74) inset`,
                  }}
                  className={`relative flex min-h-[250px] w-full max-w-[260px] flex-col items-center overflow-hidden rounded-[18px] border bg-[rgba(255,254,250,0.72)] px-4 pb-4 pt-4 text-center backdrop-blur-sm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_32px_60px_rgba(23,59,108,0.13)] sm:min-h-[275px] sm:max-w-[285px] sm:rounded-[20px] sm:px-5 sm:pb-5 sm:pt-4 ${
                    legacyStatsVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-[96px] left-1/2 h-[186px] w-[112%] -translate-x-1/2 rounded-b-[50%] border-b"
                    style={{
                      borderColor: cardStyle.border,
                      background: `linear-gradient(180deg, ${cardStyle.soft} 0%, rgba(255,255,255,0) 76%)`,
                    }}
                  />

                  <div
                    className="relative z-10 flex h-[62px] w-[62px] items-center justify-center rounded-full border-[3px] border-white/60 shadow-[0_12px_26px_rgba(23,59,108,0.16)] sm:h-[70px] sm:w-[70px]"
                    style={{
                      background: `linear-gradient(145deg, ${cardStyle.iconStart}, ${cardStyle.iconEnd})`,
                      boxShadow: `0 12px 26px ${cardStyle.glow}, inset 0 4px 8px rgba(255,255,255,0.22), inset 0 -7px 10px rgba(0,0,0,0.12)`,
                    }}
                  >
                    <LegacyStatIcon icon={stat.icon} />
                  </div>

                  <p
                    style={{
                      color: cardStyle.accent,
                      fontFamily: "var(--font-plus-jakarta-sans)",
                      textShadow: "0 7px 16px rgba(23,59,108,0.08)",
                    }}
                    className="relative z-10 mt-4 text-[36px] font-extrabold leading-none sm:text-[46px]"
                  >
                    {`${animatedLegacyCounts[index]}+`}
                  </p>

                  <div className="relative z-10 mt-3 flex w-[130px] items-center justify-center gap-2 sm:w-[145px]">
                    <span
                      className="h-px flex-1"
                      style={{ backgroundColor: cardStyle.accent }}
                    />
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: cardStyle.accent }}
                    />
                    <h3
                      style={{ color: cardStyle.accent }}
                      className="text-[10px] font-extrabold uppercase leading-none tracking-[0.08em] sm:text-[11px]"
                    >
                      {stat.label}
                    </h3>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: cardStyle.accent }}
                    />
                    <span
                      className="h-px flex-1"
                      style={{ backgroundColor: cardStyle.accent }}
                    />
                  </div>

                  <p className="relative z-10 mt-4 text-[13px] font-medium leading-6 text-[#183B54] sm:text-[14px] sm:leading-6">
                    {stat.description.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>

                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-auto h-1 w-12 rounded-full sm:w-14"
                    style={{ backgroundColor: cardStyle.accent }}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F0E7] px-2 pb-28 pt-2 sm:px-2.5 sm:pb-24 sm:pt-12 lg:px-3 lg:pb-28 lg:pt-14">
        <div className="mx-auto w-full max-w-[1510px]">
          <div
            data-section-reveal
            ref={featuredCitiesSectionRef}
            className="section-reveal-up"
            style={{ animationDelay: "180ms" }}
          >
            <h3
              data-section-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="section-reveal-up text-center text-[30px] font-medium tracking-[-0.03em] text-[#173B6C] sm:text-[38px]"
            >
              Explore Admission Details in Your City
            </h3>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#173B6C] text-[24px] text-[#F4F0E7] transition-colors hover:bg-[#173B6C]/85 xl:inline-flex"
                onClick={handleFeaturedCityPrev}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M14.5 6 8.5 12l6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="grid min-w-0 flex-1 grid-cols-3 gap-3 sm:gap-4 xl:grid-cols-7">
                {visibleFeaturedCities.map((city, index) => (
                  <button
                    type="button"
                    key={`${city.name}-${featuredCityStartIndex}-${index}`}
                    onClick={() => handleOpenAdmissionModal(city.name)}
                    className={`text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                      featuredCitiesVisible
                        ? "translate-y-0 scale-100 opacity-100"
                        : "translate-y-6 scale-[0.94] opacity-0"
                    }`}
                    style={{ transitionDelay: `${120 + index * 70}ms` }}
                  >
                    <div
                      className={`relative mx-auto h-[74px] w-[82px] overflow-hidden rounded-[14px] bg-[#D39B44] shadow-[0_12px_26px_rgba(23,59,108,0.12)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[96px] sm:w-[116px] sm:rounded-[16px] ${
                        featuredCitiesVisible
                          ? "translate-y-0 scale-100"
                          : "translate-y-4 scale-[0.96]"
                      }`}
                      style={{ transitionDelay: `${160 + index * 70}ms` }}
                    >
                      <Image
                        src={city.image}
                        alt={city.name}
                        fill
                        sizes="(max-width: 639px) 82px, 116px"
                        className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          featuredCitiesVisible
                            ? "scale-100 opacity-100"
                            : "scale-[1.08] opacity-0"
                        }`}
                        style={{ transitionDelay: `${200 + index * 70}ms` }}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(184,92,56,0.25)_0%,rgba(184,92,56,0.58)_100%)]" />
                    </div>
                    <p
                      className={`mt-2 text-[13px] font-semibold text-[#173B6C] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-3 sm:text-[16px] ${
                        featuredCitiesVisible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3 opacity-0"
                      }`}
                      style={{ transitionDelay: `${240 + index * 70}ms` }}
                    >
                      {city.name}
                    </p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#173B6C] text-[24px] text-[#F4F0E7] transition-colors hover:bg-[#173B6C]/85 xl:inline-flex"
                onClick={handleFeaturedCityNext}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="m9.5 6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden bg-[#41644A] px-2 pb-18 pt-10 sm:px-2.5 sm:pb-24 sm:pt-14 lg:px-3 lg:pb-28 lg:pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(244,240,231,0.045)_0%,rgba(244,240,231,0)_24%,rgba(23,59,108,0.08)_58%,rgba(244,240,231,0.04)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(244,240,231,0.04)_1px,transparent_1px),linear-gradient(0deg,rgba(244,240,231,0.03)_1px,transparent_1px)] [background-size:84px_84px] opacity-40" />
        <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-72 rotate-[-8deg] bg-[linear-gradient(135deg,rgba(244,240,231,0.18)_0%,rgba(244,240,231,0.08)_44%,rgba(23,59,108,0.18)_45%,rgba(23,59,108,0)_72%)] opacity-70 [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <div className="pointer-events-none absolute -right-12 top-0 h-64 w-80 rotate-[6deg] bg-[linear-gradient(225deg,rgba(244,240,231,0.16)_0%,rgba(244,240,231,0.07)_42%,rgba(23,59,108,0.18)_43%,rgba(23,59,108,0)_74%)] opacity-[0.65] [clip-path:polygon(100%_0,100%_100%,0_0)]" />
        <div className="pointer-events-none absolute left-[12%] top-16 h-px w-[76%] rotate-[-5deg] bg-gradient-to-r from-transparent via-[#F4F0E7]/18 to-transparent" />
        <div className="pointer-events-none absolute left-[6%] top-[34%] h-px w-[88%] rotate-[7deg] bg-gradient-to-r from-transparent via-[#173B6C]/18 to-transparent" />
        <div className="pointer-events-none absolute bottom-[-18%] left-[-8%] h-72 w-[54%] rotate-[4deg] bg-[linear-gradient(18deg,rgba(244,240,231,0.12)_0%,rgba(244,240,231,0.04)_34%,rgba(23,59,108,0.16)_35%,rgba(23,59,108,0)_70%)] opacity-[0.55] [clip-path:polygon(0_0,100%_100%,0_100%)]" />

        <div className="relative z-10 mx-auto w-full max-w-[1510px]">
          <div className="mx-auto max-w-[1180px] text-center">
            <p
              data-section-reveal
              className="section-reveal-up text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F4F0E7]/85"
            >
              Beyond Boundaries
            </p>
            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading mt-5 text-[34px] font-medium leading-[0.98] tracking-[-0.05em] text-[#F4F0E7] sm:text-[46px] lg:text-[60px]"
            >
              <span className="font-mono font-light">Immerse yourself</span>{" "}
              <span className="font-extrabold text-[#D39B44]">
                in a Global
              </span>
              <span className="block font-extrabold text-[#D39B44]">
                Educational Experience
                <span className="text-[#F4F0E7]"> with peers</span>
              </span>
              <span className="block font-extrabold text-[#F4F0E7]">
                across states
              </span>
            </h2>
            <p
              data-section-reveal
              className="section-reveal-up mx-auto mt-6 max-w-[760px] text-[18px] leading-8 text-[#F4F0E7]/82"
              style={{ animationDelay: "120ms" }}
            >
              Discover collaborative programs, cultural exposure, research
              pathways, and future-ready learning experiences that connect
              students across regions.
            </p>
          </div>

          <div className="mt-14 flex flex-col gap-3 xl:flex-row xl:items-stretch">
            {aboutExperiencePillars.map((pillar, index) => {
              const isActive = index === activeAboutPillarIndex;

              return (
                <button
                  key={pillar.label}
                  type="button"
                  onMouseOver={() => setActiveAboutPillarIndex(index)}
                  className={`group relative overflow-hidden rounded-[18px] border text-left outline-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:outline-none focus-visible:ring-0 ${
                    isActive
                      ? "border-transparent bg-transparent shadow-[0_18px_50px_rgba(23,59,108,0.14)] xl:flex-[1.2]"
                      : "border-[#D39B44] bg-[#F4F0E7] hover:bg-[#F4F0E7] xl:w-[74px] xl:flex-[0_0_74px]"
                  } ${
                    aboutPillarsIntroVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 70}ms` }}
                  aria-pressed={isActive}
                >
                  <div
                    className={`relative min-h-[180px] xl:min-h-[560px] ${
                      isActive ? "" : "pointer-events-none"
                    }`}
                  >
                  <div
                    className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0 duration-300"
                    }`}
                  >
                      <div className="absolute inset-0">
                        <div
                          key={isActive ? pillar.image : `${pillar.image}-hidden`}
                          style={{
                            animation: isActive
                              ? "panelMediaReveal 680ms cubic-bezier(0.22,1,0.36,1) both"
                              : undefined,
                          }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={pillar.image}
                            alt={pillar.title}
                            fill
                            sizes="(max-width: 1279px) 100vw, 60vw"
                            className="object-cover"
                          />
                        </div>
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,59,108,0.02)_0%,rgba(23,59,108,0.06)_48%,rgba(23,59,108,0.64)_100%)]" />
                      </div>
                      <div
                        style={{
                          animation: isActive
                            ? "panelContentReveal 720ms cubic-bezier(0.22,1,0.36,1) both"
                            : undefined,
                        }}
                        className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-8"
                      >
                        <h3
                          style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                          className="text-[22px] font-extrabold leading-none tracking-[-0.04em] text-[#F4F0E7] sm:text-[30px] md:text-[36px] lg:text-[48px]"
                        >
                          {pillar.title}
                        </h3>
                        <div className="mt-2 h-px w-12 bg-[#F4F0E7]/70 sm:mt-3 sm:w-16 lg:mt-4" />
                        <p className="mt-3 max-w-[560px] text-[12px] leading-5 text-[#F4F0E7]/82 sm:mt-4 sm:text-[14px] sm:leading-6 lg:mt-5 lg:text-[17px]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`absolute inset-0 flex h-full w-full flex-col items-center justify-between px-2 py-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "translate-y-4 opacity-0 duration-300"
                          : "translate-y-0 opacity-100"
                      }`}
                    >
                      <span className="text-[36px] font-extralight leading-none text-[#D39B44] transition-transform duration-500 group-hover:rotate-90">
                        +
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-plus-jakarta-sans)",
                        }}
                        className="global-pillar-label text-center text-[18px] font-medium tracking-[-0.02em] text-[#173B6C] xl:text-[20px]"
                      >
                        {pillar.label}
                      </span>
                      <span className="h-5 w-px bg-[#D39B44]" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {isAdmissionModalOpen ? (
        <div
          onClick={handleCloseAdmissionModal}
          className={`fixed inset-0 z-[80] flex items-center justify-center px-4 py-6 backdrop-blur-[4px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isAdmissionModalClosing
              ? "bg-[#173B6C]/0 opacity-0"
              : "bg-[#173B6C]/58 opacity-100"
          }`}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`relative w-full max-w-[980px] overflow-hidden rounded-[28px] bg-[#F4F0E7] shadow-[0_28px_90px_rgba(23,59,108,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isAdmissionModalClosing
                ? "translate-y-6 scale-[0.94] opacity-0"
                : "translate-y-0 scale-100 opacity-100"
            }`}
          >
            <button
              type="button"
              aria-label="Close admission form"
              onClick={handleCloseAdmissionModal}
              className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D39B44] bg-[#F4F0E7] text-[#173B6C] transition-colors hover:bg-[#F4F0E7]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="m6 6 8 8M14 6l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div
              className={`border-b border-[#D39B44] px-6 py-6 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 ${
                isAdmissionModalClosing
                  ? "translate-y-2 opacity-0"
                  : "translate-y-0 opacity-100 delay-75"
              }`}
            >
              <h3
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                className="text-[28px] font-medium tracking-[-0.03em] text-[#173B6C]"
              >
                Admissions open
              </h3>
              <p className="mt-2 text-[14px] text-[#41644A]">
                Enquire for admission details in {admissionForm.city}.
              </p>
            </div>

            <form
              onSubmit={(event) => event.preventDefault()}
              className={`grid gap-5 px-6 py-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:grid-cols-2 sm:px-8 sm:py-8 ${
                isAdmissionModalClosing
                  ? "translate-y-3 opacity-0"
                  : "translate-y-0 opacity-100 delay-150"
              }`}
            >
              <label className="block">
                <span className="mb-2 block text-[15px] font-medium text-[#41644A]">
                  Parent Name*
                </span>
                <input
                  type="text"
                  value={admissionForm.parentName}
                  onChange={(event) =>
                    handleAdmissionFormChange("parentName", event.target.value)
                  }
                  className="h-12 w-full rounded-[16px] border border-[#D39B44] px-4 text-[15px] text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                />
              </label>

              <div className="block">
                <span className="mb-2 block text-[15px] font-medium text-[#41644A]">
                  Mobile*
                </span>
                <div className="grid grid-cols-[108px_minmax(0,1fr)] gap-3">
                  <input
                    type="text"
                    value={admissionForm.countryCode}
                    readOnly
                    aria-label="Country code"
                    className="h-12 rounded-[16px] border border-[#D39B44] px-4 text-[15px] text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile No"
                    value={admissionForm.mobile}
                    onChange={(event) =>
                      handleAdmissionFormChange("mobile", event.target.value)
                    }
                    className="h-12 rounded-[16px] border border-[#D39B44] px-4 text-[15px] text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                  />
                </div>
              </div>

              <label className="block">
                <span className="mb-2 block text-[15px] font-medium text-[#41644A]">
                  Email ID
                </span>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={admissionForm.email}
                  onChange={(event) =>
                    handleAdmissionFormChange("email", event.target.value)
                  }
                  className="h-12 w-full rounded-[16px] border border-[#D39B44] px-4 text-[15px] text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[15px] font-medium text-[#41644A]">
                  Academic Year*
                </span>
                <select
                  value={admissionForm.academicYear}
                  onChange={(event) =>
                    handleAdmissionFormChange("academicYear", event.target.value)
                  }
                  className="h-12 w-full rounded-[16px] border border-[#D39B44] bg-[#F4F0E7] px-4 text-[15px] font-medium text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                >
                  {academicYearOptions.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[15px] font-medium text-[#41644A]">
                  City*
                </span>
                <select
                  value={admissionForm.city}
                  onChange={(event) => {
                    const nextCity = event.target.value;
                    const nextBranches = admissionBranchesByCity[nextCity] ?? [];

                    setAdmissionForm((prev) => ({
                      ...prev,
                      city: nextCity,
                      branchName: nextBranches[0] ?? "",
                    }));
                  }}
                  className="h-12 w-full rounded-[16px] border border-[#D39B44] bg-[#F4F0E7] px-4 text-[15px] font-medium text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                >
                  {featuredCities.map((city) => (
                    <option key={city.name} value={city.name}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[15px] font-medium text-[#41644A]">
                  Branch Name*
                </span>
                <select
                  value={admissionForm.branchName}
                  onChange={(event) =>
                    handleAdmissionFormChange("branchName", event.target.value)
                  }
                  className="h-12 w-full rounded-[16px] border border-[#D39B44] bg-[#F4F0E7] px-4 text-[15px] font-medium text-[#173B6C] outline-none transition-colors focus:border-[#D39B44]"
                >
                  {selectedCityBranches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </label>

              <div className="sm:col-span-2 flex justify-end pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[54px] min-w-[220px] items-center justify-center rounded-[14px] bg-[#B85C38] px-8 text-[18px] font-bold text-[#F4F0E7] transition-colors duration-300 hover:bg-[#41644A]"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <section className="relative isolate overflow-hidden bg-[#FAF7F0] px-3 py-12 text-[#173B6C] sm:px-5 sm:py-16 lg:px-6 lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_4%,rgba(230,162,26,0.12)_0%,rgba(230,162,26,0)_26%),linear-gradient(180deg,#FCF8F1_0%,#FAF7F0_62%,#F6EFE3_100%)]" />
        <div className="pointer-events-none absolute right-[5%] top-8 hidden h-28 w-28 bg-[radial-gradient(circle,rgba(230,162,26,0.28)_1.8px,transparent_2.4px)] [background-size:16px_16px] opacity-80 md:block" />
        <div className="pointer-events-none absolute -left-[180px] top-24 hidden h-[330px] w-[330px] rounded-full bg-[#E8DEC8]/42 lg:block" />
        <div className="pointer-events-none absolute -bottom-[180px] -left-[120px] h-[310px] w-[470px] rounded-[50%] border border-[#E6A21A]/42" />
        <div className="pointer-events-none absolute -bottom-[210px] -right-[120px] hidden h-[360px] w-[560px] rounded-[50%] bg-[#E8DEC8]/34 lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-[1510px]">
          <div className="max-w-[900px]">
            <p
              data-section-reveal
              className="section-reveal-up inline-flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#B85C38] sm:text-[13px]"
            >
              Students Speak
              <span className="h-px w-7 bg-[#D39B44]" />
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-[#D39B44]"
              >
                <path d="m12 1.8 2.8 6 6.5.8-4.8 4.5 1.3 6.4-5.8-3.2-5.8 3.2 1.3-6.4-4.8-4.5 6.5-.8L12 1.8Z" />
              </svg>
              <span className="h-px w-16 bg-[#D39B44]" />
            </p>
            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading mt-4 text-[34px] font-light leading-[0.98] text-[#173B6C] sm:text-[46px] lg:text-[60px]"
            >
              <span className="font-extrabold">Pioneering</span>{" "}
              <span className="font-light">Success Stories</span>
            </h2>
            <p
              data-section-reveal
              className="section-reveal-up mt-4 max-w-[720px] text-[15px] leading-7 text-[#3C4650]/78 sm:text-[16px] sm:leading-8"
              style={{ animationDelay: "120ms" }}
            >
              Inspiring journeys from students who turned curiosity,
              dedication, and mentorship into achievements across academics,
              sports, and beyond.
            </p>
          </div>

          <div className="relative mt-8 lg:mt-9">
            <button
              type="button"
              onClick={() => cycleStudentStories(-1)}
              aria-label="Previous student story"
              className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#173B6C] text-[#F4F0E7] shadow-[0_16px_34px_rgba(23,59,108,0.18)] transition-all hover:-translate-x-[55%] hover:bg-[#B85C38] xl:inline-flex"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="M14.5 6 8.5 12l6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => cycleStudentStories(1)}
              aria-label="Next student story"
              className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#173B6C] text-[#F4F0E7] shadow-[0_16px_34px_rgba(23,59,108,0.18)] transition-all hover:translate-x-[55%] hover:bg-[#B85C38] xl:inline-flex"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
              >
                <path
                  d="m9.5 6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div
              ref={storyCarouselRef}
              className="flex snap-x snap-mandatory gap-5 overflow-hidden scroll-smooth xl:gap-7"
            >
              {studentStories.map((story, index) => (
                <article
                  key={`${story.name}-${index}`}
                  className="group relative min-w-full shrink-0 snap-start overflow-hidden rounded-[12px] bg-[#173B6C] shadow-[0_18px_38px_rgba(23,59,108,0.18)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 xl:min-w-[calc((100%_-_28px)/2)]"
                >
                  <div className="relative h-[360px] w-full sm:h-[430px] lg:h-[452px]">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="(max-width: 1279px) 100vw, 48vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(23,59,108,0.1)_0%,rgba(23,59,108,0)_100%)]" />
                    <div className="absolute left-0 top-0 flex h-[70px] w-[70px] items-center justify-center rounded-br-[22px] bg-[#F7B733] text-white shadow-[0_16px_30px_rgba(23,59,108,0.16)]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 48 48"
                        fill="none"
                        className="h-9 w-9"
                      >
                        <path
                          d="m7 17 17-7 17 7-17 7-17-7Z"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M13 21v9c4.8 4 17.2 4 22 0v-9"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M41 17v12"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(104deg,rgba(23,59,108,0.98)_0%,rgba(18,55,96,0.96)_58%,rgba(18,64,84,0.94)_100%)] px-5 pb-5 pt-4 text-[#F4F0E7] sm:px-8 sm:pb-6 sm:pt-5">
                      <div className="pointer-events-none absolute inset-y-0 right-8 w-[190px] bg-[radial-gradient(circle,rgba(230,162,26,0.16)_1.2px,transparent_1.8px)] [background-size:12px_12px] opacity-80" />
                      <div className="relative z-10 grid min-h-[124px] grid-cols-[minmax(0,1fr)_52px] items-end gap-4">
                        <div>
                          <h3
                            style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                            className="max-w-[540px] text-[25px] font-extrabold leading-[1.08] sm:text-[31px] lg:text-[34px]"
                          >
                            {story.quoteTitle}
                          </h3>
                          <span className="mt-4 block h-px w-10 bg-[#F7B733]" />
                          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.13em] text-[#F4F0E7]/86 sm:text-[14px]">
                            <span className="font-extrabold text-[#F7B733]">
                              {story.name}
                            </span>
                            <span className="mx-3 text-[#F4F0E7]/54">|</span>
                            {story.role}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setActiveStoryIndex(
                              Math.min(
                                index,
                                Math.max(
                                  studentStories.length - storyCardsPerView,
                                  0,
                                ),
                              ),
                            )
                          }
                          aria-label={`View ${story.name} story`}
                          className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all sm:h-14 sm:w-14 ${
                            index === activeStoryIndex
                              ? "border-[#F7B733] bg-[#F7B733] text-[#173B6C]"
                              : "border-[#F4F0E7]/70 bg-[#173B6C]/30 text-[#F4F0E7] hover:border-[#F7B733] hover:text-[#F7B733]"
                          }`}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-5 w-5"
                          >
                            <path
                              d="M5 12h14m-6-6 6 6-6 6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              {Array.from({
                length: Math.max(studentStories.length - storyCardsPerView + 1, 1),
              }).map((_, index) => (
                <button
                  key={`story-dot-${index}`}
                  type="button"
                  onClick={() => setActiveStoryIndex(index)}
                  aria-label={`Go to student stories ${index + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    index === activeStoryIndex
                      ? "w-5 bg-[#173B6C]"
                      : "w-2 bg-[#173B6C]/18 hover:bg-[#D39B44]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden bg-[#FBF4EA] px-2 pb-18 pt-8 text-[#173B6C] sm:px-2.5 sm:pb-24 sm:pt-12 lg:px-3 lg:pb-28 lg:pt-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D39B44]/70 to-transparent shadow-[0_0_22px_rgba(211,155,68,0.72)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-[radial-gradient(ellipse_at_top,rgba(211,155,68,0.18)_0%,rgba(211,155,68,0)_68%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgba(211,155,68,0.16)_0%,rgba(211,155,68,0)_32%),linear-gradient(180deg,#FFF8EF_0%,#FBF4EA_58%,#F8ECDC_100%)]" />
        <div className="pointer-events-none absolute right-0 top-28 h-80 w-52 bg-[radial-gradient(circle,rgba(211,155,68,0.42)_1px,transparent_1px)] [background-size:14px_14px] opacity-35" />
        <div className="pointer-events-none absolute bottom-[-150px] left-[-150px] h-[360px] w-[520px] rounded-[50%] border-[34px] border-[#F2A313]/28 blur-[12px]" />
        <div className="pointer-events-none absolute bottom-[-160px] right-[-110px] h-[320px] w-[560px] rounded-[50%] border-[42px] border-[#45674F]/24 blur-[12px]" />
        <div className="pointer-events-none absolute bottom-[-150px] right-[-160px] h-[260px] w-[500px] rounded-[50%] border-[28px] border-[#45674F]/18 blur-[12px]" />

        <div className="relative z-10 mx-auto w-full max-w-[1510px]">
          <div
            data-section-reveal
            className="section-reveal-up mx-auto max-w-[900px] text-center"
          >
            <p className="inline-flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#B85C38] sm:text-[13px]">
              <span className="h-px w-7 bg-[#D39B44]" />
              Campus
              <span className="inline-flex text-[#D39B44]">
                <CampusMomentIcon icon="spark" />
              </span>
              Moments
              <span className="h-px w-7 bg-[#D39B44]" />
            </p>
            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading mt-4 text-[34px] font-light leading-[0.98] tracking-[-0.05em] text-[#173B6C] sm:text-[46px] lg:text-[60px]"
            >
              <span className="font-extrabold text-[#173B6C]">
                A Glimpse Into{" "}
              </span>
              <span className="ml-2 font-extrabold text-[#D39B44] sm:ml-3 lg:ml-4">
                Campus Life
              </span>
            </h2>
            <p
              data-section-reveal
              className="campus-description-reveal mx-auto mt-4 max-w-[620px] text-[15px] leading-7 text-[#41644A] sm:text-[16px]"
              style={{ animationDelay: "140ms" }}
            >
              Experience a vibrant, safe and inspiring environment shaped by
              academics, arts, sports, and everyday student life.
            </p>
          </div>

          <div
            ref={campusGalleryRef}
            className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {campusGalleryItems.map((item, index) => (
              <article
                key={item.title}
                className={`campus-card-reveal group relative overflow-hidden rounded-[12px] bg-[#173B6C] shadow-[0_14px_34px_rgba(23,59,108,0.18)] ${
                  campusGalleryVisible ? "is-visible" : ""
                }`}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,59,108,0.02)_0%,rgba(23,59,108,0.18)_48%,rgba(23,59,108,0.86)_100%)]" />
                  <div
                    className={`section-reveal-up absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-4 sm:p-5 ${
                      campusGalleryVisible ? "is-visible" : ""
                    }`}
                    style={{ animationDelay: `${index * 90 + 120}ms` }}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F4D97] text-[#F4F0E7] shadow-[0_10px_22px_rgba(15,77,151,0.28)]">
                        <CampusMomentIcon icon={item.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F4F0E7]/72">
                          {item.category}
                        </p>
                        <h3
                          style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                          className="truncate text-[18px] font-extrabold tracking-[-0.03em] text-[#F4F0E7] sm:text-[21px]"
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-6 w-6 shrink-0 text-[#F4F0E7]/92 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path
                        d="m9.5 6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex h-13 min-w-[210px] items-center justify-center gap-4 rounded-[14px] bg-[#173B6C] px-7 text-[15px] font-extrabold !text-white shadow-[0_14px_28px_rgba(23,59,108,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0F4D97]"
            >
              View All Moments
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#FAF7F0] px-3 py-12 text-[#173B6C] sm:px-5 sm:py-16 lg:px-6 lg:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(230,162,26,0.12)_0%,rgba(230,162,26,0)_28%),linear-gradient(180deg,#FCF8F1_0%,#FAF7F0_58%,#F7F0E5_100%)]" />
        <div className="pointer-events-none absolute left-[6%] top-24 hidden h-20 w-12 bg-[radial-gradient(circle,rgba(230,162,26,0.28)_2px,transparent_2.8px)] [background-size:16px_16px] opacity-75 md:block" />
        <div className="pointer-events-none absolute right-[7%] top-24 hidden h-20 w-12 bg-[radial-gradient(circle,rgba(230,162,26,0.28)_2px,transparent_2.8px)] [background-size:16px_16px] opacity-75 md:block" />
        <div className="pointer-events-none absolute -left-[170px] top-24 hidden h-[310px] w-[310px] rounded-full bg-[#E8DEC8]/44 lg:block" />
        <div className="pointer-events-none absolute -right-[160px] top-24 hidden h-[330px] w-[330px] rounded-full bg-[#E8DEC8]/38 lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-[1510px]">
          <div className="mx-auto max-w-[920px] text-center">
            <p
              data-section-reveal
              className="section-reveal-up inline-flex items-center justify-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#B85C38] sm:text-[13px]"
            >
              <span className="h-px w-7 bg-[#D39B44]" />
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="M16 62c13-8 18.2-17.4 12.4-28.2C23.2 24 28.2 12.7 46 2h10C38.8 12.1 33.6 22.3 39 32.1 45.7 44.2 40.2 54.4 26.5 62H16Z"
                  fill="#F1B718"
                />
                <path
                  d="M26.5 62c13.7-7.6 19.2-17.8 12.5-29.9C33.6 22.3 38.8 12.1 56 2h-8.3C32.2 11.2 27.8 21.1 32.8 30.4 39 41.8 33.9 51.5 20.5 62h6Z"
                  fill="#5D6172"
                />
                <path
                  d="M40.8 12.3c-1 1.1-1.8 2.2-2.5 3.3M35.2 22.3c-.1 1.4.1 2.7.7 4M39.2 34.2c.8 1.2 1.3 2.5 1.7 3.8M40.8 45.6c-.4 1.3-1 2.5-1.8 3.7M34.9 55.1c-1 1-2.1 1.9-3.4 2.9"
                  stroke="#F4F0E7"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeDasharray="1 6"
                />
              </svg>
              Explore Our
              <span className="h-px w-7 bg-[#D39B44]" />
            </p>
            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading mt-4 text-[34px] font-extrabold leading-[0.98] text-[#173B6C] sm:text-[46px] lg:text-[60px]"
            >
              <span>Branch Network</span>
            </h2>
            <p
              data-section-reveal
              className="section-reveal-up mx-auto mt-4 max-w-[740px] text-[15px] leading-7 text-[#3C4650]/78 sm:text-[16px] sm:leading-8"
              style={{ animationDelay: "120ms" }}
            >
              Find Sri Chaitanya campuses by board, state, city, and branch,
              then browse schools, colleges, and coaching centers available in
              that region.
            </p>
          </div>

          <div
            data-section-reveal
            className="section-reveal-up mt-8 rounded-[20px] border border-white/70 bg-white/58 p-3 shadow-[0_18px_44px_rgba(23,59,108,0.10)] backdrop-blur-sm"
            style={{ animationDelay: "160ms" }}
          >
            <div className="grid gap-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_150px]">
              <label className="relative flex min-h-[72px] items-center gap-3 rounded-[14px] border border-[#E8DEC8]/80 bg-[#FFFDF8]/86 px-4 shadow-[0_10px_24px_rgba(23,59,108,0.06)]">
                <span className="shrink-0 text-[#D39B44]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                    <path d="m3 8.5 9-4 9 4-9 4-9-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M6 11v5c3.2 2.4 8.8 2.4 12 0v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium text-[#3C4650]/72">Board</span>
                  <select
                    defaultValue="cbse"
                    className="mt-1 w-full appearance-none bg-transparent pr-7 text-[15px] font-extrabold text-[#173B6C] outline-none"
                  >
                    <option value="cbse">CBSE</option>
                    <option value="state-board">State Board</option>
                    <option value="icse">ICSE</option>
                  </select>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#173B6C]">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </label>

              <label className="relative flex min-h-[72px] items-center gap-3 rounded-[14px] border border-[#E8DEC8]/80 bg-[#FFFDF8]/86 px-4 shadow-[0_10px_24px_rgba(23,59,108,0.06)]">
                <span className="shrink-0 text-[#D39B44]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                    <path d="M12 21s6-5.1 6-11a6 6 0 0 0-12 0c0 5.9 6 11 6 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M12 12a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium text-[#3C4650]/72">State</span>
                  <select
                    defaultValue="telangana"
                    className="mt-1 w-full appearance-none bg-transparent pr-7 text-[15px] font-extrabold text-[#173B6C] outline-none"
                  >
                    <option value="telangana">Telangana</option>
                    <option value="andhra-pradesh">Andhra Pradesh</option>
                    <option value="karnataka">Karnataka</option>
                  </select>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#173B6C]">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </label>

              <label className="relative flex min-h-[72px] items-center gap-3 rounded-[14px] border border-[#E8DEC8]/80 bg-[#FFFDF8]/86 px-4 shadow-[0_10px_24px_rgba(23,59,108,0.06)]">
                <span className="shrink-0 text-[#D39B44]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                    <path d="M4 20h16M6 20V9l6-3 6 3v11M9 20v-4h6v4M9 11h.01M12 11h.01M15 11h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium text-[#3C4650]/72">City</span>
                  <select
                    defaultValue="hyderabad"
                    className="mt-1 w-full appearance-none bg-transparent pr-7 text-[15px] font-extrabold text-[#173B6C] outline-none"
                  >
                    <option value="hyderabad">Hyderabad</option>
                    <option value="rangareddy">Rangareddy</option>
                    <option value="secunderabad">Secunderabad</option>
                  </select>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#173B6C]">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </label>

              <label className="relative flex min-h-[72px] items-center gap-3 rounded-[14px] border border-[#E8DEC8]/80 bg-[#FFFDF8]/86 px-4 shadow-[0_10px_24px_rgba(23,59,108,0.06)]">
                <span className="shrink-0 text-[#D39B44]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                    <path d="M4 20h16M6 20V8h5v12M13 20V5h5v15M8.5 11h.01M8.5 15h.01M15.5 9h.01M15.5 13h.01M15.5 17h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium text-[#3C4650]/72">Branch / Area</span>
                  <select
                    defaultValue="ameerpet"
                    className="mt-1 w-full appearance-none bg-transparent pr-7 text-[15px] font-extrabold text-[#173B6C] outline-none"
                  >
                    <option value="ameerpet">Ameerpet</option>
                    <option value="kukatpally">Kukatpally</option>
                    <option value="dilsukhnagar">Dilsukhnagar</option>
                    <option value="miyapur">Miyapur</option>
                  </select>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#173B6C]">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </label>

              <button
                type="button"
                className="inline-flex min-h-[72px] items-center justify-center gap-3 rounded-[14px] bg-[#173B6C] px-6 text-[16px] font-semibold text-[#F4F0E7] shadow-[0_14px_28px_rgba(23,59,108,0.20)] transition-colors duration-200 hover:bg-[#0F4D97]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path d="m21 21-4.2-4.2M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Search
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,1fr)_520px]">
            <article
              data-section-reveal
              className="section-reveal-left overflow-hidden rounded-[18px] border border-white/70 bg-white/68 shadow-[0_18px_42px_rgba(23,59,108,0.10)]"
              style={{ animationDelay: "220ms" }}
            >
              <div className="relative h-[360px] overflow-hidden sm:h-[450px] lg:h-[510px]">
                <iframe
                  title="Sri Chaitanya branches map demo"
                  src="https://www.google.com/maps?q=Hyderabad,+Telangana&z=11&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center text-[#173B6C]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-12 w-12 drop-shadow-[0_8px_12px_rgba(23,59,108,0.25)]">
                    <path d="M12 22s7-6.1 7-13A7 7 0 0 0 5 9c0 6.9 7 13 7 13Z" fill="#173B6C" />
                    <circle cx="12" cy="9" r="2.6" fill="#F4F0E7" />
                  </svg>
                  <span className="mt-1 rounded-full bg-white/86 px-3 py-1 text-[15px] font-extrabold shadow-[0_8px_18px_rgba(23,59,108,0.12)]">
                    Hyderabad
                  </span>
                </div> */}
                <div className="absolute bottom-7 right-6 overflow-hidden rounded-[10px] bg-white shadow-[0_12px_24px_rgba(23,59,108,0.16)]">
                  <button type="button" aria-label="Zoom in" className="flex h-12 w-12 items-center justify-center text-[28px] font-semibold text-[#173B6C]">
                    +
                  </button>
                  <span className="block h-px bg-[#E8DEC8]" />
                  <button type="button" aria-label="Zoom out" className="flex h-12 w-12 items-center justify-center text-[28px] font-semibold text-[#173B6C]">
                    -
                  </button>
                </div>
              </div>
            </article>

            <aside
              data-section-reveal
              className="section-reveal-right rounded-[18px] border border-white/70 bg-white/68 p-4 text-[#173B6C] shadow-[0_18px_42px_rgba(23,59,108,0.10)] sm:p-6"
              style={{ animationDelay: "260ms" }}
            >
              <div
                data-section-reveal
                className="section-reveal-up flex flex-nowrap gap-2 overflow-x-auto pb-1"
                style={{ animationDelay: "300ms" }}
              >
                <button
                  type="button"
                  className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] bg-[#173B6C] px-4 text-[13px] font-semibold text-[#F4F0E7] shadow-[0_10px_22px_rgba(23,59,108,0.16)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path d="M4 20h16M6 20V8h5v12M13 20V5h5v15M8.5 11h.01M8.5 15h.01M15.5 9h.01M15.5 13h.01M15.5 17h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Schools
                </button>
                <button
                  type="button"
                  className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-[#E8DEC8] bg-[#FFFDF8] px-4 text-[13px] font-semibold text-[#173B6C] shadow-[0_8px_18px_rgba(23,59,108,0.06)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path d="m3 8.5 9-4 9 4-9 4-9-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M6 11v5c3.2 2.4 8.8 2.4 12 0v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  Colleges
                </button>
                <button
                  type="button"
                  className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-[#E8DEC8] bg-[#FFFDF8] px-4 text-[13px] font-semibold text-[#173B6C] shadow-[0_8px_18px_rgba(23,59,108,0.06)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path d="M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0ZM4 20c1-3 3.7-5 8-5s7 2 8 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  Coaching Centers
                </button>
              </div>

              <div className="mt-6 max-h-[390px] overflow-y-auto pr-2">
                {branchLocations.slice(0, 4).map((branch, index) => (
                  <article
                    key={branch.name}
                    data-section-reveal
                    className="section-reveal-up border-b border-[#E8DEC8]/80 py-5 last:border-b-0"
                    style={{ animationDelay: `${340 + index * 75}ms` }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex min-w-0 gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D8E9FA] text-[#173B6C]">
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                            <path d="M4 20h16M6 20V8h5v12M13 20V5h5v15M8.5 11h.01M8.5 15h.01M15.5 9h.01M15.5 13h.01M15.5 17h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[17px] font-extrabold leading-snug text-[#173B6C]">
                            {branch.name}
                          </h3>
                          <p className="mt-2 flex max-w-[380px] gap-1.5 text-[13px] leading-6 text-[#3C4650]/78">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="mt-1 h-4 w-4 shrink-0 text-[#173B6C]">
                              <path d="M12 21s6-5.1 6-11a6 6 0 0 0-12 0c0 5.9 6 11 6 11Z" stroke="currentColor" strokeWidth="2" />
                              <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            {branch.address}
                          </p>
                        </div>
                      </div>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6 shrink-0 text-[#173B6C]">
                        <path d="m9.5 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </article>
                ))}
              </div>

            </aside>
          </div>

        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#D39B44] px-2 py-10 sm:px-2.5 sm:py-14 lg:px-3 lg:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(132deg,rgba(244,240,231,0.18)_0%,rgba(244,240,231,0)_30%,rgba(23,59,108,0.12)_72%,rgba(244,240,231,0.08)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(244,240,231,0.09)_0px,rgba(244,240,231,0.09)_1px,transparent_1px,transparent_18px)] opacity-[0.16]" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-[38%] min-w-[340px] rotate-[-8deg] bg-[linear-gradient(135deg,rgba(244,240,231,0.28)_0%,rgba(244,240,231,0.1)_40%,rgba(184,92,56,0.15)_41%,rgba(184,92,56,0)_74%)] opacity-[0.72] [clip-path:polygon(0_0,100%_0,0_100%)]" />
        <div className="pointer-events-none absolute -right-24 bottom-[-22%] h-80 w-[48%] min-w-[360px] rotate-[8deg] bg-[linear-gradient(25deg,rgba(244,240,231,0.2)_0%,rgba(244,240,231,0.08)_34%,rgba(23,59,108,0.14)_35%,rgba(23,59,108,0)_74%)] opacity-[0.58] [clip-path:polygon(0_0,100%_100%,0_100%)]" />
        <div className="pointer-events-none absolute left-[12%] top-[24%] h-px w-[76%] rotate-[5deg] bg-gradient-to-r from-transparent via-[#F4F0E7]/28 to-transparent" />
        <div className="pointer-events-none absolute left-[8%] top-[62%] h-px w-[84%] rotate-[-6deg] bg-gradient-to-r from-transparent via-[#173B6C]/16 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1320px]">
          <div className="mx-auto max-w-[980px] text-center">
            <p className="text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F4F0E7]/85">
              Stay Connected
            </p>
            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading mt-4 text-[34px] font-light leading-[0.98] tracking-[-0.05em] text-[#F4F0E7] sm:text-[46px] lg:text-[60px]"
            >
              <span className="font-light text-[#F4F0E7]">Latest</span>
              <span className="ml-2 font-extrabold text-[#173B6C] sm:ml-3 lg:ml-4">
                Social Media
              </span>
              <span className="ml-2 font-extrabold text-[#F4F0E7] sm:ml-3 lg:ml-4">News</span>
            </h2>
            <p
              data-section-reveal
              className="section-reveal-up mx-auto mt-4 max-w-[680px] text-[15px] leading-7 text-[#F4F0E7]/82 sm:text-[16px]"
            >
              Catch the newest highlights from our social channels, including
              student achievements, campus events, academic milestones, and
              everyday stories from Sri Chaitanya life.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {socialNewsItems.map((item, index) => (
              <article
                key={`${item.platform}-${item.title}`}
                data-section-reveal
                className="section-reveal-up overflow-hidden rounded-[18px] bg-[#F4F0E7] shadow-[0_12px_28px_rgba(23,59,108,0.10)]"
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <div className="relative h-[170px] w-full sm:h-[210px] lg:aspect-[16/9] lg:h-auto">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,59,108,0.04)_0%,rgba(23,59,108,0.12)_45%,rgba(23,59,108,0.74)_100%)]" />
                </div>

                <div className="p-4 lg:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#41644A] sm:text-[12px]">
                    {item.handle}
                  </p>
                  <h3
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                    className="mt-2 text-[20px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#173B6C] sm:text-[22px] lg:text-[24px]"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#41644A] lg:text-[14px] lg:leading-7">
                    {item.description}
                  </p>
                  <Link
                    href="/"
                    className="mt-4 inline-flex items-center gap-3 text-[13px] font-semibold text-[#D39B44] transition-colors hover:text-[#41644A] lg:text-[14px]"
                  >
                    View Update
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* <section className="bg-[#F4F0E7] px-2 py-18 sm:px-2.5 sm:py-24 lg:px-3 lg:py-28">
        <div className="mx-auto w-full max-w-[1510px]">
          <div className="max-w-[980px]">
            <h2
              data-wave-reveal
              style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
              className="wave-reveal-heading text-[34px] font-light leading-[1.08] tracking-[-0.055em] text-[#173B6C] sm:text-[46px] lg:text-[60px]"
            >
              <span className="font-light">Why Should You Choose</span>
                <span className="mt-2 block font-extrabold">
                  Sri Chaitanya Schools?
                </span>
            </h2>
          </div>

          <div className="divide-y divide-[#173B6C]/18">
            {whyChooseItems.map((item, index) => {
              const isActive = index === activeWhyChooseIndex;

              return (
                <article
                  key={item.number}
                  data-section-reveal
                  className="section-reveal-up cursor-pointer py-8 transition-colors"
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveWhyChooseIndex(index)}
                    className="grid w-full items-center gap-6 text-left sm:grid-cols-[110px_minmax(0,1fr)_48px]"
                  >
                    <div
                      style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                      className={`text-[60px] font-extrabold leading-none tracking-[-0.04em] transition-colors ${
                        isActive ? "text-[#F4F0E7]" : "text-[#F4F0E7]"
                      }`}
                    >
                      {item.number}
                    </div>
                    <h3
                      style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                      className={`max-w-[760px] text-[24px] font-extrabold leading-[1.06] tracking-[-0.04em] transition-colors sm:text-[24px] ${
                        isActive ? "text-[#173B6C]" : "text-[#173B6C]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`justify-self-start text-[42px] font-light leading-none transition-all duration-500 ease-out sm:justify-self-end ${
                        isActive
                          ? "translate-x-1 scale-110 text-[#173B6C]"
                          : "translate-x-0 scale-100 text-[#173B6C]"
                      }`}
                    >
                      ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¾Ãƒâ€šÃ‚Â¢
                    </span>
                  </button>

                  <div
                    className={`grid overflow-hidden transition-[grid-template-rows,opacity,margin] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "mt-8 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-70"
                    }`}
                  >
                    <div className="min-h-0">
                      <div className="grid gap-8 xl:grid-cols-[110px_minmax(0,1fr)_540px] xl:items-center">
                        <div />
                        <div
                          className={`max-w-[620px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive ? "translate-y-0 opacity-100 delay-75" : "translate-y-3 opacity-0"
                          }`}
                        >
                          <div
                            className={`h-px w-14 origin-left bg-[#173B6C] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isActive ? "scale-x-100" : "scale-x-0"
                            }`}
                          />
                          <p className="mt-6 text-[18px] leading-8 text-[#41644A]">
                            {item.description}
                          </p>
                        </div>

                        <div
                          className={`grid gap-4 sm:grid-cols-2 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive ? "translate-y-0 opacity-100 delay-150" : "translate-y-4 opacity-0"
                          }`}
                        >
                          {item.images?.map((image, imageIndex) => (
                            <article
                              key={`${item.number}-${image}`}
                              className="overflow-hidden rounded-[12px] bg-[#F4F0E7] shadow-[0_14px_34px_rgba(23,59,108,0.10)]"
                            >
                              <div className="relative aspect-[4/5] w-full">
                                <Image
                                  src={image}
                                  alt={`Why choose Sri Chaitanya visual ${imageIndex + 1}`}
                                  fill
                                  sizes="(max-width: 1279px) 100vw, 24vw"
                                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                                />
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section> */}

      <section className="mt-8 bg-[#F4F0E7] px-3 pb-16 sm:mt-10 sm:px-5 sm:pb-20 lg:mt-12 lg:px-8 lg:pb-24">
        <div className="mx-auto w-full max-w-[1180px]">
          <div className="relative aspect-[1465/386] overflow-hidden rounded-[22px] bg-transparent shadow-[0_22px_54px_rgba(23,59,108,0.14)] sm:rounded-[24px]">
            <Image
              src="/belowbanner.png"
              alt="Sri Chaitanya admission banner"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <FooterGallery />

      <Footer>
        <div className="footer-wave-divider pointer-events-none absolute inset-x-0 top-[-6px] z-20 h-[122px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 122"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <filter id="footerWaveGlow" x="-8%" y="-80%" width="116%" height="260%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feColorMatrix
                  in="blur"
                  type="matrix"
                  values="1 0 0 0 0.82 0 1 0 0 0.93 0 0 1 0 1 0 0 0 0.78 0"
                />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="footerGoldGlow" x="-8%" y="-120%" width="116%" height="340%">
                <feGaussianBlur stdDeviation="4.5" result="goldBlur" />
                <feColorMatrix
                  in="goldBlur"
                  type="matrix"
                  values="1 0 0 0 0.95 0 1 0 0 0.68 0 0 1 0 0.2 0 0 0 0.72 0"
                />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient
                id="footerWaveShimmerGradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="1440"
                y1="0"
                y2="0"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M0 49C214 35 352 83 544 78C702 74 810 43 958 31C1137 17 1262 33 1440 48V122H0Z"
              className="footer-wave-ambient"
              fill="#0b3d7700"
              opacity="0.34"
            />
            <path
              d="M0 70C220 43 356 93 552 94C724 95 823 57 982 45C1151 33 1265 47 1440 62V122H0Z"
              className="footer-wave-fill"
              fill="#072547"
            />
            <path
              d="M0 43C214 31 352 75 544 70C702 66 810 38 958 27C1137 13 1262 28 1440 43"
              className="footer-wave-gold"
              fill="none"
              filter="url(#footerGoldGlow)"
              stroke="#F2B947"
              strokeLinecap="round"
              strokeWidth="8"
            />
            <path
              d="M0 43C214 31 352 75 544 70C702 66 810 38 958 27C1137 13 1262 28 1440 43"
              className="footer-wave-shimmer"
              fill="none"
              stroke="url(#footerWaveShimmerGradient)"
              strokeLinecap="round"
              strokeWidth="5"
            />
            <path
              d="M0 58C220 36 367 87 560 88C730 89 822 53 982 42C1150 30 1268 43 1440 57"
              className="footer-wave-glow"
              fill="none"
              filter="url(#footerWaveGlow)"
              opacity="1"
              stroke="#F7FBFF"
              strokeLinecap="round"
              strokeWidth="4"
            />
          </svg>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(244,240,231,0.035)_1px,transparent_1px)] [background-size:295px_100%]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(3,26,52,0)_0%,rgba(3,26,52,0.36)_100%)]" />

        <div className="relative z-10 w-full px-5 pb-14 pt-32 sm:px-10 sm:pb-16 sm:pt-34 lg:px-12 lg:pt-36 xl:px-14 2xl:px-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.72fr_1.15fr_0.95fr] lg:gap-0">
            <div className="w-full lg:pl-10 xl:pl-20">
              <div className="flex items-center gap-4">
                <div className="flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-full border border-[#D39B44]/65 bg-[#173B6C] shadow-[0_0_0_5px_rgba(211,155,68,0.16)]">
                  <Image
                    src="/logos/logo_transparent_fixed.png"
                    alt="Sri Chaitanya Schools logo"
                    width={68}
                    height={68}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2
                    style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                    className="text-[22px] font-extrabold tracking-[-0.035em] text-[#F4F0E7]"
                  >
                    Sri Chaitanya
                  </h2>
                  <p className="mt-1 text-[14px] font-extrabold text-[#F2B947]">
                    Madhapur, Hyderabad
                  </p>
                </div>
              </div>
              <div className="mt-5 h-[2px] w-9 bg-gradient-to-r from-[#F2B947] to-transparent" />

              <p className="mt-6 w-full text-[15.5px] leading-7 text-[#F4F0E7]/88">
                Transforming education since 1986. Shaping future leaders
                through innovation, excellence, and holistic development across
                156+ branches nationwide.
              </p>

              <div className="mt-6 flex flex-nowrap gap-4">
                {footerSocialLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2B947]/70 bg-transparent text-[#F2B947] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2B947] hover:text-[#082247]"
                  >
                    <FooterSocialIcon icon={item.icon} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col lg:border-l lg:border-[#12375F]/80 lg:pl-8">
              <h3
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                className="text-[19px] font-extrabold tracking-[-0.03em] text-[#F4F0E7]"
              >
                Quick Links
              </h3>
              <div className="mt-4 h-[2px] w-8 bg-gradient-to-r from-[#F2B947] to-transparent" />
              <div className="mt-5 space-y-4">
                {footerQuickLinks.map((item) => (
                  <Link
                    key={item}
                    href="/"
                    className="flex items-center gap-4 text-[14px] font-medium text-[#F4F0E7]/84 transition-colors hover:text-[#F2B947]"
                  >
                    <span aria-hidden="true" className="text-[18px] text-[#F4F0E7]/88">
                      &#8250;
                    </span>
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:border-l lg:border-[#12375F]/80 lg:pl-8">
              <h3
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                className="text-[19px] font-extrabold tracking-[-0.03em] text-[#F4F0E7]"
              >
                Nearby Branches
              </h3>
              <div className="mt-4 h-[2px] w-8 bg-gradient-to-r from-[#F2B947] to-transparent" />

              <div className="mt-5 flex items-center gap-3 text-[13px] text-[#F4F0E7]/86">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-[#F4F0E7]" fill="none">
                  <path d="M12 21s6-5.15 6-11a6 6 0 0 0-12 0c0 5.85 6 11 6 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 10.5h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <span>Near Hyderabad</span>
                <span className="rounded-full bg-[#4D8B4A] px-3 py-1 text-[10px] font-extrabold text-[#F4F0E7]">
                  Popular
                </span>
              </div>

              <div className="mt-5 max-w-[316px] overflow-hidden rounded-[12px] border border-[#F4F0E7]/10 bg-[#122F58]/84 shadow-[inset_0_1px_0_rgba(244,240,231,0.07)]">
                {footerBranches.map((branch) => (
                  <article
                    key={branch.name}
                    className="border-b border-[#F4F0E7]/8 px-3 py-2.5 last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-[44px] w-[56px] shrink-0 overflow-hidden rounded-[7px]">
                        <Image
                          src={branch.image}
                          alt={branch.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-[13.5px] text-[#F4F0E7]">
                          {branch.name}
                        </h4>
                        <p className="mt-1 text-[12.5px] text-[#F4F0E7]/78">
                          {branch.area}
                        </p>
                      </div>
                      <span className="ml-2 shrink-0 text-[13px] font-extrabold text-[#F4F0E7]">
                        <span className="text-[#F7B733]">{"\u2605"}</span> {branch.rating}
                      </span>
                    </div>
                  </article>
                ))}
                <Link
                  href="/"
                  className="flex h-[40px] items-center justify-center gap-3 border-t border-[#F4F0E7]/8 text-[13.5px] font-extrabold !text-[#F2B947] transition-colors hover:text-[#FFFF]"
                >
                  View All Branches
                  <span aria-hidden="true" className="text-[20px] leading-none">
                    &#8594;
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:border-l lg:border-[#12375F]/80 lg:pl-8">
              <h3
                style={{ fontFamily: "var(--font-plus-jakarta-sans)" }}
                className="text-[19px] font-extrabold tracking-[-0.03em] text-[#F4F0E7]"
              >
                Categories
              </h3>
              <div className="mt-4 h-[2px] w-8 bg-gradient-to-r from-[#F2B947] to-transparent" />
              <div className="mt-6 space-y-5">
                {footerCategories.map((item) => (
                  <Link
                    key={item}
                    href="/"
                    className="flex items-center gap-4 text-[14px] font-medium text-[#F4F0E7]/84 transition-colors hover:text-[#F2B947]"
                  >
                    <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F2B947]/16 bg-[#0A2549] text-[#F2B947]">
                      <FooterCategoryIcon label={item} />
                    </span>
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Footer>
    </main>
  );
}



