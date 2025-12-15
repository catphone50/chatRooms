const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

let currentUser = "Jane Doe";

let rooms = [
  { id: 1, name: "My Name", owner: "Jane Doe" },
  { id: 2, name: "My Name2", owner: "Jane Doe" },
  { id: 3, name: "Name", owner: "John Doe" },
];

let roomIdCounter = 4;

function renderRooms() {
  return `
    <ul class="space-y-3">
      ${rooms.map(renderRoom).join("")}
    </ul>
  `;
}

function renderRoom(room) {
  const isOwner = room.owner === currentUser;

  return `
    <li
      id="room-${room.id}"
      class="flex items-center justify-between bg-gray-50 border rounded-lg px-4 py-3"
    >
      <div>
        <p class="font-semibold text-gray-800">${room.name}</p>
        <p class="text-sm text-gray-500">owner: ${room.owner}</p>
      </div>

      <div class="flex gap-2">
        <button class="text-sm px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">
          Join
        </button>

        ${
          isOwner
            ? `
          <button
            hx-get="/rooms/${room.id}/edit"
            hx-target="#room-${room.id}"
            hx-swap="outerHTML"
            class="text-sm px-3 py-1 rounded bg-yellow-400 hover:bg-yellow-500"
          >
            Edit
          </button>

          <button
            hx-delete="/rooms/${room.id}"
            hx-target="#rooms-list"
            hx-swap="innerHTML"
            class="text-sm px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>
        `
            : ""
        }
      </div>
    </li>
  `;
}

app.get("/rooms", (req, res) => {
  res.send(renderRooms());
});

app.post("/rooms", (req, res) => {
  const name = req.body.name?.trim();

  if (!name) {
    return res.send(renderRooms());
  }

  rooms.push({
    id: roomIdCounter++,
    name,
    owner: currentUser,
  });

  res.send(renderRooms());
});

app.get("/rooms/:id/edit", (req, res) => {
  const room = rooms.find((r) => r.id == req.params.id);
  if (!room) return res.sendStatus(404);

  res.send(`
    <li id="room-${room.id}" class="bg-gray-50 border rounded-lg px-4 py-3">
      <form
        hx-put="/rooms/${room.id}"
        hx-target="#rooms-list"
        hx-swap="innerHTML"
        class="flex gap-2"
      >
        <input
          name="name"
          value="${room.name}"
          required
          class="flex-1 rounded-lg border px-3 py-2"
        />
        <button class="bg-green-600 text-white px-4 py-2 rounded">
          Save
        </button>
      </form>
    </li>
  `);
});

app.put("/rooms/:id", (req, res) => {
  const room = rooms.find((r) => r.id == req.params.id);
  if (!room) return res.sendStatus(404);

  const name = req.body.name?.trim();
  if (!name) return res.send(renderRooms());

  room.name = name;
  res.send(renderRooms());
});

app.delete("/rooms/:id", (req, res) => {
  rooms = rooms.filter((r) => r.id != req.params.id);
  res.send(renderRooms());
});

app.listen(3000, () => console.log("http://localhost:3000"));
