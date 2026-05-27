import { DeleteConceptById, GetCompositionListListener, NORMAL, StatefulWidget, PatcherStructure, UpdateComposition, LocalSyncData } from "mftsccs-browser";

import { getLocalUserId } from "../user/login.service";
import './todo.style.css';

export class TodoList extends StatefulWidget {
    tasks: any[] = [];
    inpage: number = 20;
    page: number = 1;

    before_render(): void {
        let userId: number = getLocalUserId();
        GetCompositionListListener("todo_task", userId, this.inpage, this.page, NORMAL).subscribe((output: any) => {
            this.tasks = output;
            this.render();
        });
    }

    after_render() {
        let listContainer = this.getElementById("todo-list-container");
        if (!listContainer) return;

        if (this.tasks && this.tasks.length > 0) {
            listContainer.innerHTML = ""; // Clear before re-rendering
            this.tasks.forEach((item: any) => {
                const task = item.todo_task;
                if (!task || !task.id) return;

                const li = document.createElement("li");
                li.className = "todo-item";
                
                const isCompleted = task.completed === "true";

                li.innerHTML = `
                    <div class="todo-content">
                        <label class="checkbox-container">
                            <input type="checkbox" class="task-checkbox" ${isCompleted ? 'checked' : ''}>
                            <span class="checkmark"></span>
                        </label>
                        <span class="todo-title ${isCompleted ? 'completed-text' : ''}">${task.title || 'Untitled'}</span>
                    </div>
                    <div class="todo-actions">
                        <button class="action-btn edit-btn" title="Edit">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="action-btn delete-btn" title="Delete">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                `;

                const checkbox = li.querySelector(".task-checkbox") as HTMLInputElement;
                checkbox.onchange = () => {
                    let patcherStructure: PatcherStructure = new PatcherStructure();
                    patcherStructure.compositionId = Number(task.id);
                    patcherStructure.patchObject = {
                        "completed": checkbox.checked ? "true" : "false"
                    }
                    UpdateComposition(patcherStructure).then(() => {
                        LocalSyncData.SyncDataOnline();
                    });
                };

                const deleteBtn = li.querySelector(".delete-btn") as HTMLElement;

                deleteBtn.onclick = () => {
                    if (confirm("Are you sure you want to delete this task?")) {
                        DeleteConceptById(task.id).then(() => {
                            // The listener will automatically trigger a re-render
                        });
                    }
                };

                const editBtn = li.querySelector(".edit-btn") as HTMLElement;
                editBtn.onclick = () => {
                    this.data = {
                        "id": task.id,
                        "title": task.title
                    };
                    this.notify();
                };

                listContainer.appendChild(li);
            });
        } else {
            listContainer.innerHTML = '<div style="text-align:center; color:var(--todo-secondary); margin-top: 20px;">No tasks yet. Add one above!</div>';
        }
    }

    getHtml(): string {
        return `<ul id="todo-list-container" class="todo-list"></ul>`;
    }
}
