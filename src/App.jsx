import Layout from './components/Layout';
import PostCard from './components/PostCard';
import Button from './components/Button';

const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    excerpt: "Components are just functions that return markup.",
    author: "Amina",
    date: "Jan 15, 2026",
    featured: true,
  },
  {
    id: 2,
    title: "Why Flexbox Clicked For Me",
    excerpt: "It stopped being magic once I understood the main axis.",
    author: "Brian",
    date: "Jan 14, 2026",
  },
  {
    id: 3,
    title: "My First Deployment",
    excerpt: "Three clicks in GitHub Pages and it was live on the internet.",
    author: "Cynthia",
    date: "Jan 13, 2026",
  },
];

function App() {
  return (
    <Layout sidebar={<Sidebar />}>
      <h2>Latest Posts</h2>

      {/* Empty state FIRST — otherwise .map() on [] renders silent nothing */}
      {posts.length === 0 ? (
        <p className="empty">No posts yet. Be the first to write one.</p>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}          /* stable id, NOT the array index */
            title={post.title}
            excerpt={post.excerpt}
            author={post.author}
            date={post.date}
            featured={post.featured}
          />
        ))
      )}

      <Button text="Load more" />
      <Button text="Delete" variant="danger" />
      <Button />                    {/* uses every default: "Click me", primary */}
    </Layout>
  );
}

// Small enough to live here; move to its own file when it grows.
function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>About</h3>
      <p>A community of IYF Season 11 developers.</p>
    </aside>
  );
}

export default App;

