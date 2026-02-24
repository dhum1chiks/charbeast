export const charBeastExperience = [
    {
        id: "wagyu-steak",
        name: "Wagyu Prime",
        subName: "Marbling perfection.",
        price: "PKR 12,500",
        description: "A5 Grade Wagyu - Charred on Charcoal - Smoked with Hickory",
        themeColor: "#D4AF37", // Luxury Gold
        gradient: "linear-gradient(135deg, #111 0%, #000 100%)",
        features: ["A5 Grade Wagyu", "Charcoal Fired", "Hickory Smoked"],
        stats: [
            { label: "Marbling", val: "A5+" },
            { label: "Weight", val: "400g" },
            { label: "Purity", val: "100%" }
        ],
        sections: [
            {
                id: "hero",
                title: "Char Beast.",
                subtitle: "The Final Boss of Steaks.",
                threshold: [0, 0.2]
            },
            {
                id: "texture",
                title: "The Sear.",
                subtitle: "A crust forged in 800-degree embers, locking in every drop of essence.",
                threshold: [0.25, 0.45]
            },
            {
                id: "flavor",
                title: "The Meltdown.",
                subtitle: "Melts at body temperature. A profound experience of butter-soft texture and umami depth.",
                threshold: [0.5, 0.7]
            },
            {
                id: "legacy",
                title: "The Origin.",
                subtitle: "Sourced from the heart of Miyazaki, delivered fresh to your table.",
                threshold: [0.75, 0.9]
            }
        ],
        details: {
            title: "Gold Standard Grilling",
            description: "Our Wagyu is sourced from the most prestigious farms. Each cut is aged for 28 days to enhance its natural depth before meeting the intense heat of our custom-built charcoal pits.",
            imageAlt: "Steak Close-up"
        },
        buyNow: {
            price: "PKR 12,500",
            unit: "per Signature Sizzler",
            delivery: "Same-day boutique delivery in chilled cases.",
            policy: "100% Satisfaction. If the sear isn't perfect, it's on us."
        }
    }
];
