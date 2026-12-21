export function JsonLdPerson() {
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "김윤수",
    alternateName: "Yoonsoo Kim",
    jobTitle: "프로덕트 엔지니어",
    description: "문제 정의부터 운영까지 맡는 프로덕트 엔지니어",
    worksFor: { "@type": "Organization", name: "원정대" },
    email: "mailto:bbabi0901@gmail.com",
    url,
    sameAs: ["https://github.com/YoonsooKim9"],
    knowsAbout: [
      "Frontend Development",
      "TypeScript",
      "React",
      "Next.js",
      "Module Federation",
      "Smart Contracts",
      "Solidity",
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
