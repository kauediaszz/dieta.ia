import "../../styles/register.css";

const Register = () => {
  const handleSendEmail = (e) => {
    e.preventDefault(); // evita submit padrão
    // Aqui você chamaria sua API ou serviço de envio de email
    alert("Email enviado com sucesso!");
  };

  return (
    <div className="register-container">
      {/* Card */}
      <div className="register-card">
        <div className="card-body">
          <h5 className="card-title">Se registre Já</h5>
          <p className="card-text">
            Informe seu email para receber grátis sua dieta por email pela Dieta I.A.
          </p>
        </div>
      </div>

      {/* Formulário */}
      <form className="register-form">
        <label htmlFor="email" className="form-label">Digite seu email</label>
        <input
          type="email"
          id="email"
          className="form-control"
          placeholder="name@example.com"
          required
        />

        <label htmlFor="name" className="form-label">Digite como devemos te chamar</label>
        <input
          type="text"
          id="name"
          className="form-control"
          placeholder="Nome"
          required
        />

        {/* Botão estilo Figma */}
        <button
          type="button"
          className="btn-figma mt-3"
          onClick={handleSendEmail}
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
