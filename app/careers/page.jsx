
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Users,
  Lightbulb,
  Target,
  TrendingUp,
  BriefcaseBusiness,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";

export const metadata = {
  title: "Careers | Clan Urban Private Limited",
  description:
    "Explore career opportunities and become part of Clan Urban's journey to build better food experiences.",
};

const green = "#76df20";
const darkGreen = "#064b2c";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const values = [
  {
    icon: Lightbulb,
    title: "Think Creatively",
    description:
      "We value fresh perspectives, curiosity and ideas that challenge conventional thinking.",
  },
  {
    icon: Users,
    title: "Work Together",
    description:
      "We believe meaningful progress comes from collaboration, shared learning and teamwork.",
  },
  {
    icon: Target,
    title: "Focus on Impact",
    description:
      "We aim to create practical solutions and meaningful experiences through our work.",
  },
  {
    icon: TrendingUp,
    title: "Keep Growing",
    description:
      "We believe in continuous learning, experimentation and personal development.",
  },
];

const areas = [
  {
    icon: BriefcaseBusiness,
    title: "Business & Operations",
    description:
      "Business development, operations, planning and execution.",
  },
  {
    icon: GraduationCap,
    title: "Technology & Engineering",
    description:
      "Software development, digital platforms and technology exploration.",
  },
  {
    icon: HeartHandshake,
    title: "Marketing & Customer Experience",
    description:
      "Brand building, marketing, communication and customer engagement.",
  },
];

export default function CareersPage() {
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
            minHeight: "600px",
            display: "flex",
            alignItems: "center",
            color: "#fff",
            backgroundImage:
              "linear-gradient(90deg, rgba(0,35,23,.96), rgba(0,45,29,.78), rgba(0,0,0,.25)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=1800')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={container}>
            <div style={{ maxWidth: "760px", padding: "110px 0" }}>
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
                CAREERS AT CLAN URBAN
              </span>

              <h1
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(45px, 7vw, 80px)",
                  lineHeight: 1.08,
                  letterSpacing: "-3px",
                  margin: "25px 0",
                }}
              >
                Build Your Future.
                <br />
                <span style={{ color: green }}>
                  Create Real Impact.
                </span>
              </h1>

              <p
                style={{
                  maxWidth: "600px",
                  color: "rgba(255,255,255,.78)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                }}
              >
                Be part of a journey focused on food, technology,
                innovation and building meaningful consumer experiences.
              </p>

              <a
                href="#opportunities"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "30px",
                  padding: "16px 25px",
                  background: green,
                  color: darkGreen,
                  textDecoration: "none",
                  fontWeight: 800,
                  fontSize: "13px",
                }}
              >
                Explore Opportunities
                <ArrowUpRight size={18} />
              </a>
            </div>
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
                WORK WITH PURPOSE
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 53px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Great ideas start
                <br />
                <span style={{ color: "#168044" }}>
                  with great people.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                At Clan Urban, we believe people and ideas are central to
                building meaningful businesses. We value curiosity,
                responsibility, collaboration and a willingness to learn.
              </p>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                  marginTop: "15px",
                }}
              >
                Our journey brings together food-focused business ideas,
                consumer experiences and technology. We welcome people
                interested in contributing to that journey.
              </p>
            </div>

            <div
              style={{
                minHeight: "400px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=85&w=1100')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>
        </section>

        {/* CULTURE */}
        <section
          style={{
            padding: "100px 0",
            background: "#f4f8f2",
          }}
        >
          <div style={container}>
            <div
              style={{
                maxWidth: "680px",
                margin: "0 auto 55px",
                textAlign: "center",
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
                OUR WORK PHILOSOPHY
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 54px)",
                  margin: "20px 0",
                }}
              >
                The values that
                <br />
                <span style={{ color: "#168044" }}>
                  move us forward.
                </span>
              </h2>

              <p
                style={{
                  color: "#68716b",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                We believe a strong working culture is built through
                thoughtful ideas, shared responsibility and continuous growth.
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
              {values.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    style={{
                      padding: "32px 25px",
                      background: "#fff",
                      border: "1px solid #e7eee5",
                      minHeight: "245px",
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
                        display: "block",
                        marginTop: "27px",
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
                        fontSize: "21px",
                        margin: "10px 0",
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

        {/* CAREER AREAS */}
        <section
          id="opportunities"
          style={{ padding: "105px 0" }}
        >
          <div style={container}>
            <span
              style={{
                color: "#168044",
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}
            >
              EXPLORE YOUR INTERESTS
            </span>

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(36px, 5vw, 52px)",
                lineHeight: 1.15,
                margin: "20px 0",
              }}
            >
              Where could you
              <br />
              <span style={{ color: "#168044" }}>make a difference?</span>
            </h2>

            <p
              style={{
                maxWidth: "620px",
                color: "#68716b",
                fontSize: "14px",
                lineHeight: 1.9,
                marginBottom: "45px",
              }}
            >
              Our business vision spans different disciplines. These are
              areas where people may find opportunities to contribute as
              our teams and projects evolve.
            </p>

            <div style={{ display: "grid", gap: "15px" }}>
              {areas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "25px",
                      padding: "27px",
                      border: "1px solid #e8eee8",
                      flexWrap: "wrap",
                    }}
                  >
                    <div
                      style={{
                        width: "60px",
                        height: "60px",
                        display: "grid",
                        placeItems: "center",
                        background: "#eaf7df",
                        color: darkGreen,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={27} />
                    </div>

                    <div style={{ flex: 1, minWidth: "200px" }}>
                      <span
                        style={{
                          color: "#168044",
                          fontSize: "10px",
                          fontWeight: 800,
                        }}
                      >
                        AREA 0{index + 1}
                      </span>

                      <h3
                        style={{
                          fontFamily: "Outfit, sans-serif",
                          fontSize: "21px",
                          margin: "5px 0",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        style={{
                          color: "#68716b",
                          fontSize: "13px",
                          lineHeight: 1.7,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight color="#168044" size={22} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* APPLICATION CTA */}
        <section
          style={{
            padding: "95px 20px",
            background: darkGreen,
            color: "#fff",
            textAlign: "center",
          }}
        >
          <div style={{ ...container, maxWidth: "760px" }}>
            <Users size={38} color={green} />

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(36px, 5vw, 56px)",
                lineHeight: 1.15,
                margin: "22px 0",
              }}
            >
              Your journey could
              <br />
              <span style={{ color: green }}>
                start right here.
              </span>
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,.75)",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              Interested in exploring opportunities with Clan Urban?
              Introduce yourself and share your area of interest with our team.
            </p>

            <a
              href="/contact?subject=Career%20Opportunity"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "28px",
                padding: "16px 25px",
                background: green,
                color: darkGreen,
                textDecoration: "none",
                fontWeight: 800,
                fontSize: "13px",
              }}
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
