import { CreateTheConnectionLocal, LocalSyncData, MakeTheInstanceConceptLocal, PatcherStructure, PRIVATE, UpdateComposition, StatefulWidget } from "mftsccs-browser";
import { getLocalUserId } from "../user/login.service";
import './todo.style.css';

export class CreateTodo extends StatefulWidget {

    after_render(): void {
        let userId: number = getLocalUserId();
        let titleInput = this.getElementById("todo-title") as HTMLInputElement;
        let idInput = this.getElementById("todo-id") as HTMLInputElement;
        let submitButton = this.getElementById("todo-submit");

        if (this.data) {
            titleInput.value = this.data.title || "";
            idInput.value = this.data.id || "";
            if (submitButton) submitButton.innerHTML = "Update Task";
        }

        if (submitButton) {
            submitButton.onclick = (ev: Event) => {
                ev.preventDefault();
                const title = titleInput.value.trim();
                if (!title) return;

                if (idInput.value) {
                    // Update existing task
                    let patcherStructure: PatcherStructure = new PatcherStructure();
                    patcherStructure.compositionId = Number(idInput.value);
                    patcherStructure.patchObject = {
                        "title": title
                    }
                    UpdateComposition(patcherStructure).then(() => {
                        LocalSyncData.SyncDataOnline();
                        titleInput.value = "";
                        idInput.value = "";
                        if (submitButton) submitButton.innerHTML = "Add Task";
                        this.data = null; // Clear edit mode
                    });

                } else {
                    // Create new task
                    // order 1 for now
                    MakeTheInstanceConceptLocal("todo_task", "", true, userId, PRIVATE).then((mainConcept) => {
                        MakeTheInstanceConceptLocal("title", title, false, userId, PRIVATE).then((titleConcept) => {
                            MakeTheInstanceConceptLocal("completed", "false", false, userId, PRIVATE).then((completedConcept) => {
                                CreateTheConnectionLocal(mainConcept.id, titleConcept.id, mainConcept.id, 1, "", userId).then(() => {
                                    CreateTheConnectionLocal(mainConcept.id, completedConcept.id, mainConcept.id, 2, "", userId).then(() => {
                                        LocalSyncData.SyncDataOnline();
                                        titleInput.value = "";
                                    });
                                });
                            });
                        });
                    });
                }
            }
        }
    }

    getHtml(): string {
        return `
        <div class="todo-form-container">
            <form class="form-group">
                <input type="hidden" id="todo-id">
                <input type="text" id="todo-title" class="todo-input" placeholder="What needs to be done?" required>
                <button type="submit" id="todo-submit" class="todo-btn">
                    <span>Add Task</span>
                </button>
            </form>
        </div>
        `;
    }
}
