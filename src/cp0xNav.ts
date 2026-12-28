// The header menus every cp0x interface shares. They mirror the "More" menu of cp0x.com
// (cp0x-org/cp0x-com, exploreMenu.js): its sections are the dropdowns Permissionless, Tools and
// Dashboards, and its Resources column is "Explore cp0x", led by a link to cp0x.com itself.
// Copied from pi-ui (cp0x-org/pi-ui, src/shell/cp0xNav.ts); keep the two in step. The icons are
// the site's own, served from public/cp0x-icons so the app loads nothing from another host.
export type Cp0xNavLink = {
  label: string;
  href: string;
  icon: string;
  description?: string;
};
export type Cp0xNavGroup = { label: string; items: Cp0xNavLink[] };

export const CP0X_NAV: Cp0xNavGroup[] = [
  {
    "label": "Permissionless",
    "items": [
      {
        "label": "Aave",
        "href": "https://aave.cp0x.com",
        "icon": "aave.svg"
      },
      {
        "label": "Morpho",
        "href": "https://morpho.cp0x.com",
        "icon": "morpho.svg"
      },
      {
        "label": "Euler",
        "href": "https://euler.cp0x.com",
        "icon": "euler.svg"
      },
      {
        "label": "Uniswap",
        "href": "https://uniswap.cp0x.com",
        "icon": "uniswap.svg"
      },
      {
        "label": "Spark",
        "href": "https://spark.cp0x.com",
        "icon": "spark.svg"
      },
      {
        "label": "All interfaces",
        "href": "https://pi.cp0x.com",
        "icon": "pi.svg",
        "description": "10+ more protocols"
      }
    ]
  },
  {
    "label": "Tools",
    "items": [
      {
        "label": "Wrap",
        "href": "https://wrap.cp0x.com",
        "icon": "wrap.png",
        "description": "Wrap and unwrap native tokens into their wrapped versions"
      },
      {
        "label": "Akash Console",
        "href": "https://akash.cp0x.com",
        "icon": "akash.svg",
        "description": "Deploy and manage decentralized cloud infrastructure on Akash Network"
      },
      {
        "label": "HL Recovery",
        "href": "https://hlrecovery.cp0x.com",
        "icon": "hlrecovery.png",
        "description": "Get your assets out of Hyperliquid."
      },
      {
        "label": ".gwei",
        "href": "https://gwei.cp0x.com",
        "icon": "gwei.svg",
        "description": ".gwei is an ownerless namespace on Ethereum"
      },
      {
        "label": "Swap",
        "href": "https://swap.cp0x.com",
        "icon": "swap.svg",
        "description": "Swap tokens across chains with the best available routes"
      }
    ]
  },
  {
    "label": "Dashboards",
    "items": [
      {
        "label": "Perp DEX Vaults",
        "href": "https://cp0x.com/perp-dex-vaults",
        "icon": "vaults.svg",
        "description": "Curated DeFi vaults and yields"
      },
      {
        "label": "x402",
        "href": "https://x402.cp0x.com",
        "icon": "x402.svg",
        "description": "Facilitators verify and settle x402 payments and index paid services."
      },
      {
        "label": "RWA Explorer",
        "href": "https://rwa.cp0x.com",
        "icon": "rwa.svg",
        "description": "Explore tokenized stocks and compare their DeFi opportunities"
      },
      {
        "label": "Restricted",
        "href": "https://restricted.cp0x.com",
        "icon": "restricted.svg",
        "description": "Track and analyze how DeFi and Web3 interfaces restrict user access"
      },
      {
        "label": "DAO",
        "href": "https://dao.cp0x.com",
        "icon": "dao.svg",
        "description": "cp0x governance activity across 20+ DAOs"
      },
      {
        "label": "DeFi DNA",
        "href": "https://defidna.io",
        "icon": "defi-dna.svg",
        "description": "DeFi risk feeds side by side, verbatim"
      }
    ]
  },
  {
    "label": "Explore cp0x",
    "items": [
      {
        "label": "cp0x",
        "href": "https://cp0x.com",
        "icon": "about.svg",
        "description": "Liquidity hub: deals, community, education"
      },
      {
        "label": "Learn",
        "href": "https://learn.cp0x.com",
        "icon": "learn.svg",
        "description": "Articles, knowledge maps and emulators"
      },
      {
        "label": "Loyalty",
        "href": "https://cp0x.com/loyalty",
        "icon": "loyalty.svg",
        "description": "Loyalty program and ranks"
      },
      {
        "label": "Docs",
        "href": "https://cp0x.com/docs",
        "icon": "docs.svg",
        "description": "Guides, reports and documentation"
      },
      {
        "label": "Blog",
        "href": "https://cp0x.com/blog",
        "icon": "blog.svg",
        "description": "News, research and updates"
      },
      {
        "label": "About",
        "href": "https://cp0x.com/about",
        "icon": "about.svg",
        "description": "Who we are and what we build"
      },
      {
        "label": "Media Kit",
        "href": "https://cp0x.com/about#media-kit",
        "icon": "media-kit.svg",
        "description": "Logos and brand assets"
      },
      {
        "label": "Our bot",
        "href": "https://t.me/cp0x_v2_bot",
        "icon": "telegram.svg",
        "description": "Deals, OTC and vault tracking"
      }
    ]
  }
];
