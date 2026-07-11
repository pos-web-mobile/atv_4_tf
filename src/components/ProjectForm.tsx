import React, { useState, useEffect } from 'react';
import type { Project } from '../types';

// Interface TypeScript explícita para as props do componente (requisito da atividade)
interface ProjectFormProps {
  onAddProject: (project: Project) => void;
}

// Tipo auxiliar para os dados de sugestão simulados
interface ProjectSuggestion {
  name: string;
  description: string;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onAddProject }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [suggestion, setSuggestion] = useState<ProjectSuggestion | null>(null);
  const [loadingSuggestion, setLoadingSuggestion] = useState(true);

  // useEffect: Simula uma requisição assíncrona para carregar um projeto sugerido
  // (ex: rascunho salvo anteriormente ou template padrão do TCC)
  useEffect(() => {
    setLoadingSuggestion(true);

    const timer = setTimeout(() => {
      const suggestedProject: ProjectSuggestion = {
        name: 'Sistema de Gerenciamento de TCC',
        description: 'Plataforma web para acompanhamento de orientações, entregas e aprovações de trabalhos de conclusão de curso.',
      };
      setSuggestion(suggestedProject);
      setLoadingSuggestion(false);
    }, 1200); // Simula latência de rede de 1.2s

    return () => clearTimeout(timer); // Limpeza ao desmontar o componente
  }, []); // Array vazio = executa apenas na montagem

  const handleApplySuggestion = () => {
    if (suggestion) {
      setName(suggestion.name);
      setDescription(suggestion.description);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProject: Project = {
      id: `P${Date.now().toString(36).toUpperCase()}`,
      name,
      description,
      features: [],
    };

    onAddProject(newProject);
    setName('');
    setDescription('');
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h3 className="h5 mb-0 text-primary">
          <i className="bi bi-folder-plus me-2"></i>Criar Novo Projeto
        </h3>
        {/* Banner de sugestão carregado via useEffect */}
        {loadingSuggestion ? (
          <span className="text-muted small d-flex align-items-center gap-2">
            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            Buscando sugestão...
          </span>
        ) : suggestion && (
          <div className="d-flex align-items-center gap-2">
            <span className="badge bg-info text-dark small">
              <i className="bi bi-lightbulb-fill me-1"></i>Sugestão carregada
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline-info"
              onClick={handleApplySuggestion}
              id="apply-suggestion-btn"
              title={`Aplicar: "${suggestion.name}"`}
            >
              <i className="bi bi-magic me-1"></i>Aplicar Sugestão
            </button>
          </div>
        )}
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit} id="project-form">
          <div className="row g-3">
            <div className="col-md-4">
              <label htmlFor="projectName" className="form-label fw-bold">Nome do Projeto</label>
              <input
                type="text"
                className="form-control"
                id="projectName"
                placeholder="Ex: Sistema de Gestão"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-8">
              <label htmlFor="projectDesc" className="form-label fw-bold">Descrição</label>
              <input
                type="text"
                className="form-control"
                id="projectDesc"
                placeholder="Breve resumo sobre o objetivo do projeto..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>
            <div className="col-12 text-end mt-3">
              <button type="submit" className="btn btn-success px-4 shadow-sm" id="submit-project-btn">
                <i className="bi bi-save me-2"></i>Salvar Projeto
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;

