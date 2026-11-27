
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Droplets,
  ClipboardCheck,
  HeartHandshake,
  PackageCheck,
} from "lucide-react";

export const metadata = {
  title: "Quality & Hygiene | Clan Urban",
  description:
    "Learn about Clan Urban's quality-conscious approach to fresh meat, food hygiene, handling and customer awareness.",
};

const green = "#0b4b2b";
const lime = "#8bdc35";
const dark = "#14231a";
const muted = "#66736a";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const principles = [
  {
    Icon: ShieldCheck,
    title: "Quality Awareness",
    description:
      "Understanding the importance of product quality across fresh meat and non-vegetarian food categories.",
  },
  {
    Icon: Snowflake,
    title: "Temperature Awareness",
    description:
      "Recognising the role of appropriate temperature management in the handling and storage of perishable food.",
  },
  {
    Icon: Droplets,
    title: "Hygiene Consciousness",
    description:
      "Giving importance to cleanliness and hygienic practices when handling food products.",
  },
  {
    Icon: PackageCheck,
    title: "Product Care",
    description:
      "Understanding the importance of suitable packaging and product protection.",
  },
];

const stages = [
  {
    number: "01",
    title: "Product Sourcing",
    description:
      "Product sourcing is an important consideration in the fresh meat supply chain.",
    Icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Handling Awareness",
    description:
      "Appropriate handling practices are important when dealing with perishable food products.",
    Icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Storage Considerations",
    description:
      "Suitable storage conditions and temperature management help protect perishable products.",
    Icon: Thermometer,
  },
  {
    number: "04",
    title: "Customer Information",
    description:
      "Clear product information helps customers understand what they are choosing.",
    Icon: ShieldCheck,
  },
];

export default function QualityPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "#fff", color: dark }}>

        {/* HERO */}
        <section
          style={{
            background: green,
            color: "#fff",
            padding: "100px 0",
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
              filter: "blur(80px)",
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
              OUR QUALITY APPROACH
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 7vw, 72px)",
                lineHeight: 1.08,
                letterSpacing: "-3px",
                maxWidth: "850px",
                margin: "0 0 25px",
              }}
            >
              Quality begins
              <br />
              with <span style={{ color: lime }}>care.</span>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.78)",
                fontSize: "17px",
                lineHeight: 1.85,
                maxWidth: "620px",
                margin: 0,
              }}
            >
              At Clan Urban, we recognise that quality, hygiene and
              appropriate handling are important considerations in the
              fresh meat and non-vegetarian food category.
            </p>
          </div>
        </section>

        {/* INTRO */}
        <section style={{ padding: "90px 0" }}>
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
                OUR COMMITMENT
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: 1.15,
                  letterSpacing: "-1.8px",
                  margin: "0 0 22px",
                }}
              >
                Responsible food handling matters.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: "0 0 18px",
                }}
              >
                Fresh meat is a perishable food category that requires
                attention to handling, storage and hygiene. These
                considerations are important throughout the food supply
                chain.
              </p>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                Our aim is to build a brand that values product awareness,
                responsible practices and transparent communication with
                customers.
              </p>
            </div>

            <div
              style={{
                minHeight: "350px",
                background: "#f0f7ec",
                borderRadius: "20px",
                display: "grid",
                placeItems: "center",
                padding: "35px",
                textAlign: "center",
              }}
            >
              <div>
                <ShieldCheck size={75} color={green} strokeWidth={1.5} />

                <h3
                  style={{
                    fontSize: "29px",
                    letterSpacing: "-1px",
                    margin: "20px 0 10px",
                  }}
                >
                  Care in every detail
                </h3>

                <p
                  style={{
                    color: muted,
                    fontSize: "14px",
                    lineHeight: 1.8,
                    maxWidth: "300px",
                    margin: "0 auto",
                  }}
                >
                  A quality-conscious mindset for fresh meat and food
                  products.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <section style={{ background: "#f5f8f3", padding: "90px 0" }}>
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
                WHAT MATTERS
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 15px",
                }}
              >
                Our quality principles.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "600px",
                  margin: 0,
                }}
              >
                The key considerations that shape our approach to the
                fresh meat category.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "20px",
              }}
            >
              {principles.map(({ Icon, title, description }) => (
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
                    <Icon size={27} />
                  </div>

                  <h3 style={{ fontSize: "19px", margin: "0 0 12px" }}>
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

        {/* PROCESS */}
        <section style={{ padding: "90px 0" }}>
          <div style={container}>
            <div style={{ textAlign: "center", marginBottom: "55px" }}>
              <div
                style={{
                  color: green,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "15px",
                }}
              >
                AWARENESS THROUGH THE JOURNEY
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 46px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 15px",
                }}
              >
                Important considerations at every stage.
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "620px",
                  margin: "0 auto",
                }}
              >
                Understanding the role of sourcing, handling, storage and
                customer communication in the fresh meat category.
              </p>
            </div>

            <div style={{ display: "grid", gap: "17px" }}>
              {stages.map(({ number, title, description, Icon }) => (
                <div
                  key={number}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "65px 55px 1fr",
                    gap: "20px",
                    alignItems: "center",
                    padding: "25px",
                    border: "1px solid #e7ece5",
                    borderRadius: "13px",
                  }}
                >
                  <div
                    style={{
                      color: green,
                      fontWeight: 800,
                      fontSize: "19px",
                    }}
                  >
                    {number}
                  </div>

                  <div style={{ color: green }}>
                    <Icon size={28} />
                  </div>

                  <div>
                    <h3 style={{ fontSize: "18px", margin: "0 0 7px" }}>
                      {title}
                    </h3>

                    <p
                      style={{
                        color: muted,
                        fontSize: "14px",
                        lineHeight: 1.7,
                        margin: 0,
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

        {/* CUSTOMER AWARENESS */}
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
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "40px",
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
                CUSTOMER AWARENESS
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 45px)",
                  lineHeight: 1.15,
                  letterSpacing: "-1.5px",
                  margin: "0 0 18px",
                }}
              >
                Informed choices begin with clear information.
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.76)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                  margin: 0,
                }}
              >
                We believe customers should be able to understand product
                categories and the importance of safe food handling.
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
              <div style={{ color: lime, marginBottom: "20px" }}>
                <HeartHandshake size={42} />
              </div>

              <h3 style={{ fontSize: "23px", margin: "0 0 12px" }}>
                Customers are at the heart of our brand.
              </h3>

              <p
                style={{
                  color: "rgba(255,255,255,.75)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Clear communication and product awareness are important
                parts of building customer confidence.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "80px 0" }}>
          <div
            style={{
              ...container,
              textAlign: "center",
              padding: "30px 15px",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(30px, 4vw, 43px)",
                letterSpacing: "-1.5px",
                margin: "0 0 15px",
              }}
            >
              Learn more about Clan Urban.
            </h2>

            <p
              style={{
                color: muted,
                fontSize: "15px",
                lineHeight: 1.8,
                maxWidth: "550px",
                margin: "0 auto 28px",
              }}
            >
              Have questions about our brand or product categories?
              We would be happy to hear from you.
            </p>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: green,
                color: "#fff",
                textDecoration: "none",
                padding: "16px 24px",
                borderRadius: "8px",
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
