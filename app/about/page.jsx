
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Building2,
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Users,
  Leaf,
  Utensils,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Get to know Clan Urban Private Limited, a fresh meat and non-vegetarian food brand focused on chicken, mutton, fish and seafood for individual customers.",
  keywords: [
    "About Clan Urban",
    "Clan Urban Private Limited",
    "fresh meat brand",
    "fresh chicken and mutton",
    "fish and seafood",
    "non vegetarian food brand",
  ],
  openGraph: {
    title: "About Us | Clan Urban",
    description:
      "Discover Clan Urban's story, purpose and commitment to the fresh meat and non-vegetarian food category.",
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

const values = [
  {
    Icon: ShieldCheck,
    title: "Quality Consciousness",
    description:
      "Recognising the importance of quality and responsible practices in the fresh meat category.",
  },
  {
    Icon: HeartHandshake,
    title: "Customer Focus",
    description:
      "Keeping individual customers and their food preferences at the centre of our brand approach.",
  },
  {
    Icon: CheckCircle2,
    title: "Transparency",
    description:
      "Believing in clear product information and honest communication with customers.",
  },
  {
    Icon: Users,
    title: "Responsibility",
    description:
      "Valuing responsible decisions, continuous learning and attention to detail.",
  },
];

const categories = [
  {
    Icon: Utensils,
    title: "Chicken",
    description: "A versatile choice for everyday meals and different recipes.",
  },
  {
    Icon: Building2,
    title: "Mutton",
    description: "A popular category for traditional dishes and special meals.",
  },
  {
    Icon: Leaf,
    title: "Fish",
    description: "A diverse food category with many preparation possibilities.",
  },
  {
    Icon: ShieldCheck,
    title: "Seafood",
    description: "An additional category within our non-vegetarian food focus.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "#fff", color: dark }}>

        {/* HERO */}
        <section
          style={{
            background: green,
            color: "#fff",
            padding: "105px 0 100px",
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
              ABOUT CLAN URBAN
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 7vw, 74px)",
                lineHeight: 1.08,
                letterSpacing: "-3px",
                maxWidth: "850px",
                margin: "0 0 25px",
                fontWeight: 800,
              }}
            >
              A fresh approach
              <br />
              to <span style={{ color: lime }}>everyday food.</span>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.78)",
                fontSize: "17px",
                lineHeight: 1.9,
                maxWidth: "650px",
                margin: 0,
              }}
            >
              Clan Urban Private Limited is a fresh meat and
              non-vegetarian food brand focused on chicken, mutton,
              fish and seafood — with individual customers at the
              heart of our brand vision.
            </p>
          </div>
        </section>

        {/* COMPANY INTRODUCTION */}
        <section style={{ padding: "95px 0" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              alignItems: "center",
              gap: "55px",
            }}
          >
            <div>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "16px",
                }}
              >
                WHO WE ARE
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: 1.15,
                  letterSpacing: "-1.8px",
                  margin: "0 0 22px",
                }}
              >
                Introducing Clan Urban.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 18px",
                }}
              >
                Clan Urban Private Limited is focused on the fresh
                meat and non-vegetarian food segment. Our product
                categories include chicken, mutton, fish and seafood.
              </p>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 18px",
                }}
              >
                We are building our brand around the everyday food
                preferences of individual customers, with an emphasis
                on product awareness, customer understanding and a
                quality-conscious approach.
              </p>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                Our goal is to develop a recognisable food brand that
                customers can learn about, understand and connect with.
              </p>
            </div>

            <div
              style={{
                minHeight: "370px",
                background:
                  "linear-gradient(135deg, #eaf5e5, #f7faf5)",
                borderRadius: "20px",
                padding: "35px",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
              }}
            >
              <div>
                <Building2
                  size={68}
                  color={green}
                  strokeWidth={1.5}
                />

                <h3
                  style={{
                    fontSize: "30px",
                    letterSpacing: "-1px",
                    margin: "22px 0 12px",
                  }}
                >
                  CLAN URBAN
                </h3>

                <div
                  style={{
                    color: green,
                    fontWeight: 800,
                    fontSize: "12px",
                    letterSpacing: "3px",
                    marginBottom: "20px",
                  }}
                >
                  PRIVATE LIMITED
                </div>

                <p
                  style={{
                    maxWidth: "310px",
                    color: muted,
                    fontSize: "14px",
                    lineHeight: 1.8,
                    margin: "0 auto",
                  }}
                >
                  A brand focused on fresh meat and non-vegetarian
                  food for individual customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section
          style={{
            background: "#f5f8f3",
            padding: "90px 0",
          }}
        >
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
                OUR PURPOSE
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  letterSpacing: "-1.6px",
                  margin: 0,
                }}
              >
                What guides our journey.
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "22px",
              }}
            >
              <article
                style={{
                  background: green,
                  color: "#fff",
                  borderRadius: "16px",
                  padding: "35px",
                }}
              >
                <div style={{ color: lime, marginBottom: "25px" }}>
                  <Target size={40} />
                </div>

                <div
                  style={{
                    color: lime,
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                    marginBottom: "12px",
                  }}
                >
                  OUR MISSION
                </div>

                <h3
                  style={{
                    fontSize: "27px",
                    letterSpacing: "-1px",
                    lineHeight: 1.3,
                    margin: "0 0 17px",
                  }}
                >
                  Making fresh meat a more informed food choice.
                </h3>

                <p
                  style={{
                    color: "rgba(255,255,255,.76)",
                    fontSize: "14px",
                    lineHeight: 1.9,
                    margin: 0,
                  }}
                >
                  Our mission is to build a customer-focused food
                  brand that values product awareness, quality
                  consciousness and clear communication.
                </p>
              </article>

              <article
                style={{
                  background: "#fff",
                  border: "1px solid #e5ece2",
                  borderRadius: "16px",
                  padding: "35px",
                }}
              >
                <div style={{ color: green, marginBottom: "25px" }}>
                  <Eye size={40} />
                </div>

                <div
                  style={{
                    color: green,
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                    marginBottom: "12px",
                  }}
                >
                  OUR VISION
                </div>

                <h3
                  style={{
                    fontSize: "27px",
                    letterSpacing: "-1px",
                    lineHeight: 1.3,
                    margin: "0 0 17px",
                  }}
                >
                  Building a trusted name in fresh food.
                </h3>

                <p
                  style={{
                    color: muted,
                    fontSize: "14px",
                    lineHeight: 1.9,
                    margin: 0,
                  }}
                >
                  Our vision is to develop Clan Urban into a
                  recognisable fresh meat brand that puts customer
                  needs, food awareness and responsible practices
                  at the centre of its growth.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PRODUCT CATEGORIES */}
        <section style={{ padding: "90px 0" }}>
          <div style={container}>
            <div style={{ marginBottom: "42px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                WHAT WE FOCUS ON
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  letterSpacing: "-1.6px",
                  margin: "0 0 14px",
                }}
              >
                Our food categories.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "620px",
                  margin: 0,
                }}
              >
                Our brand is centred on four key categories in
                non-vegetarian food.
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
              {categories.map(({ Icon, title, description }) => (
                <article
                  key={title}
                  style={{
                    border: "1px solid #e5ece2",
                    borderRadius: "14px",
                    padding: "27px",
                  }}
                >
                  <div
                    style={{
                      width: "54px",
                      height: "54px",
                      display: "grid",
                      placeItems: "center",
                      background: "#edf7e8",
                      color: green,
                      borderRadius: "12px",
                      marginBottom: "20px",
                    }}
                  >
                    <Icon size={26} />
                  </div>

                  <h3
                    style={{
                      fontSize: "20px",
                      margin: "0 0 11px",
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

            <div style={{ marginTop: "30px" }}>
              <a
                href="/products"
                style={{
                  color: green,
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "9px",
                }}
              >
                Explore Our Products <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* BRAND VALUES */}
        <section
          style={{
            background: "#f5f8f3",
            padding: "90px 0",
          }}
        >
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
                OUR VALUES
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  letterSpacing: "-1.6px",
                  margin: "0 0 14px",
                }}
              >
                The principles behind our brand.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "590px",
                  margin: "0 auto",
                }}
              >
                The values we aim to reflect in our approach to
                customers and the fresh food category.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
                gap: "20px",
              }}
            >
              {values.map(({ Icon, title, description }) => (
                <article
                  key={title}
                  style={{
                    background: "#fff",
                    border: "1px solid #e5ece2",
                    borderRadius: "14px",
                    padding: "27px",
                  }}
                >
                  <div style={{ color: green, marginBottom: "22px" }}>
                    <Icon size={30} />
                  </div>

                  <h3
                    style={{
                      fontSize: "18px",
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
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          style={{
            background: green,
            color: "#fff",
            padding: "80px 0",
          }}
        >
          <div
            style={{
              ...container,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "25px",
            }}
          >
            <div style={{ maxWidth: "650px" }}>
              <div
                style={{
                  color: lime,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "14px",
                }}
              >
                CONNECT WITH US
              </div>

              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 43px)",
                  letterSpacing: "-1.5px",
                  lineHeight: 1.2,
                  margin: "0 0 13px",
                }}
              >
                Discover the Clan Urban approach.
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.75)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Explore our food categories and learn more about our brand.
              </p>
            </div>

            <a
              href="/contact"
              style={{
                background: lime,
                color: dark,
                borderRadius: "8px",
                padding: "16px 23px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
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
