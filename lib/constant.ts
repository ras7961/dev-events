export interface EventItem {
  id: string;
  // Props expected by EventCard (spread directly into the component)
  title: string;
  image: string; // required by EventCard
  slug: string; // used for routing to a detail page

  // Additional metadata useful elsewhere in the app
  date: string; // human-friendly date (e.g. "Oct 6–9, 2026")
  time: string; // human-friendly time (e.g. "All day" or "9:00 AM – 5:00 PM")
  location: string; // full location string used by EventCard and listings
  city?: string;
  country?: string;
  url?: string;
  description?: string;
  tags?: string[];
}

export const events: EventItem[] = [
  {
    id: "kubecon-cloudnative-2026-na",
    title: "KubeCon + CloudNativeCon North America 2026",
    slug: "kubecon-cloudnative-2026-na",
    date: "Oct 6–9, 2026",
    time: "All day",
    location: "San Diego Convention Center, San Diego, CA, USA",
    city: "San Diego",
    country: "USA",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/",
    description:
      "The largest gathering of the Kubernetes and cloud native community: talks, hands-on workshops, and an expo covering the cloud-native ecosystem.",
    tags: ["kubernetes", "cloud-native", "devops"],
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "aws-reinvent-2026",
    title: "AWS re:Invent 2026",
    slug: "aws-reinvent-2026",
    date: "Nov 29 – Dec 3, 2026",
    time: "All day",
    location: "Las Vegas, NV, USA",
    city: "Las Vegas",
    country: "USA",
    url: "https://reinvent.awsevents.com/",
    description:
      "Cloud leadership sessions, deep technical talks, hands-on labs, and training across the AWS ecosystem.",
    tags: ["aws", "cloud", "architecture"],
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "reactconf-2026",
    title: "ReactConf 2026",
    slug: "reactconf-2026",
    date: "Sep 15–16, 2026",
    time: "9:00 AM – 5:00 PM",
    location: "Austin Convention Center, Austin, TX, USA",
    city: "Austin",
    country: "USA",
    url: "https://reactconf.com/",
    description:
      "Official conference for React developers: new feature talks, ecosystem updates, and community workshops.",
    tags: ["react", "frontend", "javascript"],
    image:
      "https://images.unsplash.com/photo-1521747116042-5a810fda9664?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pycon-usa-2027",
    title: "PyCon US 2027",
    slug: "pycon-us-2027",
    date: "Apr 21–29, 2027",
    time: "Varies (talks, tutorials, sprints)",
    location: "Salt Palace Convention Center, Salt Lake City, UT, USA",
    city: "Salt Lake City",
    country: "USA",
    url: "https://us.pycon.org/",
    description:
      "Annual gathering for the Python community with talks, tutorials, and community sprints.",
    tags: ["python", "data", "machine-learning"],
    image:
      "https://images.unsplash.com/photo-1508873699372-7ae4c2f7f36f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "hackzurich-2026",
    title: "HackZurich 2026",
    slug: "hackzurich-2026",
    date: "Sep 4–6, 2026",
    time: "48 hours",
    location: "ETH Zurich / Old Kraftwerk, Zurich, Switzerland",
    city: "Zurich",
    country: "Switzerland",
    url: "https://www.hackzurich.com/",
    description:
      "One of Europe\'s largest hackathons where students and professionals build prototypes over a weekend.",
    tags: ["hackathon", "prototype", "innovation"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "jsconf-eu-2026",
    title: "JSConf EU 2026",
    slug: "jsconf-eu-2026",
    date: "May 7–9, 2026",
    time: "All day",
    location: "Berlin, Germany",
    city: "Berlin",
    country: "Germany",
    url: "https://jsconf.eu/",
    description:
      "Community-driven conference focused on the future of JavaScript and the web platform.",
    tags: ["javascript", "web", "frontend"],
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "hackmit-2026",
    title: "HackMIT 2026",
    slug: "hackmit-2026",
    date: "Nov 7–8, 2026",
    time: "48 hours",
    location: "Massachusetts Institute of Technology, Cambridge, MA, USA",
    city: "Cambridge",
    country: "USA",
    url: "https://hackmit.org/",
    description:
      "Student-run hackathon focused on learning, building, and mentorship for college students worldwide.",
    tags: ["hackathon", "students", "mentorship"],
    image:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "kubecon-cloudnative-2026-eu",
    title: "KubeCon + CloudNativeCon Europe 2026",
    slug: "kubecon-cloudnative-2026-eu",
    date: "May 19–21, 2026",
    time: "All day",
    location: "Paris Expo Porte de Versailles, Paris, France",
    city: "Paris",
    country: "France",
    url: "https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/",
    description:
      "European edition of KubeCon: technical sessions and hands-on tutorials for cloud native developers and operators.",
    tags: ["kubernetes", "cloud", "devops"],
    image:
      "https://images.unsplash.com/photo-1545239703-8f7b69a02f39?auto=format&fit=crop&w=1200&q=80",
  },
];

export default events;
