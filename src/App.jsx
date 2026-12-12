
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const starterProjects = [
  {
    id: 1,
    name: "AI Study Assistant",
    category: "NLP Project",
    description: "An AI-powered application that generates quizzes and questions from uploaded study notes.",
    progress: 75,
    due: "2026-12-18",
    members: ["Sangam", "Aman", "Riya"],
    status: "In Progress"
  },
  {
    id: 2,
    name: "Smart Campus App",
    category: "UI/UX Design",
    description: "A student-friendly application for improving campus experiences.",
    progress: 45,
    due: "2026-12-22",
    members: ["Sangam", "Priya"],
    status: "In Progress"
  },
  {
    id: 3,
    name: "Portfolio Website",
    category: "Web Development",
    description: "A personal portfolio showcasing projects and technical skills.",
    progress: 90,
    due: "2026-12-15",
    members: ["Sangam", "Arjun", "Rahul"],
    status: "In Progress"
  }
];

const starterTasks = [
  {
    id: 1,
    title: "Complete project documentation",
    project: "AI Study Assistant",
    assignedTo: "Sangam",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-14"
  },
  {
    id: 2,
    title: "Review homepage design",
    project: "Smart Campus App",
    assignedTo: "Priya",
    priority: "Medium",
    status: "To Do",
    dueDate: "2026-12-15"
  },
  {
    id: 3,
    title: "Prepare presentation slides",
    project: "Portfolio Website",
    assignedTo: "Arjun",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-12-16"
  }
];

const starterMembers = [
  { id: 1, name: "Sangam", role: "Project Lead", email: "sangam@example.com" },
  { id: 2, name: "Aman", role: "Developer", email: "aman@example.com" },
  { id: 3, name: "Riya", role: "Designer", email: "riya@example.com" },
  { id: 4, name: "Priya", role: "Designer", email: "priya@example.com" },
  { id: 5, name: "Arjun", role: "Developer", email: "arjun@example.com" },
  { id: 6, name: "Rahul", role: "Member", email: "rahul@example.com" }
];

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState("Dashboard");

  const [projects, setProjects] = useState(() =>
    loadData("teamup_projects", starterProjects)
  );

  const [tasks, setTasks] = useState(() =>
    loadData("teamup_tasks", starterTasks).map(task => ({
      ...task,
      status: task.status || (task.done ? "Completed" : "To Do"),
      priority: task.priority || "Medium",
      dueDate: task.dueDate || "",
      assignedTo: task.assignedTo || ""
    }))
  );

  const [members, setMembers] = useState(() =>
    loadData("teamup_members", starterMembers)
  );

  const [activities, setActivities] = useState(() =>
    loadData("teamup_activities", [
      {
        id: 1,
        text: "TeamUp workspace was created.",
        time: new Date().toISOString()
      },
      {
        id: 2,
        text: "AI Study Assistant project was added.",
        time: new Date().toISOString()
      }
    ])
  );

  const [notifications, setNotifications] = useState(() =>
    loadData("teamup_notifications", [])
  );

  const [profile, setProfile] = useState(() =>
    loadData("teamup_profile", {
      name: "Sangam Thakur",
      email: "sangam@example.com",
      role: "Student"
    })
  );

  const [darkMode, setDarkMode] = useState(() =>
    loadData("teamup_darkmode", false)
  );

  const [modal, setModal] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const [search, setSearch] = useState("");
  const [taskFilter, setTaskFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");

  const [projectForm, setProjectForm] = useState({
    name: "",
    category: "",
    description: "",
    due: "",
    members: []
  });

  const [taskForm, setTaskForm] = useState({
    title: "",
    project: "",
    assignedTo: "",
    priority: "Medium",
    status: "To Do",
    dueDate: ""
  });

  const [memberForm, setMemberForm] = useState({
    name: "",
    role: "Member",
    email: ""
  });

  useEffect(() => {
    localStorage.setItem("teamup_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("teamup_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("teamup_members", JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem("teamup_activities", JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem("teamup_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("teamup_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("teamup_darkmode", JSON.stringify(darkMode));
  }, [darkMode]);

  const completedTasks = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  const unreadNotifications = notifications.filter(
    notification => !notification.read
  ).length;

  const selectedProject = projects.find(
    project => project.id === selectedProjectId
  );

  const addActivity = text => {
    setActivities(previous => [
      {
        id: Date.now() + Math.random(),
        text,
        time: new Date().toISOString()
      },
      ...previous
    ].slice(0, 50));
  };

  const notify = text => {
    setNotifications(previous => [
      {
        id: Date.now() + Math.random(),
        text,
        read: false,
        time: new Date().toISOString()
      },
      ...previous
    ].slice(0, 100));
  };

  const formatDate = date => {
    if (!date) return "No deadline";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  const getInitials = name =>
    (name || "?")
      .trim()
      .split(/\s+/)
      .map(part => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const openProjectForm = project => {
    setEditingId(project?.id || null);

    setProjectForm(project ? {
      name: project.name,
      category: project.category || "",
      description: project.description || "",
      due: project.due || "",
      members: project.members || []
    } : {
      name: "",
      category: "",
      description: "",
      due: "",
      members: []
    });

    setModal("project");
  };

  const saveProject = event => {
    event.preventDefault();

    const name = projectForm.name.trim();

    if (!name) return;

    const duplicate = projects.some(
      project =>
        project.name.toLowerCase() === name.toLowerCase() &&
        project.id !== editingId
    );

    if (duplicate) {
      alert("A project with this name already exists.");
      return;
    }

    if (editingId) {
      const oldProject = projects.find(project => project.id === editingId);

      setProjects(previous =>
        previous.map(project =>
          project.id === editingId
            ? { ...project, ...projectForm, name }
            : project
        )
      );

      if (oldProject && oldProject.name !== name) {
        setTasks(previous =>
          previous.map(task =>
            task.project === oldProject.name
              ? { ...task, project: name }
              : task
          )
        );
      }

      addActivity(`Project "${name}" was updated.`);
      notify(`Project "${name}" was updated.`);
    } else {
      const newProject = {
        id: Date.now(),
        ...projectForm,
        name,
        progress: 0,
        status: "In Progress"
      };

      setProjects(previous => [...previous, newProject]);

      addActivity(`Project "${name}" was created.`);
      notify(`New project "${name}" created.`);
    }

    setModal(null);
    setEditingId(null);
  };

  const removeProject = id => {
    const project = projects.find(item => item.id === id);

    if (
      !project ||
      !window.confirm(`Delete "${project.name}"? Its tasks will also be deleted.`)
    ) return;

    setProjects(previous =>
      previous.filter(item => item.id !== id)
    );

    setTasks(previous =>
      previous.filter(task => task.project !== project.name)
    );

    if (selectedProjectId === id) {
      setSelectedProjectId(null);
      setPage("Projects");
    }

    addActivity(`Project "${project.name}" was deleted.`);
    notify(`Project "${project.name}" was deleted.`);
  };

  const updateProgress = (id, progress) => {
    const value = Number(progress);

    setProjects(previous =>
      previous.map(project =>
        project.id === id
          ? {
              ...project,
              progress: value,
              status: value === 100 ? "Completed" : "In Progress"
            }
          : project
      )
    );
  };

  const openTaskForm = task => {
    setEditingId(task?.id || null);

    setTaskForm(task ? {
      title: task.title,
      project: task.project || "",
      assignedTo: task.assignedTo || "",
      priority: task.priority || "Medium",
      status: task.status || "To Do",
      dueDate: task.dueDate || ""
    } : {
      title: "",
      project: selectedProject?.name || projects[0]?.name || "",
      assignedTo: "",
      priority: "Medium",
      status: "To Do",
      dueDate: ""
    });

    setModal("task");
  };

  const saveTask = event => {
    event.preventDefault();

    const title = taskForm.title.trim();

    if (!title) return;

    const task = {
      id: editingId || Date.now(),
      ...taskForm,
      title
    };

    if (editingId) {
      setTasks(previous =>
        previous.map(item =>
          item.id === editingId ? task : item
        )
      );

      addActivity(`Task "${title}" was updated.`);
      notify(`Task "${title}" was updated.`);
    } else {
      setTasks(previous => [...previous, task]);

      addActivity(`Task "${title}" was created.`);
      notify(`New task added: ${title}`);
    }

    setModal(null);
    setEditingId(null);
  };

  const toggleTask = task => {
    const status =
      task.status === "Completed" ? "To Do" : "Completed";

    setTasks(previous =>
      previous.map(item =>
        item.id === task.id
          ? { ...item, status }
          : item
      )
    );

    addActivity(`Task "${task.title}" marked ${status.toLowerCase()}.`);
  };

  const removeTask = id => {
    const task = tasks.find(item => item.id === id);

    if (!task || !window.confirm("Delete this task?")) return;

    setTasks(previous =>
      previous.filter(item => item.id !== id)
    );

    addActivity(`Task "${task.title}" was deleted.`);
    notify(`Task "${task.title}" was deleted.`);
  };

  const saveMember = event => {
    event.preventDefault();

    const name = memberForm.name.trim();

    if (!name) return;

    if (
      members.some(
        member => member.name.toLowerCase() === name.toLowerCase()
      )
    ) {
      alert("This team member already exists.");
      return;
    }

    const member = {
      id: Date.now(),
      ...memberForm,
      name
    };

    setMembers(previous => [...previous, member]);

    setMemberForm({
      name: "",
      role: "Member",
      email: ""
    });

    setModal(null);

    addActivity(`${name} was added to the team.`);
    notify(`${name} was added to the team.`);
  };

  const removeMember = member => {
    if (!window.confirm(`Remove ${member.name} from the team?`)) return;

    setMembers(previous =>
      previous.filter(item => item.id !== member.id)
    );

    setProjects(previous =>
      previous.map(project => ({
        ...project,
        members: (project.members || []).filter(
          name => name !== member.name
        )
      }))
    );

    setTasks(previous =>
      previous.map(task =>
        task.assignedTo === member.name
          ? { ...task, assignedTo: "" }
          : task
      )
    );

    addActivity(`${member.name} was removed from the team.`);
    notify(`${member.name} was removed from the team.`);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesFilter =
        taskFilter === "All" ||
        (taskFilter === "Pending" && task.status !== "Completed") ||
        task.status === taskFilter;

      const matchesSearch =
        `${task.title} ${task.project} ${task.assignedTo}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [tasks, taskFilter, search]);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch =
        `${project.name} ${project.category} ${project.description}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        projectFilter === "All" ||
        project.status === projectFilter;

      return matchesSearch && matchesFilter;
    });
  }, [projects, projectFilter, search]);

  const navItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Projects", icon: "▣" },
    { name: "Tasks", icon: "✓" },
    { name: "Team", icon: "♧" },
    { name: "Activity", icon: "◷" },
    { name: "Notifications", icon: "♢" }
  ];

  const memberWorkload = member =>
    tasks.filter(
      task =>
        task.assignedTo === member.name &&
        task.status !== "Completed"
    ).length;

  const renderTask = task => (
    <div className="task-row" key={task.id}>
      <input
        type="checkbox"
        checked={task.status === "Completed"}
        onChange={() => toggleTask(task)}
        aria-label={`Mark ${task.title} complete`}
      />

      <div className="task-main">
        <strong className={task.status === "Completed" ? "task-done" : ""}>
          {task.title}
        </strong>

        <span>
          {task.project || "No project"} · {task.assignedTo || "Unassigned"}
        </span>

        <small>Due: {formatDate(task.dueDate)}</small>
      </div>

      <span className={`priority ${(task.priority || "Medium").toLowerCase()}`}>
        {task.priority || "Medium"}
      </span>

      <span className={`status ${(task.status || "To Do").toLowerCase().replace(" ", "-")}`}>
        {task.status || "To Do"}
      </span>

      <div className="row-actions">
        <button
          className="small-action"
          onClick={() => openTaskForm(task)}
        >
          Edit
        </button>

        <button
          className="small-action danger"
          onClick={() => removeTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>
            Team<span className="brand-purple">Up</span>
          </span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="nav-list">
          {navItems.map(item => (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => setPage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>

              {item.name}

              {item.name === "Notifications" && unreadNotifications > 0 && (
                <span className="nav-count">{unreadNotifications}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-item ${page === "Settings" ? "active" : ""}`}
            onClick={() => setPage("Settings")}
          >
            <span className="nav-icon">⚙</span>
            Settings
          </button>

          <div className="profile">
            <div className="avatar">{getInitials(profile.name)}</div>

            <div className="profile-info">
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> {page}
          </div>

          <div className="topbar-right">
            <input
              className="global-search"
              placeholder="Search..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            <button
              className="icon-button"
              onClick={() => setPage("Notifications")}
              aria-label="Open notifications"
            >
              ♧
              {unreadNotifications > 0 && <i />}
            </button>

            <div className="avatar">{getInitials(profile.name)}</div>
          </div>
        </header>

        {page === "Dashboard" && (
          <section className="page-section">
            <div className="welcome-row">
              <div>
                <p className="eyebrow">YOUR TEAM WORKSPACE</p>
                <h1>Welcome back, {profile.name.split(" ")[0]} 👋</h1>
                <p className="subtitle">
                  Here's what's happening with your team today.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => openProjectForm()}
              >
                + Create Project
              </button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Active Projects</span>
                  <span className="stat-icon purple-bg">▣</span>
                </div>
                <h2>{projects.filter(p => p.status !== "Completed").length}</h2>
                <p>Projects in progress</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Pending Tasks</span>
                  <span className="stat-icon orange-bg">◷</span>
                </div>
                <h2>{pendingTasks}</h2>
                <p>Tasks waiting for completion</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Completed Tasks</span>
                  <span className="stat-icon green-bg">✓</span>
                </div>
                <h2>{completedTasks}</h2>
                <p>Tasks completed so far</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Team Members</span>
                  <span className="stat-icon blue-bg">♧</span>
                </div>
                <h2>{members.length}</h2>
                <p>People in your workspace</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>My Projects</h3>
                    <p>Keep track of your ongoing work</p>
                  </div>

                  <button className="text-button" onClick={() => setPage("Projects")}>
                    View all →
                  </button>
                </div>

                <div className="project-list">
                  {projects.slice(0, 4).map(project => (
                    <article className="project-card" key={project.id}>
                      <div className="project-heading">
                        <div className="project-symbol">
                          {project.name[0]}
                        </div>

                        <div className="project-info">
                          <strong>{project.name}</strong>
                          <span>{project.category}</span>
                        </div>

                        <button
                          className="small-action"
                          onClick={() => {
                            setSelectedProjectId(project.id);
                            setPage("Project Details");
                          }}
                        >
                          Open
                        </button>
                      </div>

                      <div className="progress-label">
                        <span>Progress</span>
                        <strong>{project.progress}%</strong>
                      </div>

                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </article>
                  ))}

                  {projects.length === 0 && (
                    <p className="empty-message">
                      No projects yet. Create your first project.
                    </p>
                  )}
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Upcoming Tasks</h3>
                    <p>Your latest assigned work</p>
                  </div>

                  <button className="text-button" onClick={() => setPage("Tasks")}>
                    View all →
                  </button>
                </div>

                {tasks
                  .filter(task => task.status !== "Completed")
                  .slice(0, 5)
                  .map(task => (
                    <div className="mini-task" key={task.id}>
                      <span className="mini-dot" />

                      <div>
                        <strong>{task.title}</strong>
                        <small>
                          {task.project || "No project"} · {formatDate(task.dueDate)}
                        </small>
                      </div>
                    </div>
                  ))}

                {tasks.filter(task => task.status !== "Completed").length === 0 && (
                  <p className="empty-message">
                    No upcoming tasks. Great work!
                  </p>
                )}
              </div>
            </div>

            <div className="panel activity-preview">
              <div className="panel-heading">
                <div>
                  <h3>Recent Activity</h3>
                  <p>Latest workspace updates</p>
                </div>

                <button className="text-button" onClick={() => setPage("Activity")}>
                  See all →
                </button>
              </div>

              {activities.slice(0, 4).map(activity => (
                <div className="activity-row" key={activity.id}>
                  <span className="activity-dot" />
                  <div>
                    <strong>{activity.text}</strong>
                    <small>{new Date(activity.time).toLocaleString()}</small>
                  </div>
                </div>
              ))}

              {activities.length === 0 && (
                <p className="empty-message">No recent activity.</p>
              )}
            </div>
          </section>
        )}

        {page === "Projects" && (
          <section className="page-section">
            <div className="page-heading">
              <div>
                <p className="eyebrow">WORKSPACE</p>
                <h1>My Projects</h1>
                <p className="subtitle">
                  Manage all your team projects in one place.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => openProjectForm()}
              >
                + Create Project
              </button>
            </div>

            <div className="toolbar">
              <select
                value={projectFilter}
                onChange={event => setProjectFilter(event.target.value)}
              >
                <option>All</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <span className="muted">
                {filteredProjects.length} projects
              </span>
            </div>

            <div className="project-grid">
              {filteredProjects.map(project => (
                <article className="panel project-tile" key={project.id}>
                  <div className="project-heading">
                    <div className="project-symbol">
                      {project.name[0]}
                    </div>

                    <span className="project-category">
                      {project.category || "General"}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description || "No description added."}
                  </p>

                  <div className="progress-label">
                    <span>Project progress</span>
                    <strong>{project.progress}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>

                  <div className="tile-meta">
                    <span>Due: {formatDate(project.due)}</span>
                    <span>{(project.members || []).length} members</span>
                  </div>

                  <div className="tile-actions">
                    <button
                      className="secondary-button"
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setPage("Project Details");
                      }}
                    >
                      Details
                    </button>

                    <button
                      className="secondary-button"
                      onClick={() => openProjectForm(project)}
                    >
                      Edit
                    </button>

                    <button
                      className="secondary-button danger"
                      onClick={() => removeProject(project.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="empty-state">
                <h3>No projects found</h3>
                <p>Create a project or change your search.</p>
              </div>
            )}
          </section>
        )}

        {page === "Project Details" && selectedProject && (
          <section className="page-section">
            <button
              className="text-button back-button"
              onClick={() => setPage("Projects")}
            >
              ← Back to projects
            </button>

            <div className="page-heading">
              <div>
                <p className="eyebrow">{selectedProject.category}</p>
                <h1>{selectedProject.name}</h1>
                <p className="subtitle">{selectedProject.description}</p>
              </div>

              <button
                className="secondary-button danger"
                onClick={() => openProjectForm(selectedProject)}
              >
                Edit Project
              </button>
            </div>

            <div className="details-grid">
              <div className="panel detail-panel">
                <h3>Project progress</h3>
                <h2>{selectedProject.progress}%</h2>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${selectedProject.progress}%` }}
                  />
                </div>

                <label className="field-label">
                  Update progress
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={selectedProject.progress}
                    onChange={event =>
                      updateProgress(selectedProject.id, event.target.value)
                    }
                  />
                </label>
              </div>

              <div className="panel detail-panel">
                <h3>Project information</h3>
                <p>
                  Category: <strong>{selectedProject.category || "General"}</strong>
                </p>
                <p>
                  Deadline: <strong>{formatDate(selectedProject.due)}</strong>
                </p>
                <p>
                  Status: <strong>{selectedProject.status}</strong>
                </p>
                <p>
                  Team members: <strong>{(selectedProject.members || []).length}</strong>
                </p>
              </div>
            </div>

            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Project Tasks</h3>
                  <p>Tasks connected to this project</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => openTaskForm()}
                >
                  + Add Task
                </button>
              </div>

              {tasks
                .filter(task => task.project === selectedProject.name)
                .map(renderTask)}

              {tasks.filter(task => task.project === selectedProject.name).length === 0 && (
                <p className="empty-message">
                  No tasks for this project yet.
                </p>
              )}
            </div>

            <div className="panel">
              <h3>Team Members</h3>

              <div className="member-chips">
                {(selectedProject.members || []).map(name => (
                  <span className="member-chip" key={name}>
                    {getInitials(name)} {name}
                  </span>
                ))}

                {(selectedProject.members || []).length === 0 && (
                  <p>No members assigned.</p>
                )}
              </div>
            </div>

            <button
              className="secondary-button danger"
              onClick={() => removeProject(selectedProject.id)}
            >
              Delete Project
            </button>
          </section>
        )}

        {page === "Tasks" && (
          <section className="page-section">
            <div className="page-heading">
              <div>
                <p className="eyebrow">WORKSPACE</p>
                <h1>Task Management</h1>
                <p className="subtitle">
                  Create, assign and track your team tasks.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => openTaskForm()}
              >
                + Add Task
              </button>
            </div>

            <div className="toolbar">
              <select
                value={taskFilter}
                onChange={event => setTaskFilter(event.target.value)}
              >
                <option>All</option>
                <option>Pending</option>
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <span className="muted">
                {filteredTasks.length} tasks
              </span>
            </div>

            <div className="panel task-panel">
              {filteredTasks.map(renderTask)}

              {filteredTasks.length === 0 && (
                <div className="empty-state">
                  <h3>No tasks found</h3>
                  <p>Create a task or change your filters.</p>
                </div>
              )}
            </div>
          </section>
        )}

        {page === "Team" && (
          <section className="page-section">
            <div className="page-heading">
              <div>
                <p className="eyebrow">WORKSPACE</p>
                <h1>Our Team</h1>
                <p className="subtitle">
                  Manage members and understand team workload.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => {
                  setMemberForm({
                    name: "",
                    role: "Member",
                    email: ""
                  });
                  setModal("member");
                }}
              >
                + Add Member
              </button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Members</span>
                <h2>{members.length}</h2>
              </div>

              <div className="stat-card">
                <span>Active Tasks</span>
                <h2>{pendingTasks}</h2>
              </div>

              <div className="stat-card">
                <span>Completed Tasks</span>
                <h2>{completedTasks}</h2>
              </div>
            </div>

            <div className="member-grid">
              {members.map(member => {
                const assigned = tasks.filter(
                  task => task.assignedTo === member.name
                ).length;

                const completed = tasks.filter(
                  task =>
                    task.assignedTo === member.name &&
                    task.status === "Completed"
                ).length;

                return (
                  <article className="panel member-card" key={member.id}>
                    <div className="member-card-top">
                      <div className="avatar large-avatar">
                        {getInitials(member.name)}
                      </div>

                      <button
                        className="small-action danger"
                        onClick={() => removeMember(member)}
                      >
                        Remove
                      </button>
                    </div>

                    <h3>{member.name}</h3>

                    <span className="member-role">{member.role}</span>

                    <p className="member-email">
                      {member.email || "No email added"}
                    </p>

                    <div className="member-stats">
                      <div>
                        <strong>{assigned}</strong>
                        <span>Assigned</span>
                      </div>

                      <div>
                        <strong>{completed}</strong>
                        <span>Completed</span>
                      </div>

                      <div>
                        <strong>{memberWorkload(member)}</strong>
                        <span>Pending</span>
                      </div>
                    </div>

                    <div className="member-projects">
                      <strong>Projects</strong>
                      <p>
                        {projects
                          .filter(project =>
                            (project.members || []).includes(member.name)
                          )
                          .map(project => project.name)
                          .join(", ") || "No projects assigned"}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {members.length === 0 && (
              <div className="empty-state">
                <h3>No team members</h3>
                <p>Add your first member.</p>
              </div>
            )}
          </section>
        )}

        {page === "Activity" && (
          <section className="page-section">
            <div className="page-heading">
              <div>
                <p className="eyebrow">WORKSPACE</p>
                <h1>Activity</h1>
                <p className="subtitle">
                  A timeline of recent workspace changes.
                </p>
              </div>
            </div>

            <div className="panel timeline">
              {activities.map(activity => (
                <div className="activity-row" key={activity.id}>
                  <span className="activity-dot" />
                  <div>
                    <strong>{activity.text}</strong>
                    <small>{new Date(activity.time).toLocaleString()}</small>
                  </div>
                </div>
              ))}

              {activities.length === 0 && (
                <p className="empty-message">No activity yet.</p>
              )}
            </div>
          </section>
        )}

        {page === "Notifications" && (
          <section className="page-section">
            <div className="page-heading">
              <div>
                <p className="eyebrow">WORKSPACE</p>
                <h1>Notifications</h1>
                <p className="subtitle">
                  Stay up to date with your workspace.
                </p>
              </div>

              <button
                className="secondary-button"
                onClick={() =>
                  setNotifications(previous =>
                    previous.map(notification => ({
                      ...notification,
                      read: true
                    }))
                  )
                }
              >
                Mark all as read
              </button>
            </div>

            <div className="panel">
              {notifications.map(notification => (
                <div
                  className={`notification-row ${notification.read ? "" : "unread"}`}
                  key={notification.id}
                >
                  <span className="notification-dot" />

                  <div>
                    <strong>{notification.text}</strong>
                    <small>
                      {new Date(notification.time).toLocaleString()}
                    </small>
                  </div>

                  {!notification.read && (
                    <button
                      className="small-action"
                      onClick={() =>
                        setNotifications(previous =>
                          previous.map(item =>
                            item.id === notification.id
                              ? { ...item, read: true }
                              : item
                          )
                        )
                      }
                    >
                      Mark read
                    </button>
                  )}
                </div>
              ))}

              {notifications.length === 0 && (
                <div className="empty-state">
                  <h3>You're all caught up!</h3>
                  <p>No notifications right now.</p>
                </div>
              )}
            </div>
          </section>
        )}

        {page === "Settings" && (
          <section className="page-section">
            <div className="page-heading">
              <div>
                <p className="eyebrow">PREFERENCES</p>
                <h1>Settings</h1>
                <p className="subtitle">
                  Manage your profile and application preferences.
                </p>
              </div>
            </div>

            <div className="panel settings-panel">
              <h3>Profile information</h3>

              <form
                onSubmit={event => {
                  event.preventDefault();

                  const name = profile.name.trim();

                  if (!name) {
                    alert("Please enter your name.");
                    return;
                  }

                  setProfile(previous => ({
                    ...previous,
                    name
                  }));

                  addActivity("Profile settings were updated.");
                  notify("Your profile was updated.");

                  alert("Profile updated!");
                }}
              >
                <label className="field-label">
                  Full name
                  <input
                    value={profile.name}
                    onChange={event =>
                      setProfile({
                        ...profile,
                        name: event.target.value
                      })
                    }
                    required
                  />
                </label>

                <label className="field-label">
                  Email
                  <input
                    type="email"
                    value={profile.email}
                    onChange={event =>
                      setProfile({
                        ...profile,
                        email: event.target.value
                      })
                    }
                  />
                </label>

                <label className="field-label">
                  Role
                  <select
                    value={profile.role}
                    onChange={event =>
                      setProfile({
                        ...profile,
                        role: event.target.value
                      })
                    }
                  >
                    <option>Student</option>
                    <option>Team Lead</option>
                    <option>Designer</option>
                    <option>Developer</option>
                    <option>Member</option>
                  </select>
                </label>

                <button className="primary-button" type="submit">
                  Save Profile
                </button>
              </form>

              <div className="settings-divider" />

              <h3>Appearance</h3>

              <label className="toggle-row">
                <span>
                  <strong>Dark mode</strong>
                  <small>Change the appearance of TeamUp.</small>
                </span>

                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={event => setDarkMode(event.target.checked)}
                />
              </label>

              <div className="settings-divider" />

              <h3>Workspace data</h3>

              <p className="muted">
                Your projects, tasks and team members are saved in this browser.
              </p>

              <button
                className="secondary-button danger"
                onClick={() => {
                  if (
                    window.confirm(
                      "This will permanently clear all TeamUp data in this browser. Continue?"
                    )
                  ) {
                    Object.keys(localStorage)
                      .filter(key => key.startsWith("teamup_"))
                      .forEach(key => localStorage.removeItem(key));

                    window.location.reload();
                  }
                }}
              >
                Reset all workspace data
              </button>
            </div>
          </section>
        )}

        {page === "Project Details" && !selectedProject && (
          <section className="page-section">
            <div className="empty-state">
              <h3>Project not found</h3>
              <p>This project may have been deleted.</p>
              <button
                className="primary-button"
                onClick={() => setPage("Projects")}
              >
                Back to Projects
              </button>
            </div>
          </section>
        )}
      </main>

      {modal && (
        <div
          className="modal-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setModal(null);
              setEditingId(null);
            }
          }}
        >
          <div className="modal">
            <div className="modal-heading">
              <div>
                <p className="eyebrow">TEAMUP WORKSPACE</p>

                <h2>
                  {modal === "project" &&
                    (editingId ? "Edit Project" : "Create Project")}

                  {modal === "task" &&
                    (editingId ? "Edit Task" : "Create Task")}

                  {modal === "member" && "Add Team Member"}
                </h2>
              </div>

              <button
                className="modal-close"
                onClick={() => {
                  setModal(null);
                  setEditingId(null);
                }}
              >
                ×
              </button>
            </div>

            {modal === "project" && (
              <form onSubmit={saveProject}>
                <label className="field-label">
                  Project name *
                  <input
                    value={projectForm.name}
                    onChange={event =>
                      setProjectForm({
                        ...projectForm,
                        name: event.target.value
                      })
                    }
                    placeholder="Enter project name"
                    required
                  />
                </label>

                <label className="field-label">
                  Category
                  <input
                    value={projectForm.category}
                    onChange={event =>
                      setProjectForm({
                        ...projectForm,
                        category: event.target.value
                      })
                    }
                    placeholder="e.g. Web Development"
                  />
                </label>

                <label className="field-label">
                  Description
                  <textarea
                    rows="3"
                    value={projectForm.description}
                    onChange={event =>
                      setProjectForm({
                        ...projectForm,
                        description: event.target.value
                      })
                    }
                    placeholder="Describe your project"
                  />
                </label>

                <label className="field-label">
                  Deadline
                  <input
                    type="date"
                    value={projectForm.due}
                    onChange={event =>
                      setProjectForm({
                        ...projectForm,
                        due: event.target.value
                      })
                    }
                  />
                </label>

                <label className="field-label">
                  Team members
                  <select
                    multiple
                    value={projectForm.members}
                    onChange={event =>
                      setProjectForm({
                        ...projectForm,
                        members: Array.from(
                          event.target.selectedOptions,
                          option => option.value
                        )
                      })
                    }
                  >
                    {members.map(member => (
                      <option key={member.id} value={member.name}>
                        {member.name}
                      </option>
                    ))}
                  </select>

                  <small className="field-help">
                    Hold Ctrl to select multiple members.
                  </small>
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setModal(null);
                      setEditingId(null);
                    }}
                  >
                    Cancel
                  </button>

                  <button className="primary-button" type="submit">
                    Save Project
                  </button>
                </div>
              </form>
            )}

            {modal === "task" && (
              <form onSubmit={saveTask}>
                <label className="field-label">
                  Task title *
                  <input
                    value={taskForm.title}
                    onChange={event =>
                      setTaskForm({
                        ...taskForm,
                        title: event.target.value
                      })
                    }
                    placeholder="Enter task title"
                    required
                  />
                </label>

                <label className="field-label">
                  Project
                  <select
                    value={taskForm.project}
                    onChange={event =>
                      setTaskForm({
                        ...taskForm,
                        project: event.target.value
                      })
                    }
                  >
                    <option value="">No project</option>

                    {projects.map(project => (
                      <option key={project.id} value={project.name}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field-label">
                  Assign to
                  <select
                    value={taskForm.assignedTo}
                    onChange={event =>
                      setTaskForm({
                        ...taskForm,
                        assignedTo: event.target.value
                      })
                    }
                  >
                    <option value="">Unassigned</option>

                    {members.map(member => (
                      <option key={member.id} value={member.name}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field-label">
                  Priority
                  <select
                    value={taskForm.priority}
                    onChange={event =>
                      setTaskForm({
                        ...taskForm,
                        priority: event.target.value
                      })
                    }
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </label>

                <label className="field-label">
                  Status
                  <select
                    value={taskForm.status}
                    onChange={event =>
                      setTaskForm({
                        ...taskForm,
                        status: event.target.value
                      })
                    }
                  >
                    <option>To Do</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </label>

                <label className="field-label">
                  Deadline
                  <input
                    type="date"
                    value={taskForm.dueDate}
                    onChange={event =>
                      setTaskForm({
                        ...taskForm,
                        dueDate: event.target.value
                      })
                    }
                  />
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setModal(null);
                      setEditingId(null);
                    }}
                  >
                    Cancel
                  </button>

                  <button className="primary-button" type="submit">
                    Save Task
                  </button>
                </div>
              </form>
            )}

            {modal === "member" && (
              <form onSubmit={saveMember}>
                <label className="field-label">
                  Full name *
                  <input
                    value={memberForm.name}
                    onChange={event =>
                      setMemberForm({
                        ...memberForm,
                        name: event.target.value
                      })
                    }
                    placeholder="Enter member name"
                    required
                  />
                </label>

                <label className="field-label">
                  Email
                  <input
                    type="email"
                    value={memberForm.email}
                    onChange={event =>
                      setMemberForm({
                        ...memberForm,
                        email: event.target.value
                      })
                    }
                    placeholder="member@example.com"
                  />
                </label>

                <label className="field-label">
                  Role
                  <select
                    value={memberForm.role}
                    onChange={event =>
                      setMemberForm({
                        ...memberForm,
                        role: event.target.value
                      })
                    }
                  >
                    <option>Member</option>
                    <option>Project Lead</option>
                    <option>Developer</option>
                    <option>Designer</option>
                    <option>Researcher</option>
                  </select>
                </label>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setModal(null)}
                  >
                    Cancel
                  </button>

                  <button className="primary-button" type="submit">
                    Add Member
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
