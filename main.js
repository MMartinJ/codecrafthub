import './style.css'

const API_URL = 'http://localhost:5000/api/courses'

const app = document.querySelector('#app')

// State
let courses = []
let isLoading = false
let editingCourse = null

// --- API helpers ---

async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.message || `Request failed (${res.status})`)
  }
  if (res.status === 204) return null
  return res.json()
}

// --- Toast notifications ---

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container')
  if (!container) {
    container = document.createElement('div')
    container.className = 'toast-container'
    document.body.appendChild(container)
  }
  const toast = document.createElement('div')
  toast.className = `toast toast-${type}`
  toast.textContent = message
  container.appendChild(toast)
  setTimeout(() => toast.remove(), 3000)
}

// --- Validation ---

function validateForm(form) {
  const fields = ['name', 'description', 'target_date', 'status']
  const errors = []
  fields.forEach(f => {
    const el = form.querySelector(`[name="${f}"]`)
    el.classList.remove('field-error')
    if (!el.value.trim()) {
      el.classList.add('field-error')
      errors.push(f)
    }
  })
  if (errors.length) {
    showToast('Please fill in all required fields', 'error')
    return false
  }
  return true
}

function getFormData(form) {
  return {
    name: form.name.value.trim(),
    description: form.description.value.trim(),
    target_date: form.target_date.value,
    status: form.status.value,
  }
}

// --- Status badge ---

function statusBadge(status) {
  const map = {
    'Not Started': 'status-not-started',
    'In Progress': 'status-in-progress',
    'Completed': 'status-completed',
  }
  return `<span class="status-badge ${map[status] || ''}">${status}</span>`
}

// --- Format date ---

function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

// --- Render ---

function render() {
  app.innerHTML = `
    <header class="header">
      <h1>CodeCraftHub: Your Learning Management Platform</h1>
      <p>Track, manage, and conquer your learning goals</p>
    </header>

    <div class="container">
      <div class="form-card">
        <h2>Add New Course</h2>
        <form id="add-form">
          <div class="form-grid">
            <div class="form-group">
              <label for="add-name">Name</label>
              <input type="text" id="add-name" name="name" placeholder="Course name" required />
            </div>
            <div class="form-group">
              <label for="add-target_date">Target Date</label>
              <input type="date" id="add-target_date" name="target_date" required />
            </div>
            <div class="form-group full-width">
              <label for="add-description">Description</label>
              <textarea id="add-description" name="description" placeholder="What will you learn?" required></textarea>
            </div>
            <div class="form-group">
              <label for="add-status">Status</label>
              <select id="add-status" name="status" required>
                <option value="">Select status</option>
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="reset" class="btn btn-outline">Clear</button>
            <button type="submit" class="btn btn-primary" id="add-btn">Add Course</button>
          </div>
        </form>
      </div>

      <div class="section-header">
        <h2>Your Courses</h2>
        <span class="course-count">${courses.length} course${courses.length !== 1 ? 's' : ''}</span>
      </div>

      <div id="course-list">
        ${isLoading ? `
          <div class="loading-overlay"><div class="spinner"></div></div>
        ` : courses.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">&#128218;</div>
            <p>No courses yet. Add your first course above!</p>
          </div>
        ` : `
          <div class="course-list">
            ${courses.map(c => `
              <div class="course-card" data-id="${c.id}">
                <div class="course-card-top">
                  <span class="course-name">${escapeHtml(c.name)}</span>
                  <div class="course-actions">
                    <button class="btn btn-outline btn-sm edit-btn" data-id="${c.id}">Edit</button>
                    <button class="btn btn-danger btn-sm delete-btn" data-id="${c.id}">Remove</button>
                  </div>
                </div>
                <p class="course-description">${escapeHtml(c.description)}</p>
                <div class="course-meta">
                  <span class="course-meta-item">
                    <span class="meta-label">Target:</span> ${formatDate(c.target_date)}
                  </span>
                  <span class="course-meta-item">
                    <span class="meta-label">Status:</span> ${statusBadge(c.status)}
                  </span>
                  <span class="course-meta-item">
                    <span class="meta-label">Created:</span> ${formatDate(c.created_at)}
                  </span>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </div>

    ${editingCourse ? renderEditModal() : ''}
  `
  bindEvents()
}

function renderEditModal() {
  const c = editingCourse
  return `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal" onclick="event.stopPropagation()">
        <h3>Edit Course</h3>
        <form id="edit-form">
          <div class="form-grid">
            <div class="form-group">
              <label for="edit-name">Name</label>
              <input type="text" id="edit-name" name="name" value="${escapeAttr(c.name)}" required />
            </div>
            <div class="form-group">
              <label for="edit-target_date">Target Date</label>
              <input type="date" id="edit-target_date" name="target_date" value="${c.target_date || ''}" required />
            </div>
            <div class="form-group">
              <label for="edit-description">Description</label>
              <textarea id="edit-description" name="description" required>${escapeHtml(c.description)}</textarea>
            </div>
            <div class="form-group">
              <label for="edit-status">Status</label>
              <select id="edit-status" name="status" required>
                <option value="Not Started" ${c.status === 'Not Started' ? 'selected' : ''}>Not Started</option>
                <option value="In Progress" ${c.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                <option value="Completed" ${c.status === 'Completed' ? 'selected' : ''}>Completed</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-outline" id="cancel-edit">Cancel</button>
            <button type="submit" class="btn btn-success" id="save-edit">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  `
}

function escapeHtml(str) {
  if (!str) return ''
  const div = document.createElement('div')
  div.textContent = str
  return div.innerHTML
}

function escapeAttr(str) {
  if (!str) return ''
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

// --- Event binding ---

function bindEvents() {
  const addForm = document.querySelector('#add-form')
  if (addForm) {
    addForm.addEventListener('submit', handleAdd)
  }

  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id)
      editingCourse = courses.find(c => c.id === id) || null
      render()
    })
  })

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => handleDelete(Number(btn.dataset.id)))
  })

  const editForm = document.querySelector('#edit-form')
  if (editForm) {
    editForm.addEventListener('submit', handleEdit)
  }

  const cancelBtn = document.querySelector('#cancel-edit')
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      editingCourse = null
      render()
    })
  }

  const backdrop = document.querySelector('#modal-backdrop')
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      editingCourse = null
      render()
    })
  }
}

// --- Handlers ---

async function handleAdd(e) {
  e.preventDefault()
  const form = e.target
  if (!validateForm(form)) return

  const btn = document.querySelector('#add-btn')
  btn.disabled = true
  btn.textContent = 'Adding...'

  try {
    const data = getFormData(form)
    await apiFetch(API_URL, { method: 'POST', body: JSON.stringify(data) })
    showToast('Course added successfully')
    form.reset()
    await fetchCourses()
  } catch (err) {
    showToast(err.message, 'error')
  } finally {
    btn.disabled = false
    btn.textContent = 'Add Course'
  }
}

async function handleEdit(e) {
  e.preventDefault()
  const form = e.target
  if (!validateForm(form)) return

  const btn = document.querySelector('#save-edit')
  btn.disabled = true
  btn.textContent = 'Saving...'

  try {
    const data = getFormData(form)
    await apiFetch(`${API_URL}/${editingCourse.id}`, { method: 'PUT', body: JSON.stringify(data) })
    showToast('Course updated successfully')
    editingCourse = null
    await fetchCourses()
  } catch (err) {
    showToast(err.message, 'error')
    btn.disabled = false
    btn.textContent = 'Save Changes'
  }
}

async function handleDelete(id) {
  if (!confirm('Are you sure you want to remove this course?')) return

  try {
    await apiFetch(`${API_URL}/${id}`, { method: 'DELETE' })
    showToast('Course removed')
    await fetchCourses()
  } catch (err) {
    showToast(err.message, 'error')
  }
}

// --- Data fetching ---

async function fetchCourses() {
  isLoading = true
  render()
  try {
    courses = await apiFetch(API_URL)
  } catch (err) {
    courses = []
    showToast('Failed to load courses: ' + err.message, 'error')
  } finally {
    isLoading = false
    render()
  }
}

// --- Init ---

fetchCourses()
