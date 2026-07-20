import { SiGithub, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import { Briefcase, Clock, Linkedin, MapPin, Terminal } from "lucide-react";

export const NAV_ITEMS = ["Work", "About", "Writing", "Contact"] as const;

export const SOCIALS = [
  {
    icon: SiGithub,
    href: "https://github.com/DanyalAnsari",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: SiInstagram,
    href: "https://instagram.com",
    label: "Instagram",
  },
] as const;

export const CONTACT_EMAIL = "mh.danyalansari@gmail.com";
export const RESUME_LABEL = "Resume";

export const SITE_CONFIG = {
  name: "Danyal Ansari",
  firstName: "Danyal",
  lastName: "Ansari",
  title: "Full-Stack Developer",
  location: "Gorakhpur, UP, India",
  phone: "+91-7800889976",
  siteUrl: "https://danyalansari.dev",
  domain: "danyalansari.dev",
  emailFrom: "contact@mail.danyalansari.dev",
  emailTo: "mh.danyalansari@gmail.com",
} as const;

export const ABOUT_ICONS = {
  "map-pin": MapPin,
  briefcase: Briefcase,
  terminal: Terminal,
  clock: Clock,
} as const;
