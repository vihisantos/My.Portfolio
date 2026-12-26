import { useEffect } from "react";

export default function CapybaraHolding() {
  useEffect(() => {
    window.location.replace("https://capybaraholding.com.br");
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 px-6">
      <p className="text-muted-foreground">Redirecionando para o site da Capybara Holding...</p>
    </main>
  );
}
