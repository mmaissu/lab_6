import { Link, Outlet } from 'react-router-dom';
//Latout это основная оболочка
//он содержит навигацию которая видна на страницах
//и оутлет для рендеринга дочерних маршрутов

function Layout() {
    return (
        <div className='app-container'>

            <nav style= {{ padding: '1rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '15px' }}>
                <Link to='/'>Home</Link>
                <Link to='courses'>Courses</Link>
                <Link to='/about'>About</Link>
            </nav>

            {/* основной контент страницы */}
            <main style={{ padding: '20px', minHeight: '70vh' }}>
                {/* Сюда реакт роутер будет подставлять текущую страницу */}
                <Outlet />
            </main>

            <footer style={{ padding: '1rem', borderTop: '1px solid #ccc', textAlign: 'center' }}>
                <p> Student Portsl 2026 </p>
                </footer>
        </div>
    );
}

export default Layout;
