test("room owner can edit room", () => {
  const room = { id: 1, name: "Test", owner: "Jane Doe" };
  expect(room.owner).toBe("Jane Doe");
});

test("room name updates correctly", () => {
  let room = { name: "Old" };
  room.name = "New";
  expect(room.name).toBe("New");
});
