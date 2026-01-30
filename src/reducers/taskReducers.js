export const initialTaskState = {
  tasks: [
    {
      id: 1,
      title: "Design Landing Page",
      description: "Create a responsive landing page.",
      status: "In Progress",
      priority: "High",
      dueDate: "2026-02-05",
    },
    {
      id: 2,
      title: "Set up database",
      description: "Initialize PostgreSQL database.",
      status: "Pending",
      priority: "Medium",
      dueDate: "2026-02-07",
    },
  ],
};


export function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case "EDIT_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case "SET_STATUS":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        ),
      };

    default:
      return state;
  }
}