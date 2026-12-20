export default function CourseManager({ draft, setDraft, onCreateCourse }) {
  const fields = [
    ["title", "Course title"],
    ["description", "Description"],
    ["sections", "Sections (one per line)"],
    ["question", "Exam question"],
    ["options", "Answer options (separate with |)"],
    ["answer", "Correct answer index (0-based)"],
  ];

  function createCourse() {
    const sections = draft.sections
      .split("\n")
      .filter(Boolean)
      .map((title) => ({
        title,
        content: "Add lesson content from the API.",
      }));
    const options = draft.options
      .split("|")
      .map((option) => option.trim())
      .filter(Boolean);

    onCreateCourse({
      title: draft.title,
      description: draft.description,
      sections,
      questions:
        draft.question && options.length > 1
          ? [
              {
                text: draft.question,
                options,
                correctIndex: Number(draft.answer),
              },
            ]
          : [],
    });
  }

  return (
    <div className="bg-white rounded-2xl p-6 space-y-4">
      <h2 className="text-xl font-bold">Create course</h2>
      {fields.map(([key, label]) => (
        <label key={key} className="block text-sm font-semibold">
          {label}
          <textarea
            rows={key === "sections" ? 3 : 1}
            className="w-full border rounded-lg p-2 mt-1"
            value={draft[key]}
            onChange={(event) =>
              setDraft({ ...draft, [key]: event.target.value })
            }
          />
        </label>
      ))}
      <button
        className="bg-blue-700 text-white px-5 py-3 rounded-xl"
        onClick={createCourse}
      >
        Create course
      </button>
      <p className="text-sm text-slate-500">
        Additional translations and course editing are supported through the
        API.
      </p>
    </div>
  );
}
