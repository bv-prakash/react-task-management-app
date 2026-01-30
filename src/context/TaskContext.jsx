import { createContext, useContext, useReducer } from "react"
import { taskReducer, initialTaskState } from "../reducers/taskReducers"

const TasksContext = createContext();

const TaskContext = ({ children }) => {
    const [state, dispatch] = useReducer(taskReducer, initialTaskState);

    return (
        <TasksContext.Provider value={{ state, dispatch }}>
            {children}
        </TasksContext.Provider>
    )
}

export default TaskContext

export const useTasks = () => {
    const context = useContext(TasksContext);
    if (!context) throw new Error("useTasks must be used inside TaskProvider");
    return context;
};
