import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskModal from "../components/TaskModal";

const Tasks = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const { state, dispatch } = useTasks();


    const openAddModal = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const openEditModal = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleSaveTask = (task) => {
        if (editingTask) {
            dispatch({ type: "EDIT_TASK", payload: task });
        } else {
            dispatch({
                type: "ADD_TASK",
                payload: {
                    id: Date.now(),
                    title: task.title,
                    description: task.description,
                    dueDate: task.dueDate,
                    status: "Pending",
                },
            });
        }
    };

    const setStatus = (id, status) => {
        dispatch({
            type: "SET_STATUS",
            payload: { id, status },
        });
    };

    return (
        <section className="py-16 px-4 lg:px-0">
            <div className="container mx-auto flex flex-col rounded-3xl lg:px-6">
                <div className="flex justify-between gap-8 mb-6 items-center">
                    <h2 className="text-4xl lg:text-5xl font-bold">Task</h2>
                    <button
                        onClick={openAddModal}
                        className="bg-black text-white px-4 py-2 lg:px-6 lg:py-3 rounded-lg text-base lg:text-lg hover:bg-gray-800 transition cursor-pointer"
                    >
                        + Add Task
                    </button>
                </div>
                {state.tasks.length === 0 && (
                    <div className="relative shadow-md sm:rounded-lg overflow-hidden">
                        <p className="text-gray-500">No tasks yet.</p>
                    </div>
                )}

                {state.tasks.length > 0 && (
                    <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {state.tasks.map((task) => (
                            <div
                                key={task.id}
                                className={`card ${task.status === "Completed" ? 'bg-gray-100 ' :''} `}
                            >
                                <div>
                                    <h3
                                        className={`text-lg font-semibold text-gray-700 mb-2 `}
                                    >
                                        {task.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-1">{task.description}</p>

                                    <div className="flex flex-wrap gap-4 justify-between mt-2">
                                        <p className="text-xs">
                                            Due Date: <strong>{task.dueDate || "N/A"}</strong>
                                        </p>

                                        <p className="text-xs">
                                            Status:{" "}
                                            <span className={`font-semibold ${task.status === "Completed" ? 'text-green-600' : task.status === "Pending" ? 'text-red-400' : ''}`}>{task.status}</span>
                                        </p>

                                    </div>
                                </div>

                                <div className="flex flex-wrap justify-end gap-2 w-full">
                                    {task.status === "Pending" && (
                                        <button
                                            onClick={() => setStatus(task.id, "In Progress")}
                                            className="bg-yellow-500 text-white px-2 py-1 text-xs rounded cursor-pointer"
                                        >
                                            Start
                                        </button>
                                    )}

                                    {task.status === "In Progress" && (
                                        <button
                                            onClick={() => setStatus(task.id, "Completed")}
                                            className="bg-green-600 text-white px-2 py-1 text-xs rounded cursor-pointer"
                                        >
                                            Complete
                                        </button>
                                    )}

                                    <button
                                        onClick={() => openEditModal(task)}
                                        className="bg-blue-500 text-white px-2 py-1 text-xs rounded cursor-pointer"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            dispatch({ type: "DELETE_TASK", payload: task.id })
                                        }
                                        className="bg-red-500 text-white px-2 py-1 text-xs rounded cursor-pointer"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <TaskModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveTask}
                    task={editingTask}
                />

            </div>
        </section>
    )
}

export default Tasks