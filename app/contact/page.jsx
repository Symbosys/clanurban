
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Drumstick,
  Fish,
  Building2,
  HelpCircle,
} from "lucide-react";

export const metadata = {
  title: "Contact Us | Clan Urban Private Limited",
  description:
    "Contact Clan Urban Private Limited for information about fresh chicken, mutton, fish, seafood and our fresh meat brand.",
  keywords: [
    "Contact Clan Urban",
    "Clan Urban contact details",
    "fresh meat enquiries",
    "chicken and mutton information",
    "fish and seafood enquiries",
  ],
  openGraph: {
    title: "Contact Us | Clan Urban",
    description:
      "Get in touch with Clan Urban for information about our fresh meat and non-vegetarian food categories.",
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

// Add verified business contact details here before publishing.
const CONTACT_EMAIL = "";
const CONTACT_PHONE = "";
const BUSINESS_ADDRESS = "";

const contactItems = [
  {
    Icon: Mail,
    title: "Email Enquiries",
    description: "For general questions and product-related information.",
    value: CONTACT_EMAIL || "Official email to be added",
    href: CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : null,
  },
  {
    Icon: Phone,
    title: "Phone Enquiries",
    description: "For direct communication with the Clan Urban team.",
    value: CONTACT_PHONE || "Official phone number to be added",
    href: CONTACT_PHONE ? `tel:${CONTACT_PHONE.replace(/\s/g, "")}` : null,
  },
  {
    Icon: MapPin,
    title: "Business Location",
    description: "Find information about our business location.",
    value: BUSINESS_ADDRESS || "Business address to be added",
    href: null,
  },
];

export default function ContactPage() {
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
              CONTACT CLAN URBAN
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
              We'd love to
              <br />
              hear <span style={{ color: lime }}>from you.</span>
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
              Have questions about Clan Urban, our fresh meat product
              categories or our brand? Connect with us and learn more.
            </p>
          </div>
        </section>

        {/* INTRO */}
        <section style={{ padding: "85px 0 60px" }}>
          <div
            style={{
              ...container,
              maxWidth: "850px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: green,
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "2px",
                marginBottom: "15px",
              }}
            >
              GET IN TOUCH
            </div>

            <h2
              style={{
                fontSize: "clamp(31px, 4vw, 45px)",
                lineHeight: 1.2,
                letterSpacing: "-1.5px",
                margin: "0 0 17px",
              }}
            >
              Let's make the connection.
            </h2>

            <p
              style={{
                color: muted,
                fontSize: "15px",
                lineHeight: 1.9,
                margin: 0,
              }}
            >
              Clan Urban Private Limited focuses on fresh meat and
              non-vegetarian food, including chicken, mutton, fish and
              seafood. We welcome customers who want to learn more
              about our brand and products.
            </p>
          </div>
        </section>

        {/* CONTACT DETAILS */}
        <section style={{ padding: "30px 0 95px" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "20px",
            }}
          >
            {contactItems.map(({ Icon, title, description, value, href }) => (
              <article
                key={title}
                style={{
                  border: "1px solid #e5ece2",
                  borderRadius: "15px",
                  padding: "30px",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    width: "55px",
                    height: "55px",
                    display: "grid",
                    placeItems: "center",
                    background: "#edf7e8",
                    color: green,
                    borderRadius: "12px",
                    marginBottom: "23px",
                  }}
                >
                  <Icon size={26} />
                </div>

                <h3
                  style={{
                    fontSize: "20px",
                    margin: "0 0 10px",
                  }}
                >
                  {title}
                </h3>

                <p
                  style={{
                    color: muted,
                    fontSize: "14px",
                    lineHeight: 1.8,
                    margin: "0 0 17px",
                  }}
                >
                  {description}
                </p>

                {href ? (
                  <a
                    href={href}
                    style={{
                      color: green,
                      fontWeight: 800,
                      fontSize: "14px",
                      textDecoration: "none",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {value}
                  </a>
                ) : (
                  <span
                    style={{
                      color: green,
                      fontSize: "14px",
                      fontWeight: 700,
                    }}
                  >
                    {value}
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* ENQUIRY AREAS */}
        <section
          style={{
            background: "#f5f8f3",
            padding: "85px 0",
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
                HOW CAN WE HELP?
              </div>

              <h2
                style={{
                  fontSize: "clamp(31px, 4vw, 45px)",
                  letterSpacing: "-1.5px",
                  margin: "0 0 14px",
                }}
              >
                What would you like to know?
              </h2>

              <p
                style={{
                  color: muted,
                  fontSize: "14px",
                  lineHeight: 1.8,
                  maxWidth: "600px",
                  margin: "0 auto",
                }}
              >
                Explore the different areas where you can find
                information about Clan Urban.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "20px",
              }}
            >
              {[
                {
                  Icon: Drumstick,
                  title: "Product Information",
                  description:
                    "Learn about chicken, mutton and our other non-vegetarian food categories.",
                  href: "/products",
                  link: "Explore Products",
                },
                {
                  Icon: Fish,
                  title: "Fish & Seafood",
                  description:
                    "Explore our fish and seafood categories and related product information.",
                  href: "/products",
                  link: "View Categories",
                },
                {
                  Icon: HelpCircle,
                  title: "Brand Information",
                  description:
                    "Understand our company, purpose and approach to the fresh meat category.",
                  href: "/about",
                  link: "About Clan Urban",
                },
                {
                  Icon: MessageCircle,
                  title: "General Enquiries",
                  description:
                    "Reach out to our team through our verified business contact channels.",
                  href: CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : null,
                  link: CONTACT_EMAIL ? "Email Us" : "Contact details coming soon",
                },
              ].map(({ Icon, title, description, href, link }) => (
                <article
                  key={title}
                  style={{
                    background: "#fff",
                    border: "1px solid #e5ece2",
                    borderRadius: "14px",
                    padding: "27px",
                  }}
                >
                  <div style={{ color: green, marginBottom: "20px" }}>
                    <Icon size={30} />
                  </div>

                  <h3
                    style={{
                      fontSize: "19px",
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
                      margin: "0 0 20px",
                    }}
                  >
                    {description}
                  </p>

                  {href ? (
                    <a
                      href={href}
                      style={{
                        color: green,
                        textDecoration: "none",
                        fontWeight: 800,
                        fontSize: "13px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      {link} <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span
                      style={{
                        color: green,
                        fontSize: "13px",
                        fontWeight: 700,
                      }}
                    >
                      {link}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BRAND CTA */}
        <section style={{ padding: "85px 0" }}>
          <div
            style={{
              ...container,
              background: green,
              color: "#fff",
              padding: "clamp(30px, 5vw, 55px)",
              borderRadius: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "25px",
            }}
          >
            <div style={{ maxWidth: "650px" }}>
              <div
                style={{
                  color: lime,
                  fontWeight: 800,
                  fontSize: "12px",
                  letterSpacing: "2px",
                  marginBottom: "14px",
                }}
              >
                DISCOVER CLAN URBAN
              </div>

              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 43px)",
                  lineHeight: 1.2,
                  letterSpacing: "-1.5px",
                  margin: "0 0 13px",
                }}
              >
                Fresh food. A fresh perspective.
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,.76)",
                  fontSize: "14px",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Discover our brand and explore the food categories
                that define Clan Urban.
              </p>
            </div>

            <a
              href="/products"
              style={{
                background: lime,
                color: dark,
                padding: "16px 23px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              Explore Products <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        {/* FOOTNOTE */}
        <section style={{ padding: "0 0 45px" }}>
          <div
            style={{
              ...container,
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: muted,
              fontSize: "12px",
            }}
          >
            <Clock size={15} />
            Official business contact information will be updated
            on this page.
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
