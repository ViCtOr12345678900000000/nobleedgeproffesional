import { Helmet } from "react-helmet-async";

export default function SEO({
  title = "Noble Edge Professional Services | Financial & Management Consulting in Nigeria",
  description = "Clarity. Strategy. Growth. Independent financial advisory, management consulting, tax & compliance for businesses in Nigeria.",
  url = "https://www.nobleedgepro.com/",
}) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* WhatsApp / Facebook / LinkedIn preview */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content="https://www.nobleedgepro.com/logo.png" />
      <meta property="og:site_name" content="Noble Edge Professional Services" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://www.nobleedgepro.com/logo.png" />

      <meta name="geo.region" content="NG-LA" />
      <meta name="geo.placename" content="Lagos, Nigeria" />
    </Helmet>
  );
}