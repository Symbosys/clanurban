
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  BriefcaseBusiness,
  Handshake,
  Send,
} from "lucide-react";

export const metadata = {
  title: "Contact Us | Clan Urban Private Limited",
  description:
    "Connect with Clan Urban for business enquiries, partnerships and career opportunities.",
};

const green = "#76df20";
const darkGreen = "#064b2c";
const dark = "#101c16";
const muted = "#65736a";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const inputStyle = {
  width: "100%",
  padding: "16px 17px",
  border: "1px solid #dfe7df",
  borderRadius: "8px",
  background: "#fff",
  color: dark,
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: dark,
  marginBottom: "9px",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "#fff", color: dark }}>

        {/* HERO */}
        <section
          style={{
            background: darkGreen,
            color: "#fff",
            padding: "105px 0 100px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "450px",
              height: "450px",
              borderRadius: "50%",
              background: "rgba(118,223,32,.10)",
              filter: "blur(70px)",
              right: "-100px",
              top: "-150px",
            }}
          />

          <div style={{ ...container, position: "relative" }}>
            <div
              style={{
                color: green,
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "3px",
                marginBottom: "22px",
              }}
            >
              LET'S CONNECT
            </div>

            <h1
              style={{
                fontSize: "clamp(42px, 7vw, 76px)",
                lineHeight: 1.08,
                letterSpacing: "-3px",
                maxWidth: "850px",
                margin: "0 0 25px",
                fontWeight: 800,
              }}
            >
              Good things begin
              <br />
              with a <span style={{ color: green }}>conversation.</span>
            </h1>

            <p
              style={{
                color: "rgba(255,255,255,.75)",
                fontSize: "17px",
                lineHeight: 1.8,
                maxWidth: "590px",
                margin: 0,
              }}
            >
              Have a business idea, partnership opportunity or simply want
              to know more about Clan Urban? We would love to hear from you.
            </p>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section style={{ padding: "95px 0" }}>
          <div
            style={{
              ...container,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: "65px",
              alignItems: "start",
            }}
          >
            {/* LEFT */}
            <div>
              <div
                style={{
                  color: darkGreen,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "16px",
                }}
              >
                GET IN TOUCH
              </div>

              <h2
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: 1.15,
                  letterSpacing: "-1.8px",
                  margin: "0 0 20px",
                }}
              >
                Let's build
                <br />
                something meaningful.
              </h2>

              <p
                style={{
                  color: muted,
                  lineHeight: 1.9,
                  fontSize: "15px",
                  maxWidth: "450px",
                  marginBottom: "40px",
                }}
              >
                Whether you are interested in our business concepts,
                exploring a collaboration or looking for career
                opportunities, our team is open to meaningful conversations.
              </p>

              {[
                {
                  Icon: Mail,
                  title: "Email",
                  detail: "Add your official business email",
                },
                {
                  Icon: Phone,
                  title: "Phone",
                  detail: "Add your official contact number",
                },
                {
                  Icon: MapPin,
                  title: "Location",
                  detail: "India",
                },
              ].map(({ Icon, title, detail }) => (
                <div
                  key={title}
                  style={{
                    display: "flex",
                    gap: "18px",
                    alignItems: "center",
                    marginBottom: "25px",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "12px",
                      background: "#eff9e9",
                      color: darkGreen,
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 800,
                        marginBottom: "5px",
                      }}
                    >
                      {title}
                    </div>
                    <div style={{ color: muted, fontSize: "14px" }}>
                      {detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT - FORM */}
            <div
              style={{
                background: "#f7faf6",
                border: "1px solid #e8eee7",
                borderRadius: "18px",
                padding: "clamp(24px, 4vw, 40px)",
              }}
            >
              <h3
                style={{
                  fontSize: "26px",
                  margin: "0 0 10px",
                  letterSpacing: "-.8px",
                }}
              >
                Send us an enquiry
              </h3>

              <p
                style={{
                  color: muted,
                  fontSize: "14px",
                  lineHeight: 1.7,
                  margin: "0 0 30px",
                }}
              >
                Tell us a little about what you are looking for.
              </p>

              <form action="/contact" method="get">
                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Phone Number</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Enquiry Type</label>
                  <select
                    name="subject"
                    required
                    defaultValue=""
                    style={inputStyle}
                  >
                    <option value="" disabled>
                      Select enquiry type
                    </option>
                    <option value="Business Enquiry">Business Enquiry</option>
                    <option value="Partnership">Partnership Opportunity</option>
                    <option value="Clan Fresh">Clan Fresh</option>
                    <option value="Tanggy">Tanggy</option>
                    <option value="Career">Career Opportunity</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: "25px" }}>
                  <label style={labelStyle}>Your Message</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your enquiry..."
                    rows={5}
                    required
                    style={{
                      ...inputStyle,
                      resize: "vertical",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "17px 22px",
                    border: "none",
                    borderRadius: "8px",
                    background: darkGreen,
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: 800,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "12px",
                    cursor: "pointer",
                  }}
                >
                  Submit Enquiry <Send size={17} />
                </button>

                <p
                  style={{
                    fontSize: "11px",
                    color: muted,
                    lineHeight: 1.6,
                    margin: "15px 0 0",
                    textAlign: "center",
                  }}
                >
                  Form backend integration is required to receive and
                  process submissions.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* ENQUIRY TYPES */}
        <section style={{ background: "#f5f8f3", padding: "85px 0" }}>
          <div style={container}>
            <div style={{ textAlign: "center", marginBottom: "45px" }}>
              <div
                style={{
                  color: darkGreen,
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  marginBottom: "14px",
                }}
              >
                HOW CAN WE CONNECT?
              </div>

              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 43px)",
                  letterSpacing: "-1.5px",
                  margin: 0,
                }}
              >
                Let's start with the right conversation.
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "20px",
              }}
            >
              {[
                {
                  Icon: BriefcaseBusiness,
                  title: "Business Enquiries",
                  text: "Explore our business concepts, products and opportunities.",
                },
                {
                  Icon: Handshake,
                  title: "Partnerships",
                  text: "Let's explore collaborations and long-term partnerships.",
                },
                {
                  Icon: MessageCircle,
                  title: "General Enquiries",
                  text: "Have a question? We are open to hearing from you.",
                },
              ].map(({ Icon, title, text }) => (
                <div
                  key={title}
                  style={{
                    background: "#fff",
                    border: "1px solid #e7eee4",
                    borderRadius: "14px",
                    padding: "30px",
                  }}
                >
                  <div style={{ color: darkGreen, marginBottom: "22px" }}>
                    <Icon size={30} />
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
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          style={{
            background: darkGreen,
            padding: "75px 0",
            color: "#fff",
          }}
        >
          <div
            style={{
              ...container,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "25px",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "clamp(30px, 4vw, 44px)",
                  margin: "0 0 12px",
                  letterSpacing: "-1.5px",
                }}
              >
                Have an idea worth exploring?
              </h2>

              <p style={{ color: "rgba(255,255,255,.7)", margin: 0 }}>
                Let's turn a good conversation into a great opportunity.
              </p>
            </div>

            <a
              href="/businesses"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 23px",
                background: green,
                color: dark,
                textDecoration: "none",
                borderRadius: "7px",
                fontWeight: 800,
                fontSize: "14px",
              }}
            >
              Explore Our Businesses <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
