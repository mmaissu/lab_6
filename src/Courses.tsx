 //интерфейс для типизации данных курса
 interface Course {
    id: number;
    title: string;
 }

 //список курсов
const Courses: React.FC = () => {
    //временные данные для первой части 
    const courseList: Course[] = [
        {id: 1, title: "React Development" },
        {id: 3, title: "TypeScript Mastery" },
        {id: 1, title: "Web Design" },
    ];
 
    return (
        <div>
            <h2>Available Courses</h2>
            <ul>
                {courseList.map((course) => (
                    <li key={course.id}>{course.title}</li>
                ))}
            </ul>
        </div>
    );
};

export default Courses;

 //