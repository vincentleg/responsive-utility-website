import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';
import { ROUTES } from '../i18n/routes';
import { getContent } from '../content';

/** Plain-text summary for AI assistants (llms.txt convention). Generated from site content. */
export const GET: APIRoute = () => {
  const en = getContent('en');
  const u = (k: keyof typeof ROUTES, l: 'en' | 'fr' = 'en') => SITE_URL + ROUTES[k][l];
  const body = `# Responsive Utility

> Responsive Utility is a French deeptech company, founded by Flavie Lorre, that uses predictive AI and physics-based digital twins to stress-test hospitals, buildings and energy systems against extreme heat, power disruptions and grid capacity limits. Its methods come from LabCom PE4A, a joint research lab with Université de Picardie Jules Verne (launched October 13, 2025).

The site is bilingual (English under /en/, French under /fr/). The CES 2027 microsite is under /ces/ (English) and /ces/fr/ (French).

## Offers
- [PE4A® Healthcare](${u('pe4aHealthcare')}): energy and thermal stress test for hospitals (heat exposure, cooling systems, backup power, cascading failures, response time).
- [FlexinGrid®](${u('flexingrid')}): energy flexibility and capacity stress test (forecast, reduce peaks, shift demand), from an ERDF co-funded R&D program with Gazelec and UPJV.

## Research
- [Research and innovation](${u('research')}): what each program, platform, offer and demo is, and its stage.
- [PE4A](${u('pe4a')}): public-private research lab with Université de Picardie Jules Verne.
- [Banque de l’énergie®](${u('energyBank')}): research platform that emulates a low-voltage grid.

## Company
- [About](${u('about')}): founder, team expertise and milestones.
- [Sectors](${u('sectors')}): ${en.sectors.items.map((s) => s.title.toLowerCase()).join('; ')}.
- [Solutions](${u('solutions')}): energy monitoring, predictive AI, digital twins, flexibility, smart buildings, EV charging, regulatory support.
- [News](${u('news')}): dated and sourced news.
- [CES 2027](${SITE_URL}/ces/): January 6–9, 2027, Las Vegas, Venetian Expo, Eureka Park, French Pavilion island 60400.
- [Contact](${u('contact')})

## Notes
- Scenarios and figures shown in demos (including Heat Check) are illustrative and do not describe a real building.
- Partners (UPJV, CHU Amiens-Picardie, Hauts-de-France Region, European Union, Gazelec) are research partners or funders, not clients.

## Français
- [Accueil](${u('home', 'fr')}) · [PE4A® Healthcare](${u('pe4aHealthcare', 'fr')}) · [FlexinGrid®](${u('flexingrid', 'fr')}) · [Recherche](${u('research', 'fr')}) · [À propos](${u('about', 'fr')}) · [Contact](${u('contact', 'fr')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
