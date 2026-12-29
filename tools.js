// Edit this file to add, remove or rename tools shown on the pricing page.
// category: 'operations' | 'finance' | 'sales' | 'marketing' | 'content'
// tier: 'standard' (£499 set-up, £99/mo) | 'data-protected' (£999 set-up, £149.99/mo)
var PRICING_TOOLS = [
 // Standard — Operations
 {name:'SOP Writer',               desc:'Turns "how we do it" into step-by-step procedures',          category:'operations', tier:'standard'},
 {name:'Stock Reorderer',          desc:'Spots low stock and drafts the reorder',                      category:'operations', tier:'standard'},
 {name:'Supplier Chaser',          desc:'Chases late deliveries and missing paperwork',                category:'operations', tier:'standard'},
 // Standard — Finance
 {name:'Invoice Chaser',           desc:'Follows up unpaid invoices',                                  category:'finance',    tier:'standard'},
 {name:'Spend Tracker',            desc:'Flags unused subscriptions and waste',                        category:'finance',    tier:'standard'},
 {name:'Receipt Sorter',           desc:'Reads receipts and files them by category',                   category:'finance',    tier:'standard'},
 {name:'Cash Flow Forecaster',     desc:'Forecasts money in and out for the next 13 weeks',            category:'finance',    tier:'standard'},
 {name:'Runway Estimator',         desc:'Estimates how many months of cash you have left',             category:'finance',    tier:'standard'},
 {name:'Budget Watcher',           desc:'Warns when spending runs ahead of budget',                    category:'finance',    tier:'standard'},
 {name:'Supplier Bill Checker',    desc:'Catches double charges and price creep on bills',             category:'finance',    tier:'standard'},
 {name:'Pricing Adviser',          desc:'Compares your prices with your costs and the market',         category:'finance',    tier:'standard'},
 {name:'VAT Prep Helper',          desc:'Gets your VAT records ready for your accountant',             category:'finance',    tier:'standard'},
 // Standard — Sales
 {name:'Call Prepper',             desc:'Gives you a one-page brief before every call',                category:'sales',      tier:'standard'},
 {name:'Follow-up Writer',         desc:'Writes the follow-up after every call',                       category:'sales',      tier:'standard'},
 {name:'Proposal Writer',          desc:'Turns call notes into a tailored proposal',                   category:'sales',      tier:'standard'},
 {name:'Quote Builder',            desc:'Builds a priced quote from an enquiry',                       category:'sales',      tier:'standard'},
 {name:'Objection Handler',        desc:'Suggests answers to common customer objections',              category:'sales',      tier:'standard'},
 {name:'Meeting Booker',           desc:'Books meetings without the email back-and-forth',              category:'sales',      tier:'standard'},
 // Standard — Marketing
 {name:'Competitor Scanner',       desc:'Sends a weekly brief on what competitors changed',            category:'marketing',  tier:'standard'},
 {name:'Angle Finder',             desc:'Finds your best selling angle from reviews and enquiries',    category:'marketing',  tier:'standard'},
 {name:'Ad Copy Writer',           desc:'Drafts ad variations for each audience',                      category:'marketing',  tier:'standard'},
 {name:'Review Responder',         desc:'Drafts replies to online reviews',                            category:'marketing',  tier:'standard'},
 {name:'SEO Keyword Finder',       desc:'Finds what local customers search for',                       category:'marketing',  tier:'standard'},
 {name:'Audience Researcher',      desc:'Profiles who actually buys from you',                         category:'marketing',  tier:'standard'},
 {name:'Campaign Planner',         desc:'Plans a campaign: dates, channels and messages',              category:'marketing',  tier:'standard'},
 {name:'Email Campaign Writer',    desc:'Writes and segments email campaigns',                         category:'marketing',  tier:'standard'},
 {name:'Offer Tester',             desc:'Tests two offers and reports which wins',                     category:'marketing',  tier:'standard'},
 {name:'Local Listing Manager',    desc:'Keeps your Google Business profile up to date',               category:'marketing',  tier:'standard'},
 // Standard — Content
 {name:'Post Repurposer',          desc:'Turns one idea into posts for every channel',                 category:'content',    tier:'standard'},
 {name:'Newsletter Writer',        desc:'Drafts the monthly newsletter from your news',                category:'content',    tier:'standard'},
 {name:'Case Study Writer',        desc:'Turns a finished job into a case study',                      category:'content',    tier:'standard'},
 {name:'Blog Drafter',             desc:'Drafts blog posts from questions customers ask',               category:'content',    tier:'standard'},
 {name:'Video Script Writer',      desc:'Writes short video scripts from one idea',                    category:'content',    tier:'standard'},
 {name:'Caption Writer',           desc:'Writes captions and hashtags for each post',                  category:'content',    tier:'standard'},
 {name:'Content Calendar Planner', desc:'Plans a month of posts in one go',                            category:'content',    tier:'standard'},
 {name:'FAQ Builder',              desc:'Turns repeat questions into an FAQ page',                     category:'content',    tier:'standard'},
 {name:'Testimonial Collector',    desc:'Asks for and gathers customer testimonials',                  category:'content',    tier:'standard'},
 {name:'Podcast Clip Finder',      desc:'Finds the best short clips in long recordings',               category:'content',    tier:'standard'},
 // Data-protected — Operations
 {name:'Booking Assistant',        desc:'Takes bookings by chat and fills your diary',                 category:'operations', tier:'data-protected'},
 {name:'WhatsApp Answer Bot',      desc:'Answers common customer questions on WhatsApp',               category:'operations', tier:'data-protected'},
 {name:'Rota Planner',             desc:'Builds the staff rota around availability',                   category:'operations', tier:'data-protected'},
 {name:'Staff Onboarding Guide',   desc:'Walks new staff through their first weeks',                   category:'operations', tier:'data-protected'},
 {name:'Inbox Sorter',             desc:'Reads your inbox first and shows only what needs you',        category:'operations', tier:'data-protected'},
 {name:'Meeting Note Taker',       desc:'Turns calls and meetings into action items with owners',      category:'operations', tier:'data-protected'},
 {name:'Document Filer',           desc:'Names and files documents where they belong',                 category:'operations', tier:'data-protected'},
 // Data-protected — Finance
 {name:'Payroll Prep Helper',      desc:'Gathers hours and changes before payroll',                    category:'finance',    tier:'data-protected'},
 // Data-protected — Sales
 {name:'CRM Updater',              desc:'Logs calls, emails and deal stages',                          category:'sales',      tier:'data-protected'},
 {name:'Lead Scorer',              desc:'Scores new enquiries and flags the hot ones',                 category:'sales',      tier:'data-protected'},
 {name:'Lost Deal Reviver',        desc:'Re-contacts quotes that went quiet',                          category:'sales',      tier:'data-protected'},
 {name:'Referral Requester',       desc:'Asks happy customers for referrals at the right time',        category:'sales',      tier:'data-protected'},
];
if (typeof window !== 'undefined') window.PRICING_TOOLS = PRICING_TOOLS;
