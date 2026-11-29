-- Task Manager Extended - database

create table categories (
  id bigint generated always as identity primary key,
  name text not null
);

create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  completed boolean default false,
  category_id bigint references categories(id)
);

-- example data
insert into categories (name) values ('University'), ('Work'), ('Personal');

insert into tasks (title, description, category_id) values
  ('Finish SQL homework', 'Chapter 5', 1),
  ('Send report', null, 2),
  ('Buy groceries', 'milk, bread', 3);

-- access for the public (anon) key
grant select, insert on categories to anon;
grant select, insert, update, delete on tasks to anon;

-- Row Level Security
alter table categories enable row level security;
alter table tasks enable row level security;

create policy "public read categories" on categories for select using (true);
create policy "public insert categories" on categories for insert with check (true);

create policy "public read tasks" on tasks for select using (true);
create policy "public insert tasks" on tasks for insert with check (true);
create policy "public update tasks" on tasks for update using (true);
create policy "public delete tasks" on tasks for delete using (true);
