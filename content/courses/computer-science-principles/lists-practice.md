---
title: Lists Practice
units: ["Lists, Loops, and Traversals"]
summary: Build an app with lists one milestone at a time, and debug it when a list misbehaves.
weight: 540
---

{{% param summary %}}

## Today's Objectives
- Accurately use list operations including accessing, inserting, and removing elements.
- Correctly set up a list in a program.
- Debug programs with lists.

## Lesson Overview
### What are the list operations?
| To...                    | Write                                   |
|--------------------------|-----------------------------------------|
| Make an empty list       | `var favorites = [];`                   |
| Get an item              | `favorites[0]`                          |
| Add to the end           | `appendItem(favorites, "Robin");`       |
| Insert at an index       | `insertItem(favorites, 0, "Eagle");`    |
| Replace an item          | `favorites[1] = "Hawk";`                |
| Remove an item           | `removeItem(favorites, 0);`             |
| Count the items          | `favorites.length`                      |
| Get the last item        | `favorites[favorites.length - 1]`       |

Create each list once, at the top of your program, outside every `onEvent()`.

### How do two lists work together?
Lists made from columns of the same table line up: the same index gives the same row.

![Two lists. names holds "Robin", "Owl", and "Hawk". images holds "robin.jpg", "owl.jpg", and "hawk.jpg". A dashed box around index 1 of both shows that the same index gives the same bird.](/images/list-parallel-lists.svg)

```js {linenos=table}
setText("nameOutput", names[index]);
setImageURL("birdImage", images[index]);
```

### How do you debug a list?
| Problem                                  | Fix                                                              |
|------------------------------------------|------------------------------------------------------------------|
| List never grows past one item           | You made it inside an `onEvent()`. Move `var favorites = [];` to the top. |
| `undefined` on screen                    | The index doesn't exist. The last index is `length - 1`.         |
| Not sure what's in the list              | Type its name in the Watch area, or run `console.log(favorites);`. |
| Can't find the bad line                  | Drag the speed slider toward the turtle to run one line at a time. |

### What do you build today?
Pick one app at Level 1, and finish it at every choice level. Each app is already designed.

| Levels | You build                                                                  |
|--------|----------------------------------------------------------------------------|
| 1–2    | Pick your app, then fill its lists from a dataset with `getColumn`.        |
| 3–4    | Show one entry on screen, then let the user scroll left and right.         |
| 5–7    | Save favorites into a list, and show a random message for each one.        |
| 8–9    | Let the user replace a favorite, and remove favorites when there are too many. |
| 10     | Add your own features.                                                     |

The apps: Birds of a Feather, Build a Playlist, My National Parks.

## Assignment
{{< path >}}
{{< code-org time="~40 mins" />}}
{{< /path >}}
