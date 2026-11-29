// All site copy lives here so it can be edited in one place.
// Denomination content is from nazarene.org; local details are from Instagram @nazarene_gatenga.

export const SITE = {
  name: "Nazarene Gatenga",
  fullName: "Church of the Nazarene Gatenga",
  instagram: "https://www.instagram.com/nazarene_gatenga/",
  instagramHandle: "@nazarene_gatenga",
  instagramDM: "https://ig.me/m/nazarene_gatenga",
  maps: "https://www.google.com/maps/search/?api=1&query=Church+of+the+Nazarene+Gatenga+Kigali",
  mapEmbed: "https://www.google.com/maps?q=Gatenga,+Kicukiro,+Kigali,+Rwanda&z=14&output=embed",
  location: "Gatenga, Kicukiro, Kigali, Rwanda",
  serviceTime: "8:00 – 11:00 AM",
  pastor: "Rev. Pastor Ndateba Levi",
  choir: "Urufatiro Choir",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/ministries/", label: "Ministries" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/watch/", label: "Watch" },
  { href: "/visit/", label: "Visit" },
];

export const STATS = [
  { value: 165, label: "World areas" },
  { value: 30747, label: "Churches" },
  { value: 2724006, label: "Members" },
];

export const REGIONS = ["USA / Canada", "Mesoamerica", "South America", "Eurasia", "Africa", "Asia-Pacific"];

/** The scroll-driven Bible: four spreads, left & right pages (World English Bible, public domain). */
export const BIBLE = {
  coverInside: { verse: "In the beginning was the Word, and the Word was with God.", ref: "John 1:1" },
  leaves: [
    { front: { verse: "Your word is a lamp to my feet, and a light for my path.", ref: "Psalm 119:105" },
      back: { verse: "Go, and make disciples of all nations.", ref: "Matthew 28:19" } },
    { front: { verse: "Act justly, love mercy, and walk humbly with your God.", ref: "Micah 6:8" },
      back: { verse: "You shall be holy; for I am holy.", ref: "1 Peter 1:16" } },
    { front: { verse: "May the God of peace himself sanctify you completely.", ref: "1 Thessalonians 5:23" },
      back: { verse: "One Lord, one faith, one baptism.", ref: "Ephesians 4:5" } },
  ],
  motto: { verse: "Holiness unto the Lord.", ref: "Our motto · Exodus 28:36" },
  steps: [
    { tag: "Scripture", title: "Inspired. Sufficient. Alive.", text: "We believe the Old and New Testament Scriptures, given by plenary inspiration, contain all truth necessary to faith and Christian living." },
    { tag: "Spread 01 · The Word", title: "A lamp for every step", text: "Scripture is our primary source of spiritual truth, confirmed by reason, tradition and experience. Everything we do begins here." },
    { tag: "Spread 02 · Mission", title: "Sent to make disciples", text: "We are a Great Commission church, sent into homes, workplaces, communities and villages, expressing the compassion of Jesus Christ to all people." },
    { tag: "Spread 03 · Holiness", title: "Holy, as He is holy", text: "God, who is holy, calls us to a life of holiness: the Holy Spirit cleansing, renewing and empowering us to love God and our neighbours." },
    { tag: "Spread 04 · One church", title: "One Lord, one faith, one baptism", text: "In Gatenga and in 165 world areas we are one family. And like the dove of our emblem, the Spirit sends us out." },
  ],
};

export type Ministry = {
  slug: string;
  name: string;
  num: string;
  title: string; // *word* = serif accent
  card: string;
  lead: string;
  chips: string[];
  points: [string, string][];
  img: string;
  wide?: boolean;
};

export const MINISTRIES: Ministry[] = [
  {
    slug: "worship", name: "Meaningful Worship", num: "Worship", title: "Meaningful *worship*",
    card: "Acknowledging God as the Rock of our salvation, together.",
    lead: "To worship God is to acknowledge Him as the Rock of our salvation, the great God, the creator of all things, and the Shepherd who cares for His people.",
    chips: ["Every Sunday", "Urufatiro Choir"],
    points: [["Word", "Scripture read, preached and lived"], ["Prayer", "For our church, our city and our nation"], ["Praise", "Lifting our voices together with the Urufatiro Choir"]],
    img: "/img/ministry-worship.jpg",
  },
  {
    slug: "youth", name: "Nazarene Youth International", num: "NYI · Youth", title: "Be. Do. *Go.*",
    card: "Young people called to BE light, DO life together and GO as servant leaders.",
    lead: "Nazarene Youth International focuses on three core strategies: evangelism, discipleship and leadership development. We call them BE, DO and GO.",
    chips: ["NYI", "Be · Do · Go"],
    points: [["Be", "God’s light in the dark and ignored places of our world"], ["Do", "Life together, following in the footsteps of Jesus"], ["Go", "Into our communities as models of Christ’s servant leadership"]],
    img: "/img/ministry-youth.jpg", wide: true,
  },
  {
    slug: "discipleship", name: "Discipleship & Sunday School", num: "NDI · Discipleship", title: "Growing in *grace*",
    card: "Following Jesus and including others in our journey of grace.",
    lead: "Nazarene Discipleship International: making disciples by following Jesus and including others in our journey of grace. The goal is to be transformed into the likeness of Jesus Christ (2 Corinthians 3:18).",
    chips: ["NDI", "Adults"],
    points: [["Study", "Bible teaching and Sunday school for every age"], ["Belong", "Friendship and accountability in small groups"], ["Grow", "A way of life shaped by the disciplines of faith"]],
    img: "/img/ministry-discipleship.jpg",
  },
  {
    slug: "children", name: "Children’s Ministry", num: "Children", title: "Kids reaching *kids*",
    card: "Helping kids know Jesus and share Him with their friends.",
    lead: "Children are at the heart of the church family. We help them know Jesus, love His Word and share His love with their friends.",
    chips: ["NDI Kids"],
    points: [["Learn", "Bible stories, songs and memory verses"], ["Play", "A safe, joyful place to belong"], ["Share", "Kids reaching kids with the good news"]],
    img: "/img/ministry-children.jpg",
  },
  {
    slug: "missions", name: "Nazarene Missions", num: "NMI · Missions", title: "A mission to the *world*",
    card: "Praying, giving, educating and engaging the next generation in mission.",
    lead: "Nazarene Missions International is the missions advocate in every local church, nurturing a spirit of missions and mobilising people into action around the world.",
    chips: ["NMI", "Global"],
    points: [["Pray", "For missionaries and the global church"], ["Give", "Faithfully supporting world evangelism"], ["Learn", "Educating and engaging children and youth in mission"]],
    img: "/img/ministry-missions.jpg",
  },
  {
    slug: "compassion", name: "Compassionate Ministries", num: "NCM · Compassion", title: "Purposeful *compassion*",
    card: "Every act of service, generosity and mercy, done in Jesus’ name.",
    lead: "We do every act of service, generosity or mercy in Jesus’ name, and we offer our efforts to reveal Jesus’ love to our neighbours in Gatenga and beyond.",
    chips: ["NCM", "Community"],
    points: [["Serve", "Practical care for families in our community"], ["Welcome", "Making room for the vulnerable and the stranger"], ["Restore", "Hope that points to Jesus"]],
    img: "/img/ministry-compassion.jpg",
  },
];

export const BE_DO_GO = [
  { word: "Be.", title: "Evangelism", text: "BEING in Christ and BEING with others, we let the Holy Spirit work through our lives and trust God with the results." },
  { word: "Do.", title: "Discipleship", text: "We DO life together: talking, serving, sacrificing, falling and getting back up, becoming more like our Saviour." },
  { word: "Go.", title: "Leadership", text: "We cannot wait until we think we know enough. We GO now, learning along the way." },
];

export const VALUES = [
  { name: "Christian", text: "As members of the Church Universal, we join with all true believers in proclaiming the Lordship of Jesus Christ and in affirming the historic Trinitarian creeds and beliefs of the Christian faith. We value our Wesleyan-Holiness heritage and believe it to be a way of understanding the faith that is true to Scripture, reason, tradition, and experience.", verse: "“One Lord, one faith, one baptism.” Ephesians 4:5" },
  { name: "holiness", text: "God, who is holy, calls us to a life of holiness. We believe that the Holy Spirit seeks to do in us a second work of grace, called “entire sanctification”: cleansing us from all sin, renewing us in the image of God, empowering us to love God with our whole heart, soul, mind, and strength, and our neighbours as ourselves, and producing in us the character of Christ.", verse: "“You shall be holy; for I am holy.” 1 Peter 1:16" },
  { name: "missional", text: "We are a sent people, responding to the call of Christ and empowered by the Holy Spirit to go into all the world, witnessing to the Lordship of Christ and participating with God in the building of the Church and the extension of His kingdom: in our homes, workplaces, communities and villages.", verse: "“Go, and make disciples of all nations.” Matthew 28:19" },
];

export const ESSENTIALS = [
  ["Meaningful Worship", "To worship God is to acknowledge Him as the Rock of our salvation, the great King, the creator of all things, and the Shepherd who cares for His people."],
  ["Theological Coherence", "Our sources for theological coherence: Scripture, Christian tradition, reason and personal experience."],
  ["Passionate Evangelism", "Our response to Jesus’ love and grace for humanity. The Church of the Nazarene started with passionate evangelism, and it is still the heart of who we are."],
  ["Intentional Discipleship", "Helping people develop obedient, intimate relationships with Jesus, as His Spirit transforms their character into Christlikeness."],
  ["Church Development", "We believe a church is a cluster of believers, not a building or property."],
  ["Transformational Leadership", "We seek to develop leaders through a model of Christlikeness. Jesus is our example."],
  ["Purposeful Compassion", "We do every act of service, generosity, or mercy in Jesus’ name, and we offer our efforts to reveal Jesus’ love."],
] as const;

export const BELIEFS = [
  ["One God", "We believe in one God: the Father, Son, and Holy Spirit."],
  ["The Scriptures", "We believe that the Old and New Testament Scriptures, given by plenary inspiration, contain all truth necessary to faith and Christian living."],
  ["Human nature", "We believe that human beings are born with a fallen nature, and are, therefore, inclined to evil, and that continually."],
  ["Final judgment", "We believe that the finally impenitent are hopelessly and eternally lost."],
  ["The atonement", "We believe that the atonement through Jesus Christ is for the whole human race; and that whosoever repents and believes on the Lord Jesus Christ is justified and regenerated and saved from the dominion of sin."],
  ["Entire sanctification", "We believe that believers are to be sanctified wholly, subsequent to regeneration, through faith in the Lord Jesus Christ."],
  ["Witness of the Spirit", "We believe that the Holy Spirit bears witness to the new birth, and also to the entire sanctification of believers."],
  ["Christ’s return", "We believe that our Lord will return, the dead will be raised, and the final judgment will take place."],
] as const;

export const TIMELINE = [
  { year: "1895", text: "Phineas F. Bresee and others organise the Church of the Nazarene in Los Angeles, part of a wider holiness movement rooted in John Wesley’s preaching." },
  { year: "1907", text: "The Association of Pentecostal Churches of America and the Church of the Nazarene merge in Chicago at the First General Assembly." },
  { year: "1908", text: "The Second General Assembly at Pilot Point, Texas, ends the “year of uniting”. This is the date the church counts as its anniversary." },
  { year: "1980", text: "The church commits to internationalisation: one church of congregations and districts worldwide, rather than separate national churches." },
  { year: "Africa", text: "The church grows across the Africa Region, including Nazarene districts and congregations throughout Rwanda." },
  { year: "Today", text: "In Gatenga, Kigali, our congregation carries the same mission: to make Christlike disciples in the nations.", gold: true },
];

export const LOGO_PARTS = [
  { part: "cross" as const, title: "Cross bookmark", text: "Represents our mission to make Christlike disciples in the nations." },
  { part: "dove" as const, title: "Dove & flame", text: "Represents our vision to transform people, communities, and nations." },
  { part: "bible" as const, title: "Open Bible", text: "Represents our core values: we are Christian, we are holiness, and we are missional." },
];

export const LEADERS = [
  { name: "Rev. Pastor Ndateba Levi", role: "Pastor · Host of Sunday service", img: "/img/team/leader-1.png" },
];

export const FAQS = [
  ["When are your services?", "Sunday service runs every Sunday from 8:00 to 11:00 AM. Special events and announcements are posted on Instagram at @nazarene_gatenga."],
  ["Can I watch online?", "Yes. Our Sunday service streams live every Sunday from 8:00 AM on our YouTube channel, Nazarene TV (@nazarenegatenga). Recent services are on our Watch page."],
  ["What should I wear?", "Come as you are. You’ll find people dressed in all kinds of ways, and you’ll be welcome however you arrive."],
  ["Is there something for my children?", "Children are always welcome in our church family. Ask a greeter when you arrive about what’s happening for kids that week."],
  ["Can I talk to someone about faith?", "Absolutely. Send us a message on Instagram, or find one of our leaders after the service. We’d love to pray with you and answer your questions."],
  ["Which church family do you belong to?", "We are part of the Church of the Nazarene, a global Christian denomination in the Wesleyan-Holiness tradition, present in 165 world areas."],
] as const;

export const GALLERY = Array.from({ length: 24 }, (_, i) => `/img/gallery-${String(i + 1).padStart(2, "0")}.jpg`);
export const GALLERY_RATIOS = ["r1", "r2", "r3", "r4", "r2", "r1", "r3", "r4", "r2", "r1", "r3", "r2"];
