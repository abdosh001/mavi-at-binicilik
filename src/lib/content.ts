export type Lang = "tr" | "en";

export interface PhotoSlotSpec {
  id: string;
  src?: string;
  aspect: string;
  fileHint: string;
  labelTr: string;
  labelEn: string;
  noteTr: string;
  noteEn: string;
  category: "horses" | "grounds" | "hotel" | "dining" | "events";
}

export const PHOTO_SLOTS: Record<string, PhotoSlotSpec> = {
  hero: {
    id: "hero",
    src: "/images/hero.webp",
    aspect: "aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]",
    fileHint: "public/images/hero.webp",
    labelTr: "Mavi At Binicilik — Gümüşdere’de çiftlik ve manej manzarası",
    labelEn: "Mavi At Binicilik — Panoramic view of the farm and riding arena in Gümüşdere",
    noteTr: "Gümüşdere’deki çiftlik manzarası",
    noteEn: "Panoramic daylight view of the farm grounds in Gümüşdere",
    category: "grounds",
  },
  about: {
    id: "about",
    src: "/images/about-farm.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/about-farm.webp",
    labelTr: "Güneşli yeşil padokta yan yana duran atlar",
    labelEn: "Horses standing side by side in a sunlit green paddock",
    noteTr: "Çiftlik yaşamı ve padoklar",
    noteEn: "Farm life and paddocks",
    category: "horses",
  },
  lessons: {
    id: "lessons",
    src: "/images/riding-lessons.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/riding-lessons.webp",
    labelTr: "Mavi tenteli ahşap kulüp binası ve açık kum manej",
    labelEn: "Timber clubhouse with blue awnings overlooking the outdoor sand arena",
    noteTr: "Binicilik maneji ve ahırlar",
    noteEn: "Riding arena and stables",
    category: "horses",
  },
  hotel: {
    id: "hotel",
    src: "/images/hotel-room.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/hotel-room.webp",
    labelTr: "Mavi At Hotel — Doğal ahşap detaylı butik süit içi",
    labelEn: "Mavi At Hotel — Boutique suite interior with natural wood details",
    noteTr: "Mavi At Hotel oda görünümü",
    noteEn: "Mavi At Hotel suite interior",
    category: "hotel",
  },
  dining: {
    id: "dining",
    src: "/images/restaurant-breakfast.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/restaurant-breakfast.webp",
    labelTr: "Ahşap tavanlı sıcak restoran ve kafe salonu",
    labelEn: "Warm wooden-truss restaurant and café interior",
    noteTr: "Restoran & kahvaltı salonu",
    noteEn: "Restaurant & breakfast dining room",
    category: "dining",
  },
  events: {
    id: "events",
    src: "/images/events-space.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/events-space.webp",
    labelTr: "Doğa manzaralı yüksek ahşap teras ve dinlenme alanı",
    labelEn: "Elevated wooden deck lounge overlooking the countryside",
    noteTr: "Toplantı ve özel davet terası",
    noteEn: "Meetings and events terrace",
    category: "events",
  },
  gallery1: {
    id: "gallery-1",
    src: "/images/gallery-01.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-01.webp",
    labelTr: "Ahşap padok çitinin ardında iki beyaz at",
    labelEn: "Two white horses standing together by the wooden paddock fence",
    noteTr: "Atlar & Padok",
    noteEn: "Horses & Paddock",
    category: "horses",
  },
  gallery2: {
    id: "gallery-2",
    src: "/images/gallery-02.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-02.webp",
    labelTr: "Gözlem kulesi, zeytin ağaçları ve çiftlik avlusu",
    labelEn: "Wooden observation tower, olive trees, and farm courtyard",
    noteTr: "Çiftlik Avlusu",
    noteEn: "Farm Courtyard",
    category: "grounds",
  },
  gallery3: {
    id: "gallery-3",
    src: "/images/gallery-03.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-03.webp",
    labelTr: "Mavi At Hotel taş binası ve ön padokta atlar",
    labelEn: "Mavi At Hotel stone building with horses in the foreground paddock",
    noteTr: "Mavi At Hotel",
    noteEn: "Mavi At Hotel",
    category: "hotel",
  },
  gallery4: {
    id: "gallery-4",
    src: "/images/gallery-04.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-04.webp",
    labelTr: "Ahşap kirişli tavanı ve balkonuyla ferah otel süiti",
    labelEn: "Bright hotel suite lounge with exposed timber beams and balcony doors",
    noteTr: "Süit Oturma Alanı",
    noteEn: "Suite Lounge",
    category: "hotel",
  },
  gallery5: {
    id: "gallery-5",
    src: "/images/gallery-05.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-05.webp",
    labelTr: "Tül perdeler ve yeşilliklerle çevrili özel oda verandası",
    labelEn: "Private suite veranda framed by sheer curtains and greenery",
    noteTr: "Özel Veranda",
    noteEn: "Private Veranda",
    category: "hotel",
  },
  gallery6: {
    id: "gallery-6",
    src: "/images/gallery-06.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-06.webp",
    labelTr: "Ağaç gölgesinde taş zeminli bahçe restoran terası",
    labelEn: "Shaded cobblestone garden dining terrace",
    noteTr: "Bahçe Terası",
    noteEn: "Garden Dining Terrace",
    category: "dining",
  },
  gallery7: {
    id: "gallery-7",
    src: "/images/gallery-07.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-07.webp",
    labelTr: "Mavi fenerlerle aydınlatılmış akşam avlusu",
    labelEn: "Evening courtyard lit by blue hanging lanterns in the olive tree",
    noteTr: "Akşam Atmosferi",
    noteEn: "Evening Courtyard",
    category: "events",
  },
  gallery8: {
    id: "gallery-8",
    src: "/images/gallery-08.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-08.webp",
    labelTr: "Manej manzaralı açık hava kafe terası",
    labelEn: "Outdoor café terrace under olive trees overlooking the arena",
    noteTr: "Manej Terası",
    noteEn: "Arena Terrace",
    category: "grounds",
  },
  gallery9: {
    id: "gallery-9",
    src: "/images/gallery-09.webp",
    aspect: "aspect-[4/3]",
    fileHint: "public/images/gallery-09.webp",
    labelTr: "Çiftlik bahçesinde doğal ahşap tezgâh ve bonsai köşesi",
    labelEn: "Live-edge wooden garden counter and bonsai corner by the paddock",
    noteTr: "Bahçe Detayları",
    noteEn: "Garden Details",
    category: "grounds",
  },
};

export interface SiteCopy {
  skipToContent: string;
  nav: {
    about: string;
    lessons: string;
    hotel: string;
    dining: string;
    events: string;
    gallery: string;
    contact: string;
    bookNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappMessage: string;
    hoursBadge: string;
    locationBadge: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlightsTitle: string;
    highlights: { label: string; value: string }[];
    accessibilityNote: string;
  };
  servicesIntro: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  lessons: {
    eyebrow: string;
    title: string;
    description: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  hotel: {
    eyebrow: string;
    title: string;
    description: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  dining: {
    eyebrow: string;
    title: string;
    description: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  events: {
    eyebrow: string;
    title: string;
    description: string;
    details: string[];
    ctaLabel: string;
    whatsappMessage: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholderNotice: string;
    filters: {
      all: string;
      horses: string;
      grounds: string;
      hotel: string;
      dining: string;
      events: string;
    };
  };
  instagram: {
    eyebrow: string;
    title: string;
    subtitle: string;
    followButton: string;
    cardTitle: string;
    cardBody: string;
    slotLabel: string;
    viewOnInstagram: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    phoneLabel: string;
    socialLabel: string;
    whatsappCta: string;
    callCta: string;
    directionsCta: string;
    whatsappMessage: string;
    mapTitle: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    visitTitle: string;
    rights: string;
  };
  stickyWhatsapp: {
    label: string;
    ariaLabel: string;
    message: string;
  };
  placeholderTag: string;
}

export const CONTENT: Record<Lang, SiteCopy> = {
  tr: {
    skipToContent: "İçeriğe geç",
    nav: {
      about: "Çiftliğimiz",
      lessons: "Binicilik",
      hotel: "Otel",
      dining: "Restoran",
      events: "Etkinlikler",
      gallery: "Galeri",
      contact: "İletişim",
      bookNow: "Rezervasyon",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
    },
    hero: {
      eyebrow: "Gümüşdere · Sarıyer · İstanbul",
      title: "Şehrin kıyısında, atların ve doğanın sakin ritmi.",
      subtitle:
        "Mavi At Binicilik’te binicilik dersleri, kır kahvaltısı, restoran, Mavi At Hotel konaklaması ve özel buluşmalar bir arada.",
      primaryCta: "WhatsApp ile Rezervasyon",
      secondaryCta: "Bizi Arayın",
      whatsappMessage:
        "Merhaba, Mavi At Binicilik hakkında bilgi ve rezervasyon almak istiyorum.",
      hoursBadge: "Salı – Pazar · 09:00 – 19:00",
      locationBadge: "Gümüşdere, Sarıyer",
    },
    about: {
      eyebrow: "Çiftliğimiz",
      title: "Gümüşdere’nin yeşilinde nefes alan bir binicilik çiftliği.",
      paragraphs: [
        "İstanbul’un karmaşasından yalnızca kısa bir mesafede, Sarıyer’in Gümüşdere köyünde yer alan Mavi At Binicilik; atlarla vakit geçirmek, doğayla baş başa kalmak ve sakin bir gün ya da hafta sonu planlamak isteyen misafirlerini ağırlıyor.",
        "Günübirlik bir binicilik dersi, uzun bir sabah kahvaltısı, Mavi At Hotel’de huzurlu bir konaklama ya da ekibinizle doğa içinde bir toplantı için çiftliğimizin kapıları Salı’dan Pazar’a açık.",
      ],
      highlightsTitle: "Ziyaret Bilgileri",
      highlights: [
        { label: "Konum", value: "Gümüşdere, 34450 Sarıyer / İstanbul" },
        { label: "Çalışma Saatleri", value: "Salı – Pazar, 09:00 – 19:00 (Pazartesi kapalı)" },
        { label: "Olanaklar", value: "Binicilik, Restoran & Kahvaltı, Otel, Toplantı & Etkinlik" },
      ],
      accessibilityNote:
        "Çiftliğimizde tekerlekli sandalyeye uygun giriş, otopark ve tuvalet bulunmaktadır.",
    },
    servicesIntro: {
      eyebrow: "Deneyimler",
      title: "Bir günden fazlası için tasarlanan dört ayrı deneyim.",
      subtitle:
        "Randevu, müsaitlik ve güncel detaylar için WhatsApp üzerinden doğrudan ekibimize ulaşabilirsiniz.",
    },
    lessons: {
      eyebrow: "01 · Binicilik Kulübü",
      title: "Binicilik Dersleri",
      description:
        "Atlarla güvenli ve dingin bir bağ kurmak isteyenler için randevulu binicilik dersleri düzenliyoruz. İster ilk kez eyere çıkın ister binicilik pratiğinizi sürdürün, size uygun gün ve saati birlikte planlayalım.",
      details: [
        "Randevu ile planlanan bireysel veya programlı dersler",
        "Doğayla iç içe çiftlik ortamı",
        "Salı’dan Pazar’a 09:00 – 19:00 arası müsaitlik",
      ],
      ctaLabel: "Ders İçin WhatsApp’tan Yazın",
      whatsappMessage:
        "Merhaba, Mavi At Binicilik’te binicilik dersi için müsaitlik ve bilgi almak istiyorum.",
    },
    hotel: {
      eyebrow: "02 · Konaklama",
      title: "Mavi At Hotel",
      description:
        "Çiftliğin sakin atmosferini güne uyandığınız anlara taşıyın. Mavi At Hotel, şehirden uzaklaşmadan doğanın içinde dinlenmek isteyen konuklar için dingin bir konaklama deneyimi sunar.",
      details: [
        "Çiftlik içinde huzurlu konaklama",
        "Binicilik ve restoran olanaklarına yürüme mesafesi",
        "Hafta içi ve hafta sonu konaklama seçenekleri için doğrudan bilgi",
      ],
      ctaLabel: "Oda Müsaitliği Sorun",
      whatsappMessage:
        "Merhaba, Mavi At Hotel’de oda müsaitliği ve konaklama detayları hakkında bilgi almak istiyorum.",
    },
    dining: {
      eyebrow: "03 · Mutfak",
      title: "Restoran & Kahvaltı",
      description:
        "Açık havada uzun bir sabah kahvaltısı ya da günün yorgunluğunu alan keyifli bir öğle ve akşam yemeği. Çiftliğimizin restoranında sevdiklerinizle doğaya karşı sofranızı paylaşabilirsiniz.",
      details: [
        "Kahvaltı ve gün boyu restoran servisi",
        "Özellikle hafta sonları için önceden masa rezervasyonu önerilir",
        "Aile ve arkadaş buluşmalarına uygun ferah ortam",
      ],
      ctaLabel: "Masa Rezervasyonu Yapın",
      whatsappMessage:
        "Merhaba, Mavi At Binicilik restoran/kahvaltı için masa rezervasyonu yapmak istiyorum.",
    },
    events: {
      eyebrow: "04 · Kurumsal & Özel",
      title: "Toplantı & Etkinlikler",
      description:
        "Şehir gürültüsünden uzak bir kurumsal toplantı, ekip buluşması veya özel bir kutlama için çiftliğimizin doğal atmosferini size özel planlıyoruz.",
      details: [
        "Kurumsal toplantılar ve ekip günleri",
        "Özel davetler ve butik kutlamalar",
        "İhtiyacınıza göre yemek ve konaklama eşleştirmesi",
      ],
      ctaLabel: "Etkinlik Planlamak İçin Yazın",
      whatsappMessage:
        "Merhaba, Mavi At Binicilik’te toplantı veya özel etkinlik düzenlemek hakkında bilgi almak istiyorum.",
    },
    gallery: {
      eyebrow: "Galeri",
      title: "Çiftlikten Kareler",
      subtitle:
        "Gümüşdere’deki çiftliğimizden, atlarımızdan, Mavi At Hotel odalarından ve bahçe teraslarımızdan seçkiler.",
      placeholderNotice: "",
      filters: {
        all: "Tümü",
        horses: "Atlar & Binicilik",
        grounds: "Çiftlik",
        hotel: "Otel",
        dining: "Restoran",
        events: "Etkinlikler",
      },
    },
    instagram: {
      eyebrow: "@maviatbinicilikmerkezi",
      title: "Instagram’da Biz",
      subtitle:
        "Çiftliğimizdeki günlük yaşamı, atlarımızı, mevsimlerin değişimini ve duyurularımızı resmi Instagram hesabımızdan takip edin.",
      followButton: "Instagram’da Takip Et",
      cardTitle: "Çiftlikten en güncel paylaşımlar",
      cardBody:
        "Resmi Instagram API bağlantısı veya seçtiğiniz 6 gönderi eklendiğinde en güncel paylaşımlar burada otomatik olarak yer alacaktır. Şimdilik doğrudan profilimizi ziyaret edebilirsiniz.",
      slotLabel: "Instagram Gönderi Alanı",
      viewOnInstagram: "Instagram’da Görüntüle",
    },
    contact: {
      eyebrow: "Konum & İletişim",
      title: "Ziyaretinizi Planlayın",
      subtitle:
        "Binicilik dersi, oda konaklaması, kahvaltı masası veya özel etkinliğiniz için WhatsApp’tan yazabilir ya da doğrudan arayabilirsiniz.",
      addressLabel: "Adres",
      hoursLabel: "Çalışma Saatleri",
      phoneLabel: "Telefon & WhatsApp",
      socialLabel: "Instagram",
      whatsappCta: "WhatsApp’tan Mesaj Gönder",
      callCta: "Telefonla Ara",
      directionsCta: "Google Haritalar’da Aç",
      whatsappMessage:
        "Merhaba, Mavi At Binicilik’i ziyaret etmek için bilgi almak istiyorum.",
      mapTitle: "Mavi At Binicilik, Gümüşdere, Sarıyer haritası",
    },
    footer: {
      tagline:
        "Gümüşdere, Sarıyer’de binicilik kulübü, Mavi At Hotel, restoran ve doğa içinde özel buluşmalar.",
      navigationTitle: "Keşfet",
      visitTitle: "Ziyaret",
      rights: "Tüm hakları saklıdır.",
    },
    stickyWhatsapp: {
      label: "WhatsApp",
      ariaLabel: "WhatsApp ile Mavi At Binicilik’e yazın",
      message:
        "Merhaba, Mavi At Binicilik’te rezervasyon ve bilgi almak istiyorum.",
    },
    placeholderTag: "Fotoğraf Yer Tutucu",
  },
  en: {
    skipToContent: "Skip to content",
    nav: {
      about: "The Farm",
      lessons: "Riding",
      hotel: "Hotel",
      dining: "Restaurant",
      events: "Events",
      gallery: "Gallery",
      contact: "Contact",
      bookNow: "Book Now",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      eyebrow: "Gümüşdere · Sarıyer · Istanbul",
      title: "A quiet countryside retreat, shaped by horses and nature.",
      subtitle:
        "At Mavi At Binicilik, riding lessons, farm breakfast and dining, Mavi At Hotel stays, and private gatherings come together just north of Istanbul.",
      primaryCta: "Book via WhatsApp",
      secondaryCta: "Call Us",
      whatsappMessage:
        "Hello, I would like information and availability for Mavi At Binicilik.",
      hoursBadge: "Tuesday – Sunday · 09:00 – 19:00",
      locationBadge: "Gümüşdere, Sarıyer",
    },
    about: {
      eyebrow: "About the Farm",
      title: "A horse riding club and countryside farm in Gümüşdere.",
      paragraphs: [
        "Set in the green hills of Gümüşdere, Sarıyer—just a short drive from central Istanbul—Mavi At Binicilik welcomes guests looking to spend unhurried time with horses and nature.",
        "Whether you are visiting for a riding lesson, a leisurely breakfast, an overnight stay at Mavi At Hotel, or a private meeting away from the city, our gates are open Tuesday through Sunday.",
      ],
      highlightsTitle: "Visitor Information",
      highlights: [
        { label: "Location", value: "Gümüşdere, 34450 Sarıyer / Istanbul" },
        { label: "Hours", value: "Tuesday – Sunday, 09:00 – 19:00 (Closed Mondays)" },
        { label: "Offerings", value: "Riding Lessons, Restaurant & Breakfast, Hotel, Events" },
      ],
      accessibilityNote:
        "Wheelchair-accessible entrance, parking, and restroom facilities are available on site.",
    },
    servicesIntro: {
      eyebrow: "Experiences",
      title: "Four unhurried ways to spend your time at the farm.",
      subtitle:
        "Reach our team directly on WhatsApp or by phone for current availability and tailored arrangements.",
    },
    lessons: {
      eyebrow: "01 · Equestrian Club",
      title: "Riding Lessons",
      description:
        "We offer scheduled riding lessons in a calm countryside setting. Whether it is your first time in the saddle or you are continuing your riding practice, contact us to arrange a suitable session.",
      details: [
        "Sessions arranged by appointment",
        "Peaceful farm setting surrounded by nature",
        "Available Tuesday to Sunday, 09:00 – 19:00",
      ],
      ctaLabel: "Book a Lesson on WhatsApp",
      whatsappMessage:
        "Hello, I would like to ask about riding lesson availability at Mavi At Binicilik.",
    },
    hotel: {
      eyebrow: "02 · Stay",
      title: "Mavi At Hotel",
      description:
        "Extend your visit into a restful countryside stay. Mavi At Hotel offers quiet accommodation right on the farm, allowing you to wake up to fresh air and greenery without leaving Istanbul.",
      details: [
        "Peaceful rooms set within the farm grounds",
        "Steps from the stables, breakfast, and restaurant",
        "Message us directly for dates and room availability",
      ],
      ctaLabel: "Check Room Availability",
      whatsappMessage:
        "Hello, I would like to check room availability at Mavi At Hotel.",
    },
    dining: {
      eyebrow: "03 · Dining",
      title: "Restaurant & Breakfast",
      description:
        "Gather around the table for an unhurried morning breakfast or a relaxed meal overlooking the farm. Our restaurant welcomes guests looking to slow down over good food in the open air.",
      details: [
        "Breakfast and restaurant dining",
        "Advance table booking recommended, especially on weekends",
        "Welcoming setting for couples, families, and small groups",
      ],
      ctaLabel: "Reserve a Table",
      whatsappMessage:
        "Hello, I would like to reserve a table for breakfast/dining at Mavi At Binicilik.",
    },
    events: {
      eyebrow: "04 · Gatherings",
      title: "Meetings & Events",
      description:
        "Host a focused corporate meeting, team retreat, or intimate private celebration in the quiet surroundings of Gümüşdere, tailored to your schedule and group.",
      details: [
        "Corporate meetings and off-site team days",
        "Private celebrations and boutique gatherings",
        "Optional dining and hotel accommodation arrangements",
      ],
      ctaLabel: "Inquire About an Event",
      whatsappMessage:
        "Hello, I would like to inquire about hosting a meeting or event at Mavi At Binicilik.",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Scenes from the Farm",
      subtitle:
        "A look around our grounds in Gümüşdere—from the paddocks and stables to Mavi At Hotel suites and garden terraces.",
      placeholderNotice: "",
      filters: {
        all: "All",
        horses: "Horses & Riding",
        grounds: "Grounds",
        hotel: "Hotel",
        dining: "Dining",
        events: "Events",
      },
    },
    instagram: {
      eyebrow: "@maviatbinicilikmerkezi",
      title: "Follow our life on the farm",
      subtitle:
        "See daily moments with our horses, seasonal mornings in Gümüşdere, and club updates on our official Instagram account.",
      followButton: "Follow on Instagram",
      cardTitle: "Latest moments from the farm",
      cardBody:
        "Once the official Instagram API is authorised—or 6 chosen post URLs are added—the latest posts will appear here automatically. In the meantime, visit our profile directly.",
      slotLabel: "Instagram Post Slot",
      viewOnInstagram: "View on Instagram",
    },
    contact: {
      eyebrow: "Location & Contact",
      title: "Plan Your Visit",
      subtitle:
        "Message us on WhatsApp or call directly to book a riding lesson, reserve a table, check room availability, or plan a gathering.",
      addressLabel: "Address",
      hoursLabel: "Opening Hours",
      phoneLabel: "Phone & WhatsApp",
      socialLabel: "Instagram",
      whatsappCta: "Message on WhatsApp",
      callCta: "Call by Phone",
      directionsCta: "Open in Google Maps",
      whatsappMessage:
        "Hello, I would like to plan a visit to Mavi At Binicilik.",
      mapTitle: "Map showing Mavi At Binicilik in Gümüşdere, Sarıyer, Istanbul",
    },
    footer: {
      tagline:
        "Horse riding club, Mavi At Hotel, restaurant, and private countryside gatherings in Gümüşdere, Sarıyer.",
      navigationTitle: "Explore",
      visitTitle: "Visit",
      rights: "All rights reserved.",
    },
    stickyWhatsapp: {
      label: "WhatsApp",
      ariaLabel: "Message Mavi At Binicilik on WhatsApp",
      message:
        "Hello, I would like to book or ask a question about Mavi At Binicilik.",
    },
    placeholderTag: "Photo Placeholder",
  },
};
