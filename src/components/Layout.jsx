import Header from './Header';
import Footer from './Footer';

// `children` is whatever the caller wrapped between <Layout> and </Layout>.
// `sidebar` is a normal prop that happens to hold JSX — both are just props.
function Layout({ children, sidebar }) {
  return (
    <div className="app">
      <Header />
      <div className={sidebar ? "layout-with-sidebar" : "layout"}>
        <main className="main">{children}</main>
        {sidebar}
      </div>
      <Footer />
    </div>
  );
}

export default Layout;


