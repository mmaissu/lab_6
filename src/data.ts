export interface Course {
    id: number;
    title: string;
    instructor: string;
    description: string;
}

export const courses: Course[] = [
  { id: 1, title: "React Development", instructor: "Dr. Smith", description: "Learn the basics of React." },
  { id: 2, title: "TypeScript Mastery", instructor: "Prof. Jones", description: "Deep dive into type systems." },
  { id: 3, title: "Web Design", instructor: "Sarah Wilson", description: "UI/UX principles for developers." },
  { id: 4, title: "Node.js Backend", instructor: "Mike Ross", description: "Building scalable APIs." },
];

export const getCourseById = (id:number): Course | undefined => {
    return courses.find((course) => course.id === id );
};