import http from "http";

const PORT = 8000;

const server = http.createServer((request, response) => {
  if (request.url === "/api" && request.method === "GET") {
    response.writeHead(200);
    response.write("Welcome to My API");
    response.end();
  } else if (request.url === "/users" && request.method === "GET") {
    const users = [
      { id: 1, name: "budi" },
      { id: 2, name: "joko" },
      { id: 3, name: "siti" },
    ];

    response.writeHead(200);
    response.write(JSON.stringify(users));
    response.end();
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port : ${PORT}`);
});
