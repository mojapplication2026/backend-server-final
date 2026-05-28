import server from "./server.js";

const PORT = process.env.NODE_ENV === "development" ? 8083 : 8082;

server.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log(`Server is listening on PORT ${PORT}...`);
  }
});
