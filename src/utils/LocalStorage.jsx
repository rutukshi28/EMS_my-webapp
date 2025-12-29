
localStorage.clear
const employees = [
  {
    id: 1,
    username: "employee1",
    email: "employee1@example.com",
    password: "password@123",
    tasks: [
      {
        title: "Design Login Page",
        description: "Create a responsive login page UI using Tailwind",
        date: "2025-12-18",
        category: "UI/UX",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar for mobile view",
        date: "2025-12-15",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Optimize Images",
        description: "Compress images to improve website performance",
        date: "2025-12-10",
        category: "Performance",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Review Accessibility",
        description: "Perform accessibility audit and fix issues",
        date: "2025-12-21",
        category: "Accessibility",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Landing Page Polish",
        description: "Final polish and bug fixes before release",
        date: "2025-12-22",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      newTask: 2,
      completed: 2,
      failed: 1
    }
  },

  {
    id: 2,
    username: "employee2",
    email: "employee2@example.com",
    password: "password@123",
    tasks: [
      {
        title: "API Integration",
        description: "Integrate login API with frontend",
        date: "2025-12-19",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Form Validation",
        description: "Add client-side validation for signup form",
        date: "2025-12-16",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Error Handling",
        description: "Handle API error responses gracefully",
        date: "2025-12-12",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Refactor Code",
        description: "Clean up unused components and functions",
        date: "2025-12-14",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Performance Tuning",
        description: "Optimize database queries for reports",
        date: "2025-12-21",
        category: "Backend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Security Patch",
        description: "Apply critical security patch and tests",
        date: "2025-12-22",
        category: "Security",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 3,
      failed: 1
    }
  },

  {
    id: 3,
    username: "employee3",
    email: "employee3@example.com",
    password: "password@123",
    tasks: [
      {
        title: "Dashboard UI",
        description: "Build admin dashboard layout",
        date: "2025-12-20",
        category: "UI/UX",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Charts Integration",
        description: "Add charts using Chart.js",
        date: "2025-12-17",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Dark Mode",
        description: "Implement dark/light theme toggle",
        date: "2025-12-13",
        category: "Feature",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "User Testing",
        description: "Conduct usability tests and collect feedback",
        date: "2025-12-21",
        category: "QA",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Bug Fix Sprint",
        description: "Resolve high priority bugs from backlog",
        date: "2025-12-22",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      newTask: 3,
      completed: 2,
      failed: 1
    }
  },

  {
    id: 4,
    username: "employee4",
    email: "employee4@example.com",
    password: "password@123",
    tasks: [
      {
        title: "Write Unit Tests",
        description: "Add unit tests for authentication module",
        date: "2025-12-18",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Login Issue",
        description: "Resolve incorrect credential validation",
        date: "2025-12-15",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Deployment",
        description: "Deploy application to Vercel",
        date: "2025-12-11",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Update README",
        description: "Improve project documentation",
        date: "2025-12-14",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "CI Improvements",
        description: "Speed up CI pipeline and add caching",
        date: "2025-12-21",
        category: "DevOps",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Refine Error Logs",
        description: "Improve logging for production errors",
        date: "2025-12-22",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      newTask: 2,
      completed: 3,
      failed: 1
    }
  },

  {
    id: 5,
    username: "employee5",
    email: "employee5@example.com",
    password: "password@123",
    tasks: [
      {
        title: "User Profile Page",
        description: "Create editable user profile page",
        date: "2025-12-19",
        category: "Feature",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Password Reset",
        description: "Implement forgot password functionality",
        date: "2025-12-16",
        category: "Security",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Accessibility Audit",
        description: "Improve accessibility based on WCAG",
        date: "2025-12-12",
        category: "Accessibility",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Performance Review",
        description: "Review and optimize critical paths",
        date: "2025-12-21",
        category: "Performance",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Docs Update",
        description: "Update developer docs and API references",
        date: "2025-12-22",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ],
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    }
  }
];

const admin = [
  {
    id: 101,
    email: "admin@example.com",
    password: "password@123"
  }
];

export const setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

// Normalize employee tasks and counts
const normalizeEmployees = (emps) => {
    const now = Date.now()
    let changed = false

    const normalized = emps.map((emp) => {
        let tasks = (emp.tasks || []).map((t, idx) => {
            if (!t.id) {
                changed = true
                return { ...t, id: `${now}-${emp.id}-${idx}` }
            }
            return t
        })

        // Enforce at most one failed task per employee (keep the most recent failed)
        const failedIndexes = tasks
            .map((t, i) => (t.failed ? i : -1))
            .filter((i) => i >= 0)
        if (failedIndexes.length > 1) {
            const lastIdx = failedIndexes[failedIndexes.length - 1]
            tasks = tasks.map((t, i) => (i === lastIdx ? { ...t, failed: true } : { ...t, failed: false }))
            changed = true
        }

        const counts = tasks.reduce(
            (acc, t) => {
                acc.active += t.active ? 1 : 0
                acc.newTask += t.newTask ? 1 : 0
                acc.completed += t.completed ? 1 : 0
                acc.failed += t.failed ? 1 : 0
                return acc
            },
            { active: 0, newTask: 0, completed: 0, failed: 0 }
        )

        if (!emp.taskCounts || emp.taskCounts.active !== counts.active || emp.taskCounts.newTask !== counts.newTask || emp.taskCounts.completed !== counts.completed || emp.taskCounts.failed !== counts.failed) {
            changed = true
        }

        return { ...emp, tasks, taskCounts: counts }
    })

    return { normalized, changed }
}

/* Task update helpers: update a specific task and recompute counts */
export const updateTaskById = (taskId, transformer) => {
    let employeesLocal = JSON.parse(localStorage.getItem('employees')) || []
    const updated = employeesLocal.map(emp => {
        if (!emp.tasks || !emp.tasks.some(t => t.id === taskId)) return emp

        // apply transformer to target task
        let tasks = emp.tasks.map(t => (t.id === taskId ? transformer(t) : t))

        // If the transformer set failed = true, ensure no other tasks remain failed
        const targetFailed = tasks.some(t => t.id === taskId && t.failed)
        if (targetFailed) {
            tasks = tasks.map(t => (t.id === taskId ? t : { ...t, failed: false }))
        }

        const counts = tasks.reduce((acc, t) => {
            acc.active += t.active ? 1 : 0
            acc.newTask += t.newTask ? 1 : 0
            acc.completed += t.completed ? 1 : 0
            acc.failed += t.failed ? 1 : 0
            return acc
        }, { active: 0, newTask: 0, completed: 0, failed: 0 })

        return { ...emp, tasks, taskCounts: counts }
    })

    localStorage.setItem('employees', JSON.stringify(updated))
    return updated
}

export const acceptTaskById = (taskId) => updateTaskById(taskId, t => ({ ...t, active: true, newTask: false }))

export const setTaskStatus = (taskId, status) => {
    if (status === 'failed') return updateTaskById(taskId, t => ({ ...t, failed: true, completed: false, active: false, newTask: false }))
    if (status === 'completed') return updateTaskById(taskId, t => ({ ...t, completed: true, failed: false, active: false, newTask: false }))
    return null
}

export const getLocalStorage = () => {
    let employeesLocal = JSON.parse(localStorage.getItem('employees'))
    let adminLocal = JSON.parse(localStorage.getItem('admin'))

    // If no data exists in localStorage, fall back to defaults and persist them
    if (!employeesLocal) {
        // normalize defaults before persisting
        const { normalized } = normalizeEmployees(employees)
        localStorage.setItem('employees', JSON.stringify(normalized))
        employeesLocal = normalized
    } else {
        // normalize persisted employees, repair counts/ids if needed
        const { normalized, changed } = normalizeEmployees(employeesLocal)
        if (changed) {
            localStorage.setItem('employees', JSON.stringify(normalized))
            employeesLocal = normalized
        }
    }

    if (!adminLocal) {
        localStorage.setItem('admin', JSON.stringify(admin))
        adminLocal = admin
    }

    return { employees: employeesLocal, admin: adminLocal }

}
