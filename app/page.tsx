import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {
  ArrowUpRight,
  ShieldCheck,
  Snowflake,
  HeartHandshake,
  Drumstick,
  Fish,
  Beef,
  Leaf,
  CheckCircle2,
} from "lucide-react";

const green = "#0b4b2b";
const lime = "#8bdc35";
const dark = "#14231a";
const muted = "#66736a";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};


const products = [
  {
    name: "Fresh Chicken",
    description: "Explore fresh chicken and different cuts for everyday meals.",
    image: "/images/clan-urban-fresh-chicken.jpg",
    Icon: Drumstick,
  },
  {
    name: "Fresh Mutton",
    description: "Discover mutton products for traditional and special recipes.",
    image: "/images/clan-urban-fresh-mutton.jpg",
    Icon: Beef,
  },
  {
    name: "Fresh Fish",
    description: "Explore fish varieties for a range of delicious dishes.",
    image: "/images/clan-urban-fresh-fish.jpg",
    Icon: Fish,
  },
];


export default function Home() {
  return (
    <>
      <Navbar />

      <main style={{ color: dark, background: "#fff" }}>
        {/* HERO */}
        <section
          id="home"
          style={{
            minHeight: "650px",
            background: green,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
            padding: "90px 0",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "500px",
              height: "500px",
              borderRadius: "50%",
              background: "rgba(139,220,53,.12)",
              filter: "blur(80px)",
              right: "-100px",
              top: "-100px",
            }}
          />

          <div
            style={{
              ...container,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: "50px",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  color: lime,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "3px",
                  marginBottom: "24px",
                }}
              >
                CLAN URBAN PRIVATE LIMITED
              </div>

              <h1
                style={{
                  fontSize: "clamp(43px, 6vw, 76px)",
                  lineHeight: 1.05,
                  letterSpacing: "-3px",
                  margin: "0 0 25px",
                  fontWeight: 800,
                }}
              >
                Bringing freshness
                <br />
                to your <span style={{ color: lime }}>table.</span>
              </h1>

              <p
                style={{
                  color: "rgba(255,255,255,.78)",
                  fontSize: "17px",
                  lineHeight: 1.85,
                  maxWidth: "520px",
                  margin: "0 0 35px",
                }}
              >
                Discover Clan Urban — a fresh meat and non-vegetarian food
                brand focused on bringing chicken, mutton, fish and seafood
                closer to your everyday kitchen.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "14px",
                }}
              >
                <a
                  href="/products"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "16px 23px",
                    background: lime,
                    color: dark,
                    borderRadius: "7px",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 800,
                  }}
                >
                  Explore Products <ArrowUpRight size={18} />
                </a>

                <a
                  href="/about"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "16px 23px",
                    border: "1px solid rgba(255,255,255,.4)",
                    color: "#fff",
                    borderRadius: "7px",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  About Clan Urban
                </a>
              </div>
            </div>

            <div
              style={{
                minHeight: "390px",
                borderRadius: "24px",
                background:
                  "linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.03))",
                border: "1px solid rgba(255,255,255,.16)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "35px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "110px",
                  height: "110px",
                  borderRadius: "50%",
                  background: lime,
                  color: green,
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "25px",
                }}
              >
                <Drumstick size={54} />
              </div>

              <div
                style={{
                  fontSize: "clamp(26px, 4vw, 39px)",
                  fontWeight: 800,
                  letterSpacing: "-1.5px",
                }}
              >
                FRESH FOOD.
                <br />
                BETTER MEALS.
              </div>

              <p
                style={{
                  color: "rgba(255,255,255,.7)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  maxWidth: "300px",
                  marginBottom: 0,
                }}
              >
                Chicken, mutton, fish and seafood for your kitchen.
              </p>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section style={{ padding: "95px 0" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "55px",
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
                ABOUT CLAN URBAN
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 49px)",
                  lineHeight: 1.15,
                  letterSpacing: "-2px",
                  margin: "0 0 22px",
                }}
              >
                Fresh food starts with the right approach.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 18px",
                }}
              >
                Clan Urban Private Limited is focused on the fresh meat and
                non-vegetarian food category. Our product focus includes
                chicken, mutton, fish and seafood.
              </p>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 28px",
                }}
              >
                We aim to build a food brand that makes it easier for
                customers to learn about the products they bring into their
                kitchens.
              </p>

              <a
                href="/about"
                style={{
                  color: green,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  fontWeight: 800,
                  textDecoration: "none",
                }}
              >
                Discover Our Story <ArrowUpRight size={18} />
              </a>
            </div>

            <div
              style={{
                minHeight: "350px",
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg, #e9f4e4, #f8faf6)",
                display: "grid",
                placeItems: "center",
                padding: "35px",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <Leaf size={65} color={green} />
                <h3
                  style={{
                    fontSize: "30px",
                    letterSpacing: "-1px",
                    margin: "20px 0 10px",
                  }}
                >
                  From our brand to your kitchen
                </h3>
                <p
                  style={{
                    color: muted,
                    fontSize: "14px",
                    lineHeight: 1.7,
                    maxWidth: "320px",
                    margin: "0 auto",
                  }}
                >
                  A fresh perspective on meat and non-vegetarian food.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section
          id="products"
          style={{ background: "#f5f8f3", padding: "90px 0" }}
        >
          <div style={container}>
            <div style={{ marginBottom: "42px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "14px",
                }}
              >
                OUR PRODUCT CATEGORIES
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  letterSpacing: "-1.8px",
                  margin: "0 0 14px",
                }}
              >
                Explore our food range.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "590px",
                  margin: 0,
                }}
              >
                Discover the categories that define the Clan Urban product
                range.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                gap: "22px",
              }}
            >
              {products.map(({ name, description, image, Icon }) => (
                <article
                  key={name}
                  style={{
                    background: "#fff",
                    borderRadius: "15px",
                    overflow: "hidden",
                    border: "1px solid #e8eee5",
                  }}
                >
                  <div
                    style={{
                      height: "210px",
                      background: "#e9f0e6",
                      display: "grid",
                      placeItems: "center",
                      overflow: "hidden",
                    }}
                  >
                    <img
  src={image}
  alt={name}
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }}
/>
                    <div
                      style={{
                        color: green,
                        display: "none",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={55} />
                    </div>
                  </div>

                  <div style={{ padding: "25px" }}>
                    <h3 style={{ fontSize: "22px", margin: "0 0 10px" }}>
                      {name}
                    </h3>

                    <p
                      style={{
                        color: muted,
                        fontSize: "14px",
                        lineHeight: 1.75,
                        margin: "0 0 20px",
                      }}
                    >
                      {description}
                    </p>

                    <a
                      href="/products"
                      style={{
                        color: green,
                        textDecoration: "none",
                        fontSize: "14px",
                        fontWeight: 800,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      Learn More <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p
              style={{
                color: muted,
                fontSize: "12px",
                lineHeight: 1.6,
                marginTop: "24px",
              }}
            >
              Product categories shown for brand information. Availability
              and product details should be confirmed before publication.
            </p>
          </div>
        </section>

        {/* QUALITY */}
        <section style={{ padding: "95px 0" }}>
          <div style={container}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "14px",
                }}
              >
                OUR COMMITMENT
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  letterSpacing: "-1.7px",
                  margin: "0 0 15px",
                }}
              >
                What matters to us.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "600px",
                  margin: "0 auto",
                }}
              >
                The principles we want customers to associate with the
                Clan Urban brand.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap: "20px",
              }}
            >
              {[
                {
                  Icon: ShieldCheck,
                  title: "Quality Focus",
                  text: "A commitment to making product quality an important part of the brand.",
                },
                {
                  Icon: Snowflake,
                  title: "Freshness Awareness",
                  text: "Recognising the importance of appropriate storage and handling.",
                },
                {
                  Icon: HeartHandshake,
                  title: "Customer First",
                  text: "Clear communication and a customer-focused approach.",
                },
                {
                  Icon: CheckCircle2,
                  title: "Transparency",
                  text: "Helping customers understand our products and brand standards.",
                },
              ].map(({ Icon, title, text }) => (
                <div
                  key={title}
                  style={{
                    padding: "30px 25px",
                    border: "1px solid #e6ece4",
                    borderRadius: "13px",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "12px",
                      background: "#edf7e8",
                      color: green,
                      display: "grid",
                      placeItems: "center",
                      marginBottom: "22px",
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 style={{ fontSize: "18px", margin: "0 0 12px" }}>
                    {title}
                  </h3>

                  <p
                    style={{
                      color: muted,
                      fontSize: "14px",
                      lineHeight: 1.8,
                      margin: 0,
                    }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          style={{
            background: green,
            color: "#fff",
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
                  color: lime,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                OUR APPROACH
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  letterSpacing: "-1.7px",
                  lineHeight: 1.15,
                  margin: "0 0 20px",
                }}
              >
                Building trust through the details.
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.76)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                From product information to customer communication, we
                believe the details matter when it comes to fresh meat and
                non-vegetarian food.
              </p>
            </div>

            <div style={{ display: "grid", gap: "17px" }}>
              {[
                ["01", "Product awareness", "Clear information about product categories."],
                ["02", "Quality considerations", "Attention to quality and appropriate handling."],
                ["03", "Customer communication", "Making it easier for customers to connect with us."],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "20px",
                    border: "1px solid rgba(255,255,255,.2)",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,.06)",
                  }}
                >
                  <div
                    style={{
                      color: lime,
                      fontWeight: 800,
                      fontSize: "19px",
                    }}
                  >
                    {number}
                  </div>

                  <div>
                    <h3 style={{ margin: "0 0 7px", fontSize: "17px" }}>
                      {title}
                    </h3>
                    <p
                      style={{
                        color: "rgba(255,255,255,.72)",
                        margin: 0,
                        fontSize: "13px",
                        lineHeight: 1.7,
                      }}
                    >
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section id="contact" style={{ padding: "85px 0" }}>
          <div
            style={{
              ...container,
              background: "#f2f8ee",
              borderRadius: "20px",
              padding: "clamp(30px, 6vw, 65px)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "25px",
            }}
          >
            <div style={{ maxWidth: "620px" }}>
              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 43px)",
                  letterSpacing: "-1.6px",
                  margin: "0 0 13px",
                }}
              >
                Want to know more about Clan Urban?
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Get in touch with us for product information and general
                enquiries.
              </p>
            </div>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "17px 24px",
                background: green,
                color: "#fff",
                textDecoration: "none",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              Contact Us <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}