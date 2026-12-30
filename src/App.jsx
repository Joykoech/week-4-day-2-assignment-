import Counter from './components/Counter'
import TodoApp from './components/TodoApp'
import SignupForm from './components/signup/SignupForm'

// Shows the three tasks on one page. Each one manages its own state.
export default function App() {
  return (
    <main className="page">
      <h1>State management practice</h1>
      <div className="tasks">
        <Counter />
        <TodoApp />
        <SignupForm />
      </div>
    </main>
  )
}
