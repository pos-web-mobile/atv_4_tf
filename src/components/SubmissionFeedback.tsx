import React from 'react';

interface SubmissionFeedbackProps {
  projectName: string;
  onClose: () => void;
}

const SubmissionFeedback: React.FC<SubmissionFeedbackProps> = ({ projectName, onClose }) => {
  return (
    <div
      className="position-fixed top-0 end-0 p-3"
      style={{ zIndex: 1055 }}
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        className="toast show align-items-center text-bg-success border-0 shadow"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        id="project-submission-toast"
      >
        <div className="d-flex">
          <div className="toast-body d-flex align-items-center gap-2">
            <i className="bi bi-check-circle-fill fs-5"></i>
            <span>
              Projeto <strong>"{projectName}"</strong> criado com sucesso!
            </span>
          </div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            aria-label="Fechar"
            onClick={onClose}
            id="close-submission-feedback"
          ></button>
        </div>
      </div>
    </div>
  );
};

export default SubmissionFeedback;
