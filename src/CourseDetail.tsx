import { useParams, useLoaderData } from 'react-router-dom';
import type { Course } from './data';

function CourseDetail() {
    const { id } = useParams();
    const { course } = useLoaderData() as { course: Course };

    return (
        <div style = {{ padding: '1rem', border: '1px solid #ddd' }}>
            <h2>{course.title}</h2>
            <p><strong>Instructor:</strong> {course.instructor} </p>
            <p>{course.description}</p>
            <hr />
            <p style={{ color: '#666' }}> Route ID parameter: {id}</p>
        </div>
    );
}

export default CourseDetail;