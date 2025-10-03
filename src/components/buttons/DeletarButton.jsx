// src/components/buttons/DeletarButton.js
import { useNavigate } from "react-router-dom";

function DeletarButton({ id, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmacao = window.confirm("Tem certeza que deseja deletar este usuário? Esta ação não pode ser desfeita.");
    
    if (!confirmacao) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/usuarios/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Usuário deletado com sucesso!");
        if (onDelete) {
          onDelete(id); // Chama a função de callback do pai
        }
      } else {
        alert("Erro ao deletar usuário.");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Falha na conexão com o servidor.");
    }
  };

  return (
    <button onClick={handleDelete} style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>
      Deletar
    </button>
  );
}

export default DeletarButton;