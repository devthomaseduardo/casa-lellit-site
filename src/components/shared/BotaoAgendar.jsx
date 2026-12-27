import { Link } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";

const BotaoAgendamento = () => {
    return (
        <div className="mt-4 text-center sm:text-left">
            <Link
                to={agendarPath(`Olá! Vim pelo site e gostaria de reservar meu dia de noiva na Casa L'Ellit. Quais datas estão disponíveis?`)}
               className="btn-primary w-full sm:w-auto"
            >
                Reservar meu dia de noiva
            </Link>
        </div>
    );
};

const BotaoDuvidas = () => {
    return (
        <div className="mt-4 text-center sm:text-left">
            <Link
                to={agendarPath(`Olá! Vim pelo site e tenho uma dúvida sobre os serviços. Pode me ajudar?`)}
                className="btn-primary"
            >
                Tirar uma dúvida
            </Link>
        </div>
    );
};

const BotaoPromocoes = () => {
    return (
        <div className="mt-4 text-center sm:text-left">
            <Link
                to={agendarPath(`Olá! Vim pelo site e gostaria de saber se há alguma promoção neste mês.`)}
                className="btn-primary"
            >
                Ver promoções do mês
            </Link>
        </div>
    );
};

const BotaoLellit = () => {
    return (
        <div className="mt-4 text-center sm:text-left">
            <Link
                to={agendarPath(`Olá! Vim pelo site e gostaria de saber mais sobre a Casa L'Ellit.`)}
                className="btn-primary"
            >
                Conheça a Casa L'Ellit
            </Link>
        </div>
    );
};

// Exporte os componentes corretamente
export { BotaoAgendamento, BotaoDuvidas, BotaoPromocoes, BotaoLellit };
