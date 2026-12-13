import { useForm, useWatch } from "react-hook-form";
import type { ArticleData } from "../api/articles";
import { ApiError } from "../api/client";

type ArticleFormValues = {
  title: string;
  description: string;
  body: string;
  tags: string;
};

type ArticleFormProps = {
  defaultValues?: ArticleData;
  tagsDisabled?: boolean;
  onSubmit: (data: ArticleData) => Promise<unknown>;
};
function parseTags(text: string): string[] {
  return [...new Set(text.split(/[\s,]+/).filter(Boolean))];
}
function ArticleForm({ defaultValues, onSubmit, tagsDisabled }: ArticleFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ArticleFormValues>({
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      body: defaultValues?.body ?? "",
      tags: defaultValues?.tagList.join(" ") ?? "",
    },
  });
  const tagsText = useWatch({ control, name: "tags" });
  const tagList = parseTags(tagsText);

  const submit = async (values: ArticleFormValues) => {
    const { tags, ...rest } = values;
    try {
      await onSubmit({ ...rest, tagList: parseTags(tags ?? "") });
    } catch (error) {
      if (error instanceof ApiError) {
        setError("root", { message: error.message });
      } else {
        setError("root", { message: "Something went wrong" });
      }
    }
  };
  return (
    <section className="flex flex-col items-center px-4 pt-10 pb-16">
      <div className="mt-6 w-full max-w-[500px] flex flex-col">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(submit)} noValidate>
          <div>
            <input
              type="text"
              placeholder="Title"
              className="input w-full"
              {...register("title", {
                required: "Title is required",
                validate: (value) => value.trim() !== "" || "Title is required",
              })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1 pl-1">{errors.title.message}</p>
            )}
          </div>
          <div>
            <input
              type="text"
              placeholder="Short description"
              className="input w-full"
              {...register("description", {
                required: "Description is required",
                validate: (value) => value.trim() !== "" || "Description is required",
              })}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1 pl-1">{errors.description.message}</p>
            )}
          </div>
          <div>
            <textarea
              rows={4}
              placeholder="Input your text"
              className="w-full input resize-none"
              {...register("body", {
                required: "Body is required",
                validate: (value) => value.trim() !== "" || "Body is required",
              })}
            />
            {errors.body && <p className="text-red-500 text-sm mt-1 pl-1">{errors.body.message}</p>}
          </div>
          <div>
            <input
              type="text"
              placeholder="Tags (separated by spaces)"
              className="input w-full disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={tagsDisabled}
              {...register("tags")}
            />
            <ul className="flex flex-wrap gap-2 mt-2">
              {tagList.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
            {tagsDisabled && (
              <p className="text-sm text-muted mt-1 pl-1">Tags can't be changed after publishing</p>
            )}
          </div>

          {errors.root && <p className="text-red-500 text-sm mt-1 pl-1">{errors.root.message}</p>}
          <button
            type="submit"
            className="self-end mt-2 bg-brand px-6 py-2 rounded-lg text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Publishing..." : "Publish Article"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ArticleForm;
