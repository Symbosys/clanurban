
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  ArrowUpRight,
  Utensils,
  Heart,
  Clock,
  Sparkles,
  MapPin,
  ChefHat,
} from "lucide-react";

export const metadata = {
  title: "Tanggy | Clan Urban Private Limited",
  description:
    "Discover Tanggy, a food experience concept focused on bringing people closer to great food and local kitchens.",
};

const orange = "#f28b35";
const dark = "#18251d";
const cream = "#fff8ef";

const container = {
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
};

const experiences = [
  {
    icon: Utensils,
    title: "Food Experiences",
    description:
      "Exploring memorable food experiences designed around everyday cravings and customer preferences.",
  },
  {
    icon: ChefHat,
    title: "Local Kitchens",
    description:
      "A concept built around connecting customers with food options and local kitchen experiences.",
  },
  {
    icon: Clock,
    title: "Everyday Convenience",
    description:
      "Making food discovery and everyday meal choices more convenient.",
  },
  {
    icon: Heart,
    title: "Made for People",
    description:
      "Putting customer preferences and enjoyable food experiences at the centre.",
  },
];

export default function TanggyPage() {
  return (
    <>
      <Navbar />

      <main
        style={{
          background: "#fff",
          color: dark,
          fontFamily: "DM Sans, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* HERO */}
        <section
          style={{
            position: "relative",
            minHeight: "680px",
            display: "flex",
            alignItems: "center",
            color: "#fff",
            backgroundImage:
              "linear-gradient(90deg, rgba(19,29,22,.94), rgba(19,29,22,.65), rgba(0,0,0,.15)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=85&w=1800')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div style={container}>
            <div style={{ maxWidth: "780px", padding: "110px 0" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  color: orange,
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                <span
                  style={{
                    width: "25px",
                    height: "2px",
                    background: orange,
                  }}
                />
                A CLAN URBAN BRAND
              </span>

              <h1
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(65px, 10vw, 120px)",
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-5px",
                  margin: "28px 0",
                }}
              >
                TANG<span style={{ color: orange }}>GY.</span>
              </h1>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(23px, 3vw, 34px)",
                  fontWeight: 500,
                  marginBottom: "20px",
                }}
              >
                Good food. Great moments.
              </h2>

              <p
                style={{
                  maxWidth: "560px",
                  color: "rgba(255,255,255,.8)",
                  fontSize: "15px",
                  lineHeight: 1.9,
                }}
              >
                A food experience concept exploring better ways to discover
                meals, connect with local kitchens and enjoy everyday food.
              </p>

              <a
                href="#tanggy-story"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "32px",
                  padding: "16px 25px",
                  background: orange,
                  color: dark,
                  fontSize: "13px",
                  fontWeight: 800,
                  textDecoration: "none",
                }}
              >
                Discover Tanggy
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "30px",
              right: "max(24px, calc((100% - 1180px) / 2))",
              color: "rgba(255,255,255,.75)",
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            DISCOVER. TASTE. ENJOY.
          </div>
        </section>

        {/* STORY */}
        <section
          id="tanggy-story"
          style={{
            padding: "110px 0",
            background: cream,
          }}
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
            <div
              style={{
                position: "relative",
                minHeight: "470px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=85&w=1100')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  padding: "20px 25px",
                  background: orange,
                  color: dark,
                }}
              >
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                  }}
                >
                  THE TANGGY IDEA
                </span>
                <h3
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "25px",
                    marginTop: "5px",
                  }}
                >
                  Food brings us together.
                </h3>
              </div>
            </div>

            <div>
              <span
                style={{
                  color: "#b96a25",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                ABOUT TANGGY
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(38px, 5vw, 54px)",
                  lineHeight: 1.12,
                  letterSpacing: "-2px",
                  margin: "20px 0",
                }}
              >
                More than a meal.
                <br />
                <span style={{ color: "#d77b2c" }}>
                  It's an experience.
                </span>
              </h2>

              <p
                style={{
                  color: "#6c716c",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                Tanggy is a food experience concept developed around the idea
                that discovering and enjoying food should feel simple,
                convenient and enjoyable.
              </p>

              <p
                style={{
                  color: "#6c716c",
                  fontSize: "14px",
                  lineHeight: 1.9,
                  marginTop: "15px",
                }}
              >
                The concept explores connections between customers, meals
                and local kitchens, with a focus on making everyday food
                experiences more accessible and engaging.
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "28px",
                  color: dark,
                  fontWeight: 800,
                  fontSize: "13px",
                }}
              >
                <Sparkles color="#d77b2c" size={23} />
                Good food creates great moments.
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCES */}
        <section style={{ padding: "105px 0", background: "#fff" }}>
          <div style={container}>
            <div
              style={{
                textAlign: "center",
                maxWidth: "680px",
                margin: "0 auto 55px",
              }}
            >
              <span
                style={{
                  color: "#b96a25",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                }}
              >
                THE TANGGY EXPERIENCE
              </span>

              <h2
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "clamp(36px, 5vw, 55px)",
                  lineHeight: 1.15,
                  margin: "20px 0",
                }}
              >
                Bringing food closer
                <br />
                <span style={{ color: "#d77b2c" }}>to everyday life.</span>
              </h2>

              <p
                style={{
                  color: "#747a75",
                  fontSize: "14px",
                  lineHeight: 1.9,
                }}
              >
                Our concept focuses on the little things that make food
                experiences better: discovery, convenience, variety and
                customer satisfaction.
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
              {experiences.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    style={{
                      padding: "32px 25px",
                      background: cream,
                      border: "1px solid #f3e9dc",
                      minHeight: "245px",
                    }}
                  >
                    <div
                      style={{
                        width: "55px",
                        height: "55px",
                        display: "grid",
                        placeItems: "center",
                        background: "#ffead5",
                        color: "#b96a25",
                      }}
                    >
                      <Icon size={25} />
                    </div>

                    <span
                      style={{
                        display: "block",
                        marginTop: "27px",
                        color: "#b96a25",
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
                        color: "#747a75",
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

        {/* FOOD GALLERY */}
        <section
          style={{
            padding: "90px 0",
            background: dark,
            color: "#fff",
          }}
        >
          <div style={container}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "end",
                flexWrap: "wrap",
                gap: "25px",
                marginBottom: "40px",
              }}
            >
              <div>
                <span
                  style={{
                    color: orange,
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                  }}
                >
                  FOOD IS AN EXPERIENCE
                </span>

                <h2
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "clamp(35px, 5vw, 50px)",
                    marginTop: "15px",
                  }}
                >
                  Made for food lovers.
                </h2>
              </div>

              <p
                style={{
                  maxWidth: "350px",
                  color: "rgba(255,255,255,.65)",
                  fontSize: "13px",
                  lineHeight: 1.8,
                }}
              >
                Exploring the many ways food connects people, places
                and everyday moments.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "15px",
              }}
            >
              {[
                "photo-1547592180-85f173990554",
                "photo-1565299624946-b28f40a0ae38",
                "photo-1540189549336-e6e99c3679fe",
              ].map((photo, index) => (
                <div
                  key={photo}
                  style={{
                    height: "280px",
                    backgroundImage: `url(https://images.unsplash.com/${photo}?q=85&w=700)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* PARTNERSHIP CTA */}
        <section
          style={{
            padding: "90px 20px",
            background: cream,
            textAlign: "center",
          }}
        >
          <div style={{ ...container, maxWidth: "750px" }}>
            <MapPin size={34} color="#d77b2c" />

            <h2
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(36px, 5vw, 55px)",
                lineHeight: 1.15,
                margin: "22px 0",
              }}
            >
              Let's create better
              <br />
              <span style={{ color: "#d77b2c" }}>
                food experiences.
              </span>
            </h2>

            <p
              style={{
                color: "#747a75",
                fontSize: "14px",
                lineHeight: 1.9,
              }}
            >
              Interested in a partnership or exploring opportunities
              with Tanggy? Connect with Clan Urban.
            </p>

            <a
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "25px",
                padding: "16px 25px",
                background: orange,
                color: dark,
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
