const GitHubFloatButton = () => {
  return (
    <a
      href="https://github.com/rohit-err/mern-auth-app"
      target="_blank"
      rel="noopener noreferrer"
      title="⭐ View Source on GitHub"
      className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform"
    >
      <img
        src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
        alt="GitHub"
        className="w-9 h-9"
      />
    </a>
  );
};

export default GitHubFloatButton;
