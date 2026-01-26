import "../../styles/Particles.css";
// Importamos os novos ícones: Timer, Calendar, Heart, e ListCheck
import { 
    MdFitnessCenter, MdLocalDining, MdWater, MdMonitorWeight, MdMan, MdWoman,MdTimer,MdDirectionsRun, MdFavorite, MdCalendarToday, MdChecklist
} from 'react-icons/md';

// O array que contém os COMPONENTES de ícones React (AGORA MAIOR)
const iconMap = [
    <MdLocalDining />,    // Comida/Nutrição
    <MdWater />,          // Hidratação
    <MdFitnessCenter />,  // Halteres/Treino
    <MdMonitorWeight />,  // Balança/Peso
    <MdLocalDining />,    // Salada (Repetido)
    <MdDirectionsRun />,  // Novo: Corrida/Cardio
    <MdFavorite />,       // Novo: Saúde/Coração
    <MdTimer />,          // Novo: Lembretes de Refeição
    <MdCalendarToday />,  // Novo: Planejamento
    <MdChecklist />,      // Novo: Metas/Lista de Compras
    <MdMan />,            // Homem
    <MdWoman />,          // Mulher
];

const Particles = ({ count = 80 }) => {
    const particlesArray = Array.from({ length: count });

    const getRandomIcon = () => {
        const index = Math.floor(Math.random() * iconMap.length);
        return iconMap[index];
    };

    return (
        <div className="particles-container">
            {particlesArray.map((_, i) => {
                const IconComponent = getRandomIcon();

                // As propriedades de tamanho, posição e animação continuam as mesmas
                const size = Math.random() * 30 + 20; 
                const left = Math.random() * 100; 
                const delay = Math.random() * 5; 
                const duration = Math.random() * 5 + 5; 

                return (
                    <div
                        key={i}
                        className="particle"
                        style={{
                            fontSize: `${size}px`,
                            left: `${left}%`,
                            animationDelay: `${delay}s`,
                            animationDuration: `${duration}s`,
                        }}
                    >
                        {IconComponent}
                    </div>
                );
            })}
        </div>
    );
};

export default Particles;