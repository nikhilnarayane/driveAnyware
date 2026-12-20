export default function CourseDetail({
  course,
  progress,
  language,
  translations,
  examAnswers,
  setExamAnswers,
  onBack,
  onAction,
  onSubmitExam,
}) {
  const enrollment = progress.find((item) => item.courseId === course._id);
  const translatedCourse = course.translations?.[language];

  return (
    <section className="bg-white rounded-2xl p-6">
      <button className="text-blue-700 mb-4" onClick={onBack}>
        ← All courses
      </button>
      <h2 className="text-2xl font-bold">
        {translatedCourse?.title || course.title}
      </h2>
      <p className="text-slate-600 my-4">
        {translatedCourse?.description || course.description}
      </p>
      {!enrollment ? (
        <button
          className="bg-blue-700 text-white rounded-xl px-5 py-3"
          onClick={() => onAction("/courses/" + course._id + "/enroll", {})}
        >
          {translations.enroll}
        </button>
      ) : (
        <>
          <h3 className="font-bold mt-6 mb-3">Lessons</h3>
          {course.sections?.map((section, index) => {
            const completed = enrollment.completedSections?.includes(index);
            const translatedSection = section.translations?.[language];

            return (
              <div className="border rounded-xl p-4 mb-3" key={index}>
                <h4 className="font-semibold">
                  {index + 1}. {translatedSection?.title || section.title}
                </h4>
                <p className="text-sm text-slate-600 my-2">
                  {translatedSection?.content || section.content}
                </p>
                <button
                  disabled={completed}
                  className="bg-blue-50 disabled:bg-green-50 text-blue-700 rounded-lg px-3 py-2 text-sm"
                  onClick={() =>
                    onAction(
                      "/courses/" +
                        course._id +
                        "/sections/" +
                        index +
                        "/complete",
                      {},
                    )
                  }
                >
                  {completed ? "✓ Completed" : "Mark complete"}
                </button>
              </div>
            );
          })}
          {enrollment.percent === 100 && (
            <div className="border-t pt-5">
              <h3 className="font-bold mb-3">{translations.exam}</h3>
              {course.questions?.map((question, questionIndex) => (
                <fieldset key={questionIndex} className="mb-4">
                  <legend className="font-semibold">
                    {questionIndex + 1}.{" "}
                    {question.translations?.[language]?.text || question.text}
                  </legend>
                  {question.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="block text-sm py-1">
                      <input
                        type="radio"
                        name={"q" + questionIndex}
                        checked={examAnswers[questionIndex] === optionIndex}
                        onChange={() =>
                          setExamAnswers({
                            ...examAnswers,
                            [questionIndex]: optionIndex,
                          })
                        }
                      />{" "}
                      {option}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button
                className="bg-indigo-700 text-white rounded-xl px-4 py-2"
                onClick={onSubmitExam}
              >
                Submit exam
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
