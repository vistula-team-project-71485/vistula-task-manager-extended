# Task Manager Extended

Makar Matviienko, student ID: 71485

App: https://vistula-team-project-71485.github.io/vistula-task-manager-extended/

Statistics: https://vistula-team-project-71485.github.io/vistula-task-manager-extended/statistics.html

## Database

Two tables in Supabase (PostgreSQL). SQL is in `database.sql`.

**categories**
- `id` - bigint, primary key, generated automatically
- `name` - text, required

**tasks**
- `id` - bigint, primary key, generated automatically
- `title` - text, required
- `description` - text, optional
- `completed` - boolean, default false
- `category_id` - bigint, foreign key -> `categories.id`

## Relationship

One-to-many: one category can have many tasks, but every task belongs to one category.
The link is the `category_id` column in `tasks`, which points to `id` in `categories`.

## REST API examples

Base URL: `https://YOUR_PROJECT.supabase.co/rest/v1`
Headers: `apikey` and `Authorization: Bearer <anon key>`

```
GET    /categories?select=*                 all categories
POST   /categories                          body: {"name": "Sport"}
GET    /tasks?select=*,categories(name)     tasks with category name
GET    /tasks?category_id=eq.1              tasks from category 1
GET    /tasks?completed=eq.false            incomplete tasks
PATCH  /tasks?id=eq.1                       body: {"title": "New", "category_id": 2}
DELETE /tasks?id=eq.1
```

Filters can be combined, e.g. `/tasks?category_id=eq.1&completed=eq.false`.

## Pull Requests

- Statistics page added to my repo by my partner (73497): https://github.com/vistula-team-project-71485/vistula-task-manager-extended/pull/1
- Statistics page I added to my partner's repo: https://github.com/vistula-team-project-73497/vistula-task-manager-extended/pull/1
