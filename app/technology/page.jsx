
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  ShoppingCart,
  Network,
  BarChart3,
  Smartphone,
  Cloud,
  Database,
  Workflow,
  ShieldCheck,
  Code2,
  Cpu,
  Globe,
} from "lucide-react";

export const metadata = {
  title: "Technology | Clan Urban Private Limited",
  description:
    "Explore Clan Urban's technology vision across digital food commerce, connected operations and consumer experiences.",
};

const green = "#76df20";
const darkGreen = "#064b2c";
const dark = "#101c16";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const capabilities = [
  {
    icon: ShoppingCart,
    number: "01",
    title: "Digital Food Commerce",
    description:
      "Exploring digital platforms that simplify food discovery, product experiences and consumer interactions.",
    tags: ["Digital Platforms", "Food Commerce", "Customer Experience"],
  },
  {
    icon: Network,
    number: "02",
    title: "Connected Operations",
    description:
      "Building technology-led approaches to connect business workflows, operational processes and information.",
    tags: ["Integration", "Automation", "Operations"],
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Data-Driven Decisions",
    description:
      "Using data and insights to understand consumer behaviour, evaluate performance and support better decisions.",
    tags: ["Analytics", "Insights", "Reporting"],
  },
  {
    icon: Smartphone,
    number: "04",
    title: "Technology-Led Experiences",
    description:
      "Exploring digital experiences that make interactions between consumers, brands and businesses more convenient.",
    tags: ["Mobile Experiences", "Digital Products", "Innovation"],
  },
];

const technologyStack = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Scalable infrastructure and cloud-based solutions.",
  },
  {
    icon: Database,
    title: "Data Systems",
    description: "Structured data and connected information systems.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Smarter workflows and operational efficiency.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    description: "Responsible approaches to digital security.",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    description: "Building and improving digital applications.",
  },
  {
    icon: Cpu,
    title: "Emerging Technology",
    description: "Exploring new technologies and possibilities.",
  },
];

export default function TechnologyPage() {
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
            minHeight: "620px",
            display: "flex",
            alignItems: "center",
            color: "#fff",
            background:
              "linear-gradient(110deg, #032b1c 0%, #064b2c 65%, #0b3927 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "500px",
              height: "500px",
              borderRadius: "50%",
              border: "1px solid rgba(118,223,32,.13)",
              right: "-100px",
              top: "-120px",
            }}
          />

          <div
            style={{
              position: "absolute",
              width: "360px",
              height: "360px",
              borderRadius: "50%",
              border: "1px solid rgba(118,223,32,.16)",
              right: "-30px",
              top: "-50px",
            }}
          />

          <div style={container}>
            <div style={{ maxWidth: "800px", padding: "110px 0" }}>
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
                TECHNOLOGY & INNOVATION
              </span>

              <h1
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(45px, 7vw, 83px)",
                  lineHeight: 1.05,
                  letterSpacing: "-3px",
                  margin: "25px 0",
                }}
              >
                Technology That
                <br />
                <span style={{ color: green }}>
                  Moves Business Forward.
                </span>
              </h1>

              <p
                style={{
                  maxWidth: "620px",
                  color: "rgba(255,255,255,.75)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                }}
              >
                We believe technology can create better connections between
                consumers, food brands and business operations. Our focus is
                on exploring digital solutions that make everyday experiences
                simpler and smarter.
              </p>

              <a
                href="#capabilities"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "30px",
                  padding: "16px 24px",
                  background: green,
                  color: darkGreen,
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: 800,
                }}
              >
                Explore Our Capabilities
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "30px",
              right: "max(24px, calc((100% - 1180px) / 2))",
              color: "rgba(255,255,255,.6)",
              fontSize: "10px",
              letterSpacing: "2px",
            }}
          >
            INNOVATION · CONNECTION · GROWTH
          </div>
        </section>

        {/* INTRODUCTION */}
        <section style={{ padding: "105px 0" }}>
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
                OUR TECHNOLOGY VISION
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 53px)",
                  lineHeight: 1.15,
                  letterSpacing: "-2px",
                  margin: "20px 0",
                }}
              >
                Connecting ideas
                <br />
                <span style={{ color: "#168044" }}>
                  with technology.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                At Clan Urban, technology is an important part of our long-term
                business vision. We explore how digital platforms, software,
                automation and data can support better consumer experiences
                and more connected business processes.
              </p>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                  marginTop: "15px",
                }}
              >
                Our approach is to identify meaningful problems, understand
                business requirements and explore practical technology-led
                solutions.
              </p>
            </div>

            <div
              style={{
                position: "relative",
                minHeight: "390px",
                padding: "30px",
                background: "#f2f7ef",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "230px",
                  height: "230px",
                  borderRadius: "50%",
                  background: darkGreen,
                  color: green,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "15px",
                  boxShadow: "0 20px 60px rgba(6,75,44,.18)",
                }}
              >
                <Globe size={55} />
                <strong
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "20px",
                  }}
                >
                  CLAN URBAN
                </strong>
                <span style={{ fontSize: "10px", letterSpacing: "2px" }}>
                  DIGITAL VISION
                </span>
              </div>

             
{[
  { top: "12%", left: "12%", Icon: Cloud },
  { top: "12%", right: "12%", Icon: Database },
  { bottom: "12%", left: "12%", Icon: Workflow },
  { bottom: "12%", right: "12%", Icon: Smartphone },
].map(({ Icon, ...position }, index) => (
  <div
    key={index}
    style={{
      position: "absolute",
      ...position,
      width: "60px",
      height: "60px",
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

        {/* CAPABILITIES */}
        <section
          id="capabilities"
          style={{
            padding: "100px 0",
            background: "#f4f8f2",
          }}
        >
          <div style={container}>
            <div
              style={{
                textAlign: "center",
                maxWidth: "700px",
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
                WHAT WE EXPLORE
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 54px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Our technology
                <br />
                <span style={{ color: "#168044" }}>capabilities.</span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                Four areas that represent how we think about technology
                and its role in building better food and business experiences.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px",
              }}
            >
              {capabilities.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    style={{
                      padding: "32px",
                      background: "#fff",
                      border: "1px solid #e7eee5",
                      minHeight: "310px",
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
                          color: "#cbd6ca",
                          fontFamily: "Outfit, sans-serif",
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
                        fontSize: "23px",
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

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "7px",
                        marginTop: "20px",
                      }}
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            padding: "6px 9px",
                            background: "#f2f6f0",
                            color: "#42634a",
                            fontSize: "10px",
                            fontWeight: 700,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY AREAS */}
        <section style={{ padding: "105px 0" }}>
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
                OUR DIGITAL FOUNDATION
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 52px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Technology with
                <br />
                <span style={{ color: "#168044" }}>a clear purpose.</span>
              </h2>

              <p
                style={{
                  maxWidth: "620px",
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                We explore technology across multiple areas to support
                digital experiences, business operations and future growth.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(260px, 1fr))",
                borderTop: "1px solid #e8eee8",
                borderLeft: "1px solid #e8eee8",
              }}
            >
              {technologyStack.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    style={{
                      padding: "28px",
                      minHeight: "175px",
                      borderRight: "1px solid #e8eee8",
                      borderBottom: "1px solid #e8eee8",
                    }}
                  >
                    <Icon size={25} color="#168044" />

                    <h3
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "19px",
                        margin: "18px 0 8px",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        color: "#68716b",
                        fontSize: "12px",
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

        {/* OUR APPROACH */}
        <section
          style={{
            padding: "95px 0",
            background: dark,
            color: "#fff",
          }}
        >
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "55px",
              alignItems: "center",
            }}
          >
            <div>
              <span
                style={{
                  color: green,
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                HOW WE THINK
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 52px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Start with a problem.
                <br />
                <span style={{ color: green }}>
                  Build with purpose.
                </span>
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.7)",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                We believe useful technology starts with understanding
                real business and consumer needs. Our focus is on exploring
                solutions that are practical, scalable and meaningful.
              </p>
            </div>

            <div style={{ display: "grid", gap: "15px" }}>
              {[
                ["01", "Understand", "Identify real needs and opportunities."],
                ["02", "Design", "Explore thoughtful digital solutions."],
                ["03", "Build", "Develop practical technology experiences."],
                ["04", "Improve", "Learn, measure and evolve continuously."],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  style={{
                    display: "flex",
                    gap: "20px",
                    alignItems: "center",
                    padding: "20px",
                    border: "1px solid rgba(255,255,255,.12)",
                  }}
                >
                  <span
                    style={{
                      color: green,
                      fontFamily: "Outfit, sans-serif",
                      fontSize: "23px",
                      fontWeight: 800,
                    }}
                  >
                    {number}
                  </span>

                  <div>
                    <h3
                      style={{
                        fontFamily: "Outfit, sans-serif",
                        fontSize: "19px",
                        marginBottom: "5px",
                      }}
                    >
                      {title}
                    </h3>

                    <p
                      style={{
                        color: "rgba(255,255,255,.6)",
                        fontSize: "12px",
                      }}
                    >
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            padding: "90px 20px",
            background: "#f3f8ef",
            textAlign: "center",
          }}
        >
          <div style={{ ...container, maxWidth: "740px" }}>
            <Globe size={35} color={darkGreen} />

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(36px, 5vw, 55px)",
                lineHeight: 1.15,
                margin: "22px 0",
              }}
            >
              Let's explore what's
              <br />
              <span style={{ color: "#168044" }}>possible together.</span>
            </h2>

            <p
              style={{
                color: "#68716b",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              Have a technology idea, business requirement or partnership
              opportunity? We'd love to hear from you.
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
                fontSize: "13px",
                fontWeight: 800,
              }}
            >
              Talk to Our Team
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
