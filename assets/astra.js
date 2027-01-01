"use strict";

pixelArt("astra", ({box, line, poly, oval, night, frame}) => {
  const ink = "#191e32", blue = "#24334b", teal = "#17615f", jade = "#269187";
  const gold = "#ea9c45", sun = "#ffda80", paper = "#c2cfbb";
  const red = "#db4932", cream = "#fff1cc", white = "#fffdfb";
  const silver = "#cdc9ec", lilac = "#a19acb";
  const pulse = [gold, sun, cream, sun][frame];
  function star(x, y, color) {
    box(x - 1, y, 3, 1, color);
    box(x, y - 2, 1, 5, color);
  }

  // A circular window over the factories at dusk.
  oval(84, 131, 73, 6, night ? "#10151e" : "#e2d7bd");
  oval(83, 68, 57, 57, ink);
  oval(83, 68, 55, 55, gold);
  oval(83, 68, 54, 54, blue);
  const sky = ["#26344e", "#304562", "#4b6478", "#797885", "#c38170", "#ffae6b", "#ffcd80"];
  for (let y = -51; y <= 51; y++) {
    const w = Math.round(Math.sqrt(51 * 51 - y * y));
    box(83 - w, 68 + y, w * 2 + 1, 1, sky[Math.min(6, Math.floor((y + 51) / 9))]);
  }
  oval(55, 50, 12, 12, "#ffb65c");
  oval(55, 50, 10, 10, sun);
  oval(55, 50, 8, 8, cream);
  for (const [x, y, w] of [[43, 45, 9], [34, 55, 13], [50, 57, 23], [60, 53, 5], [38, 63, 24]]) {
    box(x, y, w, 1, "#f7ab70");
  }
  for (const [x,y] of [[61,29], [44,39], [69,39], [51,33], [69,26], [72,45]]) box(x,y,1,1,cream);
  for (const [x, y, w] of [[34,67,6],[41,59,5],[47,73,4],[52,64,7],[60,53,4],[65,62,7],[72,56,8]]) {
    box(x, y, w, 96-y, "#60566a");
    line(x+2, y-4, x+2, y, "#60566a");
  }
  for (const [x,y,w] of [[30,73,6],[37,64,5],[44,76,11],[55,69,7],[64,67,7],[71,74,8]]) {
    box(x,y,w,102-y,blue);
    box(x, y, w, 1, "#9d695a");
    for (let j = y+3; j < 91; j+=4) box(x+1,j,2,1,j%3 ? gold : jade);
  }
  for (const [x, y] of [[21,53],[51,16],[151,28],[160,52]]) star(x,y,night ? sun : gold);

  // A factory robot waiting for a second instruction.
  oval(32,130,21,3,ink);
  for (const x of [22,36]) {
    box(x,113,9,16,ink);
    box(x+1,116,7,9,teal);
    box(x+2,116,5,4,paper);
    box(x-1,125,13,5,ink);
    box(x,126,10,2,silver);
  }
  box(18,97,30,20,ink);
  box(20,99,26,15,paper);
  box(22,99,24,10,cream);
  box(32,103,10,7,blue);
  box(34,105,6,2,pulse);
  for (const x of [14,46]) {
    box(x,100,7,15,ink);
    box(x+1,101,5,8,teal);
    box(x+2,102,4,3,jade);
    box(x-1,111,9,7,ink);
    box(x+1,112,5,3,silver);
  }
  box(21,70,2,10,ink);
  oval(22,69,3,3,ink);
  oval(22,69,2,2,pulse);
  poly([[10,81],[15,75],[46,75],[53,81],[53,94],[48,100],[15,100],[10,95]],ink);
  poly([[12,82],[16,77],[46,77],[51,82],[51,93],[47,98],[16,98],[12,94]],paper);
  box(16,77,29,3,cream);
  box(19,81,31,15,blue);
  box(21,82,27,12,ink);
  box(8,84,8,10,ink);
  box(10,85,5,7,teal);
  box(10,86,3,3,jade);
  for (const x of [29,42]) {
    box(x,85,3,6,"#82e5d4");
    box(x,85,2,2,white);
  }
  // Stop button.
  box(36,114,35,16,ink);
  box(38,116,31,11,blue);
  box(38,116,31,3,lilac);
  box(42,122,10,2,jade);
  box(62,122,3,2,pulse);
  oval(53,114,14,4,ink);
  box(42,109,23,6,"#852e39");
  oval(53,109,11,4,red);
  oval(53,108,9,2,"#ff7746");
  box(47,107,6,1,cream);
}, { animated: true });
