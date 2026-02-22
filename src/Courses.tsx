import { Link, useSearchParams } from 'react-router-dom';
import { courses } from './data';

 //список курсов
const Courses: React.FC = () => {
    //временные данные для первой части 
    const [searchParams, setSearchParams] = useSearchParams();

  // Получаем текущий порядок сортировки из URL, по умолчанию 'asc' (по возрастанию)
  const sortOrder = searchParams.get("sort") || "asc";

  /**
   * Функция для переключения сортировки.
   * Меняет URL на ?sort=desc или ?sort=asc (Ch. 7, p. 115).
   */
  const toggleSort = () => {
    setSearchParams({
      sort: sortOrder === "asc" ? "desc" : "asc",
    });
  };

  // Сортируем копию массива курсов в зависимости от значения в URL
  const sortedCourses = [...courses].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.title.localeCompare(b.title);
    } else {
      return b.title.localeCompare(a.title);
    }
  });

  return (
    <div>
      <h2>Available Courses</h2>
      
      {/* Кнопка переключения сортировки */}
      <button onClick={toggleSort} style={{ marginBottom: "15px", cursor: "pointer" }}>
        Sort: {sortOrder.toUpperCase()}
      </button>

      <ul>
        {sortedCourses.map((course) => (
          <li key={course.id} style={{ marginBottom: "8px" }}>
            {/* Динамическая ссылка на детали курса с использованием шаблонных строк (Ch. 7, p. 118) */}
            <Link to={`/courses/${course.id}`}>
              {course.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Courses;
 //