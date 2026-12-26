export const projectMedia = {
  strawhats: {
    title: "StrawHats MLOps", status: "Public browser demo",
    href: "https://strawhats-mlops.vercel.app", linkLabel: "Open live demo",
    slides: [
      { src: "/assets/projects/strawhats-overview.webp", caption: "Workspace overview", alt: "StrawHats MLOps public browser overview" },
      { src: "/assets/projects/strawhats-models.webp", caption: "Model registry & browser inference", alt: "StrawHats model registry and Iris browser prediction form" },
    ],
  },
  kairos: {
    title: "Kairos", status: "Research platform waitlist",
    href: "https://askkairos.ai", linkLabel: "Visit askkairos.ai",
    slides: [
      { src: "/assets/projects/kairos-landing.webp", caption: "Kairos landing page", alt: "The askkairos.ai landing page and waitlist" },
      { src: "/assets/hero/morganhacks-runner-up.jpg", caption: "2nd place · MorganHacks 2026", detail: "Best Use of Gemini API", alt: "Great-Anthony and the Kairos team holding the second-place hackathon award" },
    ],
  },
  cerebro: {
    title: "Cerebro OSRS", status: "Local development build / not deployed",
    href: null, linkLabel: null,
    slides: [
      { src: "/assets/projects/cerebro-dashboard.webp", caption: "Cerebro workspace", alt: "Cerebro running locally with an empty test account" },
      { src: "/assets/projects/cerebro-quests.webp", caption: "Quest planning interface", alt: "Cerebro quest planner running locally with its knowledge catalog" },
    ],
  },
} as const

export const communityPhotos = [
  { src: "/assets/hero/morganhacks-runner-up.jpg", title: "Building with a team.", caption: "Our Kairos team took 2nd place at MorganHacks 2026.", alt: "Great-Anthony and the Kairos team holding their second-place award" },
  { src: "/assets/hero/sacs-membership.jpg", title: "A place in the community.", caption: "Membership recognition from SACS (Society for the Advancement of Computer Science).", alt: "Great-Anthony receiving recognition from SACS (Society for the Advancement of Computer Science)" },
  { src: "/assets/hero/sacs-recognition.jpg", title: "Growing together.", caption: "Community recognition with SACS (Society for the Advancement of Computer Science) at Morgan State.", alt: "Group recognition with SACS (Society for the Advancement of Computer Science)" },
  { src: "/assets/hero/profile.jpg", title: "Great-Anthony Umukoro.", caption: "DevOps & cloud engineering. B.S. in Computer Science, Morgan State University.", alt: "Great-Anthony Umukoro in a gray suit" },
] as const
