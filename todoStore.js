// todo 数据存在这里
const todos=[]
// 添加一条 todo
// Date.now() 是 JS 内置的方法，返回当前时间的毫秒数
export const addTodo=(text)=>{
    todos.push({id:Date.now(),text,done:false})
}
// 删除一条 todo（根据 id）
// 用 filter 过滤掉对应 id 的那条
export const deleteTodo=(id)=>{
    const newTodos=todos.filter(todo=>todo.id !==id)
    todos.length=0
    todos.push(...newTodos)
}
// 切换完成状态
 // 用 find 找到对应 id 的那条，把 done 取反
export const toggleTodo=(id)=>{
    const findTodo=todos.find(todo=>todo.id===id)
    findTodo.done=!findTodo.done
}
export const getTodos=()=>todos