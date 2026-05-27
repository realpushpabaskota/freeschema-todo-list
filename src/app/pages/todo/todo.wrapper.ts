import { StatefulWidget } from 'mftsccs-browser';
import { CreateTodo } from "./todo.create";
import { TodoList } from "./todo.list";
import './todo.style.css';

export class todo extends StatefulWidget {
    constructor() {
        super();
        this.setTitle("To-Do List | FreeSchema");
    }

    mount_child() {
        let formContainer = this.getElementById("todo-form-mount");
        let listContainer = this.getElementById("todo-list-mount");
        
        let creating = new CreateTodo();
        let listing = new TodoList();

        if (formContainer) {
            this.childWidgets.push(creating);
            creating.mount(formContainer);
        }
        
        if (listContainer) {
            listing.dataChange((value: any) => {
                this.UpdateChildData(value, creating);
            });
            this.childWidgets.push(listing);
            listing.mount(listContainer);
        }
    }

    getHtml(): string {
        return `
        <div class="todo-wrapper">
            <div class="todo-card">
                <header class="todo-header">
                    <h1>My Tasks</h1>
                    <p>Powered by FreeSchema Data Fabric</p>
                </header>
                
                <div id="todo-form-mount"></div>
                <div id="todo-list-mount"></div>
                
                <div style="margin-top: 32px; text-align: center;">
                    <router-link href="/" style="color: var(--todo-primary); text-decoration: none; font-weight: 500;">&larr; Back to Home</router-link>
                </div>
            </div>
        </div>
        `;
    }
}
