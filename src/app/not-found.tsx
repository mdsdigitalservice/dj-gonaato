import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70svh] flex-col items-start justify-center pt-28">
      <p className="text-sm font-bold text-ember-soft">Erro 404</p>
      <h1 className="display mt-4 text-5xl md:text-7xl">Página não encontrada</h1>
      <Link href="/" className="btn btn-primary mt-8">Voltar ao início</Link>
    </div>
  );
}
