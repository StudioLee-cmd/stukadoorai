// Northstar own-site template: the subjects the related articles stay within (src/components/ArticleRelated.tsx).
// Written by clusters/seo/own_sites.py related-articles from clusters/seo/own-sites/related-subjects/stukadoorai.json;
// change that file and run the command again, never this one.
export interface RelatedSubjects {
    subjects: Record<string, { about?: string; label?: string; clusters?: string[]; articles?: string[]; offered?: string[]; except?: string[] }>;
    noCard?: string[];
    apart?: Record<string, string[]>;
}

export const relatedSubjects: RelatedSubjects = {
    "subjects": {
        "uitvoering": {
            "about": "the job itself: measuring, materials, extra work, delivery, the post-calculation, the customer along the way",
            "label": "de klus zelf",
            "clusters": [
                "planning"
            ],
            "articles": [
                "meerwerk-vastleggen-stukadoor",
                "opleverformulier-stucwerk",
                "nacalculatie-stucwerk-voorbeeld",
                "klantcommunicatie-stukadoor",
                "stukadoor-foto-intake-bezichtiging-overslaan",
                "weekplanning-stucploeg-vrije-vrijdag",
                "startdatum-stucwerk-wijzigen-planning"
            ]
        },
        "administratie": {
            "about": "invoices, VAT, unpaid bills, the post-calculation and extra work on paper",
            "label": "facturen en administratie",
            "clusters": [
                "administratie"
            ],
            "articles": [
                "nacalculatie-stucwerk-voorbeeld",
                "meerwerk-vastleggen-stukadoor",
                "uurtarief-berekenen-stukadoor"
            ]
        },
        "verzekering-en-aansprakelijkheid": {
            "about": "insurance and liability: what the policies cover and what a quality mark asks",
            "label": "verzekering en keurmerken",
            "articles": [
                "verzekering-stukadoor-avb-car"
            ],
            "offered": [
                "keurmerk-stukadoor-noa-afbouwkeur",
                "zzp-stukadoor-inhuren-wet-dba",
                "uurtarief-berekenen-stukadoor"
            ]
        },
        "personeel": {
            "about": "taking people on: apprentices, self-employed plasterers, recruiting, or office help",
            "label": "personeel aannemen",
            "clusters": [
                "personeel"
            ],
            "articles": [
                "stukadoor-personeel-vinden-social-media"
            ],
            "offered": [
                "stukadoor-ai-vs-personeel"
            ]
        },
        "offertes-en-leads": {
            "about": "from request to signed quote",
            "label": "offertes en aanvragen",
            "clusters": [
                "offerte-proces",
                "lead-opvolging"
            ],
            "articles": [
                "offertes-sneller-versturen-stukadoor",
                "offertes-automatiseren-stukadoor",
                "opdrachtbevestiging-stukadoor-voorbeeld"
            ]
        },
        "gevonden-worden": {
            "about": "the website, Google and being found",
            "label": "online gevonden worden",
            "clusters": [
                "vindbaarheid",
                "google-bedrijfsprofiel",
                "website-conversie",
                "seo",
                "portfolio"
            ],
            "articles": [
                "concurrentieanalyse-stukadoor-onderscheiden"
            ]
        },
        "reviews-en-reputatie": {
            "about": "reviews, reputation and the proof a new customer reads",
            "label": "reviews en reputatie",
            "clusters": [
                "review-automatisering",
                "online-reputatie"
            ],
            "articles": [
                "reageren-negatieve-review-stukadoor",
                "keurmerk-stukadoor-noa-afbouwkeur"
            ],
            "except": [
                "ai-stukadoor-pleistert"
            ]
        },
        "klanten-werven-en-houden": {
            "about": "marketing: social media, referrals, returning customers, partners, seasons, new-build",
            "label": "klanten werven en houden",
            "clusters": [
                "social-media",
                "mond-tot-mondreclame",
                "crm-klantbeheer",
                "email-marketing",
                "branding",
                "samenwerkingen",
                "seizoenswerk",
                "software-vergelijking",
                "nieuwbouw"
            ],
            "articles": [
                "leadgeneratie-stukadoor",
                "stukadoor-meer-klanten-werven",
                "social-media-voor-stukadoors"
            ],
            "except": [
                "stukadoor-personeel-vinden-social-media"
            ]
        },
        "social-media": {
            "about": "social media as a channel to customers; recruiting plasterers through social media stays with personeel",
            "label": "social media voor klanten",
            "clusters": [
                "social-media"
            ],
            "articles": [
                "social-media-voor-stukadoors"
            ],
            "except": [
                "stukadoor-personeel-vinden-social-media"
            ]
        },
        "bereikbaar": {
            "about": "the phone on the job, voicemail, WhatsApp, keeping customers informed",
            "label": "bereikbaar blijven",
            "clusters": [
                "voice-ai",
                "sms-whatsapp",
                "klantcommunicatie"
            ],
            "articles": [
                "ai-telefoniste-voor-stukadoors"
            ],
            "except": [
                "uurtarief-berekenen-stukadoor"
            ]
        },
        "no-shows": {
            "about": "missed appointments: reminders, cancellations and what a no-show costs",
            "label": "no-shows en gemiste afspraken",
            "clusters": [
                "no-shows",
                "afspraak-herinneringen"
            ],
            "except": [
                "stukadoorsbedrijf-automatiseren"
            ]
        },
        "software-en-ai": {
            "about": "software, apps, AI and automating the office",
            "label": "software en AI",
            "clusters": [
                "ai-automatisering",
                "tools-uitleg"
            ],
            "articles": [
                "elite-stukadoor-app",
                "hoe-ai-stukadoors-helpt",
                "stukadoor-ai-vs-personeel",
                "stukadoorsbedrijf-automatiseren",
                "offertes-automatiseren-stukadoor",
                "ai-telefoniste-voor-stukadoors"
            ]
        },
        "positionering": {
            "about": "what you offer and how you stand apart: a specialism, insulation, a quality mark, the competition",
            "label": "je aanbod en je onderscheiden",
            "clusters": [
                "specialisatie",
                "verduurzaming",
                "certificering",
                "concurrentieanalyse",
                "branding"
            ]
        },
        "techniek-en-automatisering": {
            "about": "machines and automation taking work off your hands (the 1 April AI-plasterer article)",
            "label": "werk automatiseren",
            "articles": [
                "ai-stukadoor-pleistert"
            ],
            "offered": [
                "hoe-ai-stukadoors-helpt",
                "ai-voor-stukadoors-slimmer-plannen-meer-klanten",
                "stukadoorsbedrijf-automatiseren"
            ]
        }
    },
    "noCard": [
        "ai-stukadoor-pleistert"
    ],
    "apart": {
        "nieuwbouwmarkt-stukadoor-projectontwikkelaars": [
            "stucwerk-video-maken-stukadoor",
            "seizoensmarketing-stukadoor-planning"
        ],
        "stucwerk-video-maken-stukadoor": [
            "stukadoor-personeel-vinden-social-media"
        ],
        "elite-stukadoor-app": [
            "wat-is-chatgpt-en-hoe-gebruik-je-het-als-stukadoor"
        ],
        "btw-tarief-stukadoor-factuur": [
            "nacalculatie-stucwerk-voorbeeld"
        ],
        "factuur-niet-betaald-stukadoor-stappenplan": [
            "nacalculatie-stucwerk-voorbeeld"
        ],
        "klantcommunicatie-stukadoor": [
            "stucwerk-inmeten-materiaalstaat"
        ],
        "opleverformulier-stucwerk": [
            "stukadoor-foto-intake-bezichtiging-overslaan"
        ],
        "social-media-stukadoors-zichtbaar": [
            "stukadoor-personeel-vinden-social-media"
        ],
        "nacalculatie-stucwerk-voorbeeld": [
            "klantcommunicatie-stukadoor"
        ],
        "stucwerk-inmeten-materiaalstaat": [
            "opleverformulier-stucwerk"
        ],
        "stukadoor-foto-intake-bezichtiging-overslaan": [
            "leadgeneratie-stukadoor"
        ]
    }
};
