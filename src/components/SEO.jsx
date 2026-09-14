import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.headgreen.in";

export default function SEO({
  title,
  description,
  image = `${SITE_URL}/og-image.png`,
  path = "",
  type = "website",
  schemaType = null,
  noindex = false,
  canonical = true,
  faqItems = []
}) {
  const baseTitle = "HeadGreen! | Premium EV Cab Service & Corporate Taxis in Kochi, Kerala";
  const fullTitle = title ? `${title} | HeadGreen!` : baseTitle;
  const defaultDesc = "Experience zero-emission airport transfers and executive employee transportation. The best premium electric taxi service for Infopark and SmartCity corporate mobility.";
  const finalDesc = description || defaultDesc;
  const canonicalUrl = `${SITE_URL}${path}`;

  const getStructuredData = () => {
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "HeadGreen!",
        "url": SITE_URL,
        "logo": `${SITE_URL}/logo.png`,
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-85898-44333",
          "contactType": "customer service",
          "email": "team@headgreen.in"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "HeadGreen!",
        "image": `${SITE_URL}/logo.png`,
        "url": SITE_URL,
        "telephone": "+91-85898-44333",
        "description": "Corporate Electric Vehicle mobility vendor specializing in premium electric taxi Kerala, sustainable employee transport, VIP transfers, and carbon-neutral EV fleets.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Kochi",
          "addressRegion": "Kerala",
          "addressCountry": "IN"
        },
        "areaServed": ["Kochi", "Cochin", "Ernakulam", "Kerala", "Infopark", "SmartCity", "Cochin International Airport (COK)"],
        "makesOffer": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Corporate EV Fleet & Employee Transits"
          }
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Corporate EV Fleet Management",
        "provider": {
          "@type": "Organization",
          "name": "HeadGreen!"
        },
        "areaServed": ["Kochi", "Cochin", "Ernakulam", "Kerala", "Infopark", "SmartCity", "Cochin International Airport (COK)"],
        "serviceType": "Corporate Mobility"
      }
    ];

    if (path && path !== "/") {
      const pathParts = path.split('/').filter(Boolean);
      let currentPath = "";
      const breadcrumbItems = [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL }
      ].concat(pathParts.map((part, index) => {
        currentPath += `/${part}`;
        return {
          "@type": "ListItem",
          "position": index + 2,
          "name": part.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
          "item": `${SITE_URL}${currentPath}`
        };
      }));

      schemas.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbItems
      });
    }

    if (schemaType === "JobPosting" || schemaType === "Action") {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "JobPosting",
        "title": "Driver Partner",
        "hiringOrganization": {
          "@type": "Organization",
          "name": "HeadGreen Mobility",
          "sameAs": SITE_URL
        },
        "jobLocation": {
          "@type": "Place",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Kochi",
            "addressRegion": "Kerala",
            "addressCountry": "IN"
          }
        },
        "employmentType": "CONTRACTOR",
        "description": "Join Kochi's premier 100% zero-emission corporate fleet. Enjoy guaranteed enterprise payouts, flexible shifts, and drive the best EVs in the market."
      });
    }

    if (schemaType === "FAQPage" && faqItems.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqItems.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      });
    }

    return (
      <script type="application/ld+json">
        {JSON.stringify(schemas)}
      </script>
    );
  };

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={finalDesc} />
      {canonical && <link rel="canonical" href={canonicalUrl} />}
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow"} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="HeadGreen!" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={finalDesc} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data / Schema.org */}
      {getStructuredData()}
    </Helmet>
  );
}
