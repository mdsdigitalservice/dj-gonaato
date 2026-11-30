import { NextResponse } from "next/server";
import { siteDisabled } from "./lib/features";

const page = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 - Página não encontrada</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;font-family:system-ui,sans-serif;background:#000;color:#fff}h1{margin:0;font-size:4rem}p{color:#aaa}</style>
</head>
<body><main><h1>404</h1><p>Página não encontrada</p></main></body>
</html>`;

// Sem `matcher`: vale para páginas, imagens e todos os outros arquivos.
export function proxy() {
  if (!siteDisabled) return NextResponse.next();
  return new NextResponse(page, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}
