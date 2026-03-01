import { serveDir, serveFile } from "https://deno.land/std@0.224.0/http/file_server.ts";

const PORT = 8000;

Deno.serve({ port: PORT }, async (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  const pathname = url.pathname;

  // Root path → serve index.html
  if (pathname === "/") {
    return await serveFile(req, "./public/index.html");
  }

  // Serve any other static files from public/
  return await serveDir(req, {
    fsRoot: "public",
    urlRoot: "",
    showDirListing: false,
    enableCors: true,
  });
});

console.log(`🚀 LuGyi server running at http://localhost:${PORT}`);
