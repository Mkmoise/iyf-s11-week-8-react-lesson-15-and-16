import { useState } from 'react';
import Layout from './components/Layout';
import PostList from './components/PostList';
import CreatePost from './components/CreatePost';
import Stats from './components/Stats';
import Layout from './components/Layout';
import PostCard from './components/PostCard';
import Button from './components/Button';

const initialPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    excerpt: "Components are just functions that return markup.",
    author: "Amina",
    date: "Jan 15, 2026",
    featured: true,
    likes: 0,
likedByMe: false
  },
  {
    id: 2,
    title: "Why Flexbox Clicked For Me",
    excerpt: "It stopped being magic once I understood the main axis.",
    author: "Brian",
    date: "Jan 14, 2026",
   likes: 0,
likedByMe: false
  },
  {
    id: 3,
    title: "My First Deployment",
    excerpt: "Three clicks in GitHub Pages and it was live on the internet.",
    author: "Cynthia",
    date: "Jan 13, 2026",
    likes: 0,
likedByMe: false
  },
];

function App() {
const [posts, setPosts] = useState(initialPosts);
const [search, setSearch] = useState('');

const handleLike = (id) => {
  setPosts(prev =>
    prev.map(post =>
      post.id === id
        ? {
            ...post,
            likedByMe: !post.likedByMe,
            likes: post.likes + (post.likedByMe ? -1 : 1)
          }
        : post
    )
  );
};

const handleAddPost = ({ title, content }) => {
  const newPost = {
    id: Date.now(),
    title: title.trim(),
    excerpt: content.trim(),
    author: "You",
    date: new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }),
    likes: 0,
    likedByMe: false,
  };

  setPosts(prev => [newPost, ...prev]);
};

const handleDelete = (id) => {
  setPosts(prev => prev.filter(post => post.id !== id));
};

const visiblePosts = posts.filter(post =>
  post.title.toLowerCase().includes(search.toLowerCase())
);

const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);

  return (
    <Layout>
   
      <Stats postCount={posts.length} totalLikes={totalLikes} />
      <CreatePost onAddPost={handleAddPost} />

      <input
  className="search"
  type="search"
  placeholder="Search posts by title..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  aria-label="Search posts by title"
/>      
 
      <h2>Latest Posts</h2>

      {/* Empty state FIRST — otherwise .map() on [] renders silent nothing */}
      {posts.length === 0 ? (
        <p className="empty">No posts yet. Be the first to write one.</p>
      ) :

        <PostList
  posts={visiblePosts}
  onLike={handleLike}
  onDelete={handleDelete}
/>

    </Layout>
  );
}

export default App;

