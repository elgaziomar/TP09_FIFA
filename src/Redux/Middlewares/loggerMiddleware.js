const loggerMiddleware=(store)=>(next)=>(action)=>{
    console.log("Action : ",action)
    console.log("State avant: ",store.getState());
    const result=next(action);
    console.log("State après : ",store.getState());
    return result;
}
export default loggerMiddleware