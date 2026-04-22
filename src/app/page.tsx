"use client";

import { useState, Fragment } from "react";

const REGISTER_URL =
  "https://francais.cci-paris-idf.fr/inscription-candidat/centre-1060/produit-2";

const content = {
  en: {
    langBtn: "FR",
    nav: { about: "About TEF", exams: "Exams & Fees", process: "How It Works", contact: "Contact" },
    form: {
      name: "Full Name", email: "Email Address", phone: "Phone Number (optional)",
      message: "Message", submit: "Send Message", sending: "Sending…", sent: "Message sent!",
      namePh: "John Smith", emailPh: "john@example.com", phonePh: "+1 416 000 0000",
      messagePh: "I'd like to know more about the TEF Canada exam registration…",
    },
    hero: {
      badge: "Approved Examination Centre",
      title: "TEF Canada",
      titleAccent: "at Wales College",
      desc: "Officially approved TEF Canada examination centre in Scarborough, Ontario. Register online and take your first step toward Canadian immigration or citizenship.",
      cta: "Register Now",
      ctaSub: "Redirects to official TEF Canada portal",
    },
    stats: [
      { num: "4", label: "Exam components" },
      { num: "2 yrs", label: "Results validity" },
      { num: "~3 wks", label: "Results turnaround" },
      { num: "IRCC", label: "Recognized by" },
    ],
    about: {
      badge: "What is TEF Canada?",
      title: "The official French proficiency test for Canadian immigration",
      desc1: "The Test d'Évaluation de Français (TEF Canada) is a standardized French language proficiency test recognized by Immigration, Refugees and Citizenship Canada (IRCC). It is required for Express Entry, Provincial Nominee Programs, and Canadian citizenship applications.",
      desc2: "TEF Canada evaluates your skills across four components. Each is scored independently and you may register for only the components required for your application.",
      points: [
        "Recognized by IRCC for immigration & citizenship",
        "Valid for 2 years from the date of the exam",
        "Results available within approximately 3 weeks",
        "Administered at Wales College, Scarborough, Ontario",
      ],
    },
    exams: {
      badge: "Exams & Fees",
      title: "Choose the components you need",
      note: "Full package (all 4 components): 485 CAD incl. taxes",
      components: [
        { code: "EO", name: "Oral Expression", price: 125, icon: "/img/exams/speaking.jpg", desc: "Speak with an examiner on everyday topics. Assessed on fluency, vocabulary, and grammar." },
        { code: "CE", name: "Written Comprehension", price: 120, icon: "/img/exams/reading.jpg", desc: "Read and answer questions on written texts. Tests reading comprehension and vocabulary." },
        { code: "CO", name: "Oral Comprehension", price: 120, icon: "/img/exams/listening.jpg", desc: "Listen to audio recordings and answer questions. Tests listening comprehension." },
        { code: "EE", name: "Written Expression", price: 120, icon: "/img/exams/writing.webp", desc: "Write texts on given topics. Assessed on structure, vocabulary, and grammar." },
      ],
    },
    process: {
      badge: "How It Works",
      title: "From registration to results in 4 steps",
      steps: [
        { num: "01", title: "Pre-register Online", desc: "Click Register below to access the official TEF Canada portal. Wales College (Scarborough) is pre-selected." },
        { num: "02", title: "Choose Your Date", desc: "Select your preferred exam session and the components you need. Complete your pre-registration." },
        { num: "03", title: "Complete Payment", desc: "Our team will send you a payment request. Pay via Interac e-Transfer to confirm your registration." },
        { num: "04", title: "Receive Convocation", desc: "Once payment is confirmed, you receive your official exam convocation. Present it on exam day." },
      ],
    },
    rules: {
      badge: "Important Policies",
      title: "Please read before registering",
      items: [
        { icon: "uil uil-ban", title: "No Refunds", desc: "Once an Interac payment is received, no refund is possible under any circumstances." },
        { icon: "uil uil-calendar-alt", title: "Date Change", desc: "If you cancel, you may choose another exam date within 6 months of the original date." },
        { icon: "uil uil-card-atm", title: "Valid ID Required", desc: "You must present a valid government-issued photo ID on exam day. No exceptions." },
        { icon: "uil uil-file-alt", title: "Convocation Required", desc: "You will not be admitted without your official convocation letter." },
        { icon: "uil uil-clock-three", title: "Arrive Early", desc: "Please arrive at least 15 minutes before your scheduled exam time." },
        { icon: "uil uil-info-circle", title: "Pre-registration ≠ Confirmation", desc: "Your registration is only confirmed after payment is received." },
      ],
    },
    cta: {
      title: "Ready to register?",
      desc: "Wales College (Scarborough) is already selected on the official portal.",
      btn: "Register on Official Portal",
    },
    contact: {
      badge: "Contact Us",
      title: "Wales College — TEF Canada Centre",
      items: [
        { icon: "uil uil-map-marker", label: "56 Redlea Ave, Scarborough, ON M1V 4S3" },
        { icon: "uil uil-phone", label: "+1 437-297-6600" },
        { icon: "uil uil-envelope", label: "tef@walescollege.ca" },
        { icon: "uil uil-clock", label: "Mon–Sun: 9:00 AM – 5:00 PM" },
      ],
    },
    footer: "© 2026 Wales College · Approved TEF Canada Examination Centre · Scarborough, Ontario",
  },
  fr: {
    langBtn: "EN",
    nav: { about: "À propos du TEF", exams: "Épreuves & Tarifs", process: "Comment ça marche", contact: "Contact" },
    form: {
      name: "Nom complet", email: "Adresse e-mail", phone: "Téléphone (facultatif)",
      message: "Message", submit: "Envoyer", sending: "Envoi…", sent: "Message envoyé !",
      namePh: "Jean Dupont", emailPh: "jean@exemple.com", phonePh: "+1 416 000 0000",
      messagePh: "Je souhaite en savoir plus sur l'inscription à l'examen TEF Canada…",
    },
    hero: {
      badge: "Centre d'examen agréé",
      title: "TEF Canada",
      titleAccent: "au Wales College",
      desc: "Centre d'examen TEF Canada officiellement agréé à Scarborough, Ontario. Inscrivez-vous en ligne et faites le premier pas vers l'immigration ou la citoyenneté canadienne.",
      cta: "S'inscrire maintenant",
      ctaSub: "Redirige vers le portail officiel TEF Canada",
    },
    stats: [
      { num: "4", label: "Épreuves disponibles" },
      { num: "2 ans", label: "Validité des résultats" },
      { num: "~3 sem.", label: "Délai des résultats" },
      { num: "IRCC", label: "Reconnu par" },
    ],
    about: {
      badge: "Qu'est-ce que le TEF Canada ?",
      title: "Le test officiel de compétence en français pour l'immigration canadienne",
      desc1: "Le Test d'Évaluation de Français (TEF Canada) est un test standardisé reconnu par Immigration, Réfugiés et Citoyenneté Canada (IRCC). Il est requis pour Entrée express, les programmes des candidats des provinces et les demandes de citoyenneté canadienne.",
      desc2: "Le TEF Canada évalue vos compétences dans quatre épreuves. Chacune est notée indépendamment et vous pouvez vous inscrire uniquement aux épreuves requises pour votre dossier.",
      points: [
        "Reconnu par l'IRCC pour l'immigration et la citoyenneté",
        "Valide 2 ans à compter de la date de l'examen",
        "Résultats disponibles en environ 3 semaines",
        "Administré à Wales College, Scarborough, Ontario",
      ],
    },
    exams: {
      badge: "Épreuves & Tarifs",
      title: "Choisissez les épreuves dont vous avez besoin",
      note: "Forfait complet (4 épreuves) : 485 CAD taxes incluses",
      components: [
        { code: "EO", name: "Expression Orale", price: 125, icon: "/img/exams/speaking.jpg", desc: "Échange oral avec un examinateur sur des sujets du quotidien. Évalué sur la fluidité, le vocabulaire et la grammaire." },
        { code: "CE", name: "Compréhension Écrite", price: 120, icon: "/img/exams/reading.jpg", desc: "Lecture et réponses à des questions sur des textes écrits. Teste la compréhension et le vocabulaire." },
        { code: "CO", name: "Compréhension Orale", price: 120, icon: "/img/exams/listening.jpg", desc: "Écoute d'enregistrements audio et réponses à des questions. Teste la compréhension orale." },
        { code: "EE", name: "Expression Écrite", price: 120, icon: "/img/exams/writing.webp", desc: "Rédaction de textes sur des sujets donnés. Évalué sur la structure, le vocabulaire et la grammaire." },
      ],
    },
    process: {
      badge: "Comment ça marche",
      title: "De l'inscription aux résultats en 4 étapes",
      steps: [
        { num: "01", title: "Pré-inscription en ligne", desc: "Cliquez sur S'inscrire ci-dessous pour accéder au portail officiel. Wales College (Scarborough) est présélectionné." },
        { num: "02", title: "Choisissez votre date", desc: "Sélectionnez la date de session souhaitée et les épreuves dont vous avez besoin." },
        { num: "03", title: "Effectuez le paiement", desc: "Notre équipe vous enverra une demande de paiement. Payez par virement Interac pour confirmer votre inscription." },
        { num: "04", title: "Recevez votre convocation", desc: "Une fois le paiement confirmé, vous recevrez votre convocation officielle. Présentez-la le jour de l'examen." },
      ],
    },
    rules: {
      badge: "Politiques importantes",
      title: "Veuillez lire avant de vous inscrire",
      items: [
        { icon: "uil uil-ban", title: "Aucun remboursement", desc: "Une fois le paiement Interac reçu, aucun remboursement n'est possible en aucune circonstance." },
        { icon: "uil uil-calendar-alt", title: "Changement de date", desc: "En cas d'annulation, vous pouvez choisir une autre date dans les 6 mois suivant la date initiale." },
        { icon: "uil uil-card-atm", title: "Pièce d'identité obligatoire", desc: "Vous devez présenter une pièce d'identité officielle avec photo le jour de l'examen." },
        { icon: "uil uil-file-alt", title: "Convocation obligatoire", desc: "Vous ne serez pas admis sans votre convocation officielle." },
        { icon: "uil uil-clock-three", title: "Arrivez tôt", desc: "Veuillez arriver au moins 15 minutes avant l'heure prévue de votre examen." },
        { icon: "uil uil-info-circle", title: "Pré-inscription ≠ Confirmation", desc: "Votre inscription n'est confirmée qu'après réception du paiement." },
      ],
    },
    cta: {
      title: "Prêt à vous inscrire ?",
      desc: "Wales College (Scarborough) est déjà sélectionné sur le portail officiel.",
      btn: "S'inscrire sur le portail officiel",
    },
    contact: {
      badge: "Nous contacter",
      title: "Wales College — Centre TEF Canada",
      items: [
        { icon: "uil uil-map-marker", label: "56 Redlea Ave, Scarborough, ON M1V 4S3" },
        { icon: "uil uil-phone", label: "+1 437-297-6600" },
        { icon: "uil uil-envelope", label: "tef@walescollege.ca" },
        { icon: "uil uil-clock", label: "Lun–Dim : 9h00 – 17h00" },
      ],
    },
    footer: "© 2026 Wales College · Centre d'examen TEF Canada agréé · Scarborough, Ontario",
  },
};

type Lang = "en" | "fr";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = content[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "eddafa0e-a558-4e79-8552-0b97f001614d");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await res.json();
      setFormStatus(data.success ? "sent" : "error");
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <Fragment>
      {/* navbar */}
      <nav className="bg-white border-bottom sticky-top" style={{ zIndex: 1000, padding: "10px 0" }}>
        <div className="container d-flex align-items-center justify-content-between">
          {/* brand */}
          <a className="d-flex align-items-center gap-2 text-decoration-none" href="#" style={{ flexShrink: 0 }}>
            <img src="/img/logo-wales.png" alt="Wales College" height={36} style={{ objectFit: "contain", flexShrink: 0 }} />
            <div style={{ lineHeight: 1.2, whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0b2e6b" }}>WALES COLLEGE</div>
              <div style={{ fontSize: 10, color: "#888", letterSpacing: 0.5 }}>TEF Canada Centre</div>
            </div>
          </a>

          {/* desktop links */}
          <ul className="d-none d-lg-flex list-unstyled mb-0 align-items-center gap-1">
            {Object.entries(t.nav).map(([key, label]) => (
              <li key={key}>
                <a className="nav-link px-3" style={{ fontSize: 14 }} href={`#${key}`}>{label}</a>
              </li>
            ))}
            <li className="ms-2">
              <button onClick={() => setLang(lang === "en" ? "fr" : "en")}
                className="btn btn-sm btn-outline-secondary rounded-pill px-3" style={{ fontSize: 13 }}>
                {t.langBtn}
              </button>
            </li>
            <li className="ms-1">
              <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer"
                className="btn btn-sm btn-primary rounded-pill px-4" style={{ fontSize: 13 }}>
                {t.hero.cta}
              </a>
            </li>
          </ul>

          {/* mobile hamburger */}
          <button
            className="d-lg-none border-0 bg-transparent p-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{ cursor: "pointer" }}>
            <i className="uil uil-bars" style={{ fontSize: 26, color: "#0b2e6b" }} />
          </button>
        </div>
      </nav>

      {/* mobile drawer overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
            zIndex: 2000, transition: "opacity 0.2s",
          }}
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* mobile drawer panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 280,
        background: "white", zIndex: 2100,
        transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: "-4px 0 32px rgba(0,0,0,0.12)",
        display: "flex", flexDirection: "column",
      }}>
        {/* drawer header */}
        <div className="d-flex align-items-center justify-content-between p-4 border-bottom">
          <div style={{ fontSize: 13, fontWeight: 700, color: "#0b2e6b" }}>WALES COLLEGE</div>
          <button
            className="border-0 bg-transparent p-1"
            onClick={() => setMenuOpen(false)}
            style={{ cursor: "pointer" }}>
            <i className="uil uil-times" style={{ fontSize: 24, color: "#6b7280" }} />
          </button>
        </div>

        {/* drawer links */}
        <nav className="p-4 d-flex flex-column gap-1" style={{ flex: 1 }}>
          {Object.entries(t.nav).map(([key, label]) => (
            <a
              key={key}
              href={`#${key}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: 15, fontWeight: 500, color: "#111827", padding: "12px 16px",
                borderRadius: 10, textDecoration: "none", display: "block",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#f0f5ff")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >{label}</a>
          ))}
        </nav>

        {/* drawer footer buttons */}
        <div className="p-4 d-flex flex-column gap-3 border-top">
          <button
            onClick={() => { setLang(lang === "en" ? "fr" : "en"); setMenuOpen(false); }}
            className="btn btn-outline-secondary rounded-pill w-100" style={{ fontSize: 14 }}>
            {t.langBtn}
          </button>
          <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer"
            className="btn btn-primary rounded-pill w-100" style={{ fontSize: 14 }}
            onClick={() => setMenuOpen(false)}>
            {t.hero.cta} ↗
          </a>
        </div>
      </div>

      <main>
        {/* hero */}
        <section style={{
          backgroundImage: "linear-gradient(to right, rgba(11,46,107,0.92) 40%, rgba(11,46,107,0.5) 100%), url('https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=2070&auto=format&fit=crop')",
          backgroundSize: "cover", backgroundPosition: "top",
          padding: "80px 0",
        }}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <span className="badge mb-3 px-3 py-2" style={{ background: "rgba(255,255,255,0.15)", color: "white", fontSize: 12, letterSpacing: 1 }}>
                  {t.hero.badge}
                </span>
                <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: 8 }}>
                  {t.hero.title}
                </h1>
                <h2 style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)", fontWeight: 300, color: "rgba(255,255,255,0.75)", marginBottom: 20, letterSpacing: 2 }}>
                  {t.hero.titleAccent}
                </h2>
                <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 16, lineHeight: 1.7, maxWidth: 520, marginBottom: 32 }}>
                  {t.hero.desc}
                </p>
                <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer"
                  className="btn btn-lg rounded-xl px-6"
                  style={{ background: "white", color: "#0b2e6b", fontWeight: 700, fontSize: 15 }}>
                  {t.hero.cta} ↗
                </a>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, marginTop: 10, marginBottom: 0 }}>{t.hero.ctaSub}</p>
              </div>
            </div>
          </div>
        </section>

        {/* stats bar */}
        <section style={{ background: "#0b2e6b", padding: "20px 0" }}>
          <div className="container">
            <div className="row text-center text-white gy-3">
              {t.stats.map((s, i) => (
                <div key={i} className="col-6 col-md-3">
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{s.num}</div>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* about */}
        <section id="about" style={{ padding: "64px 0", background: "white" }}>
          <div className="container">
            <div className="row gx-lg-12 gy-8 align-items-center">
              <div className="col-lg-6">
                <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3" style={{ fontSize: 12 }}>{t.about.badge}</span>
                <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, marginBottom: 16, lineHeight: 1.3 }}>{t.about.title}</h2>
                <p style={{ color: "#555", lineHeight: 1.8, marginBottom: 12 }}>{t.about.desc1}</p>
                <p style={{ color: "#555", lineHeight: 1.8, marginBottom: 20 }}>{t.about.desc2}</p>
                <ul className="list-unstyled mb-0">
                  {t.about.points.map((p, i) => (
                    <li key={i} className="d-flex align-items-start mb-2">
                      <span style={{ color: "#2563eb", marginRight: 10, marginTop: 2, flexShrink: 0 }}>✓</span>
                      <span style={{ fontSize: 14, color: "#444" }}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-6">
                <div className="rounded-xl overflow-hidden shadow-lg" style={{ background: "linear-gradient(135deg, #0b2e6b, #1e40af)", padding: "2.5rem" }}>
                  <div className="text-center mb-5">
                    <img src="/img/logo-wales.png" alt="Wales College" height={64} style={{ objectFit: "contain" }} />
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 8, letterSpacing: 1 }}>APPROVED TEF CANADA CENTRE</div>
                  </div>
                  <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: "1.5rem" }} />
                  <div className="text-white" style={{ fontSize: 14, lineHeight: 2 }}>
                    {t.contact.items.map((item, i) => (
                      <div key={i} className="d-flex align-items-center gap-3 mb-3" style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "10px 14px" }}>
                        <i className={item.icon} style={{ fontSize: 18, opacity: 0.95 }} />
                        <span style={{ fontSize: 13, opacity: 0.9 }}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* exams */}
        <section id="exams" style={{ padding: "64px 0", background: "#f8faff" }}>
          <div className="container">
            <div className="text-center mb-10">
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3" style={{ fontSize: 12 }}>{t.exams.badge}</span>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>{t.exams.title}</h2>
            </div>
            <div className="row gx-4 gy-4">
              {t.exams.components.map((comp, i) => (
                <div key={i} className="col-sm-6 col-lg-3">
                  <div
                    className="h-100 overflow-hidden"
                    style={{
                      borderRadius: 16,
                      background: "white",
                      boxShadow: "0 4px 24px rgba(11,46,107,0.08)",
                      border: "1px solid rgba(11,46,107,0.06)",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(11,46,107,0.16)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(11,46,107,0.08)";
                    }}
                  >
                    {/* image with gradient overlay */}
                    <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
                      <img
                        src={comp.icon}
                        alt={comp.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                      <div style={{
                        position: "absolute", inset: 0,
                        background: "linear-gradient(to bottom, rgba(11,46,107,0.18) 0%, rgba(11,46,107,0.55) 100%)"
                      }} />
                      <div style={{
                        position: "absolute", bottom: 14, left: 16, right: 16,
                        display: "flex", alignItems: "flex-end", justifyContent: "space-between"
                      }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, letterSpacing: 1.2,
                          color: "rgba(255,255,255,0.85)",
                          background: "rgba(255,255,255,0.18)",
                          backdropFilter: "blur(6px)",
                          padding: "3px 9px", borderRadius: 20,
                        }}>{comp.code}</span>
                        <span style={{
                          fontSize: 17, fontWeight: 800, color: "white",
                          textShadow: "0 1px 4px rgba(0,0,0,0.3)"
                        }}>
                          {comp.price} <span style={{ fontSize: 11, fontWeight: 400, opacity: 0.8 }}>CAD</span>
                        </span>
                      </div>
                    </div>

                    {/* content */}
                    <div style={{ padding: "20px 20px 22px" }}>
                      <div style={{ width: 28, height: 3, background: "#2563eb", borderRadius: 2, marginBottom: 12 }} />
                      <h5 style={{ fontSize: 16, fontWeight: 700, color: "#0b2e6b", marginBottom: 8, lineHeight: 1.3 }}>{comp.name}</h5>
                      <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7, marginBottom: 0 }}>{comp.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-6 mb-0" style={{ fontSize: 13, color: "#888" }}>{t.exams.note}</p>
          </div>
        </section>

        {/* process */}
        <section id="process" style={{ padding: "80px 0", background: "white" }}>
          <div className="container">
            <div className="text-center mb-5">
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3" style={{ fontSize: 12 }}>{t.process.badge}</span>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>{t.process.title}</h2>
            </div>

            <div className="row gx-0 gy-0 mt-5 align-items-stretch">
              {t.process.steps.map((step, i) => (
                <div key={i} className="col-sm-6 col-lg-3 text-center d-flex flex-column" style={{ position: "relative" }}>
                  {/* connector line to next step */}
                  {i < 3 && (
                    <div className="d-none d-lg-block" style={{
                      position: "absolute", top: 28, left: "50%", width: "100%",
                      height: 2, background: "linear-gradient(to right, #2563eb, #93c5fd)", zIndex: 0,
                    }} />
                  )}
                  {/* circle badge */}
                  <div style={{
                    width: 56, height: 56, borderRadius: "50%", margin: "0 auto 20px",
                    background: "linear-gradient(135deg, #0b2e6b, #2563eb)",
                    boxShadow: "0 6px 20px rgba(37,99,235,0.35)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontSize: 16, fontWeight: 800, letterSpacing: 0.5,
                    position: "relative", zIndex: 1,
                  }}>{step.num}</div>

                  <div style={{
                    background: "#f8faff", borderRadius: 14, padding: "20px 20px 22px",
                    border: "1px solid rgba(37,99,235,0.1)",
                    margin: "0 8px", flex: 1,
                  }}>
                    <h5 style={{ fontSize: 15, fontWeight: 700, color: "#0b2e6b", marginBottom: 8 }}>{step.title}</h5>
                    <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7, marginBottom: 0 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* rules */}
        <section style={{ padding: "80px 0", background: "#f8faff" }}>
          <div className="container">
            <div className="text-center mb-5">
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3" style={{ fontSize: 12 }}>{t.rules.badge}</span>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>{t.rules.title}</h2>
            </div>
            <div className="row gx-4 gy-4 mt-2">
              {t.rules.items.map((item, i) => (
                <div key={i} className="col-md-6 col-lg-4">
                  <div className="h-100 d-flex align-items-start gap-4" style={{
                    background: "white",
                    borderRadius: 14,
                    padding: "22px 24px",
                    border: "1px solid rgba(11,46,107,0.07)",
                    boxShadow: "0 2px 16px rgba(11,46,107,0.05)",
                  }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                      background: "linear-gradient(135deg, #0b2e6b, #1e40af)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <i className={item.icon} style={{ fontSize: 20, color: "white" }} />
                    </div>
                    <div>
                      <h6 style={{ fontSize: 14, fontWeight: 700, color: "#0b2e6b", marginBottom: 5 }}>{item.title}</h6>
                      <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.65, marginBottom: 0 }}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* cta */}
        <section style={{
          backgroundImage: "linear-gradient(rgba(11,46,107,0.82), rgba(11,46,107,0.82)), url('https://images.unsplash.com/photo-1620650764255-6797e68c7904?q=80&w=1738&auto=format&fit=crop')",
          backgroundSize: "cover", backgroundPosition: "center",
          padding: "64px 0",
        }}>
          <div className="container text-center text-white">
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, marginBottom: 12, color: "white" }}>{t.cta.title}</h2>
            <p style={{ opacity: 0.8, marginBottom: 28, fontSize: 15 }}>{t.cta.desc}</p>
            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer"
              className="btn btn-lg rounded-xl px-8"
              style={{ background: "white", color: "#0b2e6b", fontWeight: 700, fontSize: 15 }}>
              {t.cta.btn} ↗
            </a>
          </div>
        </section>

        {/* contact */}
        <section id="contact" style={{ padding: "80px 0", background: "white" }}>
          <div className="container">
            <div className="text-center mb-5">
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3" style={{ fontSize: 12 }}>{t.contact.badge}</span>
              <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>{t.contact.title}</h2>
            </div>

            <div className="row gx-5 gy-5 mt-2 align-items-stretch">
              {/* left — info */}
              <div className="col-lg-4">
                <div style={{
                  background: "linear-gradient(135deg, #0b2e6b, #1e40af)",
                  borderRadius: 18, padding: "40px 36px", height: "100%",
                }}>
                  <h4 style={{ color: "white", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{t.contact.title}</h4>
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginBottom: 32, lineHeight: 1.7 }}>
                    {lang === "fr"
                      ? "Contactez-nous pour toute question concernant l'inscription, les dates d'examen ou les tarifs."
                      : "Contact us for any questions about registration, exam dates or fees."}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {t.contact.items.map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{
                          width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                          background: "rgba(255,255,255,0.12)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <i className={item.icon} style={{ fontSize: 18, color: "white" }} />
                        </div>
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* right — form */}
              <div className="col-lg-8">
                <div style={{
                  background: "#f8faff", borderRadius: 18, padding: "40px 36px", height: "100%",
                  border: "1px solid rgba(11,46,107,0.07)",
                }}>
                  {formStatus === "sent" ? (
                    <div className="text-center" style={{ paddingTop: 60 }}>
                      <div style={{ fontSize: 52, marginBottom: 16 }}>
                        <i className="uil uil-check-circle" style={{ color: "#2563eb" }} />
                      </div>
                      <h5 style={{ fontWeight: 700, color: "#0b2e6b", marginBottom: 8 }}>{t.form.sent}</h5>
                      <p style={{ color: "#6b7280", fontSize: 14 }}>
                        {lang === "fr" ? "Nous vous répondrons dans les plus brefs délais." : "We'll get back to you as soon as possible."}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="row gx-3 gy-3">
                        <div className="col-sm-6">
                          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block", letterSpacing: 0.3 }}>{t.form.name}</label>
                          <input
                            required type="text" name="name" placeholder={t.form.namePh}
                            value={formState.name}
                            onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                            style={{
                              width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14,
                              border: "1px solid #dde3f0", background: "white", outline: "none", color: "#111827",
                            }}
                          />
                        </div>
                        <div className="col-sm-6">
                          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block", letterSpacing: 0.3 }}>{t.form.email}</label>
                          <input
                            required type="email" name="email" placeholder={t.form.emailPh}
                            value={formState.email}
                            onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                            style={{
                              width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14,
                              border: "1px solid #dde3f0", background: "white", outline: "none", color: "#111827",
                            }}
                          />
                        </div>
                        <div className="col-12">
                          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block", letterSpacing: 0.3 }}>{t.form.phone}</label>
                          <input
                            type="tel" name="phone" placeholder={t.form.phonePh}
                            value={formState.phone}
                            onChange={e => setFormState(s => ({ ...s, phone: e.target.value }))}
                            style={{
                              width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14,
                              border: "1px solid #dde3f0", background: "white", outline: "none", color: "#111827",
                            }}
                          />
                        </div>
                        <div className="col-12">
                          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block", letterSpacing: 0.3 }}>{t.form.message}</label>
                          <textarea
                            required rows={5} name="message" placeholder={t.form.messagePh}
                            value={formState.message}
                            onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                            style={{
                              width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 14,
                              border: "1px solid #dde3f0", background: "white", outline: "none",
                              color: "#111827", resize: "vertical",
                            }}
                          />
                        </div>
                        {formStatus === "error" && (
                          <div className="col-12">
                            <p style={{ fontSize: 13, color: "#ef4444", marginBottom: 0 }}>
                              {lang === "fr" ? "Une erreur s'est produite. Veuillez réessayer." : "Something went wrong. Please try again."}
                            </p>
                          </div>
                        )}
                        <div className="col-12">
                          <button type="submit" disabled={formStatus === "sending"}
                            style={{
                              width: "100%", padding: "13px", borderRadius: 12, border: "none",
                              background: "linear-gradient(135deg, #0b2e6b, #2563eb)",
                              color: "white", fontWeight: 700, fontSize: 15, cursor: "pointer",
                              opacity: formStatus === "sending" ? 0.7 : 1, transition: "opacity 0.2s",
                            }}>
                            {formStatus === "sending" ? t.form.sending : t.form.submit}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* footer */}
      <footer style={{ background: "#0a2560" }}>
        {/* main footer */}
        <div className="container" style={{ padding: "64px 0 48px" }}>
          <div className="row gx-5 gy-5">

            {/* col 1 — brand */}
            <div className="col-lg-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                <img src="/img/logo-wales.png" alt="Wales College" height={42} style={{ objectFit: "contain" }} />
                <div style={{ lineHeight: 1.2 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>WALES COLLEGE</div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 0.5 }}>TEF Canada Centre</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, maxWidth: 280, marginBottom: 24 }}>
                {lang === "en"
                  ? "Officially approved TEF Canada examination centre in Scarborough, Ontario. Recognized by IRCC for immigration and citizenship applications."
                  : "Centre d'examen TEF Canada officiellement agréé à Scarborough, Ontario. Reconnu par l'IRCC pour l'immigration et la citoyenneté."}
              </p>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 14px",
              }}>
                <i className="uil uil-award" style={{ color: "rgba(255,255,255,0.7)", fontSize: 16 }} />
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", letterSpacing: 0.5 }}>
                  {lang === "en" ? "IRCC APPROVED CENTRE" : "CENTRE AGRÉÉ IRCC"}
                </span>
              </div>
            </div>

            {/* col 2 — quick links */}
            <div className="col-sm-6 col-lg-3 offset-lg-1">
              <h6 style={{ color: "white", fontWeight: 700, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", marginBottom: 20 }}>
                {lang === "en" ? "Quick Links" : "Navigation"}
              </h6>
              <ul className="list-unstyled mb-0" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {Object.entries(t.nav).map(([key, label]) => (
                  <li key={key}>
                    <a href={`#${key}`} style={{
                      fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none",
                      display: "flex", alignItems: "center", gap: 8, transition: "color 0.2s",
                    }}
                      onMouseEnter={e => (e.currentTarget.style.color = "white")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}>
                      <i className="uil uil-angle-right" style={{ fontSize: 16, opacity: 0.5 }} />
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" style={{
                    fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none",
                    display: "flex", alignItems: "center", gap: 8, transition: "color 0.2s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = "white")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}>
                    <i className="uil uil-angle-right" style={{ fontSize: 16, opacity: 0.5 }} />
                    {lang === "en" ? "Register Now" : "S'inscrire"}
                  </a>
                </li>
              </ul>
            </div>

            {/* col 3 — contact */}
            <div className="col-sm-6 col-lg-4">
              <h6 style={{ color: "white", fontWeight: 700, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", marginBottom: 20 }}>
                {lang === "en" ? "Contact" : "Contact"}
              </h6>
              <ul className="list-unstyled mb-0" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {t.contact.items.map((item, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <i className={item.icon} style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-between" style={{ padding: "20px 0", gap: 8 }}>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 0 }}>{t.footer}</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", marginBottom: 0 }}>
              {lang === "en" ? "EN / FR" : "FR / EN"}
            </p>
          </div>
        </div>
      </footer>
    </Fragment>
  );
}
