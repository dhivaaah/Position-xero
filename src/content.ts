export const BASE='https://www.positionxero.com';
export const WA='https://wa.me/27662412155?text=Hi%20Position%20Xero%2C%20I%27d%20like%20a%20website%20for%20my%20business.';
export type Item={title:string;text:string;tag?:string;href?:string};
export const nav=['Packages','Blog','Work','About','Cognexa'];
const w=(s:string)=>`${BASE}/work#${s}`;
export const work:Item[]=[
{title:'Cognexa',tag:'AI systems · Automation',text:'Our own AI company: automation and custom AI builds.',href:'https://www.cognexa.co.za'},
{title:'Tiny Homes SA',tag:'Online quotes',text:'Prefab homes configured and priced online.',href:w('tiny-homes-sa')},
{title:'Otaku Kulture',tag:'E-commerce',text:'Anime and car-culture merchandise.',href:w('otaku-kulture')},
{title:'Cajee Botes',tag:'Healthcare · Local booking',text:'Orthotic and prosthetic assessments booked on WhatsApp.',href:w('cajee-botes')},
{title:'Vital Socks',tag:'Online store',text:'Compression socks with an ankle-based fit finder.',href:w('vital-socks')},
{title:'Austek Engineering',tag:'Industrial website',text:'Welding and stainless fabrication with quick quote requests.',href:w('austek-engineering')},
{title:'Peak Leads',tag:'3D website · SEO',text:'A scroll-driven 3D site for South African trades.',href:w('peak-leads')}];
export const method:Item[]=[
{title:'Audit',text:'Search visibility, ad accounts and enquiry leaks are reviewed. The findings are yours either way.'},
{title:'Build',text:'Tracking, landing pages and campaigns are live by week four. You approve spend first.'},
{title:'Compound',text:'Search and AI visibility keep building. Ads can bring leads sooner.'}];
export const services:Item[]=[
{title:'Websites built for leads',text:'Coded, fast, clear and tracked. No WordPress or plugin stack.',href:`${BASE}/web-design-south-africa`},
{title:'Search & AI visibility',text:'SEO for Google, AI Overviews, ChatGPT and Perplexity.',href:`${BASE}/seo`},
{title:'Where our AI search work comes from',text:'Automation, AI search optimisation and custom builds.',href:'https://www.cognexa.co.za'}];
export const problems:Item[]=[
{title:'Website looks great but doesn’t convert',text:'Pages need to be built to turn visitors into calls.'},
{title:'Invisible on Google and AI search',text:'SEO built for how people search on Google and in AI tools.'},
{title:'Running ads but not getting leads',text:'Fix targeting, copy, landing page and follow-up.'}];
export const offers:Item[]=[
['Web development & landing pages','Fast pages that turn visitors into enquiries.','/web-design-south-africa'],
['AI & traditional SEO','Get found on Google and in AI answers.','/seo'],
['LLM SEO','Appear in AI-generated recommendations.','/seo'],
['Something bigger','Stores, multi-location and immersive builds.','/packages#more'],
['Google Ads','Leads sooner than SEO can bring them.','/packages#more'],
['Meta Ads','Facebook and Instagram campaigns.','/packages#more']].map(([title,text,p])=>({title,text,href:BASE+p}));
export const why:Item[]=[
{title:'Measured in leads and revenue',text:'Cost per lead and return on ad spend, not impressions.'},
{title:'No lock-in contracts',text:'Month-to-month agreements only.'},
{title:'Full transparency',text:'Every rand and decision in plain-English reports.'}];
export const steps:Item[]=[
{title:'Say hello on WhatsApp',text:'Describe your business. Start with a conversation about your business and goals.',href:WA},
{title:'Your plan, in writing',text:'Scope, price and timeline before you agree.'},
{title:'Live, then looked after',text:'Agree the scope and timeline before the work begins.'}];
export const industries=['Service businesses & trades','Healthcare practices','Online stores','Industrial & engineering'];
export const markets:Item[]=[
['SEO, South Africa','/seo-south-africa'],['Web developers, South Africa','/web-design-south-africa'],['Click-to-WhatsApp ads','/packages#more'],['Pretoria & Centurion','/web-design-pretoria'],['Johannesburg & East Rand','/web-design-johannesburg'],['AI SEO, South Africa','/ai-seo-south-africa']].map(([title,p])=>({title,text:'',href:BASE+p}));
export const posts:Item[]=[
['Visitors but No Enquiries? Where to Look','Web Design','/blog/website-visitors-no-enquiries'],['What a Website Costs in South Africa','Guide','/web-design-prices-south-africa'],['What Is AI SEO? A Plain Guide','AI SEO','/blog/what-is-ai-seo']].map(([title,tag,p])=>({title,tag,text:'',href:BASE+p}));
export const news:Item[]=[
['2026.12.16','Local SEO or national SEO: which does your business need?','local-or-national-seo'],
['2026.12.09','Does blogging still help SEO for a small business website?','does-blogging-help-seo'],
['2026.12.08','Paying for your website monthly: what to check before you sign','pay-monthly-website-south-africa']].map(([tag,title,p])=>({tag,title,text:'',href:`${BASE}/blog/${p}`}));
export const footer:[string,string][]=[...['Packages','Blog','Work','About','Cognexa','Contact','How-We-Work','FAQ','SEO','Web-Design-South-Africa','Web-Design-Pretoria','SEO-South-Africa','Web-Design-Johannesburg','Web-Design-Prices-South-Africa','Privacy','Terms'].map(n=>[n.replace(/-/g,' '),`${BASE}/${n.toLowerCase()}`] as [string,string]),
['Instagram','https://www.instagram.com/positionxero'],['Facebook','https://www.facebook.com/profile.php?id=61596318826336'],['TikTok','https://www.tiktok.com/@positionxero'],['LinkedIn','https://www.linkedin.com/company/position-xero/'],['Sortlist','https://www.sortlist.com/agency/position-xero'],['+27 66 241 2155','tel:+27662412155']];
