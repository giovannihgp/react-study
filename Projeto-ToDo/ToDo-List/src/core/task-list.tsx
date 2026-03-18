import Button from "../components/button";
import useTasks from "../hooks/use-tasks";
import useTask from "../hooks/use-task";
import { Task, TaskState } from "../models/task";

import PlusIcon from "../assets/icons/plus.svg?react";
import TaskItem from "./task-item";

export default function TaskList() {
    const { tasks, isLoadingTasks } = useTasks();
    const { prepareTask } = useTask();

    function handleNewTask() {
        prepareTask();
    }

    return (
        <>
            <section>
                <Button 
                    icon={PlusIcon} 
                    className="w-full" 
                    onClick={handleNewTask} 
                    disabled={
                        tasks.some((task) => task.state === TaskState.Creating) ||
                        isLoadingTasks
                    }    
                >
                    Novo tarefa
                </Button>
            </section>

            <section className="space-y-2">
                {!isLoadingTasks &&
                    tasks.map((task) => <TaskItem key={task.id} task={task} />)}
                {isLoadingTasks && (
                    <>
                        <TaskItem task={{} as Task} loading />
                        <TaskItem task={{} as Task} loading />
                        <TaskItem task={{} as Task} loading />
                    </>
                )}
            </section>
        </>
    );
}