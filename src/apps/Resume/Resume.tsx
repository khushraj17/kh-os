
import "./Resume.css";

function Resume() {
  return (
    <main className="resume-container">
      <header className="resume-header">
        <div>
          
          <h1>My Resume</h1>
         
        </div>

        <div className="resume-actions">
          <a
            href="/resume/Khushraj_Rane_AI_ML_Resume.pdf"
            download
            className="resume-download primary"
          >
            Download PDF ↗
          </a>

          <a
            href="/resume/Khushraj_Rane_AI_ML_Resume.docx"
            download
            className="resume-download secondary"
          >
            Download DOCX ↗
          </a>
        </div>
      </header>

      <section className="resume-preview">
        <iframe
          src="/resume/Khushraj_Rane_AI_ML_Resume.pdf#view=FitH"
          title="Khushraj Rane Resume"
        />
      </section>
    </main>
  );
}

export default Resume;
