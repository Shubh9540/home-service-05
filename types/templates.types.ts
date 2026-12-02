export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  followUsLabel: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  contactTitle: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  addressTitle: string;
  address: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface HomeServiceLeakguardHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HomeServiceLeakguardHeroData {
  badgeText: string;
  titleLine1: string;
  titleLine2Accent: string;
  titleLine3: string;
  description: string;
  image: string;
  imageAlt: string;
  sealTopText: string;
  sealBottomText: string;
}

export interface AboutStatItem {
  id: string;
  value: string;
  label: string;
}

export interface HomeServiceLeakguardAboutUsData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: AboutStatItem[];
}

export interface HomeServiceLeakguardServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface HomeServiceLeakguardServicesData {
  titlePrefix: string;
  titleAccent: string;
  description: string;
  items: HomeServiceLeakguardServiceItem[];
}

export interface HomeServiceLeakguardWhyChooseUsItem {
  id: string;
  icon: 'team' | 'materials' | 'reliability' | 'protection';
  title: string;
  description: string;
}

export interface HomeServiceLeakguardWhyChooseUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  items: HomeServiceLeakguardWhyChooseUsItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  avatarAlt: string;
}

export interface HomeServiceLeakguardTestimonialsData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  sideHeading: string;
  sideDescription: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HomeServiceLeakguardFaqData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPhone: string;
  ctaHref: string;
  items: FaqItem[];
}

export interface HomeServiceLeakguardContactData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  phoneLabel: string;
  phone: string;
  phoneHref: string;
  emailLabel: string;
  email: string;
  emailHref: string;
  officeLabel: string;
  officeAddress: string;
  formBadge: string;
  formTitlePrefix: string;
  formTitleAccent: string;
  formSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailInputLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  privacyNote: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface HomeComponentEntry {
  key: 'Hero' | 'AboutUs' | 'Services' | 'WhyChooseUs' | 'Testimonials' | 'Faq' | 'Contact';
  component: string;
}

export interface HomeServiceLeakguardTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    HomeServiceLeakguard: {
      sections: {
        Header: {
          variants: {
            HomeServiceLeakguardHeader2: HomeServiceLeakguardHeaderData;
          };
        };
        Hero: {
          variants: {
            HomeServiceLeakguardHero2: HomeServiceLeakguardHeroData;
          };
        };
        AboutUs: {
          variants: {
            HomeServiceLeakguardAboutUs2: HomeServiceLeakguardAboutUsData;
          };
        };
        Services: {
          variants: {
            HomeServiceLeakguardServices2: HomeServiceLeakguardServicesData;
          };
        };
        WhyChooseUs: {
          variants: {
            HomeServiceLeakguardWhyChooseUs2: HomeServiceLeakguardWhyChooseUsData;
          };
        };
        Testimonials: {
          variants: {
            HomeServiceLeakguardTestimonials2: HomeServiceLeakguardTestimonialsData;
          };
        };
        Faq: {
          variants: {
            HomeServiceLeakguardFaq2: HomeServiceLeakguardFaqData;
          };
        };
        Contact: {
          variants: {
            HomeServiceLeakguardContact2: HomeServiceLeakguardContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
