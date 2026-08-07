import { useState } from 'react';

const MAX_CONTENT = 280;

function CreatePost({ onAddPost }) {
  // ONE state object for the whole form. One handler for every field.
  const [form, setForm] = useState({ title: '', content: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Spread FIRST, then override the one key. Without the spread you would
    // wipe out the other field. [name] is a computed key — it becomes
    // "title" or "content" depending on which input fired.
    setForm(prev => ({ ...prev, [name]: value }));

    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError('Title is required.');
      return;
    }

    onAddPost(form);
    setForm({ title: '', content: '' });
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <h2>Write a post</h2>

      <label htmlFor="title">Title</label>

      <input
        id="title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="What's on your mind?"
      />

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <label htmlFor="content">Content</label>

      <textarea
        id="content"
        name="content"
        value={form.content}
        onChange={handleChange}
        maxLength={MAX_CONTENT}
        rows={4}
        placeholder="Say a bit more..."
      />

      <p className="char-count">
        {form.content.length} / {MAX_CONTENT}
      </p>

      <button className="btn btn-primary" type="submit">
        Publish
      </button>
    </form>
  );
}

export default CreatePost;
