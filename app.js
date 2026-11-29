let URL_API = '';
let KEY = '';
let editId = null;

async function start() {
  const res = await fetch('config.json');
  const config = await res.json();
  URL_API = config.supabaseUrl + '/rest/v1';
  KEY = config.supabaseKey;

  await loadCategories();
  await loadTasks();
}

function getHeaders() {
  return {
    'apikey': KEY,
    'Authorization': 'Bearer ' + KEY,
    'Content-Type': 'application/json'
  };
}

// ---------- categories ----------

async function loadCategories() {
  const res = await fetch(URL_API + '/categories?select=*&order=id', { headers: getHeaders() });
  const categories = await res.json();

  const list = document.getElementById('categoryList');
  const select = document.getElementById('category');
  const filter = document.getElementById('filterCategory');

  list.innerHTML = '';
  select.innerHTML = '';
  filter.innerHTML = '<option value="">All</option>';

  for (const c of categories) {
    const li = document.createElement('li');
    li.textContent = c.name;
    list.appendChild(li);

    select.appendChild(new Option(c.name, c.id));
    filter.appendChild(new Option(c.name, c.id));
  }
}

async function addCategory() {
  const name = document.getElementById('categoryName').value.trim();
  if (name === '') {
    alert('Enter category name');
    return;
  }

  await fetch(URL_API + '/categories', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ name: name })
  });

  document.getElementById('categoryName').value = '';
  loadCategories();
}

// ---------- tasks ----------

async function loadTasks() {
  let url = URL_API + '/tasks?select=*,categories(name)&order=id';

  const categoryId = document.getElementById('filterCategory').value;
  const status = document.getElementById('filterStatus').value;

  if (categoryId !== '') {
    url += '&category_id=eq.' + categoryId;
  }
  if (status !== '') {
    url += '&completed=eq.' + status;
  }

  const res = await fetch(url, { headers: getHeaders() });
  const tasks = await res.json();

  const list = document.getElementById('taskList');
  list.innerHTML = '';

  if (tasks.length === 0) {
    list.innerHTML = '<li>No tasks</li>';
    return;
  }

  for (const t of tasks) {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.completed;
    checkbox.onchange = () => toggleTask(t.id, checkbox.checked);

    const title = document.createElement('b');
    title.textContent = ' ' + t.title + ' ';
    if (t.completed) title.className = 'done';

    const cat = document.createElement('span');
    cat.className = 'category';
    cat.textContent = t.categories ? t.categories.name : 'no category';

    const desc = document.createElement('div');
    desc.textContent = t.description || '';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => startEdit(t);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteTask(t.id);

    li.append(checkbox, title, cat, desc, editBtn, deleteBtn);
    list.appendChild(li);
  }
}

async function saveTask() {
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  const categoryId = document.getElementById('category').value;

  if (title === '') {
    alert('Title is required');
    return;
  }

  const task = {
    title: title,
    description: description,
    category_id: Number(categoryId)
  };

  if (editId === null) {
    // create
    await fetch(URL_API + '/tasks', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(task)
    });
  } else {
    // update (also changes category)
    await fetch(URL_API + '/tasks?id=eq.' + editId, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(task)
    });
  }

  cancelEdit();
  loadTasks();
}

function startEdit(t) {
  editId = t.id;
  document.getElementById('title').value = t.title;
  document.getElementById('description').value = t.description || '';
  document.getElementById('category').value = t.category_id;
  document.getElementById('formTitle').textContent = 'Edit task';
}

function cancelEdit() {
  editId = null;
  document.getElementById('title').value = '';
  document.getElementById('description').value = '';
  document.getElementById('formTitle').textContent = 'New task';
}

async function toggleTask(id, completed) {
  await fetch(URL_API + '/tasks?id=eq.' + id, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ completed: completed })
  });
  loadTasks();
}

async function deleteTask(id) {
  if (!confirm('Delete this task?')) return;

  await fetch(URL_API + '/tasks?id=eq.' + id, {
    method: 'DELETE',
    headers: getHeaders()
  });
  loadTasks();
}

start();
