// Information for each district. Edit the text between the quotation marks.
// Leave "" (or [] for deacons) if you don't have it yet.
// Don't change "slug" or "name".

// Builds the standard "About" text used by every district.
// kind is "vibrant" or "new".
const about = (name, kind) =>
  `${name} District is a ${kind} District Fellowship.\nThe main aim of the fellowship is to bring together all members of ${name} District in giving of themselves, their time and resources in the service of our Lord Jesus Christ.`;

export const districts = [
  {
    slug: "central",
    name: "Central",
    description: about("Central", "vibrant"),
    meeting: "Every Wednesday from 6:00 PM",
    location:
      "Between Katani Road and Parliament Road, from Chaddy Road (Silanga) to Kalambe Road.",
    patron: "Elder John Karanja Nyinge",
    deacons: ["Mrs. Mercy Mwangi", "Mr. Simon Muiruri", "Mr. Tabitha Wambui"],
  },
  {
    slug: "emanuel",
    name: "Emanuel",
    description: about("Emanuel", "vibrant"),
    meeting: "Every Wednesday from 6:00 PM",
    location:
      "Between Katani Road and Parliament Road, Kalambe Road to Airport Fence near Katani.",
    patron: "Elder Daniel Waweru Ngunjiri",
    deacons: ["Mr. George Njung'e", "Mr. Leonard Mwiti", "Mrs. Everylyn Mbijiwe"],
  },
  {
    slug: "kanisani",
    name: "Kanisani",
    description: about("Kanisani", "vibrant"),
    meeting: "Every Wednesday from 6:00 PM",
    location:
      "Between Katani Road and Community Road, from Chaddy Road (360 Estate) to Norte Dome Link Road (Mama Round).",
    patron: "Elder Stephem Mutie",
    deacons: ["Mrs. Tarasila Murithi", "Mrs. Purity Kaimuri", "Mrs. Flora Wambeti"],
  },
  {
    slug: "airport",
    name: "Airport",
    description: about("Airport", "vibrant"),
    meeting: "Every Thursday from 6:00 PM",
    location:
      "Between Airport Road and Mwananchi Road; from Chaddy Road to Airport Fence.",
    patron: "Elder Geldin Muthoni Mutembei",
    deacons: ["Mrs. Ruth Kehio", "Mrs. Florence Kamau", "Mr. Samuel Njuki"],
  },
  {
    slug: "genesis",
    name: "Genesis",
    description: about("Genesis", "new"),
    meeting: "Every Wednesday from 6:30 PM",
    location:
      "Between Katani Road and Community Road, from Norte Dome Link Road (Mama Round) to Airport Fence near Katani.",
    patron: "Elder Eric Ngunjiri Gitahi",
    deacons: ["Mr. Joe Kiragu", "Mrs. Susan M. Wachira", "Mrs. Eunice N. Njengere"],
  },
  {
    slug: "siloam",
    name: "Siloam",
    description: about("Siloam", "vibrant"),
    meeting: "Every Thursday from 6:00 PM",
    location:
      "Between Kiungani Road and Community Road; from Chaddy Road to Airport Fence.",
    patron: "Elder Eizabeth Wanjiru Wanjaria",
    deacons: ["Mrs. Josephine Mwangi", "Mr. Moses Kiragu"],
  },
  {
    slug: "bethsaida",
    name: "Bethsaida",
    description: about("Bethsaida", "vibrant"),
    meeting: "Every Thursday from 6:00 PM",
    location:
      "Between Mwananchi Road and Kiungani Road; from Chaddy Road to Airport Fence.",
    patron: "Elder Peter Chiira Ruheni",
    deacons: ["Mrs. Hellen Muchina", "Mr. James Kiboi"],
  },
  {
    slug: "jerusalem",
    name: "Jerusalem",
    description: about("Jerusalem", "new"),
    meeting: "Every Wednesday from 6:00 PM",
    location:
      "Between Parliament Road and Quarry Road (both sides); from Chaddy Road to Katani.",
    patron: "Elder Jane Kathambi Meme",
    deacons: ["Mrs. Margaret Karanja", "Mrs. Lydia Karuku"],
  },
  {
    slug: "highway",
    name: "Highway",
    description: about("Highway", "new"),
    meeting: "Every Wednesday from 6:30 PM",
    location: "Along Mombasa Road; from Chaddy Road to SGR Fence.",
    patron: "Elder Franklin Mwiti Arimi",
    deacons: [
      "Mrs. Terry Kamau",
      "Mr. Joseph Kabue",
      "Mrs. Jane Kuria",
      "Mrs. Rose Mutembei",
    ],
  },
];