// Swiper 8 does not expose its types through "exports", so they are not found
// with moduleResolution "bundler" (required by Next.js >= 16.3). Only the unused
// components/molecols/portfolio/Portofolio.tsx imports it: remove them together.
declare module "swiper";
