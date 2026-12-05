// Content for each ministry and group page.
// Edit the text between the quotation marks. Leave "" or [] for anything you don't have.
// Don't change "slug" or "name".
//
// Fields:
//   verses     Bible verses or mottos shown at the top: { text, ref, label }
//   mission / vision
//   description    the "About" text (use \n for a new paragraph)
//   sections       extra titled parts: { title, text, items }  (items = bullet list, optional)
//   meeting / venue   shown as "Meeting time" and "Location"
//   officials      { role, name }
//   lists          bullet lists after the officials: { title, items }
//   links          { label, url }

export const ministries = [
  {
    slug: "womens-guild",
    name: "Women's Guild",
    full: "",
    verses: [{ text: "Seeking the Kingdom's Righteousness", ref: "Matthew 6:33" }],
    mission:
      "The Guild is a fellowship whose aim is to unite the women and girls of the Church in the dedication of their lives to the Lord Jesus Christ, for His Kingdom through worship, fellowship and service.",
    vision:
      "To be an inclusive Christian Woman Organization that empowers women to transform society.",
    description:
      "The Woman's Guild is a fellowship of women and girls in the Presbyterian Church of East Africa whose main objective is to bring together women and girls of the Church in the dedication of their lives to the Lord Jesus Christ, for His Kingdom through worship, fellowship and service.\nThe online dictionary describes the term ‘Guild’ as an association of persons of the same trade or pursuits, formed to protect mutual interests and maintain standards. Another version describes ‘Guild’ as a society of persons whose main goal is helping one another and forwarding common interests, for example trade and social welfare.",
    sections: [
      {
        title: "Membership",
        text: "For admission, membership of the Guild is open to all committed Christian women and girls between 20-55 years old who are active communicant members of the Church, are not of questionable character, and who accept to abide by this constitution.\nThose above 55 are free to join as ‘friends of the Woman’s Guild’ but cannot be commissioned.",
      },
    ],
    meeting: "Tuesdays, 6:00 PM",
    venue: "At the church",
    officials: [
      { role: "Patron", name: "Elder John Karanja Nyinge" },
      { role: "Chairman", name: "Mrs. Purity Kaimuri Mwaura" },
      { role: "Vice Chair", name: "Mrs. Evelyne Gatwiri George" },
      { role: "Treasurer", name: "Mrs. Tarasila Murugi Muriithi" },
      { role: "Secretary", name: "Mrs. Tabitha Wamaitha Kahura" },
      { role: "Vice Secretary", name: "Mrs. Faith Wanjiu Ndung'u" },
    ],
    lists: [
      {
        title: "Roles of Woman's Guild",
        items: [
          "Preaching the Good News of Jesus Christ and winning souls for Christ.",
          "Visit the sick, the orphans and the elderly in the homes for the aged.",
          "Giving food and clothing to street children.",
          "Contributing to the needs of the poor around them.",
          "Prayer and fellowship meetings amongst themselves where they educate one another and contribute to the spiritual growth of the women.",
          "Working together with other church groups for church growth.",
          "Organizing courses for women, youth and other groups.",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "pcmf",
    name: "PCMF",
    full: "Presbyterian Church Men's Fellowship",
    verses: [
      {
        text: "Never lacking in zeal, be fervent in spirit, serving the Lord with a heart full of devotion.",
        ref: "Romans 12:11",
      },
    ],
    mission: "A fellowship that serves God and spreads his love to the world through stewardship.",
    vision: "To be a men's unifying force in Christian faith, spiritual growth and wellness.",
    description: "",
    sections: [
      {
        title: "Origin",
        text: "At the 1973 General Assembly, in the Report on Stewardship, it was reported that: ‘There has been great pressure from men to form their own organisation with the aim of bringing men together as a united Christian force, for fellowship, exchange of ideas concerning matters of faith, witness and service to Jesus Christ and other men.’\nA resolution was passed, as contained in Min. 1154, MEN’S ORGANISATION, as follows: ‘The General Assembly learns with great interest the men’s wish to form a men’s organisation in the Church. The General Assembly directs the Stewardship Committee to draft a suitable constitution and present it to the Business Committee for ratification and action.’",
      },
      {
        title: "Resolution",
        text: "This resolution was never implemented until 1987. The Session of St Andrews Church, Nairobi, felt the need to strengthen the congregational witness of the Parish members. Sadly, it discovered that the majority of the churchmen, apart from a small percentage of those who are Deacons or Elders, do not have a recognised forum or springboard from which their individual and corporate contribution could be utilised in the Church. As a result, the Session decided to form a men’s organisation to address this problem.",
      },
      {
        title: "Membership",
        text: "Membership is open to every man who joins the Church. The membership is graduated along three key levels:\nAdmitted Member (Card Level): This is the entry level for all men. Upon joining, one is issued with a membership card. At this stage, members are walked through a holistic journey that captures spiritual and social facets, all geared towards ensuring a solid grounding on Godly values.\nDedicated Member (Badge Level): Upon making notable progress at the Card Level, and having been registered in the Holy Communion Register, one is awarded a Badge, a key insignia of PCMF that accords one a cherished ambassador position.\nCommissioned Member (Tie Level): This marks full membership with the group. It is given at a church ceremony officiated by the Minister, whereupon one also receives the Maroon Blazer.",
      },
    ],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Daniel Ngunjiri Waweru" },
      { role: "Chairman", name: "Mr. Paul Ngarangari" },
      { role: "Vice Chair", name: "Mr. Joseph Murungi" },
      { role: "Treasurer", name: "Mr. Joseph Kabue Gitau" },
      { role: "Vice Treasurer", name: "Mr. Lawrence Muita Kaigi" },
      { role: "Secretary", name: "Mr. Samuel Gachingiri" },
      { role: "Vice Secretary", name: "Samuel M. Njuguna" },
    ],
    lists: [
      {
        title: "Roles of PCMF",
        items: [
          "Be a source of Christ’s light to men within and without the Church.",
          "Draw men to Christ, nurture and equip them with godly attributes to attain a rounded transformation.",
          "Equip and offer opportunities for men to spread the gospel of Christ.",
          "Mercy mission: extend in kind Christ’s love to those hurting or in need in society.",
          "Mentor the boy child and young men within and without the Church.",
          "Bolster men’s bonding with each other so that unity is attained in the church.",
          "Champion the society on taking care of the environment.",
        ],
      },
      {
        title: "Achievements",
        items: [
          "Men have attained a remarkable transformation in their spiritual and social life.",
          "Partly this has enabled men to play the role of priests in their homes with ease and on solid godly attributes.",
          "Significant membership growth.",
          "Mentorship of the young men and boy child. PCMF has invested heavily towards creating the desired change amongst this group, and every year a series of events is carried out.",
          "Helped men in the church achieve a higher level of bonding amongst themselves, hence cohesion.",
          "The group has made a significant footprint in driving forward developments in the church.",
        ],
      },
    ],
    links: [
      {
        label: "2023 PCMF Leaders General Conference Mombasa, Official opening, 17th February 2023",
        url: "https://youtu.be/mX3jnT3SMsY?list=PL6seSpZ4PjuAJZpK6VK5P7MHgjhiiaGvF",
      },
      {
        label: "PCEA Syokimau Church, PCMF Week 2022 Zoom hangout",
        url: "https://youtu.be/zrfB47SkoLY?list=PL6seSpZ4PjuAJZpK6VK5P7MHgjhiiaGvF",
      },
      {
        label: "PCMF Embakasi Parish All Men Conference 2020, Syokimau Church",
        url: "https://youtu.be/N9e9aRrxjK4",
      },
    ],
  },
  {
    slug: "church-school",
    name: "Church School",
    full: "",
    verses: [],
    mission: "",
    vision: "",
    description: "",
    sections: [],
    meeting: "Sundays, 11:00am – 12:30pm",
    venue: "",
    officials: [],
    lists: [],
    links: [],
  },
  {
    slug: "brigade",
    name: "Brigade",
    full: "Boys' and Girls' Brigade",
    verses: [
      { label: "Boys' motto", text: "Sure and Steadfast", ref: "Hebrews 6:19" },
      {
        label: "Girls' motto",
        text: "Seek, Serve and Follow Christ",
        ref: "Matthew 7:7, Luke 2:52",
      },
    ],
    mission: "To be a Global Model Brigade.",
    vision:
      "To train officers who would see the implementation of the Boys' and Girls' Brigade mottos, through the four-square programme that involves the Spiritual, Physical, Education and Social as major activities.",
    description: "",
    sections: [
      {
        title: "History",
        text: "The Boys’ and Girls’ Brigade was formed because of a Sunday school teacher, Sir W.A. Smith. The Boys’ and Girls’ Brigade is a uniform Christian organization: denominational, interdenominational, national and international. It is built on two pillars: Religion and Discipline. The movement later spread to other countries through the missions established by the missionaries. In 1909, Dr J.W. Arthur started the first PCEA Boys’ Brigade Company at Kikuyu Mission.",
      },
      {
        title: "Growth",
        text: "From 1909 to 1965, the missionaries planted the Brigade work in the companies (congregations) and school mission areas. In 1985 the Eleventh General Assembly instructed the Youth Department to start more companies in all the Presbyteries. The purpose was to curb the children who run away after church school, by creating activities to retain them in the church. This was achieved in 1997, when the 15th General Assembly, under resolution 2540, noted with appreciation the introduction of the Brigade in all presbyteries and considered it a standing committee of the church.",
      },
    ],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Stephen Mutie" },
      { role: "Chairman", name: "Mrs. Dorothy N. Njunge" },
      { role: "Vice Chair", name: "Mr. David Ndumia Mutitu" },
      { role: "Treasurer", name: "Miss Phoebe Nyokabi Kahura" },
      { role: "Secretary", name: "Mr. Peter Kamau" },
      { role: "Vice Secretary", name: "Mrs. Susan Wanjiru Ngari" },
    ],
    lists: [
      {
        title: "Mission Beliefs",
        items: [
          "We are the choice for disciplined youth.",
          "We provide fun, meaningful and challenging activities in tune with our changing world.",
          "We teach and preach Christianity, and live it.",
          "We are committed to serve the community.",
          "We are enterprising and in tune.",
          "We engage our stakeholders.",
          "We are for the promotion of education, relief of poverty, and protection of children’s rights.",
          "We are served and led by volunteers.",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "youth",
    name: "Youth",
    full: "",
    verses: [
      {
        text: "But grow in the grace and knowledge of our Lord and Saviour Jesus Christ.",
        ref: "2 Peter 3:18",
      },
    ],
    mission:
      "The Youth Department exists to bring young people into fellowship, discipleship and evangelism; raise and equip emerging young leaders to serve the church and society; and empower young people physically, economically, socially and politically.",
    vision:
      "A vibrant and well-coordinated Youth Movement extending to every corner of East Africa and beyond.",
    description:
      "This group serves teens aged 13-19 years and youth aged 20-35. Youth Services are held in the Youth Tent every Sunday from 10:30 am to 12:30 pm.\nThe Youth Department hopes to see a vibrant and well-coordinated youth movement extending to every corner of East Africa and beyond.",
    sections: [
      {
        title: "Membership",
        text: "Membership is open to all young people of ages 15-35 years. The Youth Department is represented from the grassroots (congregations) through Parish Committees, then Presbyterial, Region and the Central Youth Committee (C.Y.C), the overall governing body.",
      },
    ],
    meeting: "Sundays, 10:30am – 12:30pm (Youth Service)",
    venue: "Youth Tent",
    officials: [
      { role: "Patron", name: "Elder Geldin Muthoni Mutembei" },
      { role: "Chairman", name: "Lilian Wamuyu Mwangi" },
      { role: "Vice Chair", name: "Angela Wairimu Gotonga" },
      { role: "Treasurer", name: "Cyntha Wangui Miriti" },
      { role: "Secretary", name: "Collins Mureti Gitobu" },
      { role: "Vice Secretary", name: "Ann Waitherero Karanja" },
    ],
    lists: [
      {
        title: "Roles of Youth Group",
        items: [
          "To take care of, guide and mentor the youth and teens in the parish.",
          "To promote spiritual nourishment among the members.",
          "To develop programmes that enhance social, economic and spiritual growth.",
          "Spiritual: programmes such as Bible study, worship services, outreach and mentorship.",
          "Economic and financial empowerment through programmes such as professional development, networking and job-searching skills.",
          "Social development through retreats, getaways and volunteer services.",
          "Offer personalised mentorship and counselling to the youth.",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "evangelism",
    name: "Evangelism",
    full: "",
    verses: [],
    mission: "",
    vision: "",
    description: "",
    sections: [],
    meeting: "",
    venue: "",
    officials: [],
    lists: [],
    links: [],
  },
  {
    slug: "christian-education",
    name: "Christian Education",
    full: "",
    verses: [{ text: "My people are destroyed for lack of knowledge.", ref: "Hosea 4:6" }],
    mission: "We endeavour to make disciples by instilling knowledge through education for life.",
    vision:
      "The vision of Christian Education is a church member who has self-awareness. A person who is self-aware is capable of saying who s/he is, what s/he is, where s/he is going and knows how to get there.",
    description: "",
    sections: [
      {
        title: "Background",
        text: "Christian education is defined as a Bible-based, Holy Spirit-empowered (Christ-centred) teaching-learning process. It seeks to guide individuals at all levels of growth through contemporary teaching means toward knowing and experiencing God’s purpose and plan through Christ in every aspect of living. It also equips people for effective ministry, with the overall focus on Christ the Master Educator’s example and his command to make disciples.",
      },
      {
        title: "Operational Philosophy",
        text: "The Church education body in PCEA aims at nurturing Church members to be mature in their Christian faith, and to help them adopt Christ’s Spiritual ends and principles of action and apply them in their own situations. The goal of the PCEA philosophy of education is to ensure the vision of the Presbyterian Church is achieved, by putting in place programmes that facilitate and enhance spiritual growth for all Church members.\nThe PCEA philosophy of the Christian school states clearly that an educational system that leaves God out of its teaching is giving children a religious education only. The church recognizes that the non-Christian philosophy of education has an integrating center in man, while a true philosophy of education integrates all truth in God and demonstrates the relationship of all subject matter to him. It is because of this philosophic divergence that many Christian educators view the Christian-based school as the answer to the problem of providing a Theo-centric and thus Christo-centric educational programme for children.",
      },
      {
        title: "Objectives",
        text: "",
        items: [
          "To educate and train the congregation on effective stewardship, resource mobilization and spiritual growth for the members.",
          "To organize education seminars on education programmes, for example PP1, and guidance and counselling for schools within their jurisdiction.",
          "To advise the church, respective courts and congregation on matters pertaining to education.",
          "Organize seminars for students and parents on education trends, school selection and career choice, and any other topic of interest within and without.",
          "To advise the church on all matters concerning education in both church and public schools.",
          "Pay particular attention to the provision of pastoral instruction and general spiritual care in schools within the area of jurisdiction of the parish.",
          "Seek to understand current education policies, Acts and reports of commissions with a view to providing the church with information and guidance on the same.",
          "Organize training programmes such as seminars for church members.",
        ],
      },
    ],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Dr Peter Chiira Ruheni" },
      { role: "Chairman", name: "Mrs. Cecilia Ndungu" },
      { role: "Vice Chair", name: "Mrs. Rose Kibarua" },
      { role: "Treasurer", name: "Mr. Leonard Mwiti" },
      { role: "Secretary", name: "Mr. Edward Riungu" },
      { role: "Vice Secretary", name: "Mr. James Karagu Muchina" },
    ],
    lists: [
      {
        title: "Roles of Christian Education",
        items: ["Educate", "Advise", "Facilitation", "Intervention"],
      },
      {
        title: "Strategic Focus Areas",
        items: [
          "Spirituality",
          "Social aspects",
          "Education",
          "Psychological",
          "Economical",
          "Health",
          "Administration & Church Politics",
          "Occupational",
          "Family Unit",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "jprc",
    name: "JPRC",
    full: "Justice, Peace and Reconciliation Committee",
    // The old website showed the same verse as Christian Education (Hosea 4:6)
    // here, which looks like a copy-and-paste slip. Add the right verse below.
    verses: [],
    mission: "To glorify God in furthering His Kingdom here on earth as it is in heaven.",
    vision:
      "The realization of a caring society based on Christian and Godly values, which is prosperous, dynamic, well informed, just, protects human life and the environment, and demands accountability of its resources and good governance.",
    description: "",
    sections: [
      {
        title: "Preamble",
        text: "The PCEA Justice, Peace and Reconciliation Committees have been created to promote justice, peace and reconciliation in our communities. They will also assist and encourage the members of the Church and the followers of Christ to become reconcilers, defenders of justice, truth, sanctity of life, and human rights and dignity. They will sensitise the congregations to speak out against any misuse of public resources, and of economic and political power, to suppress the rights of the people or to oppress them. The Justice, Peace and Reconciliation Committees will educate and encourage the members of the Church to become the “salt and light” in the fight against ignorance, superstition, disease, intimidation and other social problems, using God’s word and commandments as a guide.",
      },
      {
        title: "Purpose",
        text: "The work of the congregational, Parish, Presbyterial and National Justice, Peace and Reconciliation Committees (JPRCs) will be to further the aims and objectives of Chapter 16, Act 26 of the PCEA Practice and Procedure. Their actions will revolve around the concerns in the PCEA Practice and Procedure and any other relevant PCEA publications and initiatives. More specifically, some of the functions of the Justice, Peace and Reconciliation Committee will include:",
        items: [
          "Civic Education",
          "Environment",
          "Social-Economic",
          "Human Rights",
          "Christian Witnessing",
        ],
      },
    ],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Peter Chiira Ruheni" },
      { role: "Chairman", name: "Mr. Isaac Mugo" },
      { role: "Vice Chair", name: "Mr. Francis Njihia" },
      { role: "Treasurer", name: "Edward Kinyua" },
      { role: "Secretary", name: "Mrs. Florence Kamande" },
      { role: "Vice Secretary", name: "Mrs. Elocy Kawira Kioko" },
    ],
    lists: [
      {
        title: "Core Objectives of JPRC",
        items: [
          "To enlighten the people so that they can make informed choices on matters affecting their daily lives.",
          "To enlighten the people on the role and responsibilities of the Government.",
          "To enlighten the people on their rights, duties and responsibilities as citizens and to demystify the separation of the church and the state, so that the members can see them working together for a common good.",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "health-board",
    name: "Health Board",
    full: "",
    verses: [
      {
        text: "My dear friend, I pray that everything may go well with you and that you may be in good health, as I know you are well in spirit.",
        ref: "3 John 1:2",
      },
    ],
    mission: "To conduct medical checkups and health messages.",
    vision: "To have a healthy congregation and a safe environment.",
    description:
      "It is a committee within the P.C.E.A church that is concerned with the well-being of our health needs at church level and in society at large. Health is a broad term that encompasses complete wholeness of body, mind and soul, according to the World Health Organization. When early missionaries came to East Africa, they established hospitals besides spreading the Gospel. Their positive impact on East Africa is still being felt to date, and the only remaining part on us as a church is to make the health sector stronger day in, day out.",
    sections: [],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Elizabeth Wanjiru Wanjaria" },
      { role: "Chairman", name: "Mrs. Florence Wangui Gitonga" },
      { role: "Vice Chair", name: "Mr. James Mwangi Kiboi" },
      { role: "Treasurer", name: "Mrs. Jane Kathambi Meme" },
      { role: "Secretary", name: "Mrs. Lydiah Muringo Karuku" },
      { role: "Vice Secretary", name: "Dr. Wilson Ng'ng'a Kuria" },
    ],
    lists: [
      {
        title: "Core Objectives of Health Board",
        items: [
          "Attending to health emergencies through first aid to Church members during the Worship Services or any other Church activity.",
          "Updating the Church members on current health issues through health talks, posting of health tips in the Sunday bulletin and provision of relevant IEC materials.",
          "Offering health services to Church members and the surrounding community through organized medical camps.",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "choir",
    name: "Choir",
    full: "",
    verses: [],
    mission: "",
    vision: "",
    description: "",
    sections: [],
    meeting: "Mondays and Fridays, 6:00 PM",
    venue: "At the church",
    officials: [],
    lists: [],
    links: [],
  },
  {
    slug: "development",
    name: "Development",
    full: "",
    verses: [],
    mission: "",
    vision: "",
    description: "",
    sections: [],
    meeting: "",
    venue: "",
    officials: [],
    lists: [],
    links: [],
  },
  {
    slug: "it-media-communication",
    name: "IT, Media & Communication",
    full: "",
    verses: [
      {
        text: "Having gifts that differ according to the grace given to us, let us use them: if prophecy, in proportion to our faith.",
        ref: "Romans 12:6",
      },
    ],
    mission:
      "To enable the application of knowledge to create useful things that solve problems or make life easier through the use of technology.",
    vision: "To be a catalyst for wider reach and better engagement through the use of technology.",
    description:
      "Technology provides different platforms to share the gospel. Sunday services, praise and worship activities, fellowships, and more can be shared through social media platforms like Facebook, Twitter, and YouTube. As church attendance and discipleship remain vital, church leaders can use social media channels to encourage people to participate in these activities, as well as motivate others to partake in the community groups. As technological advancements continue, it will become easier to share things and expand the intended reach.",
    sections: [],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Franklin Mwiti Arimi" },
      { role: "Chairman", name: "Mr. Joe Kiragu Munyori" },
      { role: "Vice Chair", name: "Mr. Colins Mureti Mukiri" },
      { role: "Treasurer", name: "Mr. David Mwangi Mwago" },
      { role: "Secretary", name: "Miss Maurine Muthoni Mwiti" },
      { role: "Vice Secretary", name: "Mr. Tony Muthomi Muriithi" },
    ],
    lists: [
      {
        title: "Roles of ICT Ministry",
        items: [
          "Evangelise: to proclaim the good news.",
          "Educate: integrating educational elements in content.",
          "Empower: identifying the ‘so what’ in content.",
          "Entertain: infusing an acceptable level of enjoyment into positive content messaging.",
        ],
      },
      {
        title: "Achievements",
        items: [
          "Livestreaming and online service",
          "Social media engagement",
          "Website",
          "Online forums and channels",
          "Event photography coverage",
        ],
      },
    ],
    links: [
      { label: "Facebook Page", url: "https://www.facebook.com/pcea.syokimauchurch/" },
      {
        label: "YouTube Page",
        url: "https://www.youtube.com/channel/UCECiw65AQGopw5xswkLheqQ",
      },
      { label: "Instagram Page", url: "https://www.instagram.com/pceasyokimau/" },
      { label: "X (Twitter) Page", url: "https://twitter.com/PceaSyokimau" },
      { label: "Pinterest Page", url: "https://www.pinterest.com/pceasyokimauchurch/" },
    ],
  },
  {
    slug: "tee",
    name: "TEE",
    full: "Theological Education by Extension",
    verses: [
      {
        text: "Then we will no longer be infants, tossed back and forth by the waves, and blown here and there by every wind of teaching and by the cunning and craftiness of people in their deceitful scheming.",
        ref: "Ephesians 4:14",
      },
    ],
    mission: "Equipping Christians with sound theological education.",
    vision:
      "To offer an alternative leadership training system that brings theological, biblical and practical leadership training to people right where they live and worship.",
    description: "",
    sections: [
      {
        title: "Preamble",
        text: "Theological Education by Extension (TEE) is grounded in the principle of “self-paced learning”, enabling students to engage with their studies in a flexible and personalized manner, all within the comfort of their chosen learning environment. This approach is purposefully designed to empower both church leaders and the broader congregation with the essential knowledge and skills required for a profound understanding of the Bible, proficient leadership within their congregations, and effective ministry work. In essence, TEE contributes to the development of a resilient and unwavering church community whose members are not easily swayed by fluctuating teachings or misled by the cunning and deceitful schemes of individuals, as cautioned in Ephesians 4:14.",
      },
      {
        title: "Programs",
        text: "TEE brings theological education and other studies to all people, especially those who would not get this education by virtue of age, level of education or other reasons. TEE study materials are used across denominations.\nTEE programs are offered by extension by the Presbyterian University of East Africa and are disseminated at the local church level with the intention of training interested members more about the Bible and other relevant contemporary issues.",
        items: [
          "TEE Diploma",
          "TEE Higher Diploma",
          "Holistic Nurturing of Children",
          "Diploma in Guidance and Counselling",
        ],
      },
    ],
    meeting: "",
    venue: "",
    officials: [
      { role: "Patron", name: "Elder Eric Ngunjiri Gitahi" },
      { role: "Chair", name: "Mrs. Ruth Kehio" },
    ],
    lists: [
      {
        title: "Core Objectives of TEE",
        items: [
          "To improve the biblical and theological knowledge of the Church membership through the study of TEE course materials and the required tests.",
          "To encourage the effective use of knowledge gained and the discovery of spiritual gifts through setting practical tasks for students to carry out.",
          "To work for the spiritual formation of students through mutual study in groups.",
        ],
      },
    ],
    links: [],
  },
];