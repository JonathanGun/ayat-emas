import type { GatsbyConfig } from "gatsby";
import { SITE_TITLE, SITE_URL } from "./src/config";

const config: GatsbyConfig = {
  siteMetadata: {
    title: SITE_TITLE,
    description: `Dapatkan Ayat Emas tahunan Anda dari JKI Puri Marina Semarang. Temukan pesan Tuhan untuk tahun ini.`,
    siteUrl: SITE_URL,
    image: `/images/logo.jpeg`,
  },
  // More easily incorporate content into your pages through automatic TypeScript type generation and better GraphQL IntelliSense.
  // If you use VSCode you can also use the GraphQL plugin
  // Learn more at: https://gatsby.dev/graphql-typegen
  graphqlTypegen: true,
  plugins: [
    "gatsby-plugin-postcss",
    "gatsby-plugin-sitemap",
    {
      resolve: "gatsby-plugin-robots-txt",
      options: {
        host: SITE_URL,
        sitemap: `${SITE_URL}/sitemap-index.xml`,
        policy: [{ userAgent: "*", allow: "/" }],
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Ayat Emas`,
        short_name: `Ayat Emas`,
        start_url: `/`,
        background_color: `#14112a`,
        theme_color: `#14112a`,
        display: `standalone`,
        icon: `src/images/logo.jpeg`,
      },
    },
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
  ]
};

export default config;
