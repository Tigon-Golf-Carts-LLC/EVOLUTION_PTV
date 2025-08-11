import { Helmet } from "react-helmet-async";
import evolutionLogo from "@assets/EVOLUTIONNEV_1754933377350.png";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  structuredData?: object;
}

export function SEOHead({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogType = "website",
  twitterCard = "summary_large_image",
  structuredData
}: SEOHeadProps) {
  const siteUrl = "https://evolutionnev.com";
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;
  const defaultOgImage = `${siteUrl}${evolutionLogo}`;
  const fullOgImage = ogImage ? (ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`) : defaultOgImage;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonical} />
      
      {/* Favicon and Icons */}
      <link rel="icon" type="image/png" sizes="32x32" href={evolutionLogo} />
      <link rel="icon" type="image/png" sizes="16x16" href={evolutionLogo} />
      <link rel="apple-touch-icon" href={evolutionLogo} />
      <link rel="shortcut icon" href={evolutionLogo} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:site_name" content="EVolution NEV" />
      <meta property="og:logo" content={defaultOgImage} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}