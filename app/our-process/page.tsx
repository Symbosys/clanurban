
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  SearchCheck,
  ClipboardCheck,
  ThermometerSnowflake,
  PackageCheck,
  MessageCircle,
  ShieldCheck,
  Truck,
  Snowflake,
} from "lucide-react";

export const metadata = {
  title: "Our Process | Fresh Meat Handling Approach",
  description:
    "Discover the key considerations behind fresh meat sourcing, hygienic handling, temperature management, packaging and customer awareness at Clan Urban.",
  keywords: [
    "Clan Urban process",
    "fresh meat handling",
    "meat sourcing",
    "meat hygiene",
    "fresh chicken handling",
    "fresh mutton handling",
    "fish storage",
    "seafood handling",
  ],
  openGraph: {
    title: "Our Process | Clan Urban",
    description:
      "Learn about our approach to fresh meat, food handling, storage and customer awareness.",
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

const stages = [
  {
    number: "01",
    eyebrow: "BEFORE THE PRODUCT REACHES THE CUSTOMER",
    title: "Sourcing Awareness",
    description:
      "Responsible sourcing is an important consideration in the fresh meat supply chain. Product origin, supplier information and applicable food safety requirements all deserve attention.",
    Icon: SearchCheck,
    points: [
      "Supplier and source awareness",
      "Product category identification",
      "Applicable food safety requirements",
    ],
  },
  {
    number: "02",
    eyebrow: "CARE DURING HANDLING",
    title: "Hygienic Handling",
    description:
      "Fresh meat, poultry and seafood are perishable products. Clean handling environments, appropriate practices and prevention of cross-contamination are important considerations.",
    Icon: ClipboardCheck,
    points: [
      "Clean handling practices",
      "Appropriate food-contact surfaces",
      "Awareness of cross-contamination risks",
    ],
  },
  {
    number: "03",
    eyebrow: "PROTECTING PRODUCT QUALITY",
    title: "Temperature Management",
    description:
      "Appropriate temperature control is essential when storing and transporting perishable meat and seafood products. Different products may require different storage conditions.",
    Icon: ThermometerSnowflake,
    points: [
      "Suitable refrigeration",
      "Temperature awareness",
      "Care during transportation",
    ],
  },
  {
    number: "04",
    eyebrow: "PRODUCT PRESENTATION",
    title: "Packaging & Protection",
    description:
      "Suitable food-grade packaging and product protection help maintain product condition. Clear product information also helps customers understand what they are choosing.",
    Icon: PackageCheck,
    points: [
      "Suitable packaging materials",
      "Product identification",
      "Clear product information",
    ],
  },
  {
    number: "05",
    eyebrow: "THE CUSTOMER EXPERIENCE",
    title: "Customer Communication",
    description:
      "Customers should be able to understand product categories, available information and appropriate storage considerations through clear communication.",
    Icon: MessageCircle,
    points: [
      "Clear product descriptions",
      "Storage and preparation awareness",
      "Accessible customer communication",
    ],
  },
];

export default function OurProcessPage() {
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
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "440px",
              height: "440px",
              borderRadius: "50%",
              background: "rgba(139,220,53,.12)",
              filter: "blur(85px)",
              right: "-100px",
              top: "-140px",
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
              THE CLAN URBAN APPROACH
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
              From source
              <br />
              to <span style={{ color: lime }}>your kitchen.</span>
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
              Explore the important considerations behind fresh meat,
              poultry, fish and seafood — from sourcing awareness and
              hygienic handling to product information and customer care.
            </p>
          </div>
        </section>

        {/* INTRO */}
        <section style={{ padding: "90px 0 75px" }}>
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
                  marginBottom: "15px",
                }}
              >
                UNDERSTANDING THE JOURNEY
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: 1.15,
                  letterSpacing: "-1.8px",
                  margin: "0 0 22px",
                }}
              >
                Every detail deserves attention.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 18px",
                }}
              >
                Fresh meat and seafood products require careful
                consideration throughout the supply chain. Understanding
                how products are sourced, handled, stored and presented
                is an important part of responsible food practices.
              </p>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                At Clan Urban, these considerations form part of the
                approach we want our brand to communicate to customers.
              </p>
            </div>

            <div
              style={{
                background: "#f0f7ec",
                minHeight: "340px",
                padding: "35px",
                borderRadius: "20px",
                display: "grid",
                placeItems: "center",
                textAlign: "center",
              }}
            >
              <div>
                <ShieldCheck
                  size={72}
                  color={green}
                  strokeWidth={1.5}
                />

                <h3
                  style={{
                    fontSize: "28px",
                    letterSpacing: "-1px",
                    margin: "22px 0 12px",
                  }}
                >
                  A thoughtful approach to food.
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
                  Awareness of sourcing, handling, storage and clear
                  communication.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS TIMELINE */}
        <section style={{ background: "#f5f8f3", padding: "90px 0" }}>
          <div style={container}>
            <div style={{ marginBottom: "50px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                KEY CONSIDERATIONS
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 47px)",
                  letterSpacing: "-1.7px",
                  margin: "0 0 15px",
                }}
              >
                Understanding the fresh food journey.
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
                Five important areas to consider when dealing with fresh
                meat, chicken, mutton, fish and seafood.
              </p>
            </div>

            <div style={{ display: "grid", gap: "20px" }}>
              {stages.map(({ number, eyebrow, title, description, Icon, points }) => (
                <article
                  key={number}
                  style={{
                    background: "#fff",
                    border: "1px solid #e5ece2",
                    borderRadius: "15px",
                    padding: "clamp(23px, 4vw, 35px)",
                    display: "grid",
                    gridTemplateColumns:
                      "65px minmax(0, 1fr)",
                    gap: "20px",
                  }}
                >
                  <div
                    style={{
                      color: green,
                      fontWeight: 800,
                      fontSize: "20px",
                      paddingTop: "5px",
                    }}
                  >
                    {number}
                  </div>

                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        flexWrap: "wrap",
                        marginBottom: "15px",
                      }}
                    >
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          display: "grid",
                          placeItems: "center",
                          borderRadius: "11px",
                          background: "#edf7e8",
                          color: green,
                        }}
                      >
                        <Icon size={24} />
                      </div>

                      <div>
                        <div
                          style={{
                            color: green,
                            fontSize: "10px",
                            fontWeight: 800,
                            letterSpacing: "1.5px",
                            marginBottom: "5px",
                          }}
                        >
                          {eyebrow}
                        </div>

                        <h3
                          style={{
                            fontSize: "22px",
                            letterSpacing: "-.6px",
                            margin: 0,
                          }}
                        >
                          {title}
                        </h3>
                      </div>
                    </div>

                    <p
                      style={{
                        color: muted,
                        fontSize: "14px",
                        lineHeight: 1.85,
                        margin: "0 0 20px",
                        maxWidth: "850px",
                      }}
                    >
                      {description}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px",
                      }}
                    >
                      {points.map((point) => (
                        <span
                          key={point}
                          style={{
                            background: "#f3f7f1",
                            color: green,
                            padding: "9px 12px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: 600,
                          }}
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT CATEGORIES */}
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
                OUR PRODUCT CATEGORIES
              </div>

              <h2
                style={{
                  fontSize: "clamp(31px, 4vw, 45px)",
                  letterSpacing: "-1.6px",
                  margin: "0 0 14px",
                }}
              >
                Different products, important considerations.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "14px",
                  lineHeight: 1.8,
                  maxWidth: "620px",
                  margin: "0 auto",
                }}
              >
                Different categories of non-vegetarian food can have
                different handling, storage and preparation needs.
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
                  name: "Chicken",
                  text: "Poultry product handling and appropriate storage.",
                },
                {
                  name: "Mutton",
                  text: "Careful product handling and storage awareness.",
                },
                {
                  name: "Fish",
                  text: "Attention to temperature and product condition.",
                },
                {
                  name: "Seafood",
                  text: "Appropriate handling of perishable seafood products.",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    border: "1px solid #e6ece4",
                    padding: "24px",
                    borderRadius: "13px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "20px",
                      margin: "0 0 12px",
                      color: green,
                    }}
                  >
                    {item.name}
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

            <div style={{ textAlign: "center", marginTop: "32px" }}>
              <a
                href="/products"
                style={{
                  color: green,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "9px",
                  fontWeight: 800,
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                Explore Our Products <ArrowUpRight size={17} />
              </a>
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
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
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
                CONNECT WITH CLAN URBAN
              </div>

              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 43px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 13px",
                }}
              >
                Want to learn more about our brand?
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.75)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Visit our product pages or contact us with your questions.
              </p>
            </div>

            <a
              href="/contact"
              style={{
                background: lime,
                color: dark,
                borderRadius: "7px",
                padding: "16px 23px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                fontWeight: 800,
                fontSize: "14px",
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
