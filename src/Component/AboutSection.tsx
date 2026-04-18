import type { Profile } from "./data";

type AboutSectionProps = {
  profile: Profile;
};

function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="section sobre"
      aria-labelledby="titulo-sobre"
    >
      <div className="container sobre-grid">
        <div className="sobre-texto">
          <h1 id="titulo-sobre">
            Desenvolvedor Full Stack focado em produtos web escalaveis
          </h1>
          <p id="bio" className="lead">
            {profile.bio}
          </p>
          <div className="cta-row">
            <a
              id="github-link"
              className="btn btn-primary"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              Ver GitHub
            </a>
            <a
              className="btn btn-secondary"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <figure className="avatar-card">
          <img
            id="avatar"
            src={profile.avatar}
            alt={`Foto de ${profile.name}`}
            loading="lazy"
          />
          <figcaption id="nome-perfil">{profile.name}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default AboutSection;
