
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Leaf,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Lightbulb,
  Sprout,
} from "lucide-react";

export const metadata = {
  title: "About Us | Clan Urban Private Limited",
  description:
    "Discover Clan Urban's vision, mission and approach to building better food experiences.",
};

const green = "#76df20";
const darkGreen = "#064b2c";

const values = [
  {
    icon: Leaf,
    title: "Food First",
    description:
      "Food is at the heart of what we do. We focus on creating meaningful food experiences for everyday consumers.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Trust",
    description:
      "We believe strong consumer relationships are built through consistency, responsibility and trust.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "We put customer needs at the centre of our thinking, decisions and experiences.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace new ideas, technology and better ways of connecting people with food.",
  },
];

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const sectionLabel = {
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  color: "#168044",
  fontSize: "11px",
  fontWeight: 800,
  letterSpacing: "2px",
};

const heading = {
  fontFamily: "Outfit, sans-serif",
  fontSize: "clamp(35px, 4vw, 49px)",
  lineHeight: 1.15,
  letterSpacing: "-1.5px",
  margin: "20px 0",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main
        style={{
          background: "#fff",
          color: "#151a16",
          overflow: "hidden",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        {/* HERO */}
        <section
          style={{
            position: "relative",
            minHeight: "620px",
            display: "flex",
            alignItems: "center",
            background: darkGreen,
            color: "#fff",
            backgroundImage:
              "linear-gradient(90deg, rgba(0,35,23,.97), rgba(0,45,29,.75), rgba(0,0,0,.2)), url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=85&w=1800')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={container}>
            <div style={{ maxWidth: "800px", padding: "115px 0 130px" }}>
              <span style={{ ...sectionLabel, color: green }}>
                <span
                  style={{
                    width: "26px",
                    height: "2px",
                    background: green,
                  }}
                />
                ABOUT CLAN URBAN
              </span>

              <h1
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(48px, 7vw, 82px)",
                  lineHeight: 1.05,
                  letterSpacing: "-3px",
                  margin: "25px 0",
                }}
              >
                Building Better
                <br />
                <span style={{ color: green }}>Food Experiences.</span>
              </h1>

              <p
                style={{
                  maxWidth: "600px",
                  color: "rgba(255,255,255,.78)",
                  fontSize: "16px",
                  lineHeight: 1.9,
                }}
              >
                We are building a food-focused business ecosystem that brings
                together consumer brands, digital platforms and technology to
                create better everyday experiences.
              </p>

              <a
                href="#our-story"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "25px",
                  padding: "15px 22px",
                  background: green,
                  color: darkGreen,
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: 800,
                }}
              >
                Discover Our Story
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div
              style={{
                position: "absolute",
                bottom: "30px",
                display: "flex",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <span
                style={{
                  color: green,
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                OUR PURPOSE
              </span>
              <span style={{ fontSize: "13px" }}>
                Better Food. Better Experiences.
              </span>
            </div>
          </div>
        </section>

        {/* OUR STORY */}
        <section
          id="our-story"
          style={{ padding: "110px 0", background: "#fff" }}
        >
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
              alignItems: "center",
              gap: "65px",
            }}
          >
            <div
              style={{
                position: "relative",
                minHeight: "480px",
                backgroundImage:
                  "linear-gradient(0deg, rgba(0,35,23,.8), transparent 65%), url('https://images.unsplash.com/photo-1547592180-85f173990554?q=85&w=1000')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  bottom: "30px",
                  left: "30px",
                  color: "#fff",
                }}
              >
                <span
                  style={{
                    color: green,
                    fontSize: "10px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                  }}
                >
                  OUR JOURNEY
                </span>
                <h3
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "27px",
                    lineHeight: 1.25,
                  }}
                >
                  Creating meaningful
                  <br />
                  connections through food.
                </h3>
              </div>

              <div
                style={{
                  position: "absolute",
                  right: "-12px",
                  bottom: "-12px",
                  width: "125px",
                  height: "125px",
                  background: green,
                  color: darkGreen,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: 900,
                  letterSpacing: "2px",
                  fontSize: "11px",
                }}
              >
                <Leaf size={27} />
                FOOD
                <br />
                FOCUSED
              </div>
            </div>

            <div>
              <span style={sectionLabel}>WHO WE ARE</span>

              <h2 style={heading}>
                More than food.
                <br />
                <span style={{ color: "#168044" }}>
                  A vision for better living.
                </span>
              </h2>

              <p style={{ color: "#68716b", lineHeight: 1.9, fontSize: "14px" }}>
                Clan Urban Private Limited is a food-focused company with a
                vision to build consumer brands and connected digital
                experiences around the evolving needs of everyday consumers.
              </p>

              <p style={{ color: "#68716b", lineHeight: 1.9, fontSize: "14px" }}>
                We believe the future of food is shaped by quality, convenience,
                trust and technology. Our approach is to bring these elements
                together through thoughtful business ideas and strong consumer
                experiences.
              </p>

              <p style={{ color: "#68716b", lineHeight: 1.9, fontSize: "14px" }}>
                From developing food brands to exploring technology-led
                solutions, we aim to create an ecosystem that makes food
                experiences more accessible, convenient and meaningful.
              </p>

              <a
                href="/businesses"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "20px",
                  paddingBottom: "8px",
                  color: darkGreen,
                  borderBottom: `2px solid ${green}`,
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                Explore Our Businesses
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section
          id="vision"
          style={{ padding: "100px 0", background: "#f5f8f4" }}
        >
          <div style={container}>
            <div style={{ textAlign: "center", marginBottom: "55px" }}>
              <span style={sectionLabel}>OUR DIRECTION</span>

              <h2 style={heading}>
                What drives <span style={{ color: "#168044" }}>us forward.</span>
              </h2>

              <p style={{ color: "#68716b", lineHeight: 1.8 }}>
                Our mission and vision guide the way we think, build and grow.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
                gap: "25px",
              }}
            >
              {[
                {
                  icon: Target,
                  number: "01 / OUR MISSION",
                  title: "Better Food. Better Experiences.",
                  description:
                    "To create meaningful food experiences through consumer-focused brands, quality-led thinking and technology-enabled solutions.",
                  dark: false,
                },
                {
                  icon: Eye,
                  number: "02 / OUR VISION",
                  title: "Building a Better Food Ecosystem.",
                  description:
                    "To build a connected food ecosystem that brings brands, consumers and technology closer together.",
                  dark: true,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      padding: "42px",
                      minHeight: "310px",
                      background: item.dark ? darkGreen : "#fff",
                      color: item.dark ? "#fff" : "#151a16",
                      border: item.dark ? "none" : "1px solid #e9eee9",
                    }}
                  >
                    <div
                      style={{
                        width: "55px",
                        height: "55px",
                        display: "grid",
                        placeItems: "center",
                        background: green,
                        color: darkGreen,
                      }}
                    >
                      <Icon size={27} />
                    </div>

                    <span
                      style={{
                        display: "block",
                        marginTop: "28px",
                        color: green,
                        fontSize: "10px",
                        fontWeight: 800,
                        letterSpacing: "2px",
                      }}
                    >
                      {item.number}
                    </span>

                    <h3
                      style={{
                        position: "relative",
                        zIndex: 1,
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "30px",
                        lineHeight: 1.2,
                        margin: "15px 0",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        position: "relative",
                        zIndex: 1,
                        color: item.dark ? "rgba(255,255,255,.72)" : "#68716b",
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

        {/* OUR VALUES */}
        <section style={{ padding: "110px 0", background: "#fff" }}>
          <div style={container}>
            <div style={{ marginBottom: "50px" }}>
              <span style={sectionLabel}>WHAT WE BELIEVE</span>

              <h2 style={heading}>
                Our values shape
                <br />
                <span style={{ color: "#168044" }}>everything we build.</span>
              </h2>

              <p
                style={{
                  maxWidth: "600px",
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.8,
                }}
              >
                Strong businesses are built on strong principles. These values
                influence how we approach our work and the experiences we want
                to create.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                border: "1px solid #e8eee8",
              }}
            >
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.title}
                    style={{
                      padding: "30px 25px",
                      minHeight: "250px",
                      borderRight: "1px solid #e8eee8",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        color: "#168044",
                      }}
                    >
                      <span style={{ fontWeight: 800, fontSize: "11px" }}>
                        0{index + 1}
                      </span>
                      <Icon size={25} />
                    </div>

                    <h3
                      style={{
                        margin: "40px 0 12px",
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "21px",
                      }}
                    >
                      {value.title}
                    </h3>

                    <p
                      style={{
                        color: "#68716b",
                        fontSize: "12px",
                        lineHeight: 1.8,
                      }}
                    >
                      {value.description}
                    </p>

                    <div
                      style={{
                        width: "40px",
                        height: "3px",
                        marginTop: "20px",
                        background: green,
                      }}
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: "90px 0",
            background: darkGreen,
            color: "#fff",
            textAlign: "center",
          }}
        >
          <div style={container}>
            <div
              style={{
                width: "65px",
                height: "65px",
                margin: "0 auto 25px",
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
                background: green,
                color: darkGreen,
              }}
            >
              <Sprout size={30} />
            </div>

            <span
              style={{
                color: green,
                fontSize: "10px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}
            >
              THE JOURNEY AHEAD
            </span>

            <h2
              style={{
                margin: "20px 0",
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(36px, 5vw, 58px)",
                lineHeight: 1.15,
              }}
            >
              Let's build something
              <br />
              <span style={{ color: green }}>meaningful together.</span>
            </h2>

            <p
              style={{
                maxWidth: "560px",
                margin: "0 auto",
                color: "rgba(255,255,255,.72)",
                fontSize: "14px",
                lineHeight: 1.8,
              }}
            >
              Have an idea, a business opportunity or a partnership in mind?
              We'd love to hear from you.
            </p>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "30px",
                padding: "15px 24px",
                background: green,
                color: darkGreen,
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 800,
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
