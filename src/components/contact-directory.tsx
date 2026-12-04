import { contactGroups } from "@/content/contacts";

export function ContactDirectory({ group }: { group: keyof typeof contactGroups }) {
  const { title, contacts } = contactGroups[group];

  return (
    <section className="contact-directory" aria-labelledby={`contacts-${group}`}>
      <div className="eyebrow eyebrow--coral">Contact Us</div>
      <h2 id={`contacts-${group}`}>{title}</h2>
      <div className="contact-cards">
        {contacts.map(({ name, email, phone }) => (
          <article className="contact-card" key={email}>
            <h3>{name}</h3>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={`tel:${phone}`}>{phone}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
