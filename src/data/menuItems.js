export const menuCategories = [
    { id: 'all', name: 'All' },
    { id: 'pizzas', name: 'Pizzas' },
    { id: 'steaks', name: 'Steaks' },
    { id: 'wraps', name: 'Wraps' },
    { id: 'shakes', name: 'Shakes' },
];

export const menuItems = [
    // PIZZAS
    {
        id: 'p1',
        category: 'pizzas',
        name: 'Wagyu Burrata Pizza',
        price: 3450,
        desc: 'Artisanal sourdough base, burrata, wagyu shavings, truffle oil, and 24k gold flakes.',
        image: '/images/ai-generated/luxury_pizza_artisanal_1771924374278.png'
    },
    {
        id: 'p2',
        category: 'pizzas',
        name: 'Truffle Mushroom Pizza',
        price: 2850,
        desc: 'Wild forest mushrooms, black truffle carpaccio, and aged parmesan cream.',
        image: '/images/ai-generated/luxury_pizza_artisanal_1771924374278.png' // Reusing for consistency
    },
    // STEAKS
    {
        id: 's1',
        category: 'steaks',
        name: 'Signature Wagyu Ribeye',
        price: 8500,
        desc: 'Grade A5 Wagyu, seared to perfection, served with bone marrow butter.',
        image: '/images/ai-generated/hero_burger_vibrant_1771874773423.png' // Placeholder for steak
    },
    // WRAPS
    {
        id: 'w1',
        category: 'wraps',
        name: 'Duck Truffle Wrap',
        price: 1850,
        desc: 'Confit duck leg, baby spinach, gold-flecked hoisin, and truffle-infused wrap.',
        image: '/images/ai-generated/gourmet_wrap_truffle_1771925249811.png'
    },
    // SHAKES
    {
        id: 'sh1',
        category: 'shakes',
        name: 'Gold Leaf Vanilla',
        price: 1250,
        desc: 'Madagascar vanilla, premium cream, topped with 24k gold leaf.',
        image: '/images/ai-generated/menu_items_spread_1771874796527.png' // Placeholder for shake
    }
];
