import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-cafe.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jugaad Cafe — A Chilled Vibe in the Heart of Kathmandu" },
      {
        name: "description",
        content:
          "Jugaad Cafe in Buddhanagar, Kathmandu. Artisanal coffee, momos, and handcrafted bites in a rustic, artsy space with a bonfire and upcycled seating.",
      },
      { property: "og:title", content: "Jugaad Cafe — Kathmandu" },
      {
        property: "og:description",
        content:
          "Great coffee, affordable bites, and a handcrafted atmosphere in Buddhanagar, Kathmandu.",
      },
      { property: "og:image", content: heroImg },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Inter:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

type MenuItem = { name: string; price?: string; note?: string };
type MenuCategory = { title: string; items: MenuItem[] };

const MENU: MenuCategory[] = [
  {
    title: "Momos",
    items: [
      { name: "Chicken Mo:mo Steam", price: "150" },
      { name: "Chicken Mo:mo Fry", price: "180" },
      { name: "Chicken Mo:mo Chilly", price: "200" },
      { name: "Chicken Mo:mo Kothe", price: "190" },
      { name: "Chicken Mo:mo Jhol", price: "200" },
      { name: "Chicken Mo:mo Sadeko", price: "200" },
      { name: "Chicken Mo:mo Timur", price: "210" },
      { name: "Chicken Mo:mo Crispy", price: "240" },
      { name: "Veg Mo:mo Steam", price: "120" },
      { name: "Veg Mo:mo Fry", price: "150" },
      { name: "Veg Mo:mo Chilly", price: "180" },
      { name: "Veg Mo:mo Kothe", price: "150" },
      { name: "Veg Mo:mo Jhol", price: "170" },
      { name: "Veg Mo:mo Sadeko", price: "170" },
      { name: "Veg Mo:mo Timur", price: "180" },
      { name: "Veg Mo:mo Crispy", price: "200" },
      { name: "Buff Mo:mo Steam", price: "140" },
      { name: "Buff Mo:mo Fry", price: "160" },
      { name: "Buff Mo:mo Chilly", price: "190" },
      { name: "Buff Mo:mo Kothe", price: "180" },
      { name: "Buff Mo:mo Jhol", price: "190" },
      { name: "Buff Mo:mo Sadeko", price: "190" },
      { name: "Buff Mo:mo Timur", price: "200" },
      { name: "Buff Mo:mo Crispy", price: "220" },
      { name: "Paneer Mo:mo Steam", price: "160" },
      { name: "Paneer Mo:mo Fry", price: "190" },
      { name: "Paneer Mo:mo Chilly", price: "210" },
      { name: "Paneer Mo:mo Kothe", price: "200" },
      { name: "Paneer Mo:mo Jhol", price: "210" },
      { name: "Paneer Mo:mo Sadeko", price: "210" },
      { name: "Paneer Mo:mo Timur", price: "220" },
      { name: "Paneer Mo:mo Crispy", price: "250" },
    ],
  },
  {
    title: "Momo Platters",
    items: [
      { name: "Buff Mo:mo Platter", price: "400", note: "Kothey, fry, chilly, sadeko or steam" },
      { name: "Chicken Mo:mo Platter", price: "450", note: "Kothey, fry, chilly, sadeko or steam" },
      { name: "Veg Mo:mo Platter", price: "350", note: "Kothey, fry, chilly, sadeko or steam" },
      { name: "Paneer Mo:mo Platter", price: "500", note: "Kothey, fry, chilly, sadeko or steam" },
    ],
  },
  {
    title: "Oil Free Food",
    items: [
      { name: "Boil Egg", price: "80", note: "2 pcs" },
      { name: "Boil Chicken", price: "200" },
      { name: "Boil Sausage", price: "120", note: "2 pcs" },
      { name: "Boil Corn", price: "120" },
    ],
  },
  {
    title: "Veg Platter",
    items: [{ name: "Mix Veg Platter", price: "450", note: "Spicy aalu, mushroom fry, fries, peanuts sadeko, paneer pakoda" }],
  },
  {
    title: "Chowmein",
    items: [
      { name: "Veg Chowmein", price: "120" },
      { name: "Chicken Chowmein", price: "150" },
      { name: "Buff Chowmein", price: "150" },
      { name: "Egg Chowmein", price: "140" },
      { name: "Sausage Chowmein", price: "150" },
      { name: "Mix Chowmein", price: "200" },
    ],
  },
  {
    title: "Omelette",
    items: [
      { name: "Plain Omelette", price: "100", note: "2 pcs" },
      { name: "Masala Omelette", price: "140" },
    ],
  },
  {
    title: "Salad",
    items: [
      { name: "Green Salad", price: "120" },
      { name: "Fruits Salad", price: "170" },
      { name: "Mix Salad", price: "200" },
    ],
  },
  {
    title: "Fry Rice",
    items: [
      { name: "Veg Fry Rice", price: "150" },
      { name: "Chicken Fry Rice", price: "200" },
      { name: "Buff Fry Rice", price: "200" },
      { name: "Egg Fry Rice", price: "180" },
      { name: "Mix Fry Rice", price: "250" },
    ],
  },
  {
    title: "Soup",
    items: [
      { name: "Chicken Soup", price: "200" },
      { name: "Mushroom Soup", price: "250" },
      { name: "Mix Soup", price: "280" },
    ],
  },
  {
    title: "Noodles",
    items: [
      { name: "Current Fry", price: "120" },
      { name: "Wai Wai Fry", price: "110" },
      { name: "Wai Wai Soup", price: "100" },
    ],
  },
  {
    title: "Breakfast",
    items: [
      { name: "Toast Bread", price: "80", note: "2 pcs" },
      { name: "Plain Bread", price: "40", note: "2 pcs" },
      { name: "Bread Omelette", price: "150" },
    ],
  },
  {
    title: "Jugaad Veg Food",
    items: [
      { name: "Spicy Aalu", price: "200" },
      { name: "Mushroom Fry", price: "180" },
      { name: "French Fry", price: "180" },
      { name: "Veg Pakoda", price: "150" },
      { name: "Onion Rings", price: "150" },
      { name: "Corn Fry", price: "180" },
      { name: "Paneer Pakoda", price: "250" },
      { name: "Paneer Chilli", price: "280" },
      { name: "Mushroom Chilli", price: "250" },
      { name: "Fries Chilli", price: "220" },
    ],
  },
  {
    title: "Jugaad Khaja Set",
    items: [
      { name: "Chicken Khaja Set", price: "180" },
      { name: "Pangra Khaja Set", price: "200" },
      { name: "Bhutan Khaja Set", price: "230" },
      { name: "Veg Khaja Set", price: "250" },
      { name: "Buff Khaja Set", price: "220" },
    ],
  },
  {
    title: "Burger",
    items: [
      { name: "Veg Burger", price: "150" },
      { name: "Chicken Burger", price: "220" },
      { name: "Ham Burger", price: "230" },
      { name: "Jugaad Special Burger", price: "300", note: "Chicken, ham, egg" },
      { name: "Egg Burger", price: "190" },
    ],
  },
  {
    title: "Jugaad Non-Veg Food",
    items: [
      { name: "Timur Chicken", price: "280" },
      { name: "Crispy Chicken", price: "250" },
      { name: "Buffalo Wings", price: "250", note: "4 pcs" },
      { name: "Chicken Drumstick", price: "280", note: "2 pcs" },
      { name: "Sausage Fry", price: "200", note: "3 pcs, buff/chicken" },
      { name: "Sausage Chilli", price: "250" },
      { name: "Buff Chilli", price: "280" },
      { name: "Pangra Fry", price: "200" },
      { name: "Bhutton Fry", price: "220" },
      { name: "Chicken Chilli", price: "280" },
    ],
  },
  {
    title: "Sandwich",
    items: [
      { name: "Veg Sandwich", price: "150" },
      { name: "Chicken Sandwich", price: "200" },
      { name: "Ham & Cheese Sandwich", price: "220" },
      { name: "Egg Sandwich", price: "180" },
      { name: "Jugaad Special Sandwich", price: "300" },
    ],
  },
  {
    title: "Chatpatey",
    items: [
      { name: "Veg Chatpatey", price: "120" },
      { name: "Chicken Chatpatey", price: "180" },
      { name: "Buff Chatpatey", price: "180" },
    ],
  },
  {
    title: "Sadeko (Non-Veg)",
    items: [
      { name: "Chicken Sadeko", price: "220" },
      { name: "Buff Sadeko", price: "200" },
      { name: "Mo:mo Sadeko", price: "55" },
    ],
  },
  {
    title: "Sadeko (Veg)",
    items: [
      { name: "Wai Wai Sadeko", price: "100" },
      { name: "Corn Sadeko", price: "150" },
      { name: "Peanuts", price: "150" },
    ],
  },
  {
    title: "Sizzler",
    items: [
      { name: "Mo:mo Sizzler", price: "400" },
      { name: "Chicken Sizzler", price: "500" },
      { name: "Aalu Jira Sizzler", price: "500" },
    ],
  },
  {
    title: "Jugaad Special Hot Tea",
    items: [
      { name: "Mr. Milk Tea", price: "60" },
      { name: "Mr. Black Tea", price: "35" },
      { name: "Milk Matka Tea", price: "70" },
      { name: "Matka Black Tea", price: "50" },
      { name: "Hot Apple Tea", price: "70" },
      { name: "Hot Peach Tea", price: "70" },
    ],
  },
  {
    title: "Hot Coffee",
    items: [
      { name: "Espresso", price: "85" },
      { name: "Americano", price: "120" },
      { name: "Cappuccino", price: "140" },
      { name: "Macchiato", price: "100" },
      { name: "Doppio", price: "100" },
      { name: "Affogato", price: "150" },
      { name: "Flavoured Cappuccino", price: "180", note: "Hazelnut / caramel / vanilla" },
      { name: "Caffè Latte", price: "150" },
      { name: "Honey Latte", price: "175" },
      { name: "Cafe Mocha", price: "190" },
      { name: "Flavoured Caffè Latte", price: "190", note: "Hazelnut / caramel / vanilla" },
      { name: "Mocha Madness", price: "210" },
      { name: "Hot Chocolate", price: "150" },
    ],
  },
  {
    title: "Jugaad Cold Alternatives",
    items: [
      { name: "Iced Tea", price: "170", note: "Peach / lemon / apple" },
      { name: "Sadeko Coke", price: "130" },
      { name: "Sadeko Sprite", price: "130" },
      { name: "Fresh Lemon Soda", price: "120" },
      { name: "Cold Lemon", price: "90" },
      { name: "Khatta Mitha Drink", price: "150" },
    ],
  },
  {
    title: "Jugaade Lassi",
    items: [
      { name: "Plain Lassi", price: "100" },
      { name: "Sweet Lassi", price: "110" },
      { name: "Fruits Lassi", price: "130" },
    ],
  },
  {
    title: "For Milk Tea Lovers",
    items: [
      { name: "Nepali Milk Tea", price: "30" },
      { name: "Milk Masala Tea", price: "70" },
      { name: "Ginger Milk Tea", price: "50" },
      { name: "Caramel Milk Tea", price: "70" },
      { name: "Chocolate Milk Tea", price: "85" },
      { name: "Honey Milk Tea", price: "70" },
      { name: "Vanilla Milk Tea", price: "70" },
    ],
  },
  {
    title: "For Black Tea Lovers",
    items: [
      { name: "Nepali Black Tea", price: "25" },
      { name: "Black Masala Tea", price: "40" },
      { name: "Ginger Black Tea", price: "30" },
      { name: "Lemon Tea", price: "40" },
      { name: "Honey Tea", price: "60" },
      { name: "Black Vanilla Tea", price: "50" },
      { name: "Ginger Lemon Tea", price: "45" },
      { name: "Black Mint Tea", price: "50" },
    ],
  },
  {
    title: "चियापत्ती बिनाको चिया",
    items: [
      { name: "Hot Lemon", price: "40" },
      { name: "Hot Lemon with Honey", price: "110" },
      { name: "Hot Lemon with Honey & Ginger", price: "120" },
    ],
  },
  {
    title: "चिनी बिनाको चिया",
    items: [
      { name: "Green Tea", price: "50" },
      { name: "Green Tea with Honey", price: "80" },
      { name: "Black Honey Tea", price: "60" },
      { name: "Milk Honey Tea", price: "70" },
    ],
  },
  {
    title: "Jugaade Coffee",
    items: [{ name: "Matka Coffee", price: "100", note: "Milk / black" }],
  },
  {
    title: "Cold Coffee",
    items: [
      { name: "Ice Americano", price: "150" },
      { name: "Ice Cappuccino", price: "160" },
      { name: "Flavoured Ice Cappuccino", price: "200" },
      { name: "Ice Latte", price: "180" },
      { name: "Flavoured Ice Latte", price: "210" },
      { name: "Ice Mocha", price: "230" },
    ],
  },
  {
    title: "Jugaad Sexy Ones",
    items: [
      { name: "Mocha Frappe", price: "310" },
      { name: "Oreo Frappe", price: "310" },
      { name: "Flavoured Frappe", price: "320" },
      { name: "Lemonade", price: "125" },
      { name: "Mint Lemonade", price: "140" },
      { name: "Virgin Mojito", price: "210" },
      { name: "Summer Mix", price: "230" },
    ],
  },
  {
    title: "Xito, Mitho, Chiso",
    items: [
      { name: "Coke / Fanta / Sprite", price: "70" },
      { name: "Red Bull", price: "120" },
      { name: "Juice", price: "90" },
      { name: "Real", price: "35" },
      { name: "Water", price: "30" },
    ],
  },
  {
    title: "Ice-Cream",
    items: [
      { name: "Chocolate", price: "100" },
      { name: "Vanilla", price: "100" },
      { name: "Strawberry", price: "100" },
      { name: "Mango", price: "100" },
      { name: "Butterscotch", price: "100" },
    ],
  },
  {
    title: "Shakes & Smoothies",
    items: [
      { name: "Vanilla Shake", price: "200" },
      { name: "Chocolate Shake", price: "220" },
      { name: "Strawberry Shake", price: "220" },
      { name: "Mango Shake", price: "230" },
      { name: "Oreo Shake", price: "250" },
      { name: "Banana / Mango / Apple Smoothie", price: "250" },
    ],
  },
  {
    title: "Hukka",
    items: [
      { name: "Normal", price: "400", note: "Mint / litchi / blueberry / pan / double apple" },
      { name: "Cloud", price: "500", note: "Mint / litchi / blueberry / pan / double apple" },
    ],
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-background/70 border-b border-border/60">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-xl font-bold text-primary">
          Jugaad <span className="text-accent">Cafe</span>
        </a>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-primary transition">About</a>
          <a href="#menu" className="hover:text-primary transition">Menu</a>
          <a href="#gallery" className="hover:text-primary transition">Gallery</a>
          <a href="#contact" className="hover:text-primary transition">Visit</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          filter: "saturate(0.85) contrast(1.05) sepia(0.18)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.2 0.04 50 / 0.55) 0%, oklch(0.2 0.04 50 / 0.4) 40%, oklch(0.2 0.04 50 / 0.75) 100%)",
        }}
        aria-hidden
      />
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <p className="uppercase tracking-[0.3em] text-[oklch(0.85_0.08_75)] text-xs md:text-sm mb-6">
          Buddhanagar · Kathmandu
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-[oklch(0.97_0.02_80)] leading-[1.05]">
          A Chilled Vibe in the<br />Heart of Kathmandu.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[oklch(0.92_0.03_75)] max-w-xl mx-auto">
          Great coffee, affordable bites, and a handcrafted atmosphere.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#menu"
            className="px-7 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-[oklch(0.46_0.13_40)] transition shadow-lg"
          >
            View Menu
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Jugaad+Cafe+Buddhanagar+Kathmandu"
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3 rounded-full border border-[oklch(0.9_0.02_75)/0.5] text-[oklch(0.97_0.02_80)] font-medium hover:bg-white/10 transition backdrop-blur"
          >
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="uppercase tracking-[0.25em] text-primary text-xs mb-4">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Handmade, hand-poured, hand-curated.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Jugaad is a Nepali idea — making something beautiful from what you have.
            That's what we do every day: good food and great drinks that everyone can afford,
            served in a space pieced together with love.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Sit on a repurposed bicycle bench, read the quotes on our walls, warm your hands
            by the bonfire. The lanterns flicker, the coffee is fresh, and the city feels
            a little further away.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            "Upcycled Seating",
            "Bonfire Nights",
            "Lantern Light",
            "Wall Quotes",
          ].map((t) => (
            <div
              key={t}
              className="aspect-square rounded-lg bg-card border border-border flex items-center justify-center text-center p-4 font-display text-lg text-primary hover:bg-accent/20 transition"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="py-24 px-6 bg-[oklch(0.94_0.025_75)]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.25em] text-primary text-xs mb-4">The Full Menu</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Eat, sip, repeat.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From classic Nepali momos to artisanal coffee — everything we serve, with everything we charge.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
          {MENU.map((cat) => (
            <div key={cat.title} className="break-inside-avoid">
              <h3 className="font-display text-2xl text-primary mb-1">{cat.title}</h3>
              <div className="h-px bg-border mb-5" />
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex items-baseline gap-3 hover:translate-x-1 transition-transform"
                  >
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="flex-1 border-b border-dashed border-border/70 translate-y-[-4px]" />
                    {item.price && (
                      <span className="font-display text-accent-foreground bg-accent/40 px-2 py-0.5 rounded text-sm whitespace-nowrap">
                        Rs {item.price}
                      </span>
                    )}
                    {item.note && (
                      <span className="basis-full text-xs text-muted-foreground italic pl-0">
                        {item.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const tiles = [
    { label: "Bonfire Nights", h: "h-72" },
    { label: "Creative Plating", h: "h-56" },
    { label: "Lantern Glow", h: "h-64" },
    { label: "Upcycled Corner", h: "h-80" },
    { label: "Coffee Bar", h: "h-56" },
    { label: "Clean Kitchen", h: "h-72" },
  ];
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.25em] text-primary text-xs mb-4">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">A peek inside.</h2>
        </div>
        <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
          {tiles.map((t) => (
            <div
              key={t.label}
              className={`${t.h} rounded-lg bg-gradient-to-br from-[oklch(0.55_0.08_40)] via-[oklch(0.42_0.06_50)] to-[oklch(0.32_0.04_50)] flex items-end p-4 text-[oklch(0.97_0.02_80)] font-display text-lg break-inside-avoid hover:scale-[1.02] transition shadow-md`}
            >
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-[oklch(0.22_0.03_50)] text-[oklch(0.92_0.02_75)]">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl text-accent mb-3">Jugaad Cafe</h3>
          <p className="text-sm text-[oklch(0.78_0.03_75)] leading-relaxed">
            A cozy escape in Buddhanagar — handcrafted vibes, honest prices.
          </p>
        </div>
        <div className="text-sm space-y-2">
          <h4 className="font-display text-lg text-accent mb-2">Visit</h4>
          <p>10 Durga Marg, Buddhanagar</p>
          <p>Kathmandu 44600, Nepal</p>
          <p>
            <a href="tel:+9779702238637" className="hover:text-accent">+977 970-2238637</a>
          </p>
        </div>
        <div className="text-sm space-y-2">
          <h4 className="font-display text-lg text-accent mb-2">Hours</h4>
          <p>Mon–Fri & Sun: 8:00 AM – 9:00 PM</p>
          <p>Saturday: 1:00 PM – 9:00 PM</p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-accent">Instagram</a>
            <a href="#" className="hover:text-accent">Facebook</a>
            <a href="#" className="hover:text-accent">TikTok</a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 pb-10">
        <iframe
          title="Jugaad Cafe location"
          src="https://www.google.com/maps?q=Jugaad+Cafe+Buddhanagar+Kathmandu&output=embed"
          className="w-full h-64 rounded-lg border border-[oklch(0.35_0.04_50)]"
          loading="lazy"
        />
        <p className="text-center text-xs text-[oklch(0.68_0.03_75)] mt-6">
          © {new Date().getFullYear()} Jugaad Cafe · Made with jugaad.
        </p>
      </div>
    </footer>
  );
}
