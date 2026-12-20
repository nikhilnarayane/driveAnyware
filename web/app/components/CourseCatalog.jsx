export default function CourseCatalog({
  courses,
  progress,
  language,
  translations,
  onSelectCourse,
}) {
  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {courses.map((course) => {
        const enrollment = progress.find(
          (item) => item.courseId === course._id,
        );

        return (
          <article
            key={course._id}
            className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
          >
            <div className="h-32 bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-200 flex items-center justify-center text-5xl">
              🚘
            </div>
            <div className="p-5">
              <span className="text-xs text-blue-700 font-bold">
                DRIVER TRAINING
              </span>
              <h3 className="font-bold text-lg mt-2">
                {course.translations?.[language]?.title || course.title}
              </h3>
              <p className="text-slate-500 text-sm mt-2 line-clamp-2">
                {course.translations?.[language]?.description ||
                  course.description}
              </p>
              <div className="mt-4 text-sm">
                {enrollment?.percent || 0}% {translations.progress}
              </div>
              <div className="h-2 bg-slate-100 rounded-full mt-2">
                <div
                  className="h-2 bg-blue-600 rounded-full"
                  style={{ width: (enrollment?.percent || 0) + "%" }}
                />
              </div>
              <button
                onClick={() => onSelectCourse(course)}
                className="mt-4 bg-blue-700 text-white rounded-xl px-4 py-2 font-semibold w-full"
              >
                {enrollment ? translations.resume : "View course"}
              </button>
            </div>
          </article>
        );
      })}
      {courses.length === 0 && (
        <p className="text-slate-500">No courses available yet.</p>
      )}
    </div>
  );
}
