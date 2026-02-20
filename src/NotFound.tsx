import { Link } from 'react-router-dom';

//обработка несуществующих компонентов (404)
const NotFound: React.FC = () => {
    return (
        <div style = {{ textAlign: 'center', marginTop: '50px' }}>
            <h1>404 - Page not found </h1>
            <p> The page doesnt exist. </p>
            // ссылка для возврата на глав страницу
            <Link to='/'> Co back to home </Link>
        </div>
    );
};

export default NotFound;