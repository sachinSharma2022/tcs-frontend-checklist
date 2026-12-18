import ChecklistInteractions from "./checklist-interactions";
import { sections, statuses } from "./checklist-data";
import { description, siteName, siteUrl } from "./seo";

let checkNumber = 0;
const checklist = sections.map(({ name, checks }, index) => ({
  id: `section-${index + 1}`,
  name,
  checks: checks.map((label) => ({ id: `check-${++checkNumber}`, label })),
}));
const totalChecks = checkNumber;
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: siteName,
  description,
  applicationCategory: "DeveloperApplication",
  inLanguage: "en",
  isAccessibleForFree: true,
  ...(siteUrl && { url: siteUrl }),
};

function ChecklistSection({ section }) {
  return (
    <section className="panel" id={section.id} aria-labelledby={`${section.id}-title`} data-checklist-section>
      <h2 id={`${section.id}-title`}>{section.name}</h2>
      {section.checks.map(({ id, label }) => (
        <div className="check" key={id}>
          <div className="check-name" id={`${id}-label`}>{label}</div>
          <div className="options" role="radiogroup" aria-labelledby={`${id}-label`} aria-required="true">
            {statuses.map((status) => (
              <label key={status}>
                <input type="radio" name={id} value={status} />
                {status}
              </label>
            ))}
          </div>
          <span className="validation-message" id={`${id}-error`} hidden>
            Choose a status to continue.
          </span>
        </div>
      ))}
    </section>
  );
}

export default function ChecklistPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="hero">
        <div>
          <h1>UI Developer Checklist</h1>
          <p>Review responsive layouts, accessibility, performance, and AEM UI before opening a pull request.</p>
        </div>
        <div className="progress-panel">
          <strong>Progress</strong>
          <progress id="progress" max={totalChecks} value={0} aria-label="Checklist progress" />
          <div id="metrics">0 of {totalChecks} answered · 0 done · 0 need a fix · 0 N/A</div>
        </div>
      </header>
      <div className="layout">
        <nav aria-label="Checklist sections" id="navigation">
          <strong>Sections</strong>
          {checklist.map(({ id, name, checks }, index) => (
            <a key={id} href={`#${id}`} aria-current={index === 0 ? "location" : undefined}>
              <span>{name}</span>
              <span className="section-count">0/{checks.length}</span>
            </a>
          ))}
        </nav>
        <form id="review">
          <section className="panel" aria-labelledby="project-title">
            <h2 id="project-title">Project details</h2>
            <div className="meta">
              <label>
                Developer name <span aria-hidden="true">*</span>
                <input name="developer" autoComplete="name" required />
              </label>
              <label>
                Work email <span aria-hidden="true">*</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <label>
                Project or page <span aria-hidden="true">*</span>
                <input name="project" required />
              </label>
              <label>
                Ticket or PR link
                <input name="ticket" />
              </label>
            </div>
          </section>
          <div id="checklist">
            {checklist.map((section) => <ChecklistSection key={section.id} section={section} />)}
          </div>
          <section className="panel" aria-labelledby="notes-title">
            <h2 id="notes-title">Review notes</h2>
            <div className="notes">
              <label htmlFor="notes">Notes or evidence links (optional)</label>
              <textarea id="notes" name="notes" placeholder="Example: Focus ring missing in the checkout dialog." />
              <p className="help">Add details for checks that need a fix or do not apply.</p>
            </div>
          </section>
          <section className="panel actions">
            <button type="submit" disabled>Download CSV</button>
            <p id="feedback" role="status"></p>
          </section>
        </form>
      </div>
      <ChecklistInteractions />
    </main>
  );
}
