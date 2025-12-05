import AddTaskForm from "./AddTaskForm.tsx";
import SearchTaskForm from "./SearchTaskForm.tsx";
import TodoInfo from "./TodoInfo.tsx";
import TodoList from "./TodoList.tsx";

const Todo = () => {
    return (
        <div className="todo">
        <h1 className="todo__title">To Do List</h1>
        <AddTaskForm/>
        <SearchTaskForm/>
        <TodoInfo/>
        <TodoList/>
    </div>)
}
export default Todo;