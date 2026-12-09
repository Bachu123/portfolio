import { useLocation } from 'react-router-dom';

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="panel w-full max-w-lg p-6 font-mono text-sm">
        <p>
          <span className="text-primary">visitor@mubashir.ai:~$</span> cd {pathname}
        </p>
        <p className="mt-2 text-destructive">cd: no such file or directory: {pathname}</p>
        <p className="mt-6 font-heading text-5xl font-semibold text-foreground">404</p>
        <a href="/" className="mt-6 inline-block text-primary underline-offset-4 hover:underline">
          cd ~ &rarr; back home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
