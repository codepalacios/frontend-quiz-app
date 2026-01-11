import Header from "./Header";

function Layout({ children }) {
  return (
    <div
      className="flex justify-center min-h-dvh bg-custom-grey-50 dark:bg-custom-blue-900 bg-quiz font-custom 
      font-medium text-custom-blue-900 dark:text-white"
    >
      <div className="w-full max-w-160 md:max-w-5xl">
        <Header />
        <main className="flex flex-col gap-10 md:mt-8.25 py-8 md:pt-0 px-6 md:px-16 md:pb-13">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
