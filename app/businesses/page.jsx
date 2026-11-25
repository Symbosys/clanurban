
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowUpRight, Leaf, ShoppingBasket, Utensils } from "lucide-react";

export const metadata = {
  title: "Our Businesses | Clan Urban Private Limited",
  description:
    "Explore Clan Urban's food-focused brands, business concepts and consumer experiences.",
};

const styles = {
  container: {
    width: "min(1180px, calc(100% - 48px))",
    margin: "0 auto",
  },
  label: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    color: "#76df20",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "2px",
  },
  heading: {
    fontFamily: "Outfit, sans-serif",
    fontSize: "clamp(38px, 5vw, 62px)",
    lineHeight: 1.12,
    letterSpacing: "-2px",
    margin: "20px 0",
  },
};

const businesses = [
  {
    number: "01",
    name: "CLAN FRESH",
    category: "FRESH FOOD & SEAFOOD",
    tagline: "Freshness for everyday living.",
    description:
      "A consumer-focused food brand built around fresh food choices, quality and convenience.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?q=85&w=1100",
    icon: ShoppingBasket,
    href: "/businesses/clan-fresh",
    theme: "#e9f5df",
    color: "#064b2c",
  },
  {
    number: "02",
    name: "TANGGY",
    category: "FOOD & LOCAL KITCHENS",
    tagline: "Good food. Great moments.",
    description:
      "A food experience concept connecting customers with meals and local food options.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?q=85&w=1100",
    icon: Utensils,
    href: "/businesses/tanggy",
    theme: "#fff0dc",
    color: "#9b5718",
  },
];

export default function BusinessesPage() {
  return (
    <>
      <Navbar />

      <main
        style={{
          background: "#fff",
          color: "#151a16",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        {/* HERO */}
        <section
          style={{
            position: "relative",
            minHeight: "540px",
            display: "flex",
            alignItems: "center",
            color: "#fff",
            backgroundImage:
              "linear-gradient(90deg, rgba(0,35,23,.96), rgba(0,45,29,.78), rgba(0,0,0,.3)), url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=85&w=1800')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={styles.container}>
            <div style={{ maxWidth: "780px", padding: "100px 0" }}>
              <span style={styles.label}>
                <span
                  style={{
                    width: "25px",
                    height: "2px",
                    background: "#76df20",
                  }}
                />
                OUR BUSINESS ECOSYSTEM
              </span>

              <h1 style={styles.heading}>
                Different Brands.
                <br />
                <span style={{ color: "#76df20" }}>
                  One Food Vision.
                </span>
              </h1>

              <p
                style={{
                  maxWidth: "600px",
                  color: "rgba(255,255,255,.78)",
                  fontSize: "16px",
                  lineHeight: 1.9,
                }}
              >
                We are developing consumer-focused food brands and digital
                experiences designed around quality, convenience and the
                changing needs of everyday consumers.
              </p>

              <a
                href="#business-portfolio"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "25px",
                  padding: "15px 23px",
                  background: "#76df20",
                  color: "#064b2c",
                  textDecoration: "none",
                  fontWeight: 800,
                  fontSize: "13px",
                }}
              >
                Explore Our Brands
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section style={{ padding: "90px 0 65px" }}>
          <div
            style={{
              ...styles.container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
              gap: "45px",
              alignItems: "end",
            }}
          >
            <div>
              <span style={{ ...styles.label, color: "#168044" }}>
                <span
                  style={{
                    width: "25px",
                    height: "2px",
                    background: "#76df20",
                  }}
                />
                OUR BRANDS
              </span>

              <h2 style={{ ...styles.heading, color: "#064b2c" }}>
                Building brands around
                <br />
                <span style={{ color: "#168044" }}>everyday food.</span>
              </h2>
            </div>

            <p
              style={{
                color: "#68716b",
                fontSize: "14px",
                lineHeight: 1.9,
                paddingBottom: "12px",
              }}
            >
              Each business concept represents a different part of our vision.
              Together, they reflect our interest in creating better food
              choices and meaningful consumer experiences.
            </p>
          </div>
        </section>

        {/* BUSINESS CARDS */}
        <section
          id="business-portfolio"
          style={{ padding: "20px 0 110px" }}
        >
          <div
            style={{
              ...styles.container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
              gap: "28px",
            }}
          >
            {businesses.map((business) => {
              const Icon = business.icon;

              return (
                <article
                  key={business.number}
                  style={{
                    background: "#f7f9f6",
                    border: "1px solid #edf0eb",
                    overflow: "hidden",
                  }}
                >
                  {/* IMAGE */}
                  <div
                    style={{
                      position: "relative",
                      height: "310px",
                      backgroundImage: `url("${business.image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        top: "22px",
                        left: "22px",
                        padding: "10px 15px",
                        background: "#fff",
                        color: "#064b2c",
                        fontSize: "10px",
                        fontWeight: 800,
                        letterSpacing: "1px",
                      }}
                    >
                      BUSINESS {business.number}
                    </span>

                    <span
                      style={{
                        position: "absolute",
                        bottom: "20px",
                        right: "20px",
                        width: "55px",
                        height: "55px",
                        display: "grid",
                        placeItems: "center",
                        background: business.theme,
                        color: business.color,
                      }}
                    >
                      <Icon size={25} />
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div style={{ padding: "35px" }}>
                    <span
                      style={{
                        color: "#168044",
                        fontSize: "10px",
                        fontWeight: 800,
                        letterSpacing: "2px",
                      }}
                    >
                      {business.category}
                    </span>

                    <h3
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "36px",
                        color: "#064b2c",
                        margin: "12px 0 5px",
                      }}
                    >
                      {business.name}
                    </h3>

                    <h4
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "20px",
                        fontWeight: 500,
                        margin: "8px 0 15px",
                      }}
                    >
                      {business.tagline}
                    </h4>

                    <p
                      style={{
                        color: "#68716b",
                        fontSize: "13px",
                        lineHeight: 1.9,
                        minHeight: "50px",
                      }}
                    >
                      {business.description}
                    </p>

                    <a
                      href={business.href}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "20px",
                        paddingBottom: "9px",
                        borderBottom: "2px solid #76df20",
                        color: "#064b2c",
                        fontSize: "13px",
                        fontWeight: 800,
                        textDecoration: "none",
                      }}
                    >
                      Explore Brand
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* FOOD VISION */}
        <section
          style={{
            padding: "90px 0",
            background: "#f3f7f0",
          }}
        >
          <div
            style={{
              ...styles.container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              alignItems: "center",
              gap: "55px",
            }}
          >
            <div>
              <span style={{ ...styles.label, color: "#168044" }}>
                <span
                  style={{
                    width: "25px",
                    height: "2px",
                    background: "#76df20",
                  }}
                />
                OUR APPROACH
              </span>

              <h2 style={{ ...styles.heading, color: "#064b2c" }}>
                One vision.
                <br />
                Multiple possibilities.
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                We believe that food businesses can create stronger experiences
                by combining consumer understanding, thoughtful brand building
                and technology.
              </p>

              <a
                href="/technology"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "22px",
                  color: "#064b2c",
                  fontSize: "13px",
                  fontWeight: 800,
                  textDecoration: "none",
                }}
              >
                Discover Our Technology
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div
              style={{
                minHeight: "340px",
                backgroundImage:
                  "linear-gradient(0deg, rgba(0,35,23,.25), transparent), url('https://images.unsplash.com/photo-1556911220-bff31c812dba?q=85&w=1000')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: "90px 20px",
            textAlign: "center",
            background: "#064b2c",
            color: "#fff",
          }}
        >
          <div style={{ ...styles.container, maxWidth: "750px" }}>
            <Leaf size={35} color="#76df20" />

            <h2 style={{ ...styles.heading, marginTop: "22px" }}>
              Interested in growing
              <br />
              <span style={{ color: "#76df20" }}>
                with Clan Urban?
              </span>
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,.75)",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              We welcome conversations around business opportunities,
              partnerships and ideas that align with our food-focused vision.
            </p>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "25px",
                padding: "15px 25px",
                background: "#76df20",
                color: "#064b2c",
                fontSize: "13px",
                fontWeight: 800,
                textDecoration: "none",
              }}
            >
              Partner With Us
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
