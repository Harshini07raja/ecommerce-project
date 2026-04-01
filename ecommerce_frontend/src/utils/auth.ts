export const getPayload = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

export const getUsername = () => getPayload()?.sub || null;

export const getRole = () => getPayload()?.role || null;