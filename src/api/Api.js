const USERS_API = "http://localhost:3000/users";
const TOOLS_API = "http://localhost:3000/tools";

export const loginUser = async (username, password) => {

  const res = await fetch(USERS_API);
  const users = await res.json();

  return users.find(
    (user) => user.username === username && user.password === password
  );

};

export const getTools = async () => {

  const res = await fetch(TOOLS_API);
  return res.json();

};

export const addTool = async (tool) => {

  const res = await fetch(TOOLS_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(tool)
  });

  return res.json();

};

export const deleteTool = async (id) => {

  await fetch(`${TOOLS_API}/${id}`, {
    method: "DELETE"
  });

};

export const updateTool = async (id, tool) => {

  await fetch(`${TOOLS_API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(tool)
  });

};