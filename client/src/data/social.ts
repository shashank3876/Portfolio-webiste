export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  username: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/alexchen",
    icon: "github",
    username: "@alexchen"
  },
  {
    name: "LinkedIn", 
    url: "https://linkedin.com/in/alexchen",
    icon: "linkedin",
    username: "Alex Chen"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/alexchen", 
    icon: "twitter",
    username: "@alexchen"
  },
  {
    name: "Peerlist",
    url: "https://peerlist.io/alexchen",
    icon: "globe",
    username: "@alexchen"
  }
];

export const contactInfo = {
  email: "alex.chen@example.com",
  location: "San Francisco, CA",
  responseTime: "Usually within 24 hours"
};
