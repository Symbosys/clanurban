
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  ArrowUpRight,
  Leaf,
  ShoppingBasket,
  ShieldCheck,
  Heart,
  Sprout,
} from "lucide-react";

export const metadata = {
  title: "Clan Fresh | Clan Urban Private Limited",
  description:
    "Discover Clan Fresh, a fresh-food brand concept focused on quality, freshness and everyday convenience.",
};

const green = "#76df20";
const darkGreen = "#064b2c";

const features = [
  {
    icon: Leaf,
    title: "Freshness Focus",
    description:
      "A brand concept built around fresh food choices and a focus on everyday freshness.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Trust",
    description:
      "A commitment to thoughtful sourcing, quality standards and consumer confidence.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Designed around the needs, preferences and convenience of everyday consumers.",
  },
  {
    icon: ShoppingBasket,
    title: "Everyday Convenience",
    description:
      "Exploring convenient ways to make fresh food choices easier for consumers.",
  },
];

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

export default function ClanFreshPage() {
  return (
    <>
      <Navbar />

      <main
        style={{
          background: "#fff",
          color: "#151a16",
          fontFamily: "DM Sans, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* HERO */}
        <section
          style={{
            position: "relative",
            minHeight: "650px",
            display: "flex",
            alignItems: "center",
            color: "#fff",
            backgroundImage:
              "linear-gradient(90deg, rgba(0,35,23,.96), rgba(0,45,29,.72), rgba(0,0,0,.2)), url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=85&w=1800')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={container}>
            <div style={{ maxWidth: "750px", padding: "110px 0" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  color: green,
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                <span
                  style={{
                    width: "25px",
                    height: "2px",
                    background: green,
                  }}
                />
                A CLAN URBAN BRAND
              </span>

              <h1
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(55px, 8vw, 100px)",
                  lineHeight: 1,
                  letterSpacing: "-4px",
                  margin: "25px 0",
                }}
              >
                CLAN
                <br />
                <span style={{ color: green }}>FRESH.</span>
              </h1>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(21px, 3vw, 30px)",
                  fontWeight: 500,
                }}
              >
                Freshness for everyday living.
              </h2>

              <p
                style={{
                  maxWidth: "580px",
                  color: "rgba(255,255,255,.78)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                  marginTop: "20px",
                }}
              >
                A fresh-food brand concept focused on quality, convenience
                and better everyday food choices.
              </p>

              <a
                href="#our-approach"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "30px",
                  padding: "16px 24px",
                  background: green,
                  color: darkGreen,
                  fontWeight: 800,
                  fontSize: "13px",
                  textDecoration: "none",
                }}
              >
                Discover Clan Fresh
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "30px",
              right: "max(24px, calc((100% - 1180px) / 2))",
              color: "rgba(255,255,255,.7)",
              fontSize: "10px",
              letterSpacing: "2px",
              fontWeight: 700,
            }}
          >
            FRESH FOOD. EVERYDAY LIVING.
          </div>
        </section>

        {/* INTRODUCTION */}
        <section id="our-approach" style={{ padding: "110px 0" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
              gap: "70px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                minHeight: "430px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1540420773420-3366772f4999?q=85&w=1100')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            <div>
              <span
                style={{
                  color: "#168044",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                ABOUT CLAN FRESH
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 53px)",
                  lineHeight: 1.15,
                  letterSpacing: "-2px",
                  margin: "22px 0",
                }}
              >
                Bringing freshness
                <br />
                <span style={{ color: "#168044" }}>
                  closer to everyday life.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                Clan Fresh is a food brand concept being developed with a
                focus on fresh food and seafood. Its vision is to make
                everyday food choices more convenient while keeping
                freshness and quality at the centre.
              </p>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                  marginTop: "15px",
                }}
              >
                We believe that a better food experience starts with
                understanding what consumers need and building around
                quality, trust and convenience.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  marginTop: "28px",
                  color: darkGreen,
                  fontWeight: 800,
                  fontSize: "13px",
                }}
              >
                <Sprout color="#168044" size={24} />
                Freshness at the heart of our thinking.
              </div>
            </div>
          </div>
        </section>

        {/* BRAND APPROACH */}
        <section
          style={{
            padding: "100px 0",
            background: "#f4f8f1",
          }}
        >
          <div style={container}>
            <div style={{ textAlign: "center", marginBottom: "55px" }}>
              <span
                style={{
                  color: "#168044",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                WHAT DEFINES US
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(35px, 5vw, 52px)",
                  margin: "20px 0",
                }}
              >
                The values behind
                <br />
                <span style={{ color: "#168044" }}>Clan Fresh.</span>
              </h2>

              <p
                style={{
                  maxWidth: "620px",
                  margin: "0 auto",
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                Our brand direction is shaped by the principles that matter
                most in everyday food experiences.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(230px, 1fr))",
                gap: "18px",
              }}
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    style={{
                      padding: "32px 25px",
                      background: "#fff",
                      border: "1px solid #e7eee3",
                    }}
                  >
                    <div
                      style={{
                        width: "55px",
                        height: "55px",
                        display: "grid",
                        placeItems: "center",
                        background: "#e9f8dd",
                        color: darkGreen,
                      }}
                    >
                      <Icon size={25} />
                    </div>

                    <span
                      style={{
                        display: "block",
                        marginTop: "28px",
                        color: "#168044",
                        fontSize: "10px",
                        fontWeight: 800,
                      }}
                    >
                      0{index + 1}
                    </span>

                    <h3
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "22px",
                        margin: "10px 0",
                      }}
                    >
                      {feature.title}
                    </h3>

                    <p
                      style={{
                        color: "#68716b",
                        fontSize: "13px",
                        lineHeight: 1.8,
                      }}
                    >
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEAFOOD AND FRESH FOOD */}
        <section style={{ padding: "110px 0" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
              alignItems: "center",
              gap: "60px",
            }}
          >
            <div>
              <span
                style={{
                  color: "#168044",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                OUR FOOD FOCUS
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(35px, 5vw, 50px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Thoughtful food choices.
                <br />
                <span style={{ color: "#168044" }}>
                  Better experiences.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                Clan Fresh explores opportunities across fresh food and
                seafood, with an emphasis on building a trusted and
                convenient consumer experience.
              </p>

              <a
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "25px",
                  color: darkGreen,
                  textDecoration: "none",
                  fontWeight: 800,
                  fontSize: "13px",
                  borderBottom: `2px solid ${green}`,
                  paddingBottom: "8px",
                }}
              >
                Discuss a Partnership
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
              }}
            >
              <div
                style={{
                  height: "300px",
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1518843875459-f738682238a6?q=85&w=700')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              <div
                style={{
                  height: "300px",
                  marginTop: "45px",
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1510130387422-82bed34b37e9?q=85&w=700')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: "85px 20px",
            background: darkGreen,
            color: "#fff",
            textAlign: "center",
          }}
        >
          <div style={{ ...container, maxWidth: "720px" }}>
            <Leaf size={35} color={green} />

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(35px, 5vw, 55px)",
                lineHeight: 1.15,
                margin: "22px 0",
              }}
            >
              Let's grow the future
              <br />
              <span style={{ color: green }}>of fresh food.</span>
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,.75)",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              Interested in exploring a business opportunity or partnership
              with Clan Fresh? Let's start a conversation.
            </p>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "25px",
                padding: "16px 25px",
                background: green,
                color: darkGreen,
                textDecoration: "none",
                fontWeight: 800,
                fontSize: "13px",
              }}
            >
              Contact Clan Urban
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
