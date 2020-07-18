import client from "../Utils/feathers";
const todoSrv = client.service("todos");

export { todoSrv };
