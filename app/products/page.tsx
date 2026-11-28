
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Drumstick,
  Beef,
  Fish,
  Waves,
  ShieldCheck,
  Leaf,
} from "lucide-react";

export const metadata = {
  title: "Our Products | Clan Urban",
  description:
    "Explore Clan Urban's fresh meat and non-vegetarian food categories, including chicken, mutton, fish and seafood.",
};

const green = "#0b4b2b";
const lime = "#8bdc35";
const dark = "#14231a";
const muted = "#66736a";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const categories = [
  {
    number: "01",
    title: "Fresh Chicken",
    subtitle: "POULTRY",
    description:
      "Chicken is a versatile part of everyday cooking. Explore our chicken category and discover options suited to different recipes and meal preferences.",
    image: "/images/clan-urban-fresh-chicken.jpg",
    Icon: Drumstick,
    items: ["Whole Chicken", "Chicken Curry Cuts", "Boneless Chicken", "Chicken Breast"],
  },
  {
    number: "02",
    title: "Fresh Mutton",
    subtitle: "GOAT MEAT",
    description:
      "Mutton is a popular choice for traditional meals and special occasions. Discover the different mutton cuts and cooking possibilities.",
    image: "/images/clan-urban-fresh-mutton.jpg",
    Icon: Beef,
    items: ["Mutton Curry Cuts", "Boneless Mutton", "Mutton Chops", "Mutton Keema"],
  },
  {
    number: "03",
    title: "Fresh Fish",
    subtitle: "FISH",
    description:
      "Fish brings variety to non-vegetarian meals. Explore our fish category and learn about the varieties suited to different preparations.",
    image: "/images/clan-urban-fresh-fish.jpg",
    Icon: Fish,
    items: ["Freshwater Fish", "Rohu", "Katla", "Other Fish Varieties"],
  },
  {
    number: "04",
    title: "Seafood",
    subtitle: "SEAFOOD",
    description:
      "Discover seafood as another part of the Clan Urban product range, with options for a variety of home-cooked meals.",
    image: "/images/seafood.jpg",
    Icon: Waves,
    items: ["Prawns", "Crab", "Other Seafood Varieties"],
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main style={{ color: dark, background: "#fff" }}>

        {/* HERO */}
        <section
          style={{
            background: green,
            color: "#fff",
            padding: "100px 0 95px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              background: "rgba(139,220,53,.12)",
              filter: "blur(80px)",
              borderRadius: "50%",
              right: "-100px",
              top: "-120px",
            }}
          />

          <div style={{ ...container, position: "relative" }}>
            <div
              style={{
                color: lime,
                fontSize: "12px",
                letterSpacing: "3px",
                fontWeight: 800,
                marginBottom: "20px",
              }}
            >
              THE CLAN URBAN PRODUCT RANGE
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 7vw, 72px)",
                lineHeight: 1.08,
                letterSpacing: "-3px",
                maxWidth: "850px",
                margin: "0 0 25px",
              }}
            >
              Discover our
              <br />
              <span style={{ color: lime }}>food categories.</span>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.78)",
                fontSize: "17px",
                lineHeight: 1.85,
                maxWidth: "620px",
                margin: 0,
              }}
            >
              From chicken and mutton to fish and seafood, explore the
              non-vegetarian food categories that define Clan Urban.
            </p>
          </div>
        </section>

        {/* INTRO */}
        <section style={{ padding: "75px 0 50px" }}>
          <div
            style={{
              ...container,
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: green,
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "2px",
                marginBottom: "15px",
              }}
            >
              OUR PRODUCT CATEGORIES
            </div>

            <h2
              style={{
                fontSize: "clamp(30px, 4vw, 45px)",
                letterSpacing: "-1.5px",
                margin: "0 0 18px",
              }}
            >
              Something for every food preference.
            </h2>

            <p
              style={{
                color: muted,
                maxWidth: "650px",
                lineHeight: 1.9,
                fontSize: "15px",
                margin: "0 auto",
              }}
            >
              Learn more about our different product categories and
              the variety of non-vegetarian food choices they represent.
            </p>
          </div>
        </section>

        {/* CATEGORY CARDS */}
        <section style={{ padding: "35px 0 100px" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "24px",
            }}
          >
            {categories.map(({ number, title, subtitle, description, image, Icon, items }) => (
              <article
                key={number}
                style={{
                  background: "#fff",
                  border: "1px solid #e6ece4",
                  borderRadius: "16px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    height: "230px",
                    background: "#eaf1e7",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={image}
                    alt={title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div style={{ padding: "26px", flex: 1 }}>
                  <div
                    style={{
                      color: green,
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "2px",
                      marginBottom: "12px",
                    }}
                  >
                    {subtitle}
                  </div>

                  <h2
                    style={{
                      fontSize: "25px",
                      letterSpacing: "-.8px",
                      margin: "0 0 13px",
                    }}
                  >
                    {title}
                  </h2>

                  <p
                    style={{
                      color: muted,
                      fontSize: "14px",
                      lineHeight: 1.8,
                      margin: "0 0 22px",
                    }}
                  >
                    {description}
                  </p>

                  <div
                    style={{
                      borderTop: "1px solid #e8eee6",
                      paddingTop: "18px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 800,
                        marginBottom: "13px",
                      }}
                    >
                      PRODUCT EXAMPLES
                    </div>

                    <div style={{ display: "grid", gap: "10px" }}>
                      {items.map((item) => (
                        <div
                          key={item}
                          style={{
                            display: "flex",
                            gap: "9px",
                            alignItems: "center",
                            color: muted,
                            fontSize: "13px",
                          }}
                        >
                          <Icon size={15} color={green} />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* QUALITY MESSAGE */}
        <section
          style={{
            background: "#f3f8ef",
            padding: "85px 0",
          }}
        >
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "45px",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                BEYOND THE PRODUCT
              </div>

              <h2
                style={{
                  fontSize: "clamp(31px, 4vw, 46px)",
                  letterSpacing: "-1.5px",
                  lineHeight: 1.15,
                  margin: "0 0 20px",
                }}
              >
                Product awareness matters.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 25px",
                }}
              >
                Understanding product types, cuts, storage and preparation
                helps customers make informed food choices. We want our
                brand to communicate product information clearly.
              </p>

              <a
                href="/quality"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  color: green,
                  fontWeight: 800,
                  textDecoration: "none",
                  fontSize: "14px",
                }}
              >
                Explore Quality & Hygiene <ArrowUpRight size={17} />
              </a>
            </div>

            <div
              style={{
                background: "#fff",
                padding: "35px",
                borderRadius: "17px",
                border: "1px solid #e6ece4",
              }}
            >
              <div style={{ color: green, marginBottom: "18px" }}>
                <ShieldCheck size={42} />
              </div>

              <h3 style={{ fontSize: "23px", margin: "0 0 13px" }}>
                A quality-conscious approach
              </h3>

              <p
                style={{
                  color: muted,
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                We recognise the importance of product information,
                appropriate handling and customer awareness in the
                fresh meat category.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section style={{ padding: "85px 0" }}>
          <div
            style={{
              ...container,
              background: green,
              color: "#fff",
              borderRadius: "18px",
              padding: "clamp(30px, 5vw, 55px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "25px",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "clamp(29px, 4vw, 42px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 12px",
                }}
              >
                Have questions about our products?
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.75)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Contact Clan Urban for product-related information.
              </p>
            </div>

            <a
              href="/contact"
              style={{
                background: lime,
                color: dark,
                padding: "16px 23px",
                borderRadius: "7px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14px",
                fontWeight: 800,
              }}
            >
              Contact Us <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
