import courses from '../content/courses.json';
export type Course = typeof courses[number];
export function getCourses() { return courses as Course[]; }
