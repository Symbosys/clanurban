
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Eye,
  Target,
  Leaf,
  Users,
  Globe,
  Lightbulb,
  Network,
  TrendingUp,
} from "lucide-react";

export const metadata = {
  title: "Our Vision | Clan Urban Private Limited",
  description:
    "Discover Clan Urban's vision to build a connected food ecosystem through consumer brands, technology and innovation.",
};

const green = "#76df20";
const darkGreen = "#064b2c";
const dark = "#10251a";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const pillars = [
  {
    icon: Leaf,
    number: "01",
    title: "Better Food Experiences",
    description:
      "Building food-focused brands and experiences around quality, freshness, convenience and everyday consumer needs.",
  },
  {
    icon: Users,
    number: "02",
    title: "Consumer Connections",
    description:
      "Creating meaningful connections between consumers, food brands and the experiences they value.",
  },
  {
    icon: Network,
    number: "03",
    title: "Connected Ecosystem",
    description:
      "Exploring opportunities to bring different food businesses, platforms and operations closer together.",
  },
  {
    icon: Lightbulb,
    number: "04",
    title: "Technology & Innovation",
    description:
      "Using thoughtful innovation and digital solutions to explore better ways of serving consumers.",
  },
];

export default function VisionPage() {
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
              "linear-gradient(90deg, rgba(0,35,23,.97), rgba(0,45,29,.78), rgba(0,0,0,.3)), url('https://images.unsplash.com/photo-1472396961693-142e6e269027?q=85&w=1800')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={container}>
            <div style={{ maxWidth: "850px", padding: "110px 0" }}>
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
                    width: "26px",
                    height: "2px",
                    background: green,
                  }}
                />
                OUR VISION
              </span>

              <h1
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(45px, 7vw, 84px)",
                  lineHeight: 1.06,
                  letterSpacing: "-3px",
                  margin: "27px 0",
                }}
              >
                Building a Better
                <br />
                <span style={{ color: green }}>
                  Food Ecosystem.
                </span>
              </h1>

              <p
                style={{
                  maxWidth: "640px",
                  color: "rgba(255,255,255,.78)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                }}
              >
                Our vision is to bring together food brands, consumers,
                digital platforms and technology to create a more connected,
                convenient and meaningful food ecosystem.
              </p>

              <a
                href="#vision-statement"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "30px",
                  padding: "16px 25px",
                  background: green,
                  color: darkGreen,
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: 800,
                }}
              >
                Explore Our Vision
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
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            THINK BIGGER. BUILD BETTER.
          </div>
        </section>

        {/* VISION STATEMENT */}
        <section
          id="vision-statement"
          style={{ padding: "110px 0" }}
        >
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
              gap: "65px",
              alignItems: "center",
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
                THE BIGGER PICTURE
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 55px)",
                  lineHeight: 1.12,
                  letterSpacing: "-2px",
                  margin: "22px 0",
                }}
              >
                More than individual
                <br />
                <span style={{ color: "#168044" }}>
                  food businesses.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                We see an opportunity to build beyond individual food
                offerings. Our long-term vision is to explore how consumer
                brands, food experiences, business operations and technology
                can work together as part of a connected ecosystem.
              </p>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                  marginTop: "15px",
                }}
              >
                We want to approach this journey with a consumer-first mindset,
                thoughtful innovation and a commitment to creating meaningful
                value over time.
              </p>
            </div>

            <div
              style={{
                minHeight: "430px",
                position: "relative",
                display: "grid",
                placeItems: "center",
                background: "#f1f7ed",
              }}
            >
              <div
                style={{
                  width: "220px",
                  height: "220px",
                  borderRadius: "50%",
                  background: darkGreen,
                  color: green,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  boxShadow: "0 20px 60px rgba(6,75,44,.16)",
                }}
              >
                <Globe size={55} />
                <strong
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "19px",
                  }}
                >
                  CLAN URBAN
                </strong>
                <span style={{ fontSize: "9px", letterSpacing: "2px" }}>
                  ONE CONNECTED VISION
                </span>
              </div>

              {[
                { Icon: Leaf, top: "10%", left: "10%" },
                { Icon: Users, top: "10%", right: "10%" },
                { Icon: Network, bottom: "10%", left: "10%" },
                { Icon: Lightbulb, bottom: "10%", right: "10%" },
              ].map(({ Icon, ...position }, index) => (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    ...position,
                    width: "58px",
                    height: "58px",
                    display: "grid",
                    placeItems: "center",
                    background: "#fff",
                    color: darkGreen,
                    boxShadow: "0 8px 25px rgba(0,0,0,.06)",
                  }}
                >
                  <Icon size={25} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOUR PILLARS */}
        <section
          style={{
            padding: "105px 0",
            background: "#f4f8f2",
          }}
        >
          <div style={container}>
            <div
              style={{
                maxWidth: "700px",
                textAlign: "center",
                margin: "0 auto 55px",
              }}
            >
              <span
                style={{
                  color: "#168044",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                OUR VISION PILLARS
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 53px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Four ideas. One
                <br />
                <span style={{ color: "#168044" }}>
                  shared direction.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                These pillars represent the principles behind our ambition
                to build a connected food ecosystem.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "18px",
              }}
            >
              {pillars.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    style={{
                      padding: "32px 26px",
                      background: "#fff",
                      border: "1px solid #e5eee3",
                      minHeight: "280px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: "55px",
                          height: "55px",
                          display: "grid",
                          placeItems: "center",
                          background: "#eaf7df",
                          color: darkGreen,
                        }}
                      >
                        <Icon size={25} />
                      </div>

                      <span
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          color: "#cbd7c9",
                          fontSize: "28px",
                          fontWeight: 800,
                        }}
                      >
                        {item.number}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "22px",
                        margin: "28px 0 12px",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        color: "#68716b",
                        fontSize: "13px",
                        lineHeight: 1.8,
                      }}
                    >
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ECOSYSTEM */}
        <section style={{ padding: "110px 0" }}>
          <div style={container}>
            <div style={{ marginBottom: "50px" }}>
              <span
                style={{
                  color: "#168044",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                OUR BUSINESS ECOSYSTEM
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 52px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Different strengths.
                <br />
                <span style={{ color: "#168044" }}>
                  One larger vision.
                </span>
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px",
              }}
            >
              {[
                {
                  name: "Clan Fresh",
                  category: "FRESH FOOD & SEAFOOD",
                  description:
                    "Exploring fresh food choices, quality and everyday convenience.",
                  image:
                    "https://images.unsplash.com/photo-1542838132-92c53300491e?q=85&w=800",
                  href: "/businesses/clan-fresh",
                },
                {
                  name: "Tanggy",
                  category: "FOOD EXPERIENCES",
                  description:
                    "Exploring food discovery, meals and connections with local kitchens.",
                  image:
                    "https://images.unsplash.com/photo-1547592180-85f173990554?q=85&w=800",
                  href: "/businesses/tanggy",
                },
                {
                  name: "Technology",
                  category: "DIGITAL INNOVATION",
                  description:
                    "Exploring digital platforms and technology-led business experiences.",
                  image:
                    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=85&w=800",
                  href: "/technology",
                },
              ].map((item) => (
                <article
                  key={item.name}
                  style={{
                    border: "1px solid #e8eee8",
                    background: "#fff",
                  }}
                >
                  <div
                    style={{
                      height: "220px",
                      backgroundImage: `url("${item.image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />

                  <div style={{ padding: "25px" }}>
                    <span
                      style={{
                        color: "#168044",
                        fontSize: "10px",
                        fontWeight: 800,
                        letterSpacing: "1.5px",
                      }}
                    >
                      {item.category}
                    </span>

                    <h3
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "25px",
                        margin: "12px 0",
                      }}
                    >
                      {item.name}
                    </h3>

                    <p
                      style={{
                        color: "#68716b",
                        fontSize: "13px",
                        lineHeight: 1.8,
                      }}
                    >
                      {item.description}
                    </p>

                    <a
                      href={item.href}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        marginTop: "18px",
                        color: darkGreen,
                        fontSize: "13px",
                        fontWeight: 800,
                        textDecoration: "none",
                      }}
                    >
                      Explore
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FUTURE */}
        <section
          style={{
            padding: "100px 0",
            background: dark,
            color: "#fff",
          }}
        >
          <div style={{ ...container, maxWidth: "850px", textAlign: "center" }}>
            <Eye size={38} color={green} />

            <span
              style={{
                display: "block",
                marginTop: "25px",
                color: green,
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}
            >
              LOOKING AHEAD
            </span>

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(38px, 6vw, 65px)",
                lineHeight: 1.12,
                margin: "22px 0",
              }}
            >
              The future is built
              <br />
              <span style={{ color: green }}>one meaningful step at a time.</span>
            </h2>

            <p
              style={{
                maxWidth: "650px",
                margin: "0 auto",
                color: "rgba(255,255,255,.7)",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              Our vision is a long-term commitment to learning, building
              and evolving. We want every step to contribute to a more
              connected and thoughtful food ecosystem.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: "85px 20px",
            background: "#f2f7ef",
            textAlign: "center",
          }}
        >
          <div style={{ ...container, maxWidth: "740px" }}>
            <TrendingUp size={36} color={darkGreen} />

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(35px, 5vw, 54px)",
                lineHeight: 1.15,
                margin: "22px 0",
              }}
            >
              Be part of
              <br />
              <span style={{ color: "#168044" }}>the journey ahead.</span>
            </h2>

            <p
              style={{
                color: "#68716b",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              Let's connect to explore ideas, opportunities and partnerships
              that align with our vision.
            </p>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "25px",
                padding: "16px 25px",
                background: darkGreen,
                color: "#fff",
                textDecoration: "none",
                fontWeight: 800,
                fontSize: "13px",
              }}
            >
              Connect With Us
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
