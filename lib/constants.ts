export type EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

export const events: EventItem[] = [
    {
        image: "/images/event1.png",
        title: "React Summit 2025",
        slug: "react-summit-2025",
        location: "Amsterdam, Netherlands",
        date: "2025-11-05",
        time: "09:00",
    },
    {
        image: "/images/event2.png",
        title: "Google I/O Extended",
        slug: "google-io-extended",
        location: "Berlin, Germany",
        date: "2025-12-12",
        time: "10:30",
    },
    {
        image: "/images/event3.png",
        title: "Global AI Hackathon",
        slug: "global-ai-hackathon",
        location: "San Francisco, CA",
        date: "2026-01-18",
        time: "08:00",
    },
    {
        image: "/images/event4.png",
        title: "GDG DevFest Tunis",
        slug: "gdg-devfest-tunis",
        location: "Tunis, Tunisia",
        date: "2026-02-07",
        time: "14:00",
    },
    {
        image: "/images/event5.png",
        title: "Next.js Conf",
        slug: "nextjs-conf",
        location: "Online",
        date: "2026-03-15",
        time: "17:00",
    },
    {
        image: "/images/event6.png",
        title: "Open Source Meetup",
        slug: "open-source-meetup",
        location: "Paris, France",
        date: "2026-04-02",
        time: "18:30",
    },
];