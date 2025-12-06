import React, { useState, useEffect } from "react";
import { Heart, MapPin, Calendar, Clock, Phone, Mail } from "lucide-react";

const EngagementCeremony = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const ceremonyDetails = {
    bride: "Syeda Laeba Iram",
    groom: "Ayub Khan",
    date: "December 13, 2025",
    time: "6:00 PM onwards",
    venue: "Crystal palace Banquet hall Dr. Raj Kumar road kalyangiri Mysuru",
    mapLink: "https://maps.app.goo.gl/PxdkUqcyQmvenEvx8",
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-blue-50 via-pink-50 to-purple-50"
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Great+Vibes&display=swap");

        .font-serif { font-family: "Playfair Display", serif; }
        .font-script { font-family: "Great Vibes", cursive; }
        .font-arabic { font-family: "Traditional Arabic", "Arabic Typesetting", serif; }

        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        @keyframes scroll { 0% { transform: translateY(0); } 30% { transform: translateY(15px); } 60% { transform: translateY(0); } }

        .animate-fade-in { animation: fade-in 1s ease-out; }
        .animate-slide-up { animation: slide-up 0.8s ease-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-scroll { animation: scroll 2s ease-in-out infinite; }

        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        /* ✨ Twinkling Stars */
.star {
  position: absolute;
  width: 3px;
  height: 3px;
  background: white;
  border-radius: 50%;
  opacity: 0.2;
  animation: twinkle 2s infinite ease-in-out;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.1; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.5); }
}
  /* 🌸 Falling Petals */
.petal {
  position: fixed;
  top: -10px;
  width: 20px;
  height: 20px;
  background-size: cover;
  background-image: url('/petal.png'); /* <-- Add a small petal PNG in public folder */
  opacity: 0.85;
  pointer-events: none;
  animation: fall 6s linear infinite;
}

@keyframes fall {
  0% { transform: translateY(0) rotate(0deg); }
  100% { transform: translateY(100vh) rotate(360deg); }
}
  /* Decorative Divider */
.divider {
  width: 200px;
  height: 40px;
  margin: 40px auto;
  background-image: url('/divider.png');  
  background-size: contain;
  background-repeat: no-repeat;
  opacity: 0.8;
}



      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* 🌸 Falling Petals */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="petal"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* ✨ Twinkling Stars Layer */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 1.5}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Decorative Flowers - Top Left */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            width: "150px",
            opacity: "0.7",
            zIndex: 1,
          }}
        >
          <img
            src="/flowers.png"
            alt="decorative flowers"
            style={{ width: "100%", height: "auto" }}
          />
        </div>

        {/* Decorative Flowers - Top Right */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            width: "150px",
            opacity: "0.7",
            zIndex: 1,
            transform: "scaleX(-1)",
          }}
        >
          <img
            src="/flowers.png"
            alt="decorative flowers"
            style={{ width: "100%", height: "auto" }}
          />
        </div>

        {/* Decorative Flowers - Bottom Left */}
        <div
          style={{
            position: "absolute",
            bottom: "100px",
            left: "20px",
            width: "120px",
            opacity: "0.7",
            zIndex: 1,
            transform: "scaleY(-1)",
          }}
        >
          <img
            src="/flowers.png"
            alt="decorative flowers"
            style={{ width: "100%", height: "auto" }}
          />
        </div>

        {/* Decorative Flowers - Bottom Right */}
        <div
          style={{
            position: "absolute",
            bottom: "100px",
            right: "20px",
            width: "120px",
            opacity: "0.7",
            zIndex: 1,
            transform: "scale(-1, -1)",
          }}
        >
          <img
            src="/flowers.png"
            alt="decorative flowers"
            style={{ width: "100%", height: "auto" }}
          />
        </div>

        <div
          className="absolute inset-0 opacity-10"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />

        <div className="text-center z-10 max-w-4xl animate-fade-in">
          <div className="text-center z-10 max-w-4xl animate-fade-in">
            <div
              className="mb-8 animate-float heart-image"
              style={{
                width: "150px",
                height: "150px",
                margin: "0 auto",
                overflow: "hidden",
              }}
            >
              <img
                src="/engagement-logo.png"
                alt="Logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>

          {/* *** END RING IMAGE *** */}

          <div
            className="mb-6 font-arabic"
            style={{ color: "#2563eb", fontSize: "20px" }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          <h1
            className="font-serif animate-slide-up"
            style={{
              fontSize: "clamp(32px, 8vw, 56px)",
              color: "#1f2937",
              marginBottom: "16px",
              fontWeight: "600",
            }}
          >
            Engagement Ceremony
          </h1>

          <div
            className="font-script animate-slide-up delay-100"
            style={{
              fontSize: "clamp(28px, 7vw, 48px)",
              color: "#e11d48",
              marginBottom: "8px",
              textShadow: "0 0 12px rgba(255, 130, 180, 0.6)",
            }}
          >
            {ceremonyDetails.bride}
          </div>

          <div
            className="animate-slide-up delay-200"
            style={{
              fontSize: "clamp(20px, 5vw, 28px)",
              color: "#4b5563",
              margin: "24px 0",
            }}
          >
            &
          </div>

          <div
            className="font-script animate-slide-up delay-300"
            style={{
              fontSize: "clamp(28px, 7vw, 48px)",
              color: "#2563eb",
              marginBottom: "32px",
              textShadow: "0 0 12px rgba(80, 130, 255, 0.6)",
            }}
          >
            {ceremonyDetails.groom}
          </div>

          <div
            className="flex items-center justify-center gap-2 animate-slide-up delay-400"
            style={{ fontSize: "clamp(16px, 4vw, 20px)", color: "#374151" }}
          >
            <Calendar style={{ width: "24px", height: "24px" }} />
            <span>{ceremonyDetails.date}</span>
          </div>
        </div>

        {/* <div
          className="absolute animate-bounce"
          style={{ bottom: "40px", left: "50%", transform: "translateX(-50%)" }}
        >
          <div
            style={{
              width: "24px",
              height: "40px",
              border: "2px solid #9ca3af",
              borderRadius: "20px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              className="animate-scroll"
              style={{
                width: "6px",
                height: "12px",
                background: "#9ca3af",
                borderRadius: "3px",
                marginTop: "8px",
              }}
            ></div>
          </div>
        </div> */}
      </section>

      {/* Couple Illustration */}
      <section
        id="section-couple"
        className={`py-24 px-4 transition-all duration-1000 ${
          isVisible["section-couple"]
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              padding: "48px",
              transition: "transform 0.3s",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "32px",
                alignItems: "center",
              }}
            >
              <div style={{ order: 2 }}>
                <h2
                  className="font-serif"
                  style={{
                    fontSize: "36px",
                    color: "#1f2937",
                    marginBottom: "16px",
                  }}
                >
                  Our Beautiful Journey Begins
                </h2>
                <p
                  style={{
                    color: "#4b5563",
                    fontSize: "18px",
                    lineHeight: "1.75",
                    marginBottom: "24px",
                  }}
                >
                  With the blessings of Allah and our families, we joyfully
                  invite you to witness the beginning of our journey . your
                  presence will add more joy to this blessed occasion.
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                    paddingTop: "16px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "#fce7f3",
                      padding: "8px 16px",
                      borderRadius: "9999px",
                    }}
                  >
                    <Heart
                      style={{
                        width: "16px",
                        height: "16px",
                        color: "#ec4899",
                      }}
                    />
                    <span style={{ fontSize: "14px", color: "#374151" }}>
                      Love
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "#dbeafe",
                      padding: "8px 16px",
                      borderRadius: "9999px",
                    }}
                  >
                    <Heart
                      style={{
                        width: "16px",
                        height: "16px",
                        color: "#3b82f6",
                      }}
                    />
                    <span style={{ fontSize: "14px", color: "#374151" }}>
                      Faith
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "#f3e8ff",
                      padding: "8px 16px",
                      borderRadius: "9999px",
                    }}
                  >
                    <Heart
                      style={{
                        width: "16px",
                        height: "16px",
                        color: "#a855f7",
                      }}
                    />
                    <span style={{ fontSize: "14px", color: "#374151" }}>
                      Togetherness
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ order: 1 }}>
                <img
                  src="/photo.png"
                  alt="Couple Illustration"
                  style={{
                    width: "100%",
                    borderRadius: "16px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section
        id="section-details"
        className={`py-24 px-4 transition-all duration-1000 ${
          isVisible["section-details"]
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
        style={{
          background: "linear-gradient(to right, #fce7f3, #f3e8ff, #dbeafe)",
        }}
      >
        <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
          <h2
            className="font-serif"
            style={{
              fontSize: "48px",
              textAlign: "center",
              color: "#1f2937",
              marginBottom: "64px",
            }}
          >
            Event Details
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "32px",
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s",
              }}
            >
              <Calendar
                style={{
                  width: "56px",
                  height: "56px",
                  color: "#ec4899",
                  margin: "0 auto 16px",
                }}
              />
              <h3
                className="font-serif"
                style={{
                  fontSize: "24px",
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "8px",
                  textAlign: "center",
                }}
              >
                Date
              </h3>
              <p
                style={{
                  color: "#4b5563",
                  textAlign: "center",
                  fontSize: "18px",
                }}
              >
                {ceremonyDetails.date}
              </p>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s",
              }}
            >
              <Clock
                style={{
                  width: "56px",
                  height: "56px",
                  color: "#3b82f6",
                  margin: "0 auto 16px",
                }}
              />
              <h3
                className="font-serif"
                style={{
                  fontSize: "24px",
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "8px",
                  textAlign: "center",
                }}
              >
                Time
              </h3>
              <p
                style={{
                  color: "#4b5563",
                  textAlign: "center",
                  fontSize: "18px",
                }}
              >
                {ceremonyDetails.time}
              </p>
            </div>

            <div
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s",
              }}
            >
              <MapPin
                style={{
                  width: "56px",
                  height: "56px",
                  color: "#a855f7",
                  margin: "0 auto 16px",
                }}
              />
              <h3
                className="font-serif"
                style={{
                  fontSize: "24px",
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "8px",
                  textAlign: "center",
                }}
              >
                Venue
              </h3>
              <p
                style={{
                  color: "#4b5563",
                  textAlign: "center",
                  fontSize: "18px",
                }}
              >
                {ceremonyDetails.venue}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        id="section-map"
        className={`py-24 px-4 transition-all duration-1000 ${
          isVisible["section-map"]
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
          <h2
            className="font-serif"
            style={{
              fontSize: "48px",
              textAlign: "center",
              color: "#1f2937",
              marginBottom: "48px",
            }}
          >
            Find Us Here
          </h2>

          <div
            style={{
              background: "white",
              borderRadius: "24px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              overflow: "hidden",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.0245854317246!2d76.6391!3d12.2958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDE3JzQ0LjkiTiA3NsKwMzgnMjAuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            <div
              style={{
                padding: "32px",
                background: "linear-gradient(to right, #fce7f3, #f3e8ff)",
              }}
            >
              <a
                href={ceremonyDetails.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  background: "linear-gradient(to right, #ec4899, #a855f7)",
                  color: "white",
                  padding: "16px 32px",
                  borderRadius: "9999px",
                  fontSize: "18px",
                  fontWeight: "600",
                  textDecoration: "none",
                  transition: "transform 0.3s",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                }}
              >
                <MapPin style={{ width: "24px", height: "24px" }} />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section
        id="section-rsvp"
        className={`py-24 px-4 transition-all duration-1000 ${
          isVisible["section-rsvp"]
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
        style={{
          background: "linear-gradient(to right, #dbeafe, #f3e8ff, #fce7f3)",
        }}
      >
        <div
          style={{ maxWidth: "896px", margin: "0 auto", textAlign: "center" }}
        >
          <h2
            className="font-serif"
            style={{ fontSize: "48px", color: "#1f2937", marginBottom: "32px" }}
          >
            Join Our Celebration
          </h2>
          <p style={{ fontSize: "20px", color: "#4b5563", padding: "0 16px" }}>
            Your presence would be a great honour for us. Please join us in
            celebrating this joyous occasion.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ background: "#1f2937", color: "white", padding: "48px 16px" }}
      >
        <div
          style={{ maxWidth: "1152px", margin: "0 auto", textAlign: "center" }}
        >
          <Heart
            style={{
              width: "40px",
              height: "40px",
              margin: "0 auto 16px",
              color: "#f9a8d4",
              fill: "#fbcfe8",
            }}
            className="animate-pulse"
          />
          <p style={{ fontSize: "18px", marginBottom: "8px" }}>
            {ceremonyDetails.bride} & {ceremonyDetails.groom}
          </p>
          <p style={{ fontSize: "16px", color: "#9ca3af" }}>
            {ceremonyDetails.date} • {ceremonyDetails.venue}
          </p>
          <p style={{ fontSize: "14px", color: "#6b7280", marginTop: "16px" }}>
            Looking forward to celebrating with you
          </p>
        </div>
      </footer>
    </div>
  );
};

export default EngagementCeremony;
