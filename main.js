import { addTodo,getTodos,deleteTodo,toggleTodo } from "./todoStore.js";
const input=document.getElementById('input')
const list=document.getElementById('list')
// 渲染列表
const render=()=>{
    const todos=getTodos()
    list.innerHTML=todos.map(todo=>`
        <li>
        <span style="text-decoration:${todo.done?'line-through':'none'}">
        ${todo.text}
        </span>
        <button onclick="toggle(${todo.id})">v</button>
        <button onclick="del(${todo.id})">x</button>
        </li>
        `).join('')
}
// 按回车添加任务
input.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&input.value.trim()){
        addTodo(input.value.trim())
        input.value=''
        render()
    }
})
// 挂载到全局供 onclick 使用
window.toggle=id=>{
    toggleTodo(id)
    render()
}
window.del=id=>{
    deleteTodo(id)
    render()
}
render()