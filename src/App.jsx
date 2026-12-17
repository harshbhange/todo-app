import React, { useEffect, useState } from 'react'
import { MdAddchart } from "react-icons/md";

export default function App() {
  const STORAGE_KEY = "saved_task"
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error("Failed to load tasks from localStorage:", error)
      return []
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (error) {
      console.error("Failed to save tasks to localStorage:", error)
    }
  }, [tasks])

  const [input, setInput] = useState("")

  const onSubmit = (e) => {
    e.preventDefault()

    if (!input.trim()) {
      alert("Add A Task")
      return
    }

    const newTask = {
      id: Date.now(),
      task: input.trim(),
      done: false,
    }

    setTasks((prev) => [...prev, newTask])
    setInput("")
  }

  const taskDone = (id) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: true } : item
      )
    )
  }

  const taskDelete = (id) => {
    setTasks((prev) => prev.filter((item) => item.id !== id))
  }
  useEffect(() => {

  }, [])
  return (
    <main className='max-w-2xl mx-auto flex flex-col h-screen justify-center gap-4'>
      <header className='flex flex-col gap-2'>
        <h1 className='text-3xl text-center'>To do List</h1>
        <p className='text-sm text-zinc-600 text-center'>Make Task Management Essay</p>
      </header>

      <section className='flex justify-center gap-8 flex-col'>
        <form onSubmit={onSubmit}>
          <div className='flex flex-row w-[80%] mx-auto rounded-sm overflow-hidden'>
            <input
              type="text"
              placeholder='Task....'
              className='flex-1 capitalize outline-0 border-0 focus-visible:bg-zinc-200 bg-zinc-100 px-4 py-2'
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className='px-4 py-2 bg-zinc-100 active:bg-zinc-200 text-3xl'
            >
              <MdAddchart />
            </button>
          </div>
        </form>

        <div className='w-full flex justify-center'>
          <ul className='flex flex-col items-center gap-4 w-full'>
            {tasks.map((item) => (
              <li key={item.id} className='w-[80%] shadow-sm shadow-amber-200 p-5'>
                <div className='flex w-full flex-col gap-4'>
                  <span className={`text-xl ${item.done ? 'line-through text-zinc-400' : ''}`}>
                    {item.task}
                  </span>
                  <div className='grid grid-cols-2'>
                    <button
                      type="button"
                      onClick={() => taskDone(item.id)}
                      disabled={item.done}
                      className='text-center px-4 py-2 bg-emerald-600 me-auto text-white rounded-sm hover:bg-emerald-500 active:bg-emerald-800 disabled:opacity-50'
                    >
                      Task Done
                    </button>
                    <button
                      type="button"
                      onClick={() => taskDelete(item.id)}
                      className='text-center px-4 py-2 bg-red-600 ms-auto text-white rounded-sm hover:bg-red-500 active:bg-red-800'
                    >
                      Delete Task
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}