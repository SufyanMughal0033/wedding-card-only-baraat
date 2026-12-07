// EDIT HERE: assets, map links and embeds are replaceable without touching components.
export const assets = {
  music: "/audio/music.mpeg", // drop a licensed file here
  bismillah: "/images/bismillah-calligraphy.svg",
  curtainLeftDesktop: "/images/curtain-left-desktop.webp",
  curtainRightDesktop: "/images/curtain-right-desktop.webp",
  curtainLeftMobile: "/images/curtain-left-mobile.webp",
  curtainRightMobile: "/images/curtain-right-mobile.webp",
};
export type EventItem = { id:string; title:string; label:string; date:string; iso:string; video:string; venue:string; mapLink:string; mapEmbed:string };
export const events: EventItem[] = [
   {
    id: "baraat",
    title: "The Baraat",
    label: "BARAAT",
    date: "Thursday, 31 December 2026",
    iso: "2026-12-31T00:00:00",
    video: "/videos/baraat.mp4",
    venue: "Baraat Venue - Zoom Executive Marquee Canal Road",
    mapLink: "https://www.google.com/maps/place/Zoom+Executive+Marquee/@31.4369885,73.1244404,17z/data=!4m14!1m7!3m6!1s0x3922685a45dc56af:0xd6887825f65b15be!2sZoom+Executive+Marquee!8m2!3d31.4369839!4d73.1270153!16s%2Fg%2F11b6lgvm82!3m5!1s0x3922685a45dc56af:0xd6887825f65b15be!8m2!3d31.4369839!4d73.1270153!16s%2Fg%2F11b6lgvm82?authuser=0&entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D",
    mapEmbed: ""
  }
];
