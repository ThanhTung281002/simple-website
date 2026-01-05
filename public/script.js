// gửi dữ liệu name và email lên api của server -> làm khi nhấn nút, đã được gắn vào html 
async function submitForm() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;

  await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email })
  });

  loadUsers();
}

// load dữ liệu từ api để thêm vào nội dung website 
async function loadUsers() {
  const res = await fetch('/api/users');
  const users = await res.json();

  const list = document.getElementById('list');
  list.innerHTML = '';

  users.forEach(u => {
    const li = document.createElement('li');
    li.textContent = `${u.name} - ${u.email}`;
    list.appendChild(li);
  });
}

// chương trình cần làm là load user 
loadUsers();
