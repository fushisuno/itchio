export const createUser = (userData) => {
  localStorage.setItem("user", JSON.stringify(userData));
};

export const getUser = () => {
  const data = localStorage.getItem("user");
  if (!data) return null;
  return JSON.parse(data);
};

export const loginUser = (usernameOrEmail, password) => {
  const user = getUser();
  if (!user) return { success: false, message: "Nenhum usuário cadastrado" };

  const matches =
    (user.username === usernameOrEmail || user.email === usernameOrEmail) &&
    user.password === password;

  return matches
    ? { success: true }
    : { success: false, message: "Credenciais inválidas" };
};

export const logoutUser = () => {
  localStorage.removeItem("auth");
};

export const setAuth = () => {
  localStorage.setItem("auth", "true");
};

export const isAuthenticated = () => {
  return localStorage.getItem("auth") === "true";
};
