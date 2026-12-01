

function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  );

  return (
    <section>
      <h2>Schedule Summary</h2>
      {selectedCourses.length === 0 ? (
        <p>No courses selected yet.</p>
      ) : (
        <div>
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                <h2>{course.code}</h2>
                <h2>{course.title}</h2>
                <h2>{course.credits}</h2>
                <button onClick={() => onRemoveCourse(course.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p>Total Credits: {totalCredits}</p>
          {totalCredits > 16 && (
            <p>
              Warning: Credit overload (exceeds 16 credits).
            </p>
          )}
        </div>
      )}
    </section>
  );
}
            

export default ScheduleSummary;