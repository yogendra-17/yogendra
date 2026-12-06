import { Layout } from "@/components/Layout";
import { profile } from "@/data/profile";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <Layout>
      <section className="flex flex-col items-center justify-center min-h-[70vh] py-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* Photo */}
          <div className="mb-8">
            <img
              src={profile.photo}
              alt={profile.name}
              className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-border shadow-lg"
            />
          </div>

          {/* Name */}
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            {profile.name}
          </h1>

          {/* Bio */}
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
            {profile.bio}
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
            At Silence Labs, I helped build AP3 so agents at different organizations could work together
            without sharing private data. I also worked on threshold signing infrastructure and built
            a payment demo that goes from private negotiation to human approval and testnet settlement.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
            Outside that work, I built shared agent memory at Werkly, contributed Apache Arrow support
            through Google Summer of Code, and built a Bitcoin portfolio tracker through Summer of Bitcoin.
            I studied Electronics and Instrumentation at BITS Pilani, Goa.
          </p>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="text-primary hover:underline"
            >
              Email
            </a>
            <span className="text-muted-foreground">/</span>
            <Link
              to="/experience"
              className="text-primary hover:underline"
            >
              Work Experience
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link
              to="/projects"
              className="text-primary hover:underline"
            >
              Projects
            </Link>
            <span className="text-muted-foreground">/</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub
            </a>
            <span className="text-muted-foreground">/</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              LinkedIn
            </a>
            <span className="text-muted-foreground">/</span>
            <a
              href={profile.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Twitter
            </a>
          </div>

          <section aria-labelledby="resume-heading" className="mt-10 border-t border-border pt-6">
            <h2 id="resume-heading" className="font-serif text-xl text-foreground mb-3">Résumé PDFs</h2>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {profile.resumes.map((resume) => (
                <li key={resume.url}>
                  <a href={resume.url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                    {resume.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
