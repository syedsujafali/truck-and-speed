import { Helmet } from "react-helmet-async";

export default function Seo({
  title,
  description,
  path = "/",
  image = "https://images.pexels.com/photos/34902065/pexels-photo-34902065.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
  schema,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  schema?: Record<string, unknown>;
}) {
  const url = `https://www.truckandspeed.com${path}`;
  const fullTitle = `${title} | Truck and Speed`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Truck and Speed" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
}
