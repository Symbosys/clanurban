
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Users,
  HeartHandshake,
  TrendingUp,
  BriefcaseBusiness,
  Truck,
  ClipboardCheck,
  Headset,
  Megaphone,
  GraduationCap,
} from "lucide-react";

export const metadata = {
  title: "Careers | Join the Clan Urban Team",
  description:
    "Explore career opportunities at Clan Urban Private Limited, a fresh meat and non-vegetarian food brand. Learn about our work culture and potential career areas.",
  keywords: [
    "Clan Urban careers",
    "food industry jobs",
    "fresh meat industry careers",
    "food retail careers",
    "Clan Urban jobs",
  ],
  openGraph: {
    title: "Careers | Clan Urban",
    description:
      "Discover potential career opportunities and become part of the Clan Urban journey.",
    type: "website",
  },
};

const green = "#0b4b2b";
const lime = "#8bdc35";
const dark = "#14231a";
const muted = "#66736a";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const opportunities = [
  {
    Icon: ClipboardCheck,
    title: "Quality & Food Safety",
    description:
      "Work related to quality awareness, hygiene practices, food safety and product standards.",
  },
  {
    Icon: Truck,
    title: "Supply Chain & Operations",
    description:
      "Explore areas involving sourcing coordination, inventory, logistics and operational planning.",
  },
  {
    Icon: Headset,
    title: "Customer Support",
    description:
      "Help customers with product information, enquiries and service communication.",
  },
  {
    Icon: Megaphone,
    title: "Marketing & Branding",
    description:
      "Contribute to brand communication, digital marketing, content and customer engagement.",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Business & Management",
    description:
      "Explore business operations, administration, planning and coordination responsibilities.",
  },
  {
    Icon: GraduationCap,
    title: "Internships & Learning",
    description:
      "Explore potential learning opportunities for students and individuals starting their careers.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "#fff", color: dark }}>

        {/* HERO */}
        <section
          style={{
            background: green,
            color: "#fff",
            padding: "105px 0",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "430px",
              height: "430px",
              borderRadius: "50%",
              background: "rgba(139,220,53,.12)",
              filter: "blur(85px)",
              right: "-100px",
              top: "-130px",
            }}
          />

          <div style={{ ...container, position: "relative" }}>
            <div
              style={{
                color: lime,
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "3px",
                marginBottom: "20px",
              }}
            >
              CAREERS AT CLAN URBAN
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 7vw, 74px)",
                lineHeight: 1.08,
                letterSpacing: "-3px",
                maxWidth: "850px",
                margin: "0 0 25px",
              }}
            >
              Grow with us.
              <br />
              Build something <span style={{ color: lime }}>meaningful.</span>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.78)",
                fontSize: "17px",
                lineHeight: 1.9,
                maxWidth: "620px",
                margin: 0,
              }}
            >
              We believe that building a food brand takes people with
              curiosity, responsibility and a willingness to learn.
              Discover the kinds of work that contribute to the
              Clan Urban journey.
            </p>

            <a
              href="#opportunities"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "11px",
                background: lime,
                color: dark,
                padding: "16px 23px",
                marginTop: "32px",
                borderRadius: "7px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 800,
              }}
            >
              Explore Career Areas <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section style={{ padding: "90px 0" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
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
                LIFE AT CLAN URBAN
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 47px)",
                  lineHeight: 1.15,
                  letterSpacing: "-1.8px",
                  margin: "0 0 22px",
                }}
              >
                People are an important part of our journey.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 18px",
                }}
              >
                Clan Urban is focused on the fresh meat and
                non-vegetarian food category. Building a customer-focused
                food brand involves people across different areas of work.
              </p>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                We value responsibility, teamwork, learning and
                thoughtful problem-solving as we work towards our
                business goals.
              </p>
            </div>

            <div
              style={{
                minHeight: "340px",
                padding: "35px",
                background: "#f0f7ec",
                borderRadius: "20px",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
              }}
            >
              <div>
                <Users size={70} color={green} strokeWidth={1.5} />

                <h3
                  style={{
                    fontSize: "29px",
                    letterSpacing: "-1px",
                    margin: "20px 0 12px",
                  }}
                >
                  Grow together.
                </h3>

                <p
                  style={{
                    color: muted,
                    fontSize: "14px",
                    lineHeight: 1.8,
                    maxWidth: "310px",
                    margin: "0 auto",
                  }}
                >
                  A collaborative approach to learning, responsibility
                  and building a food brand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CAREER AREAS */}
        <section
          id="opportunities"
          style={{
            background: "#f5f8f3",
            padding: "90px 0",
          }}
        >
          <div style={container}>
            <div style={{ marginBottom: "45px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                CAREER AREAS
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 47px)",
                  letterSpacing: "-1.7px",
                  margin: "0 0 15px",
                }}
              >
                Where could you contribute?
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "650px",
                  margin: 0,
                }}
              >
                Explore different functional areas connected to the
                fresh meat and food industry.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                gap: "20px",
              }}
            >
              {opportunities.map(({ Icon, title, description }) => (
                <article
                  key={title}
                  style={{
                    background: "#fff",
                    border: "1px solid #e5ece2",
                    borderRadius: "14px",
                    padding: "30px 25px",
                  }}
                >
                  <div
                    style={{
                      width: "55px",
                      height: "55px",
                      background: "#edf7e8",
                      color: green,
                      borderRadius: "12px",
                      display: "grid",
                      placeItems: "center",
                      marginBottom: "22px",
                    }}
                  >
                    <Icon size={26} />
                  </div>

                  <h3
                    style={{
                      fontSize: "19px",
                      margin: "0 0 12px",
                    }}
                  >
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
                    {description}
                  </p>
                </article>
              ))}
            </div>

            <p
              style={{
                color: muted,
                fontSize: "12px",
                lineHeight: 1.7,
                marginTop: "25px",
              }}
            >
              These are areas of potential career interest, not
              confirmation of current vacancies.
            </p>
          </div>
        </section>

        {/* VALUES */}
        <section style={{ padding: "90px 0" }}>
          <div style={container}>
            <div style={{ textAlign: "center", marginBottom: "45px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                WHAT WE VALUE
              </div>

              <h2
                style={{
                  fontSize: "clamp(31px, 4vw, 45px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 15px",
                }}
              >
                The mindset we appreciate.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "14px",
                  lineHeight: 1.8,
                  maxWidth: "580px",
                  margin: "0 auto",
                }}
              >
                These principles represent the attitude we aim to
                encourage as our brand develops.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap: "18px",
              }}
            >
              {[
                {
                  title: "Responsibility",
                  text: "Taking ownership and giving attention to details.",
                },
                {
                  title: "Teamwork",
                  text: "Working together and respecting different perspectives.",
                },
                {
                  title: "Learning",
                  text: "Staying curious and continuously improving.",
                },
                {
                  title: "Customer Focus",
                  text: "Understanding the importance of customer needs.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    border: "1px solid #e5ece2",
                    borderRadius: "13px",
                    padding: "25px",
                  }}
                >
                  <div style={{ color: green, marginBottom: "18px" }}>
                    <HeartHandshake size={29} />
                  </div>

                  <h3
                    style={{
                      fontSize: "18px",
                      margin: "0 0 10px",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      color: muted,
                      fontSize: "14px",
                      lineHeight: 1.8,
                      margin: 0,
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEVELOPMENT */}
        <section
          style={{
            background: green,
            padding: "80px 0",
            color: "#fff",
          }}
        >
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              alignItems: "center",
              gap: "45px",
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
                LEARNING & DEVELOPMENT
              </div>

              <h2
                style={{
                  fontSize: "clamp(31px, 4vw, 46px)",
                  letterSpacing: "-1.6px",
                  lineHeight: 1.15,
                  margin: "0 0 18px",
                }}
              >
                Build skills. Take responsibility. Keep growing.
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.76)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                We recognise the importance of learning, practical
                experience and developing relevant skills across
                business and food operations.
              </p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,.08)",
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: "16px",
                padding: "30px",
              }}
            >
              <TrendingUp
                size={42}
                color={lime}
                style={{ marginBottom: "20px" }}
              />

              <h3
                style={{
                  fontSize: "23px",
                  margin: "0 0 12px",
                }}
              >
                A learning mindset
              </h3>

              <p
                style={{
                  color: "rgba(255,255,255,.75)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                We appreciate individuals who bring curiosity,
                initiative and a willingness to improve.
              </p>
            </div>
          </div>
        </section>

        {/* APPLICATION CTA */}
        <section style={{ padding: "90px 0" }}>
          <div
            style={{
              ...container,
              background: "#f1f7ed",
              borderRadius: "19px",
              padding: "clamp(30px, 5vw, 60px)",
              textAlign: "center",
            }}
          >
            <div style={{ color: green, marginBottom: "18px" }}>
              <BriefcaseBusiness size={42} />
            </div>

            <h2
              style={{
                fontSize: "clamp(30px, 4vw, 43px)",
                letterSpacing: "-1.5px",
                margin: "0 0 15px",
              }}
            >
              Interested in being part of our journey?
            </h2>

            <p
              style={{
                color: muted,
                fontSize: "15px",
                lineHeight: 1.8,
                maxWidth: "610px",
                margin: "0 auto 28px",
              }}
            >
              Introduce yourself and tell us about your interests
              and experience. Contact our team for career-related enquiries.
            </p>

            <a
              href="/contact?subject=Career%20Opportunity"
              style={{
                background: green,
                color: "#fff",
                padding: "16px 24px",
                borderRadius: "8px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 800,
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
