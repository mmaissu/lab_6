import { useRouteError, Link } from 'react-router-dom';

function CourseError() {
    const error = useRouteError();
    
    return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h2 style={{ color: 'red' }}>Course not found</h2>
            <p style={{ color: '#666', marginTop: '1rem' }}>
                The course you're looking for doesn't exist.
            </p>
            <Link 
                to="/courses" 
                style={{ 
                    display: 'inline-block', 
                    marginTop: '1rem', 
                    color: '#007bff',
                    textDecoration: 'underline'
                }}
            >
                Back to Courses
            </Link>
        </div>
    );
}

export default CourseError;
