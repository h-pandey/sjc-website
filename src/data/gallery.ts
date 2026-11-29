export type GalleryItem = {
  src: string
  alt: string
  caption: string
  category: 'project' | 'safety' | 'team' | 'award'
}

// Captions describe what each photo actually shows. Captions marked "client" are the
// client's own (November 2026 feedback); keep the photo and its caption together when editing.
// Project photos come first: the home page shows the first nine.
export const galleryItems: GalleryItem[] = [
  {
    src: '/gallery/crane-girder-erection.jpg',
    alt: 'Crane girder being erected on a red steel structure',
    caption: 'Crane girder erection', // client
    category: 'project',
  },
  {
    src: '/gallery/column-erection.jpg',
    alt: 'Tall steel column erected next to a conveyor gallery with a crane',
    caption: 'Column erection', // client
    category: 'project',
  },
  {
    src: '/gallery/erection-work-sms-site.jpg',
    alt: 'Long steel member lifted by crane at the SMS site',
    caption: 'Erection work at the SMS site', // client
    category: 'project',
  },
  {
    src: '/gallery/fabrication-assembly-erection.jpg',
    alt: 'Collage of steel members being assembled and lifted into place',
    caption: 'Fabrication, assembly and erection', // client
    category: 'project',
  },
  {
    src: '/gallery/image12.jpeg',
    alt: 'Large-diameter pipe hoisted into a red steel structure',
    caption: 'Large-diameter pipe hoisted into the steel structure',
    category: 'project',
  },
  {
    src: '/gallery/image10.jpeg',
    alt: 'Crawler crane lifting a blue lattice gallery truss',
    caption: 'Crawler crane lifting a lattice gallery truss',
    category: 'project',
  },
  {
    src: '/gallery/image24.jpeg',
    alt: 'Red steel column erected with a crawler crane',
    caption: 'Column erection with a crawler crane',
    category: 'project',
  },
  {
    src: '/gallery/image11.jpeg',
    alt: 'Crawler crane lifting a steel module',
    caption: 'Crawler crane lifting a steel module',
    category: 'project',
  },
  {
    src: '/gallery/image13.jpeg',
    alt: 'Red structural steel rising with several cranes at the plant',
    caption: 'Structural steel erection with multiple cranes',
    category: 'project',
  },
  {
    src: '/gallery/image6.jpeg',
    alt: 'Steel column and truss erection with lattice-boom cranes',
    caption: 'Column and truss erection',
    category: 'project',
  },
  {
    src: '/gallery/image20.jpeg',
    alt: 'Workers with National Fire Service Day Week 2026 banners at site',
    caption: 'National Fire Service Day Week', // client
    category: 'safety',
  },
  {
    src: '/gallery/cancer-awareness-day.jpg',
    alt: 'Site teams with National Cancer Awareness Day banners',
    caption: 'Celebrating Cancer Awareness Day on site', // client
    category: 'safety',
  },
  {
    src: '/gallery/image14.jpeg',
    alt: 'Shree Jagannath Construction monthly mass meeting banners and safety posters',
    caption: 'Monthly mass meeting at site',
    category: 'safety',
  },
  {
    src: '/gallery/image19.jpeg',
    alt: 'Monthly mass meeting with the Shree Jagannath Construction banner',
    caption: 'Monthly mass meeting with the workforce',
    category: 'safety',
  },
  {
    src: '/gallery/best-performer-awards.jpg',
    alt: 'Group of workmen holding SJC gift bags after being recognised',
    caption: 'Awarding the best performance employees', // client
    category: 'team',
  },
  {
    src: '/gallery/image15.jpeg',
    alt: 'Employees receiving certificates at a recognition ceremony',
    caption: 'Employee recognition ceremony',
    category: 'team',
  },
  {
    src: '/gallery/image16.jpeg',
    alt: 'Workmen receiving gifts at a recognition ceremony',
    caption: 'Recognising workmen at the ceremony',
    category: 'team',
  },
  {
    src: '/gallery/image17.jpeg',
    alt: 'Gift presented to a workman on site',
    caption: 'Gifts presented to workmen on site',
    category: 'team',
  },
  {
    src: '/gallery/image18.jpeg',
    alt: 'Certificate presented to a workman',
    caption: 'Certificate presented to a workman',
    category: 'team',
  },
  {
    src: '/gallery/image21.jpeg',
    alt: 'Site team member receiving recognition',
    caption: 'Recognition for the site team',
    category: 'team',
  },
  {
    src: '/gallery/image23.jpeg',
    alt: 'Workers in high-visibility vests at the work front',
    caption: 'Site team at the work front',
    category: 'team',
  },
  {
    src: '/gallery/image22.jpeg',
    alt: 'Large gathering of workers wearing hard hats',
    caption: 'Workforce assembly at site',
    category: 'team',
  },
]

export const awardImages: GalleryItem[] = [
  {
    src: '/awards/tata-safety-trophy-2024.jpg',
    alt: 'Tata Steel Vendors Conclave 2024 trophy for Best Safety Compliance Business Partner',
    caption: 'Best Safety Compliance Business Partner (Service Category) — Tata Steel Vendors’ Conclave 2024',
    category: 'award',
  },
  {
    src: '/awards/tata-safety-certificate-2024.jpg',
    alt: 'Tata Steel certificate of appreciation for Best Safety Compliance Business Partner',
    caption: 'Certificate of Appreciation — Best Safety Compliance Business Partner, Tata Steel (2024)',
    category: 'award',
  },
  {
    src: '/awards/tata-tsk-phase2-certificate.jpg',
    alt: 'Tata Steel certificate of appreciation for the TSK Phase-II Expansion Project',
    caption: 'Certificate of Appreciation — TSK Phase-II Expansion Project, Tata Steel',
    category: 'award',
  },
  {
    src: '/awards/narf-excellence-award-2026.jpg',
    alt: 'Excellence award plaque and star trophy from the National Achievers Recognition Forum',
    caption: 'Excellence Award for Heavy Structural Fabrication & Erection — NARF, Bangkok (2026)',
    category: 'award',
  },
  {
    src: '/awards/narf-excellence-certificate-2026.jpg',
    alt: 'Framed excellence award certificate from the National Achievers Recognition Forum',
    caption: 'Excellence Award certificate — National Achievers Recognition Forum (2026)',
    category: 'award',
  },
  {
    src: '/awards/narf-rashtriya-udyog-ratan-2025.jpg',
    alt: 'Framed Rashtriya Udyog Ratan Award certificate',
    caption: 'Rashtriya Udyog Ratan Award — National Achievers Recognition Forum, New Delhi (2025)',
    category: 'award',
  },
  {
    src: '/awards/narf-ceo-of-the-year-trophy-2025.jpg',
    alt: 'CEO of the Year Award trophy',
    caption: 'CEO of the Year Award — National Achievers Recognition Forum, New Delhi (2025)',
    category: 'award',
  },
  {
    src: '/awards/narf-ceo-of-the-year-certificate-2025.jpg',
    alt: 'Framed CEO of the Year Award certificate',
    caption: 'CEO of the Year Award certificate — National Achievers Recognition Forum (2025)',
    category: 'award',
  },
  {
    src: '/awards/uge-trophy-2025.jpg',
    alt: 'Universal Global Excellence Award 2025 trophy',
    caption: 'Universal Global Excellence Award 2025',
    category: 'award',
  },
  {
    src: '/awards/uge-certificate-2025.jpg',
    alt: 'Framed Universal Global Excellence Awards 2025 certificate',
    caption: 'Universal Global Excellence Awards 2025 — certificate, Delhi',
    category: 'award',
  },
  {
    src: '/awards/india-5000-msme-certificate.jpg',
    alt: 'India 5000 Best MSME Awards certificate of recognition',
    caption: 'Certificate of Recognition — India 5000 Best MSME Awards',
    category: 'award',
  },
  {
    src: '/awards/india-500-ceo-certificate.jpg',
    alt: 'India 500 CEO Awards certificate of recognition',
    caption: 'Certificate of Recognition — India 500 CEO Awards',
    category: 'award',
  },
  {
    src: '/awards/india-awards-trophies.jpg',
    alt: 'India 500 CEO Awards, Rashtriya Udyog Ratan Award and India 5000 Best MSME Awards trophies',
    caption: 'Trophies — India 500 CEO Awards 2024, Rashtriya Udyog Ratan Award 2025, India 5000 Best MSME Awards 2024',
    category: 'award',
  },
  {
    src: '/awards/rashtra-samvad-honour.jpg',
    alt: 'Rashtra Samvad silver jubilee honour plaque',
    caption: 'Rashtra Samvad silver jubilee honour',
    category: 'award',
  },
]
