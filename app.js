let currentUser = "Jane Doe";

let rooms = [
  { id: 1, name: "My Name", owner: "Jane Doe" },
  { id: 2, name: "My Name2", owner: "Jane Doe" },
  { id: 3, name: "Name", owner: "John Doe" },
];

let roomIdCounter = 4;

function renderRooms() {
  return `
    <ul>
      ${rooms.map(renderRoom).join("")}
    </ul>
  `;
}

function ownerControls(room) {
  return `
    <button
      hx-post="#"
      hx-on="htmx:beforeRequest: showEditForm(event, ${room.id})"
    >
      Edit
    </button>

    <button
      hx-post="#"
      hx-on="htmx:beforeRequest: handleDeleteRoom(event, ${room.id})"
    >
      Delete
    </button>
  `;
}

function renderRoom(room) {
  const isOwner = room.owner === currentUser;

  return `
    <li id="room-${room.id}">
      <strong>${room.name}</strong>
      <em>(owner: ${room.owner})</em>

      <button>Join</button>

      ${isOwner ? ownerControls(room) : ""}
    </li>
  `;
}

function renderEditForm(room) {
  return `
    <li id="room-${room.id}">
      <form
        hx-post="#"
        hx-on="htmx:beforeRequest: submitEdit(event, ${room.id})"
      >
        <input name="name" value="${room.name}" required />
        <button type="submit">Save</button>
        <button type="button" onclick="cancelEdit(${room.id})">
          Cancel
        </button>
      </form>
    </li>
  `;
}

function handleCreateRoom(event) {
  event.preventDefault();

  const form = event.target;
  const name = new FormData(form).get("name");

  if (!name.trim()) return;
  rooms.push({
    id: roomIdCounter++,
    name,
    owner: currentUser,
  });

  document.getElementById("rooms-list").innerHTML = renderRooms();
  form.reset();
}

function showEditForm(event, roomId) {
  event.preventDefault();

  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;

  const roomEl = document.getElementById(`room-${roomId}`);
  roomEl.outerHTML = renderEditForm(room);
}

function submitEdit(event, roomId) {
  event.preventDefault();

  const form = event.target;
  const newName = new FormData(form).get("name");

  if (!newName?.trim()) return;

  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;

  room.name = newName;

  document.getElementById("rooms-list").innerHTML = renderRooms();
}

function cancelEdit(roomId) {
  document.getElementById("rooms-list").innerHTML = renderRooms();
}

function handleDeleteRoom(event, roomId) {
  event.preventDefault();

  rooms = rooms.filter((r) => r.id !== roomId);
  document.getElementById("rooms-list").innerHTML = renderRooms();
}
