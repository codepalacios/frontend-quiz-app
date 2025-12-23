import Header from "./Header";

function Layout({ children }) {
  return (
    <div className="font-custom text-custom-blue-900 dark:bg-custom-blue-900">
      <Header />
      <main className="flex gap-32">{children}</main>
    </div>
  );
}

export default Layout;
