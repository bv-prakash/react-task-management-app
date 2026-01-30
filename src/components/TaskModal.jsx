import { useEffect, useState } from "react";

const TaskModal = ({ isOpen, onClose, onSave, task }) => {
    const isEditMode = Boolean(task);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    useEffect(() => {
        if (isEditMode) {
            setTitle(task.title);
            setDescription(task.description);
            setDueDate(task.dueDate);
        } else {
            setTitle("");
            setDescription("");
            setDueDate("");
        }
    }, [task, isEditMode]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave({
            ...task,
            title,
            description,
            dueDate,
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm">
                <h2 className="text-2xl font-bold mb-6"> {isEditMode ? "Edit Task" : "Add Task"}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-semibold mb-2">
                            Task Title
                        </label>
                        <input id="title" name="title" type="text" value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required className="w-full p-2 border rounded" placeholder="Add task title" />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="taskDesc" className="block text-sm font-semibold mb-2">
                            Task Description
                        </label>
                        <textarea
                            className="w-full border px-3 py-2 rounded"
                            rows="3"
                            id="taskDesc"
                            name="taskDesc"
                            value={description}
                            placeholder="Add Task Description"
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-semibold mb-2">
                            Task Due Date
                        </label>
                        <input id="title" name="duedate" type="date" value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            required className="w-full p-2 border rounded cursor-pointer" placeholder="Add Due date" />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
                        >
                            {isEditMode ? "Update" : "Add"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskModal;
