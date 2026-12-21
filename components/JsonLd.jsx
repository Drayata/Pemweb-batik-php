import { jsonLdAman } from "../lib/seo.js";

export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdAman(data) }} />;
}
