const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Action : ", action);
  console.log("State avant: ", store.getState());
  const result = next(action);
  console.log("State après : ", store.getState());
  const { isAuthenticated } = store.getState().auth;
  const path = window.location.pathname;
  if (!isAuthenticated && path !== "/login" && path !== "/register") {
    window.history.pushState({}, "", "/login");
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
  return result;
};
export default loggerMiddleware;
