import type { IPricing } from "../types";

export const pricingData: IPricing[] = [
    {
        name: "Basic",
        price: 399,
        period: "month",
        features: [
            "50 AI thumbnails per month",
            "Basic templates",
            "Standard resolution",
            "No watermark",
            "Email support"
        ],
        mostPopular: false
    },
    {
        name: "Pro",
        price: 999,
        period: "month",
        features: [
            "Unlimeted AI thumbnails",
            "Premium templates",
            "4k resolution",
            "A/B testing tools",
            "Priority support",
            "Custom fonts",
            "Brandkit analysis "
        ],
        mostPopular: true
    },
    {
        name: "Enterprise",
        price: 1499,
        period: "month",
        features: [
            "Everything in Pro",
            "API access",
            "Team collaboration",
            "custom Branding",
            "Dedicated account manager",
        ],
        mostPopular: false
    }
];