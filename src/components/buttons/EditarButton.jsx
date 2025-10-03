// src/components/buttons/EditarButton.js
import { useNavigate } from "react-router-dom";

function EditarButton({ usuario }) {
  const navigate = useNavigate();

  const handleEditar = () => {
    // Navega para a página de cadastro/edição passando o ID como parâmetro
    navigate(`/cadastro/${usuario.id}`);
  };

  return (
    <button>
      Editar
    </button>
  );
}

export default EditarButton;