// lib/constants.ts

export interface DeveloperEvent {
  id: string;
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: DeveloperEvent[] = [
  {
    id: "evt-github-universe",
    title: "GitHub Universe 2026",
    image: "/image/event1.png",
    slug: "github-universe-2026",
    location: "San Francisco, CA",
    date: "October 28, 2026",
    time: "09:00 AM PST"
  },
  {
    id: "evt-nextjs-conf",
    title: "Next.js Conf 2026",
    image: "/image/event2.png",
    slug: "nextjs-conf-2026",
    location: "Online",
    date: "October 22, 2026",
    time: "10:00 AM EST"
  },
  {
    id: "evt-react-india",
    title: "React India 2026",
    image: "/image/event3.png",
    slug: "react-india-2026",
    location: "Goa, India",
    date: "December 11, 2026",
    time: "08:30 AM IST"
  },
  {
    id: "evt-vue-conf",
    title: "VueConf US 2026",
    image: "/image/event4.png",
    slug: "vueconf-us-2026",
    location: "Austin, TX",
    date: "May 15, 2026",
    time: "09:00 AM CST"
  },
  {
    id: "evt-render-con",
    title: "RenderCon 2026",
    image: "/image/event5.png",
    slug: "render-con-2026",
    location: "London, UK",
    date: "September 04, 2026",
    time: "10:00 AM GMT"
  },
  {
    id: "evt-js-nation",
    title: "JSNation 2026",
    image: "/image/event6.png",
    slug: "js-nation-2026",
    location: "Amsterdam, NL",
    date: "June 18, 2026",
    time: "09:30 AM CET"
  }
];
