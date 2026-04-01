export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vrindavan Garden AI",
    url: "https://vrindavan-garden.ai",
    logo: "https://vrindavan-garden.ai/logo.png",
    description: "AI-powered plant care assistant providing expert guidance 24/7",
    sameAs: [
      "https://twitter.com/vrindavangardens",
      "https://linkedin.com/company/vrindavan-garden",
      "https://instagram.com/vrindavangardens",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      email: "support@vrindavangarden.ai",
      url: "https://vrindavan-garden.ai/contact",
    },
    foundingDate: "2023",
    areaServed: "Worldwide",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "500",
      bestRating: "5",
      worstRating: "1",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Vrindavan Garden AI",
    image: "https://vrindavan-garden.ai/logo.png",
    description: "AI-powered plant care platform",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Green Lane",
      addressLocality: "Digital",
      addressRegion: "Global",
      postalCode: "000000",
      addressCountry: "Global",
    },
    telephone: "+91-98765-43210",
    email: "support@vrindavangarden.ai",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function BlogPosting({ title, description, author, datePublished, image }: any) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description,
    image: image || "https://vrindavan-garden.ai/og-image.jpg",
    author: {
      "@type": "Person",
      name: author || "Vrindavan Team",
    },
    datePublished: datePublished,
    dateModified: datePublished,
    publisher: {
      "@type": "Organization",
      name: "Vrindavan Garden AI",
      logo: {
        "@type": "ImageObject",
        url: "https://vrindavan-garden.ai/logo.png",
      },
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
